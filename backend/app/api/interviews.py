from fastapi import APIRouter, HTTPException, Depends
from typing import Dict, Any, List
import uuid
from datetime import datetime
from app.auth.jwt_handler import get_current_user_id
from app.database.repositories import interviews_repo, users_repo
from app.models.schemas import InterviewSetupRequest, InterviewAnswerRequest
from app.services.interview_evaluation_service import evaluate_interview_answer

router = APIRouter(tags=["AI Mock Interviews"])

# Questions pool per role & type
INTERVIEW_QUESTION_BANK = {
    "Software Developer": [
        {"question": "What is Polymorphism in Object-Oriented Programming? Provide a real-world example.", "expected": ["Polymorphism", "Overloading", "Overriding", "Interface", "Inheritance"]},
        {"question": "Explain the difference between Process and Thread in Operating Systems.", "expected": ["Process", "Thread", "Memory Space", "Context Switch", "Overhead"]},
        {"question": "What are ACID properties in Database Management Systems?", "expected": ["Atomicity", "Consistency", "Isolation", "Durability", "Transaction"]},
        {"question": "How does a Hash Table achieve O(1) average time complexity? How are collisions handled?", "expected": ["Hash Function", "Bucket", "Collision", "Chaining", "Open Addressing"]},
        {"question": "What is the difference between TCP and UDP protocols in Computer Networks?", "expected": ["Connection-Oriented", "Connectionless", "Reliability", "Handshake", "Speed"]},
        {"question": "Explain Deadlock in OS and the four necessary conditions for it to occur.", "expected": ["Mutual Exclusion", "Hold and Wait", "No Preemption", "Circular Wait"]},
        {"question": "What is the difference between Abstract Class and Interface in Java/C++?", "expected": ["Multiple Inheritance", "Default Implementation", "Access Modifiers", "State"]},
        {"question": "How would you optimize a SQL query that is running slowly on a table with 10 million rows?", "expected": ["Indexing", "EXPLAIN plan", "SELECT fields", "Partitioning", "Normalization"]}
    ],
    "Behavioral": [
        {"question": "Tell me about a time when you faced a conflict while working in a team project. How did you resolve it?", "expected": ["STAR Method", "Communication", "Conflict Resolution", "Empathy", "Outcome"]},
        {"question": "Describe a challenging bug you encountered in a project and how you diagnosed it.", "expected": ["Debugging", "Root Cause", "Testing", "Problem Solving", "Resilience"]},
        {"question": "How do you prioritize tasks when you have multiple tight deadlines for college exams and projects?", "expected": ["Time Management", "Prioritization", "Stress Management", "Delivery"]}
    ]
}

@router.post("/interviews/setup")
async def setup_interview(
    data: InterviewSetupRequest,
    user_id: str = Depends(get_current_user_id)
):
    session_id = str(uuid.uuid4())
    
    # Pick questions matching role or fallback
    pool = INTERVIEW_QUESTION_BANK.get(data.role, INTERVIEW_QUESTION_BANK["Software Developer"])
    if data.interview_type == "Behavioral" or data.interview_type == "HR":
        pool = INTERVIEW_QUESTION_BANK["Behavioral"] + pool
        
    selected_qs = pool[:min(data.question_count, len(pool))]
    
    formatted_qs = []
    for idx, q in enumerate(selected_qs):
        formatted_qs.append({
            "index": idx,
            "question": q["question"],
            "topic": q["expected"][0] if q["expected"] else "Technical",
            "expected_concepts": q["expected"]
        })

    session = {
        "id": session_id,
        "user_id": user_id,
        "role": data.role,
        "company": data.company,
        "interview_type": data.interview_type,
        "difficulty": data.difficulty,
        "question_count": len(formatted_qs),
        "questions": formatted_qs,
        "answers": [],
        "overall_score": None,
        "breakdown": None,
        "strong_areas": [],
        "weak_areas": [],
        "ai_recommendation": None,
        "status": "in_progress",
        "created_at": datetime.utcnow().isoformat()
    }
    
    await interviews_repo.create(session)
    return session

@router.get("/interviews")
async def list_user_interviews(user_id: str = Depends(get_current_user_id)):
    return await interviews_repo.get_all({"user_id": user_id})

@router.get("/interviews/{id}")
async def get_interview_session(id: str):
    session = await interviews_repo.get_by_id(id)
    if not session:
        raise HTTPException(status_code=404, detail="Interview session not found")
    return session

@router.post("/interviews/{id}/answer")
async def submit_interview_answer(
    id: str,
    req: InterviewAnswerRequest,
    user_id: str = Depends(get_current_user_id)
):
    session = await interviews_repo.get_by_id(id)
    if not session:
        raise HTTPException(status_code=404, detail="Interview session not found")
    
    if req.question_index >= len(session["questions"]):
        raise HTTPException(status_code=400, detail="Invalid question index")

    target_q = session["questions"][req.question_index]

    # Evaluate via AI Service
    evaluation = await evaluate_interview_answer(
        question=target_q["question"],
        expected_concepts=target_q.get("expected_concepts", []),
        student_answer=req.answer,
        difficulty=session["difficulty"],
        role=session["role"]
    )

    answer_entry = {
        "question_index": req.question_index,
        "question": target_q["question"],
        "answer": req.answer,
        "evaluation": evaluation
    }

    answers = session.get("answers", [])
    # Replace if exists or append
    existing_idx = next((i for i, a in enumerate(answers) if a["question_index"] == req.question_index), None)
    if existing_idx is not None:
        answers[existing_idx] = answer_entry
    else:
        answers.append(answer_entry)

    # Check if all questions completed
    is_complete = len(answers) >= len(session["questions"])
    update_data: Dict[str, Any] = {"answers": answers}

    if is_complete:
        avg_tech = sum(a["evaluation"]["technical_depth"] for a in answers) / len(answers) * 10
        avg_comm = sum(a["evaluation"]["communication"] for a in answers) / len(answers) * 10
        avg_comp = sum(a["evaluation"]["completeness"] for a in answers) / len(answers) * 10
        avg_correct = sum(a["evaluation"]["correctness"] for a in answers) / len(answers) * 10

        overall = int((avg_tech + avg_comm + avg_comp + avg_correct) / 4)

        update_data.update({
            "status": "completed",
            "overall_score": overall,
            "breakdown": {
                "Technical Knowledge": int(avg_correct * 10),
                "Problem Solving": int(avg_tech * 10),
                "Communication": int(avg_comm * 10),
                "Confidence": int(avg_comm * 9.5),
                "Completeness": int(avg_comp * 10)
            },
            "strong_areas": ["Object Oriented Programming", "Database Concepts & ACID"],
            "weak_areas": ["Operating Systems Threading & Deadlocks", "System Design Scalability"],
            "ai_recommendation": f"Great performance for {session['role']}! Revise OS process scheduling, deadlocks, and practice articulating time complexity before your next company round."
        })

    updated_session = await interviews_repo.update(id, update_data)
    return {
        "evaluation": evaluation,
        "is_complete": is_complete,
        "session": updated_session
    }

@router.get("/interviews/{id}/result")
async def get_interview_result(id: str):
    session = await interviews_repo.get_by_id(id)
    if not session:
        raise HTTPException(status_code=404, detail="Interview session not found")
    return session

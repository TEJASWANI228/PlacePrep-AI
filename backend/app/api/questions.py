from fastapi import APIRouter, HTTPException, Query, Depends
from typing import List, Optional, Dict, Any
from app.auth.jwt_handler import get_current_user_id
from app.database.repositories import questions_repo, submissions_repo
from app.services.code_execution_service import execute_student_code
from app.services.ai_service import explain_dsa_problem, generate_hint
from app.models.schemas import CodeSubmission, AIExplainRequest, AIHintRequest

router = APIRouter(tags=["DSA Practice"])

@router.get("/questions")
async def get_questions(
    topic: Optional[str] = None,
    difficulty: Optional[str] = None,
    company: Optional[str] = None,
    search: Optional[str] = None,
    user_id: str = Depends(get_current_user_id)
) -> List[Dict[str, Any]]:
    all_q = await questions_repo.get_all()
    user_submissions = await submissions_repo.get_all({"user_id": user_id})
    solved_set = set([s["question_id"] for s in user_submissions if s.get("status") == "Accepted"])

    results = []
    for q in all_q:
        if topic and topic.lower() != "all" and q.get("topic", "").lower() != topic.lower():
            continue
        if difficulty and difficulty.lower() != "all" and q.get("difficulty", "").lower() != difficulty.lower():
            continue
        if company and company.lower() != "all" and company not in q.get("companies", []):
            continue
        if search and search.lower() not in q.get("title", "").lower() and search.lower() not in q.get("description", "").lower():
            continue
        
        q_copy = q.copy()
        q_copy["is_solved"] = q["id"] in solved_set
        results.append(q_copy)

    return results

@router.get("/questions/{id}")
async def get_question_detail(id: str, user_id: str = Depends(get_current_user_id)):
    q = await questions_repo.get_by_id(id)
    if not q:
        raise HTTPException(status_code=404, detail="DSA Question not found")
    
    # Attach submission status
    subs = await submissions_repo.get_all({"question_id": id, "user_id": user_id})
    q_copy = q.copy()
    q_copy["is_solved"] = any(s.get("status") == "Accepted" for s in subs)
    q_copy["user_last_submission"] = subs[-1] if subs else None
    return q_copy

@router.post("/questions/{id}/submit")
async def submit_question_solution(
    id: str,
    submission: CodeSubmission,
    user_id: str = Depends(get_current_user_id)
):
    q = await questions_repo.get_by_id(id)
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")
    
    exec_result = await execute_student_code(
        language=submission.language,
        code=submission.code,
        problem_id=id
    )

    sub_record = {
        "question_id": id,
        "user_id": user_id,
        "language": submission.language,
        "code": submission.code,
        "status": exec_result["status"],
        "runtime_ms": exec_result["runtime_ms"],
        "memory_mb": exec_result["memory_mb"],
        "output": exec_result["output"]
    }
    
    saved_sub = await submissions_repo.create(sub_record)

    # Update question submission metrics
    await questions_repo.update(id, {
        "total_submissions": q.get("total_submissions", 0) + 1,
        "accepted_submissions": q.get("accepted_submissions", 0) + (1 if exec_result["status"] == "Accepted" else 0)
    })

    return saved_sub

@router.post("/questions/{id}/explain")
async def ai_explain_question(
    id: str,
    req: Optional[AIExplainRequest] = None
):
    q = await questions_repo.get_by_id(id)
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")
    
    explanation = await explain_dsa_problem(
        title=q["title"],
        description=q["description"],
        code=req.code if req else None
    )
    return explanation

@router.post("/questions/{id}/hint")
async def ai_get_hint(
    id: str,
    req: AIHintRequest
):
    q = await questions_repo.get_by_id(id)
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")
    
    hint_data = await generate_hint(
        title=q["title"],
        description=q["description"],
        hint_level=req.hint_level
    )
    return hint_data

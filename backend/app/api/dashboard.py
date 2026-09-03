from fastapi import APIRouter, Depends
from typing import Dict, Any
from app.auth.jwt_handler import get_current_user_id
from app.database.repositories import users_repo, questions_repo, submissions_repo, interviews_repo
from app.services.recommendation_service import calculate_readiness_score, generate_user_recommendations

router = APIRouter(tags=["Main Dashboard"])

@router.get("/dashboard")
async def get_dashboard_summary(user_id: str = Depends(get_current_user_id)) -> Dict[str, Any]:
    user = await users_repo.get_by_id(user_id)
    if not user:
        user = {
            "full_name": "Tejaswani Patil",
            "self_assessment": {"DSA": 4, "DBMS": 3, "Operating Systems": 3, "Communication": 4},
            "target_role": "Software Developer",
            "target_companies": ["Google", "Amazon", "Microsoft"]
        }

    # Fetch stats
    submissions = await submissions_repo.get_all({"user_id": user_id})
    solved_q_ids = list(set([s["question_id"] for s in submissions if s.get("status") == "Accepted"]))
    
    interviews = await interviews_repo.get_all({"user_id": user_id, "status": "completed"})
    avg_interview = (sum([i.get("overall_score", 70) for i in interviews]) / len(interviews)) if interviews else 7.5

    all_q_count = await questions_repo.count()
    
    readiness = calculate_readiness_score(
        self_assessment=user.get("self_assessment", {}),
        dsa_solved_count=len(solved_q_ids),
        dsa_total_count=all_q_count or 50,
        avg_interview_score=avg_interview
    )

    recommendations = await generate_user_recommendations(user, solved_q_ids)

    todays_plan = [
        {"id": 1, "task": "Solve 2 DSA problems in Dynamic Programming", "completed": False, "category": "DSA"},
        {"id": 2, "task": "Revise DBMS Indexing & ACID properties", "completed": False, "category": "Core CS"},
        {"id": 3, "task": "Take 1 AI Mock Interview (Amazon Technical)", "completed": False, "category": "Interview"},
        {"id": 4, "task": "Apply to 2 software engineering internships", "completed": True, "category": "Opportunity"}
    ]

    recent_activity = [
        {"type": "dsa", "title": "Solved 'Two Sum'", "timestamp": "2 hours ago", "status": "Accepted", "score": "O(N) Time"},
        {"type": "interview", "title": "Mock Technical Interview (Google)", "timestamp": "Yesterday", "status": "Score 82/100", "score": "82%"},
        {"type": "dsa", "title": "Solved 'Valid Parentheses'", "timestamp": "2 days ago", "status": "Accepted", "score": "O(N) Time"}
    ]

    progress_over_time = [
        {"week": "Week 1", "dsa_score": 45, "interview_score": 50, "overall_readiness": 52},
        {"week": "Week 2", "dsa_score": 58, "interview_score": 62, "overall_readiness": 61},
        {"week": "Week 3", "dsa_score": 70, "interview_score": 74, "overall_readiness": 72},
        {"week": "Week 4", "dsa_score": 82, "interview_score": 78, "overall_readiness": readiness["overall_score"]}
    ]

    return {
        "welcome_name": user.get("full_name", "Student").split()[0],
        "full_name": user.get("full_name", "Student"),
        "target_role": user.get("target_role", "Software Developer"),
        "readiness_score": readiness["overall_score"],
        "readiness_breakdown": readiness["breakdown"],
        "todays_plan": todays_plan,
        "weak_areas": recommendations["weak_topics_to_revise"],
        "recommended_for_you": recommendations,
        "recent_activity": recent_activity,
        "progress_over_time": progress_over_time
    }

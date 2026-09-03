from fastapi import APIRouter, Depends
from typing import Dict, Any
from app.auth.jwt_handler import get_current_user_id
from app.database.repositories import users_repo, submissions_repo
from app.services.recommendation_service import generate_user_recommendations

router = APIRouter(tags=["Recommendations"])

@router.get("/recommendations")
async def get_personalized_recommendations(user_id: str = Depends(get_current_user_id)) -> Dict[str, Any]:
    user = await users_repo.get_by_id(user_id)
    if not user:
        user = {
            "target_role": "Software Developer",
            "target_companies": ["Google", "Amazon", "Microsoft"],
            "skills": ["C++", "Python", "SQL"],
            "self_assessment": {"DSA": 3, "DBMS": 3, "Operating Systems": 3}
        }
    
    subs = await submissions_repo.get_all({"user_id": user_id, "status": "Accepted"})
    solved_ids = [s["question_id"] for s in subs]
    
    rec_data = await generate_user_recommendations(user, solved_ids)
    return rec_data

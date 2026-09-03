from fastapi import APIRouter, HTTPException, Query
from typing import List, Dict, Any, Optional
from app.database.repositories import experiences_repo
from app.services.ai_service import summarize_interview_experiences

router = APIRouter(tags=["Interview Experiences"])

@router.get("/experiences")
async def get_experiences(
    company: Optional[str] = None,
    role: Optional[str] = None,
    difficulty: Optional[str] = None
) -> List[Dict[str, Any]]:
    all_exp = await experiences_repo.get_all()
    results = []
    for exp in all_exp:
        if company and company.lower() != "all" and company.lower() not in exp.get("company", "").lower():
            continue
        if role and role.lower() != "all" and role.lower() not in exp.get("role", "").lower():
            continue
        if difficulty and difficulty.lower() != "all" and difficulty.lower() != exp.get("difficulty", "").lower():
            continue
        results.append(exp)
    return results

@router.get("/experiences/{id}")
async def get_experience_detail(id: str):
    exp = await experiences_repo.get_by_id(id)
    if not exp:
        raise HTTPException(status_code=404, detail="Interview experience not found")
    return exp

@router.post("/experiences/summarize")
async def ai_summarize_company_experiences(company: str = Query("Amazon")):
    all_exp = await experiences_repo.get_all()
    comp_exp = [e for e in all_exp if company.lower() in e.get("company", "").lower()]
    if not comp_exp:
        comp_exp = all_exp
    
    summary = await summarize_interview_experiences(company, comp_exp)
    return summary

from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from app.database.repositories import companies_repo, questions_repo, experiences_repo

router = APIRouter(tags=["Companies"])

@router.get("/companies")
async def get_companies() -> List[Dict[str, Any]]:
    return await companies_repo.get_all()

@router.get("/companies/{id}")
async def get_company_detail(id: str):
    company = await companies_repo.get_by_id(id)
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    
    comp_name = company["name"]
    
    # Fetch questions related to this company
    all_questions = await questions_repo.get_all()
    company_questions = [q for q in all_questions if comp_name in q.get("companies", [])]
    
    # Fetch interview experiences for this company
    all_exp = await experiences_repo.get_all()
    company_experiences = [e for e in all_exp if comp_name.lower() in e.get("company", "").lower()]

    comp_copy = company.copy()
    comp_copy["questions"] = company_questions
    comp_copy["experiences"] = company_experiences
    
    return comp_copy

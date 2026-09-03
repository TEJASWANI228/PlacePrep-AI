from fastapi import APIRouter, Query, Depends
from typing import List, Dict, Any, Optional
from app.auth.jwt_handler import get_current_user_id
from app.database.repositories import jobs_repo, internships_repo, hackathons_repo, users_repo

router = APIRouter(tags=["Opportunities Portal"])

@router.get("/jobs")
async def get_jobs(
    role: Optional[str] = None,
    location: Optional[str] = None,
    job_type: Optional[str] = None,
    company: Optional[str] = None,
    user_id: str = Depends(get_current_user_id)
) -> List[Dict[str, Any]]:
    user = await users_repo.get_by_id(user_id)
    user_skills = set(user.get("skills", []) if user else [])
    
    all_jobs = await jobs_repo.get_all()
    results = []
    for job in all_jobs:
        if role and role.lower() != "all" and role.lower() not in job.get("title", "").lower():
            continue
        if location and location.lower() != "all" and location.lower() not in job.get("location", "").lower():
            continue
        if company and company.lower() != "all" and company.lower() not in job.get("company", "").lower():
            continue
        
        job_copy = job.copy()
        # Mark as recommended if skills overlap
        job_copy["recommended"] = any(s in user_skills for s in job.get("skills_required", []))
        results.append(job_copy)
        
    return results

@router.get("/internships")
async def get_internships(
    mode: Optional[str] = None,
    company: Optional[str] = None,
    user_id: str = Depends(get_current_user_id)
) -> List[Dict[str, Any]]:
    user = await users_repo.get_by_id(user_id)
    user_skills = set(user.get("skills", []) if user else [])
    
    all_internships = await internships_repo.get_all()
    results = []
    for intern in all_internships:
        if mode and mode.lower() != "all" and mode.lower() not in intern.get("mode", "").lower():
            continue
        if company and company.lower() != "all" and company.lower() not in intern.get("company", "").lower():
            continue
        
        ic = intern.copy()
        ic["recommended"] = any(s in user_skills for s in intern.get("skills_required", []))
        results.append(ic)
    return results

@router.get("/hackathons")
async def get_hackathons(
    mode: Optional[str] = None,
    theme: Optional[str] = None
) -> List[Dict[str, Any]]:
    all_hacks = await hackathons_repo.get_all()
    results = []
    for hack in all_hacks:
        if mode and mode.lower() != "all" and mode.lower() not in hack.get("mode", "").lower():
            continue
        if theme and theme.lower() != "all" and theme.lower() not in hack.get("theme", "").lower():
            continue
        results.append(hack)
    return results

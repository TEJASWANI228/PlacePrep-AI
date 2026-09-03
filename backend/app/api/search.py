from fastapi import APIRouter, Query
from typing import Dict, Any, List
from app.database.repositories import questions_repo, companies_repo, jobs_repo, internships_repo, hackathons_repo, experiences_repo

router = APIRouter(tags=["Global Search"])

@router.get("/search")
async def global_search(q: str = Query("", min_length=1)) -> Dict[str, Any]:
    query = q.lower().strip()
    if not query:
        return {"questions": [], "companies": [], "jobs": [], "internships": [], "hackathons": [], "experiences": []}

    all_q = await questions_repo.get_all()
    all_comp = await companies_repo.get_all()
    all_jobs = await jobs_repo.get_all()
    all_intern = await internships_repo.get_all()
    all_hacks = await hackathons_repo.get_all()
    all_exp = await experiences_repo.get_all()

    matched_questions = [x for x in all_q if query in x.get("title", "").lower() or query in x.get("topic", "").lower()]
    matched_companies = [x for x in all_comp if query in x.get("name", "").lower() or query in x.get("overview", "").lower()]
    matched_jobs = [x for x in all_jobs if query in x.get("title", "").lower() or query in x.get("company", "").lower()]
    matched_intern = [x for x in all_intern if query in x.get("title", "").lower() or query in x.get("company", "").lower()]
    matched_hacks = [x for x in all_hacks if query in x.get("name", "").lower() or query in x.get("organizer", "").lower()]
    matched_exp = [x for x in all_exp if query in x.get("company", "").lower() or query in x.get("role", "").lower()]

    return {
        "query": q,
        "questions": matched_questions[:6],
        "companies": matched_companies[:6],
        "jobs": matched_jobs[:6],
        "internships": matched_intern[:6],
        "hackathons": matched_hacks[:6],
        "experiences": matched_exp[:6]
    }

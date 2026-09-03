from typing import Dict, Any, List
from app.database.repositories import questions_repo, jobs_repo, internships_repo, hackathons_repo

def calculate_readiness_score(
    self_assessment: Dict[str, int],
    dsa_solved_count: int,
    dsa_total_count: int,
    avg_interview_score: float
) -> Dict[str, Any]:
    """
    Calculates transparent placement readiness score based on actual user activity and self-assessments.
    Formula: DSA (30%), Core CS (20%), Interview (25%), Programming (15%), Communication (10%)
    """
    # 1. DSA Score (0-100)
    dsa_self = self_assessment.get("DSA", 3) * 20 # convert 1-5 to 0-100
    dsa_activity = min(100, int((dsa_solved_count / max(1, dsa_total_count)) * 200)) if dsa_total_count > 0 else 50
    dsa_score = int(0.5 * dsa_self + 0.5 * dsa_activity)

    # 2. Core CS (0-100)
    dbms = self_assessment.get("DBMS", 3) * 20
    os_rating = self_assessment.get("Operating Systems", 3) * 20
    cn = self_assessment.get("Computer Networks", 3) * 20
    core_cs_score = int((dbms + os_rating + cn) / 3)

    # 3. Interview Score (0-100)
    if avg_interview_score > 0:
        interview_score = int(avg_interview_score * 10)
    else:
        comm_self = self_assessment.get("Communication", 3) * 20
        tech_self = self_assessment.get("Technical Communication", 3) * 20
        interview_score = int((comm_self + tech_self) / 2)

    # 4. Programming (0-100)
    prog_self = self_assessment.get("Programming", 3) * 20
    oop_self = self_assessment.get("OOP", 3) * 20
    programming_score = int((prog_self + oop_self) / 2)

    # 5. Communication (0-100)
    comm_score = int(self_assessment.get("Communication", 3) * 20)

    # Weighted Overall Score
    overall_score = int(
        (dsa_score * 0.30) +
        (core_cs_score * 0.20) +
        (interview_score * 0.25) +
        (programming_score * 0.15) +
        (comm_score * 0.10)
    )

    return {
        "overall_score": max(30, min(98, overall_score)),
        "breakdown": {
            "DSA": dsa_score,
            "Core CS": core_cs_score,
            "Interview": interview_score,
            "Programming": programming_score,
            "Communication": comm_score
        }
    }

async def generate_user_recommendations(
    user_profile: Dict[str, Any],
    dsa_solved_ids: List[str] = None
) -> Dict[str, Any]:
    dsa_solved_ids = dsa_solved_ids or []
    target_role = user_profile.get("target_role", "Software Developer")
    target_companies = user_profile.get("target_companies", ["Google", "Amazon", "Microsoft"])
    user_skills = set(user_profile.get("skills", ["Python", "C++", "Java"]))
    self_assess = user_profile.get("self_assessment", {})

    # Determine weak topics from self-assessment ratings < 3 or low activity
    weak_topics = []
    for topic, rating in self_assess.items():
        if rating <= 3:
            weak_topics.append(topic)
    if not weak_topics:
        weak_topics = ["Dynamic Programming", "Trees & Graphs", "System Design"]

    # Fetch DSA Recommendations matching weak topics or target companies
    all_questions = await questions_repo.get_all()
    unsolved = [q for q in all_questions if q["id"] not in dsa_solved_ids]
    
    recommended_dsa = []
    for q in unsolved:
        if q.get("topic") in weak_topics or any(c in target_companies for c in q.get("companies", [])):
            recommended_dsa.append(q)
        if len(recommended_dsa) >= 6:
            break
    
    if len(recommended_dsa) < 4:
        recommended_dsa = unsolved[:6]

    # Fetch Jobs, Internships, Hackathons
    all_jobs = await jobs_repo.get_all()
    all_internships = await internships_repo.get_all()
    all_hackathons = await hackathons_repo.get_all()

    # Filter opportunities by matching skills/companies
    rec_jobs = [j for j in all_jobs if any(s in user_skills for s in j.get("skills_required", [])) or j.get("company") in target_companies][:4]
    if not rec_jobs:
        rec_jobs = all_jobs[:4]

    rec_internships = [i for i in all_internships if any(s in user_skills for s in i.get("skills_required", [])) or i.get("company") in target_companies][:4]
    if not rec_internships:
        rec_internships = all_internships[:4]

    action_items = [
        f"Solve 2 Medium problems on '{weak_topics[0]}'",
        f"Take a 15-minute Mock Technical Interview for {target_companies[0] if target_companies else 'General Tech'}",
        f"Revise Core CS concepts in {weak_topics[1] if len(weak_topics)>1 else 'DBMS & OS'}",
        f"Apply to matching {target_role} internship opportunities"
    ]

    return {
        "dsa_questions": recommended_dsa,
        "weak_topics_to_revise": weak_topics[:3],
        "action_items": action_items,
        "recommended_jobs": rec_jobs,
        "recommended_internships": rec_internships,
        "recommended_hackathons": all_hackathons[:3]
    }

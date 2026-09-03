from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime

# --- Auth & User ---
class UserRegister(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    college: str
    branch: str
    graduation_year: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: Dict[str, Any]

class ProfileUpdate(BaseModel):
    year: Optional[str] = None
    skills: Optional[List[str]] = None
    target_role: Optional[str] = None
    target_companies: Optional[List[str]] = None
    self_assessment: Optional[Dict[str, int]] = None  # e.g., {"DSA": 4, "DBMS": 3}
    bio: Optional[str] = None
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None

class UserProfile(BaseModel):
    id: str
    full_name: str
    email: str
    college: str
    branch: str
    graduation_year: str
    year: str = "3rd Year"
    skills: List[str] = []
    target_role: str = "Software Developer"
    target_companies: List[str] = []
    self_assessment: Dict[str, int] = {}
    readiness_score: int = 70
    created_at: datetime = Field(default_factory=datetime.utcnow)

# --- DSA Question & Submission ---
class DSAQuestion(BaseModel):
    id: str
    title: str
    difficulty: str  # Easy, Medium, Hard
    topic: str       # Arrays, Strings, Trees, Dynamic Programming, etc.
    companies: List[str]
    description: str
    input_format: str
    output_format: str
    constraints: str
    examples: List[Dict[str, str]]
    initial_code: Dict[str, str] # {"python": "...", "javascript": "...", "cpp": "...", "java": "..."}
    hints: List[str]
    solution_approach: str
    time_complexity: str
    space_complexity: str
    estimated_time_mins: int = 25
    total_submissions: int = 0
    accepted_submissions: int = 0

class CodeSubmission(BaseModel):
    question_id: str
    language: str # python, javascript, cpp, java
    code: str

class SubmissionResult(BaseModel):
    id: str
    question_id: str
    user_id: str
    language: str
    code: str
    status: str # Accepted, Wrong Answer, Compilation Error, Runtime Error
    runtime_ms: int
    memory_mb: float
    output: str
    submitted_at: datetime = Field(default_factory=datetime.utcnow)

# --- AI Feature Schemas ---
class AIExplainRequest(BaseModel):
    question_id: str
    code: Optional[str] = None

class AIHintRequest(BaseModel):
    question_id: str
    hint_level: int = 1

# --- Interview ---
class InterviewSetupRequest(BaseModel):
    role: str
    company: str
    interview_type: str # Technical, HR, Behavioral, Mixed
    difficulty: str     # Easy, Medium, Hard
    question_count: int = 5

class InterviewAnswerRequest(BaseModel):
    interview_id: str
    question_index: int
    answer: str

class InterviewEvaluation(BaseModel):
    score: int          # /10
    correctness: int    # /10
    technical_depth: int # /10
    communication: int  # /10
    completeness: int   # /10
    strengths: List[str]
    weaknesses: List[str]
    suggestions: List[str]
    ideal_answer: str
    follow_up_question: Optional[str] = None

class InterviewSession(BaseModel):
    id: str
    user_id: str
    role: str
    company: str
    interview_type: str
    difficulty: str
    question_count: int
    questions: List[Dict[str, Any]]  # List of {"index": 0, "question": "...", "topic": "..."}
    answers: List[Dict[str, Any]]    # List of {"index": 0, "answer": "...", "evaluation": {...}}
    overall_score: Optional[int] = None
    breakdown: Optional[Dict[str, int]] = None
    strong_areas: List[str] = []
    weak_areas: List[str] = []
    ai_recommendation: Optional[str] = None
    status: str = "in_progress"     # in_progress, completed
    created_at: datetime = Field(default_factory=datetime.utcnow)

# --- Company ---
class Company(BaseModel):
    id: str
    name: str
    logo_url: str
    difficulty: str
    readiness_breakdown: Dict[str, int] # {"DSA": 80, "Core CS": 70, "Interview": 60}
    frequent_topics: List[str]
    overview: str
    hiring_process: List[str]
    preparation_tips: List[str]

# --- Interview Experience ---
class InterviewExperience(BaseModel):
    id: str
    company: str
    role: str
    graduation_year: str
    difficulty: str
    candidate_name: str
    rounds: List[Dict[str, Any]] # [{"round_name": "OA", "details": "..."}, ...]
    tips: List[str]
    topics_asked: List[str]
    verdict: str  # Selected, Rejected
    created_at: datetime = Field(default_factory=datetime.utcnow)

# --- Opportunities ---
class JobOpportunity(BaseModel):
    id: str
    title: str
    company: str
    location: str
    job_type: str # Full-time, Remote, Hybrid
    experience_level: str
    skills_required: List[str]
    salary_range: Optional[str] = None
    posted_date: str
    deadline: str
    apply_url: str
    description: str
    recommended: bool = False

class InternshipOpportunity(BaseModel):
    id: str
    title: str
    company: str
    location: str
    mode: str # Remote, On-site, Hybrid
    duration: str
    stipend: str
    skills_required: List[str]
    deadline: str
    apply_url: str
    description: str
    recommended: bool = False

class Hackathon(BaseModel):
    id: str
    name: str
    organizer: str
    theme: str
    mode: str # Online, Offline, Hybrid
    team_size: str
    registration_deadline: str
    event_date: str
    prize_pool: str
    skills_focused: List[str]
    link: str

# --- Progress & Recommendations ---
class UserProgress(BaseModel):
    user_id: str
    readiness_score: int
    score_breakdown: Dict[str, int] # DSA 30%, Core CS 20%, Interview 25%, Programming 15%, Comm 10%
    total_dsa_solved: int
    dsa_accuracy: float
    total_interviews_completed: int
    avg_interview_score: float
    weak_topics: List[str]
    strong_topics: List[str]
    daily_streak: int = 3
    activity_history: List[Dict[str, Any]] = []

class Recommendation(BaseModel):
    dsa_questions: List[Dict[str, Any]]
    weak_topics_to_revise: List[str]
    action_items: List[str]
    recommended_jobs: List[JobOpportunity]
    recommended_internships: List[InternshipOpportunity]
    recommended_hackathons: List[Hackathon]

# --- Bookmarks & Notifications ---
class Bookmark(BaseModel):
    id: str
    user_id: str
    item_type: str # dsa_question, job, internship, hackathon, experience
    item_id: str
    item_title: str
    item_subtitle: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Notification(BaseModel):
    id: str
    user_id: str
    title: str
    message: str
    type: str # opportunity, interview, dsa, reminder
    is_read: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

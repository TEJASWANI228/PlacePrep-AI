from fastapi import APIRouter, HTTPException, status, Depends
from app.models.schemas import UserRegister, UserLogin, TokenResponse, ProfileUpdate, UserProfile
from app.auth.jwt_handler import hash_password, verify_password, create_access_token, get_current_user_id
from app.database.repositories import users_repo
import uuid

router = APIRouter(tags=["Authentication & User Profile"])

@router.post("/auth/register", response_model=TokenResponse)
async def register_user(data: UserRegister):
    existing = await users_repo.get_one_by_filter({"email": data.email.lower()})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )
    
    user_id = str(uuid.uuid4())
    user_data = {
        "id": user_id,
        "full_name": data.full_name,
        "email": data.email.lower(),
        "password": hash_password(data.password),
        "college": data.college,
        "branch": data.branch,
        "graduation_year": data.graduation_year,
        "year": "3rd Year",
        "skills": ["C++", "Java", "Python", "JavaScript", "SQL"],
        "target_role": "Software Developer",
        "target_companies": ["Google", "Amazon", "Microsoft"],
        "self_assessment": {
            "DSA": 3,
            "Programming": 4,
            "DBMS": 3,
            "Operating Systems": 3,
            "Computer Networks": 3,
            "OOP": 4,
            "Aptitude": 3,
            "Communication": 4
        },
        "readiness_score": 75
    }
    
    await users_repo.create(user_data)
    
    token = create_access_token({"sub": user_id, "email": data.email})
    safe_user = {k: v for k, v in user_data.items() if k != "password"}
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": safe_user
    }

@router.post("/auth/login", response_model=TokenResponse)
async def login_user(data: UserLogin):
    user = await users_repo.get_one_by_filter({"email": data.email.lower()})
    if not user or not verify_password(data.password, user.get("password", "")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    token = create_access_token({"sub": user["id"], "email": user["email"]})
    safe_user = {k: v for k, v in user.items() if k != "password"}
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": safe_user
    }

@router.get("/users/me")
async def get_current_user_profile(user_id: str = Depends(get_current_user_id)):
    user = await users_repo.get_by_id(user_id)
    if not user:
        # Create default demo student if requested
        demo_user = {
            "id": "demo_student_id",
            "full_name": "Tejaswani Patil",
            "email": "tejaswani@placeprep.ai",
            "college": "National Institute of Technology",
            "branch": "Computer Science & Engineering",
            "graduation_year": "2026",
            "year": "3rd Year",
            "skills": ["C++", "Python", "React", "SQL", "DBMS"],
            "target_role": "Software Developer",
            "target_companies": ["Google", "Microsoft", "Amazon", "Adobe"],
            "self_assessment": {
                "DSA": 4, "Programming": 4, "DBMS": 3, "Operating Systems": 3,
                "Computer Networks": 3, "OOP": 4, "Aptitude": 4, "Communication": 4
            },
            "readiness_score": 78
        }
        await users_repo.create(demo_user)
        return demo_user
    
    return {k: v for k, v in user.items() if k != "password"}

@router.put("/users/profile")
async def update_profile(data: ProfileUpdate, user_id: str = Depends(get_current_user_id)):
    update_dict = {k: v for k, v in data.model_dump().items() if v is not None}
    updated_user = await users_repo.update(user_id, update_dict)
    if not updated_user:
        raise HTTPException(status_code=404, detail="User not found")
    return {k: v for k, v in updated_user.items() if k != "password"}

@router.post("/users/onboarding")
async def complete_onboarding(data: Dict[str, Any], user_id: str = Depends(get_current_user_id)):
    """
    Saves onboarding selections (year, skills, target_role, target_companies, self_assessment).
    """
    updated_user = await users_repo.update(user_id, data)
    return {"message": "Onboarding completed successfully", "user": updated_user}

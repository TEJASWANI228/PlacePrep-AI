from fastapi import APIRouter, Depends
from typing import List, Dict, Any
from app.auth.jwt_handler import get_current_user_id
from app.database.repositories import notifications_repo

router = APIRouter(tags=["Notifications"])

@router.get("/notifications")
async def get_notifications(user_id: str = Depends(get_current_user_id)) -> List[Dict[str, Any]]:
    nots = await notifications_repo.get_all({"user_id": user_id})
    if not nots:
        # Default initial notifications
        default_nots = [
            {"id": "not-1", "user_id": user_id, "title": "🎯 New Internship Alert", "message": "Google summer 2027 SDE internship applications are now open!", "type": "opportunity", "is_read": False, "created_at": "Today"},
            {"id": "not-2", "user_id": user_id, "title": "⏰ Hackathon Deadline Approaching", "message": "Infosys HackWithInfy registration closes in 5 days.", "type": "reminder", "is_read": False, "created_at": "Yesterday"},
            {"id": "not-3", "user_id": user_id, "title": "⚡ Daily Preparation Plan Ready", "message": "Your custom AI daily goal: Solve 2 DP problems & take 1 Mock Interview.", "type": "dsa", "is_read": True, "created_at": "2 days ago"}
        ]
        for n in default_nots:
            await notifications_repo.create(n)
        return default_nots
    return nots

@router.put("/notifications/{id}/read")
async def mark_notification_read(id: str, user_id: str = Depends(get_current_user_id)):
    await notifications_repo.update(id, {"is_read": True})
    return {"message": "Marked as read"}

from fastapi import APIRouter, HTTPException, Depends
from typing import List, Dict, Any
from app.auth.jwt_handler import get_current_user_id
from app.database.repositories import bookmarks_repo

router = APIRouter(tags=["Bookmarks & Saved Items"])

@router.get("/bookmarks")
async def get_user_bookmarks(user_id: str = Depends(get_current_user_id)) -> List[Dict[str, Any]]:
    return await bookmarks_repo.get_all({"user_id": user_id})

@router.post("/bookmarks")
async def add_bookmark(data: Dict[str, Any], user_id: str = Depends(get_current_user_id)):
    data["user_id"] = user_id
    existing = await bookmarks_repo.get_one_by_filter({"user_id": user_id, "item_id": data.get("item_id")})
    if existing:
        return existing
    return await bookmarks_repo.create(data)

@router.delete("/bookmarks/{id}")
async def remove_bookmark(id: str, user_id: str = Depends(get_current_user_id)):
    await bookmarks_repo.delete(id)
    return {"message": "Bookmark removed"}

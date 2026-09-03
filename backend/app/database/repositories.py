from typing import Dict, Any, List, Optional
import uuid
from datetime import datetime
from app.database.db import use_mongo, get_db

# Memory Store for fast fallback and demo mode
_memory_store: Dict[str, Dict[str, Any]] = {
    "users": {},
    "dsa_questions": {},
    "submissions": {},
    "companies": {},
    "interview_sessions": {},
    "interview_experiences": {},
    "jobs": {},
    "internships": {},
    "hackathons": {},
    "learning_resources": {},
    "bookmarks": {},
    "notifications": {}
}

class BaseRepository:
    def __init__(self, collection_name: str):
        self.collection_name = collection_name

    async def get_all(self, filter_dict: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        if use_mongo and get_db() is not None:
            cursor = get_db()[self.collection_name].find(filter_dict or {})
            results = []
            async for doc in cursor:
                doc["id"] = str(doc.get("_id", doc.get("id")))
                results.append(doc)
            return results
        
        # Memory fallback
        items = list(_memory_store[self.collection_name].values())
        if not filter_dict:
            return items
        
        filtered = []
        for item in items:
            match = True
            for k, v in filter_dict.items():
                if isinstance(v, list):
                    if item.get(k) not in v:
                        match = False
                elif item.get(k) != v:
                    match = False
            if match:
                filtered.append(item)
        return filtered

    async def get_by_id(self, item_id: str) -> Optional[Dict[str, Any]]:
        if use_mongo and get_db() is not None:
            doc = await get_db()[self.collection_name].find_one({"$or": [{"_id": item_id}, {"id": item_id}]})
            if doc:
                doc["id"] = str(doc.get("_id", doc.get("id")))
            return doc
        return _memory_store[self.collection_name].get(item_id)

    async def get_one_by_filter(self, filter_dict: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        items = await self.get_all(filter_dict)
        return items[0] if items else None

    async def create(self, data: Dict[str, Any]) -> Dict[str, Any]:
        item_id = data.get("id") or str(uuid.uuid4())
        data["id"] = item_id
        if "created_at" not in data:
            data["created_at"] = datetime.utcnow().isoformat()
            
        if use_mongo and get_db() is not None:
            mongo_data = data.copy()
            mongo_data["_id"] = item_id
            await get_db()[self.collection_name].insert_one(mongo_data)
        
        # Always mirror in memory for fast lookup
        _memory_store[self.collection_name][item_id] = data
        return data

    async def update(self, item_id: str, update_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        existing = await self.get_by_id(item_id)
        if not existing:
            return None
        
        existing.update(update_data)
        existing["updated_at"] = datetime.utcnow().isoformat()

        if use_mongo and get_db() is not None:
            await get_db()[self.collection_name].update_one({"_id": item_id}, {"$set": update_data})
        
        _memory_store[self.collection_name][item_id] = existing
        return existing

    async def delete(self, item_id: str) -> bool:
        if use_mongo and get_db() is not None:
            res = await get_db()[self.collection_name].delete_one({"_id": item_id})
        _memory_store[self.collection_name].pop(item_id, None)
        return True

    async def count(self, filter_dict: Optional[Dict[str, Any]] = None) -> int:
        items = await self.get_all(filter_dict)
        return len(items)

# Repository Instances
users_repo = BaseRepository("users")
questions_repo = BaseRepository("dsa_questions")
submissions_repo = BaseRepository("submissions")
companies_repo = BaseRepository("companies")
interviews_repo = BaseRepository("interview_sessions")
experiences_repo = BaseRepository("interview_experiences")
jobs_repo = BaseRepository("jobs")
internships_repo = BaseRepository("internships")
hackathons_repo = BaseRepository("hackathons")
resources_repo = BaseRepository("learning_resources")
bookmarks_repo = BaseRepository("bookmarks")
notifications_repo = BaseRepository("notifications")

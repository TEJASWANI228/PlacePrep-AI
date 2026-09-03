import os
import logging
from typing import Dict, Any, List, Optional
import motor.motor_asyncio

logger = logging.getLogger("placeprep.db")

MONGODB_URI = os.getenv("MONGODB_URI", "")
DB_NAME = "placeprep_db"

client: Optional[motor.motor_asyncio.AsyncIOMotorClient] = None
db: Optional[motor.motor_asyncio.AsyncIOMotorDatabase] = None
use_mongo: bool = False

async def init_db():
    global client, db, use_mongo
    if MONGODB_URI:
        try:
            client = motor.motor_asyncio.AsyncIOMotorClient(MONGODB_URI, serverSelectionTimeoutMS=2000)
            # Check connection
            await client.admin.command('ping')
            db = client[DB_NAME]
            use_mongo = True
            logger.info("Successfully connected to MongoDB!")
            return
        except Exception as e:
            logger.warning(f"MongoDB connection failed: {e}. Falling back to in-memory repository.")
            use_mongo = False
    else:
        logger.info("No MONGODB_URI provided. Using high-performance in-memory fallback database.")
        use_mongo = False

def get_db():
    return db

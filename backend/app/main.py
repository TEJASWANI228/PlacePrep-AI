import os
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.db import init_db
from app.database.repositories import (
    companies_repo, questions_repo, experiences_repo,
    jobs_repo, internships_repo, hackathons_repo, resources_repo
)
from app.seed.seed_data import (
    get_seed_companies, get_seed_dsa_questions, get_seed_experiences,
    get_seed_jobs, get_seed_internships, get_seed_hackathons, get_seed_resources
)

# API Routers
from app.api.auth import router as auth_router
from app.api.dashboard import router as dashboard_router
from app.api.questions import router as questions_router
from app.api.interviews import router as interviews_router
from app.api.companies import router as companies_router
from app.api.experiences import router as experiences_router
from app.api.opportunities import router as opportunities_router
from app.api.recommendations import router as recommendations_router
from app.api.progress import router as progress_router
from app.api.bookmarks import router as bookmarks_router
from app.api.notifications import router as notifications_router
from app.api.search import router as search_router

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("placeprep.main")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic
    logger.info("Initializing PlacePrep AI Database & Seed Data...")
    await init_db()

    # Seed Database if empty
    if await companies_repo.count() == 0:
        logger.info("Seeding Companies...")
        for item in get_seed_companies():
            await companies_repo.create(item)

    if await questions_repo.count() == 0:
        logger.info("Seeding DSA Questions...")
        for item in get_seed_dsa_questions():
            await questions_repo.create(item)

    if await experiences_repo.count() == 0:
        logger.info("Seeding Interview Experiences...")
        for item in get_seed_experiences():
            await experiences_repo.create(item)

    if await jobs_repo.count() == 0:
        logger.info("Seeding Jobs...")
        for item in get_seed_jobs():
            await jobs_repo.create(item)

    if await internships_repo.count() == 0:
        logger.info("Seeding Internships...")
        for item in get_seed_internships():
            await internships_repo.create(item)

    if await hackathons_repo.count() == 0:
        logger.info("Seeding Hackathons...")
        for item in get_seed_hackathons():
            await hackathons_repo.create(item)

    if await resources_repo.count() == 0:
        logger.info("Seeding Learning Resources...")
        for item in get_seed_resources():
            await resources_repo.create(item)

    logger.info("PlacePrep AI Backend fully initialized and ready!")
    yield
    logger.info("Shutting down PlacePrep AI Backend.")

app = FastAPI(
    title="PlacePrep AI - Backend API",
    description="Your AI-powered companion for campus placement preparation.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth_router, prefix="/api")
app.include_router(dashboard_router, prefix="/api")
app.include_router(questions_router, prefix="/api")
app.include_router(interviews_router, prefix="/api")
app.include_router(companies_router, prefix="/api")
app.include_router(experiences_router, prefix="/api")
app.include_router(opportunities_router, prefix="/api")
app.include_router(recommendations_router, prefix="/api")
app.include_router(progress_router, prefix="/api")
app.include_router(bookmarks_router, prefix="/api")
app.include_router(notifications_router, prefix="/api")
app.include_router(search_router, prefix="/api")

@app.get("/")
async def root():
    return {
        "status": "online",
        "app": "PlacePrep AI",
        "version": "1.0.0",
        "docs": "/docs"
    }

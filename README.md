# PlacePrep AI - AI-Powered Placement Preparation Platform

> **Tagline**: *"Your AI-powered companion for placement preparation."*

PlacePrep AI is a modern, full-stack, AI-powered web platform designed for college students preparing for campus recruitment drives. It unifies **DSA practice**, **AI mock interviews**, **company-specific hiring patterns**, **real interview experiences**, **jobs & internships**, **hackathons**, and **personalized study recommendations** into a single platform.

---

## 🌟 Key Features

1. **AI Mock Interviews**: Real-time role & company specific technical, behavioral, and HR mock interviews evaluated by AI across 5 metrics (*Technical Knowledge, Problem Solving, Communication, Confidence, Completeness*).
2. **Company-Specific DSA Practice**: 50+ algorithm problems categorized by topic, difficulty, and company tags (*Google, Microsoft, Amazon, Adobe, TCS, Infosys*).
3. **AI Problem Explanations & Progressive Hints**: Interactive AI tutor providing simple breakdowns, step-by-step algorithms, complexity targets, and level-by-level hints without spoiling full solutions.
4. **Placement Readiness Score**: Transparent readiness calculator combining DSA accuracy, core CS self-assessments (*DBMS, OS, Networks, OOP*), and mock interview scores.
5. **Personalized Recommendation Engine**: Generates targeted daily study goals, weak area revision prompts, matching internships, and hackathon alerts.
6. **Interview Experiences Portal**: Student transcripts and round breakdowns with one-click **AI Summarization** of company interview patterns.
7. **Opportunity Portals**: Jobs, Internships, and Hackathons with skill-matching algorithms and deadline countdowns.
8. **Progress Analytics**: Recharts-powered performance tracking for weekly DSA accuracy and topic mastery.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Tailwind CSS v4, Lucide React icons, Recharts, Axios, React Router v6.
- **Backend**: Python 3.9+, FastAPI, Pydantic v2, Pytest, Passlib (bcrypt), PyJWT.
- **Database Layer**: MongoDB (Motor / PyMongo) with automatic **In-Memory Repository Fallback** for instant out-of-the-box demo execution.
- **AI Service Architecture**: Dedicated AI service layer supporting OpenAI REST format via `AI_API_KEY` and `AI_MODEL`, with a **Deterministic Mock AI Engine** fallback when no API key is set.
- **Code Runner**: Isolated `CodeExecutionService` abstraction supporting Python, JavaScript, C++, and Java execution simulation.

---

## 📁 Directory Structure

```text
PlacePrep AI/
├── backend/
│   ├── app/
│   │   ├── api/          # FastAPI APIRouter endpoints
│   │   │   ├── auth.py
│   │   │   ├── dashboard.py
│   │   │   ├── questions.py
│   │   │   ├── interviews.py
│   │   │   ├── companies.py
│   │   │   ├── experiences.py
│   │   │   ├── opportunities.py
│   │   │   ├── recommendations.py
│   │   │   ├── progress.py
│   │   │   ├── bookmarks.py
│   │   │   ├── notifications.py
│   │   │   └── search.py
│   │   ├── auth/         # JWT authentication & bcrypt password hashing
│   │   ├── database/     # DB Motor connection & Repository pattern abstraction
│   │   ├── models/       # Pydantic schemas
│   │   ├── services/     # AI Service, Interview Eval, Recommendation, Code Exec
│   │   ├── seed/         # Seed data provider (50+ DSA, 10+ Companies, etc.)
│   │   └── main.py       # FastAPI application entry point
│   ├── tests/            # Pytest suite
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/   # Sidebar, Header, CircularProgress, etc.
│   │   ├── context/      # AuthContext
│   │   ├── layouts/      # MainLayout, PublicLayout
│   │   ├── pages/        # Landing, Login, Register, Onboarding, Dashboard, DSA, Interviews, Companies, Jobs, Internships, Progress, etc.
│   │   ├── services/     # Axios API client
│   │   ├── App.jsx       # React Router setup
│   │   └── index.css     # CSS design tokens & Tailwind imports
│   ├── index.html
│   └── vite.config.js
│
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚡ Quick Setup & Running Locally

### 1. Prerequisites

- **Node.js**: v18+ installed
- **Python**: v3.9+ installed

### 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

```env
MONGODB_URI=mongodb://localhost:27017
JWT_SECRET=placeprep-ai-super-secret-jwt-key-2026
AI_API_KEY=
AI_MODEL=gpt-3.5-turbo
CODE_EXECUTION_API_URL=
```

> **Note**: If `AI_API_KEY` is empty, PlacePrep AI automatically runs in **Mock AI Mode**, giving full structured evaluations and hints without external API dependency.

---

### 3. Backend Setup & Run

Navigate to the `backend/` folder:

```bash
cd backend
py -m pip install -r requirements.txt
py -m uvicorn app.main:app --reload --port 8000
```

The FastAPI backend starts at `http://localhost:8000`.
FastAPI Swagger OpenAPI Docs will be accessible at: `http://localhost:8000/docs`.

---

### 4. Frontend Setup & Run

In a separate terminal, navigate to `frontend/`:

```bash
cd frontend
npm install
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## 🧪 Running Automated Tests

To execute backend API tests:

```bash
cd backend
py -m pytest tests/
```

---

## 🚀 Future Scope

- Voice-based real-time interview speech synthesis & transcription.
- Video facial expression & confidence body language analysis.
- Resume Parser & ATS Resume Score Optimizer.
- College Placement Cell (TPO) Admin Dashboard.
- Real-time job aggregation feed integration.

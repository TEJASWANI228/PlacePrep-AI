import pytest
from fastapi.testclient import TestClient
from app.main import app

def test_root_endpoint():
    with TestClient(app) as client:
        response = client.get("/")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "online"
        assert data["app"] == "PlacePrep AI"

def test_user_register_and_login():
    with TestClient(app) as client:
        email = "teststudent@placeprep.ai"
        reg_payload = {
            "full_name": "Test Student",
            "email": email,
            "password": "Password123!",
            "college": "Test Engineering College",
            "branch": "Computer Science",
            "graduation_year": "2026"
        }
        res_reg = client.post("/api/auth/register", json=reg_payload)
        if res_reg.status_code != 400:
            assert res_reg.status_code == 200
            assert "access_token" in res_reg.json()

        login_payload = {
            "email": email,
            "password": "Password123!"
        }
        res_login = client.post("/api/auth/login", json=login_payload)
        assert res_login.status_code == 200
        token = res_login.json()["access_token"]

        headers = {"Authorization": f"Bearer {token}"}
        res_profile = client.get("/api/users/me", headers=headers)
        assert res_profile.status_code == 200
        assert res_profile.json()["email"] == email

def test_dsa_questions_endpoints():
    with TestClient(app) as client:
        res = client.get("/api/questions")
        assert res.status_code == 200
        questions = res.json()
        assert len(questions) > 0
        first_id = questions[0]["id"]

        res_detail = client.get(f"/api/questions/{first_id}")
        assert res_detail.status_code == 200
        assert res_detail.json()["id"] == first_id

        res_explain = client.post(f"/api/questions/{first_id}/explain")
        assert res_explain.status_code == 200
        assert "problem_simple_words" in res_explain.json()

        res_hint = client.post(f"/api/questions/{first_id}/hint", json={"question_id": first_id, "hint_level": 1})
        assert res_hint.status_code == 200
        assert "hint" in res_hint.json()

def test_interview_session_flow():
    with TestClient(app) as client:
        setup_payload = {
            "role": "Software Developer",
            "company": "Amazon",
            "interview_type": "Technical",
            "difficulty": "Medium",
            "question_count": 3
        }
        res_setup = client.post("/api/interviews/setup", json=setup_payload)
        assert res_setup.status_code == 200
        session = res_setup.json()
        session_id = session["id"]

        ans_payload = {
            "interview_id": session_id,
            "question_index": 0,
            "answer": "Polymorphism allows objects to take multiple forms through method overriding."
        }
        res_ans = client.post(f"/api/interviews/{session_id}/answer", json=ans_payload)
        assert res_ans.status_code == 200
        assert "evaluation" in res_ans.json()

def test_recommendations_and_opportunities():
    with TestClient(app) as client:
        res_rec = client.get("/api/recommendations")
        assert res_rec.status_code == 200
        assert "dsa_questions" in res_rec.json()

        res_jobs = client.get("/api/jobs")
        assert res_jobs.status_code == 200
        assert len(res_jobs.json()) > 0

import os
import json
import logging
import httpx
from typing import Dict, Any, List, Optional

logger = logging.getLogger("placeprep.ai")

AI_API_KEY = os.getenv("AI_API_KEY", "")
AI_MODEL = os.getenv("AI_MODEL", "gpt-3.5-turbo")
AI_BASE_URL = os.getenv("AI_BASE_URL", "https://api.openai.com/v1/chat/completions")

async def call_llm(system_prompt: str, user_prompt: str, json_response: bool = True) -> str:
    """
    Calls LLM REST endpoint if key is present; otherwise falls back gracefully.
    """
    if not AI_API_KEY:
        logger.info("No AI_API_KEY set. Operating in high-fidelity Mock AI mode.")
        return ""
    
    headers = {
        "Authorization": f"Bearer {AI_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": AI_MODEL,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        "temperature": 0.7
    }
    
    if json_response:
        payload["response_format"] = {"type": "json_object"}

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.post(AI_BASE_URL, headers=headers, json=payload)
            resp.raise_for_status()
            data = resp.json()
            return data["choices"][0]["message"]["content"]
    except Exception as e:
        logger.error(f"LLM API call failed ({e}). Reverting to Mock AI fallback.")
        return ""

async def explain_dsa_problem(title: str, description: str, code: Optional[str] = None) -> Dict[str, Any]:
    system_prompt = (
        "You are an expert DSA Tutor. Explain the given coding problem clearly for a student. "
        "Return output strictly in JSON format with keys: "
        "'problem_simple_words', 'what_is_asked', 'approach', 'example_walkthrough', "
        "'time_complexity', 'space_complexity', 'common_mistakes'."
    )
    user_prompt = f"Problem Title: {title}\nDescription: {description}\nUser Code (Optional): {code or 'None'}"
    
    res_text = await call_llm(system_prompt, user_prompt, json_response=True)
    if res_text:
        try:
            return json.loads(res_text)
        except Exception:
            pass

    # Mock AI Fallback Explanation
    return {
        "problem_simple_words": f"In simple terms, '{title}' asks you to analyze input data and transform or locate specific elements based on given constraints efficiently.",
        "what_is_asked": "Calculate and return the exact required value/structure matching the target condition without exceeding space and time limits.",
        "approach": [
            "1. Start by examining edge cases (empty input, single element, boundary limits).",
            "2. Identify whether a hash map, two pointers, sliding window, or recursion gives optimal efficiency.",
            "3. Iterate over elements, maintaining cumulative results or state trackers.",
            "4. Return the calculated answer once loop condition completes."
        ],
        "example_walkthrough": "For input [2, 7, 11, 15] with target 9: We check 2, complement is 7. We store 2 at index 0. Next element is 7, found complement in map! Indices [0, 1].",
        "time_complexity": "O(N) - Linear time complexity by traversing the input array once.",
        "space_complexity": "O(N) - Linear auxiliary space to store elements in a Hash Table.",
        "common_mistakes": [
            "Forgetting to handle duplicate elements or negative numbers.",
            "Using nested loops resulting in O(N^2) TLE (Time Limit Exceeded).",
            "Not resetting variables inside loop iterations."
        ]
    }

async def generate_hint(title: str, description: str, hint_level: int = 1) -> Dict[str, str]:
    system_prompt = (
        f"You are a helpful coding mentor. Provide progressive hint level {hint_level} for this problem. "
        "Do NOT reveal full code solution. Return JSON with key 'hint'."
    )
    user_prompt = f"Title: {title}\nDescription: {description}"
    
    res_text = await call_llm(system_prompt, user_prompt, json_response=True)
    if res_text:
        try:
            return json.loads(res_text)
        except Exception:
            pass

    hints = {
        1: "💡 Hint 1: Consider what data structure allows O(1) average lookup time for values you've already seen.",
        2: "💡 Hint 2: Can you track elements using a Hash Map/Dictionary as you iterate through the array?",
        3: "💡 Hint 3: For each element `x`, look up `target - x` in your map. If present, return current index and mapped index."
    }
    return {"hint": hints.get(hint_level, hints[1])}

async def summarize_interview_experiences(company: str, experiences: List[Dict[str, Any]]) -> Dict[str, Any]:
    system_prompt = (
        "Analyze these student interview experiences for a target company. "
        "Return JSON with keys: 'frequently_asked_topics', 'common_rounds', 'overall_difficulty', 'top_preparation_recommendations'."
    )
    user_prompt = f"Company: {company}\nExperiences Count: {len(experiences)}"
    
    res_text = await call_llm(system_prompt, user_prompt, json_response=True)
    if res_text:
        try:
            return json.loads(res_text)
        except Exception:
            pass

    return {
        "frequently_asked_topics": ["Arrays & Hashing", "Dynamic Programming", "System Design", "Operating Systems", "SQL & DBMS"],
        "common_rounds": ["Online Coding Assessment (2 Qs)", "Technical Interview Round 1 (DSA + Core CS)", "Technical Interview Round 2 (System Design/Projects)", "HR & Behavioral Round"],
        "overall_difficulty": "Medium to Hard",
        "top_preparation_recommendations": [
            "Focus heavily on Medium-level LeetCode problems in Dynamic Programming and Trees.",
            "Be prepared to write clean code on an online shared editor without IDE autocomplete.",
            "Brush up on OS scheduling algorithms, ACID properties in DBMS, and OOP concepts."
        ]
    }

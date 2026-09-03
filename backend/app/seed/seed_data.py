"""
Comprehensive Seed Data Generator for PlacePrep AI.
"""
from typing import Dict, Any, List

def get_seed_companies() -> List[Dict[str, Any]]:
    return [
        {
            "id": "comp-google",
            "name": "Google",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
            "difficulty": "Hard",
            "readiness_breakdown": {"DSA": 90, "Core CS": 80, "Interview": 75},
            "frequent_topics": ["Dynamic Programming", "Graphs", "Trees", "System Design", "Arrays"],
            "overview": "Google is a global technology leader in search, cloud computing, AI, and hardware. Campus placements focus heavily on problem-solving speed and algorithmic optimization.",
            "hiring_process": ["Online Coding Assessment (2 Qs - 60 mins)", "Technical Round 1 (DSA - 45 mins)", "Technical Round 2 (System Design/Data Structures - 45 mins)", "Googliness & Leadership Round (45 mins)"],
            "preparation_tips": ["Master graph algorithms (DFS, BFS, Dijkstra)", "Practice writing bug-free code on Google Docs or plain text editor", "Clearly communicate time and space complexity upfront"]
        },
        {
            "id": "comp-microsoft",
            "name": "Microsoft",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
            "difficulty": "Hard",
            "readiness_breakdown": {"DSA": 85, "Core CS": 85, "Interview": 70},
            "frequent_topics": ["Arrays", "Linked List", "Trees", "OOP", "Operating Systems"],
            "overview": "Microsoft creates platforms and tools powered by AI and cloud technology. Interviews emphasize clean code, object-oriented design, and OS fundamentals.",
            "hiring_process": ["Online Screening Assessment", "Technical Interview Round 1", "Technical Interview Round 2", "AA (As Appropriate) Director Round"],
            "preparation_tips": ["Revise core CS subjects like OS deadlock & threading", "Master Linked List & Tree manipulations", "Practice OOP design patterns"]
        },
        {
            "id": "comp-amazon",
            "name": "Amazon",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
            "difficulty": "Medium-Hard",
            "readiness_breakdown": {"DSA": 80, "Core CS": 75, "Interview": 85},
            "frequent_topics": ["Hashing", "Strings", "Trees", "Behavioral (Leadership Principles)", "Greedy"],
            "overview": "Amazon is known for e-commerce and AWS. Its technical rounds strictly evaluate candidate answers against Amazon's 16 Leadership Principles alongside DSA.",
            "hiring_process": ["Online Assessment (Code + Work Style)", "Technical Round 1 (DSA + LP)", "Technical Round 2 (DSA + LP)", "Bar Raiser Round"],
            "preparation_tips": ["Prepare STAR method stories for all 16 Leadership Principles", "Focus on Hash Maps, Strings, and Tree traversal", "Be ready for follow-up edge case questions"]
        },
        {
            "id": "comp-adobe",
            "name": "Adobe",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo.svg",
            "difficulty": "Medium-Hard",
            "readiness_breakdown": {"DSA": 80, "Core CS": 80, "Interview": 70},
            "frequent_topics": ["Strings", "Recursion", "Stack & Queue", "DBMS", "C++ Fundamentals"],
            "overview": "Adobe develops digital media and marketing software. Placements highlight low-level memory concepts, string parsing algorithms, and DBMS fundamentals.",
            "hiring_process": ["Online Aptitude + Coding Test", "Technical Round 1", "Technical Round 2", "HR Interview"],
            "preparation_tips": ["Deep dive into C++/Java pointers and memory management", "Practice string manipulation and backtracking"]
        },
        {
            "id": "comp-tcs",
            "name": "TCS Digital / Ninja",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
            "difficulty": "Medium",
            "readiness_breakdown": {"DSA": 65, "Core CS": 70, "Interview": 60},
            "frequent_topics": ["Arrays", "Numbers & Math", "SQL Queries", "Aptitude", "Java Basics"],
            "overview": "TCS is one of Asia's largest IT services companies. The Digital profile assesses medium DSA, SQL join queries, and aptitude speed.",
            "hiring_process": ["NQT Online Test (Aptitude, Verbal, Coding)", "Technical Interview", "Managerial Interview", "HR Round"],
            "preparation_tips": ["Practice speed math and quantitative aptitude", "Write clean SQL queries with JOINs and Group By"]
        }
    ]

def get_seed_dsa_questions() -> List[Dict[str, Any]]:
    return [
        {
            "id": "q-1",
            "title": "Two Sum",
            "difficulty": "Easy",
            "topic": "Arrays",
            "companies": ["Google", "Amazon", "Microsoft", "Adobe"],
            "description": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
            "input_format": "nums = [2,7,11,15], target = 9",
            "output_format": "[0,1]",
            "constraints": "2 <= nums.length <= 10^4",
            "examples": [{"input": "nums = [2,7,11,15], target = 9", "output": "[0,1]", "explanation": "2 + 7 == 9"}],
            "initial_code": {
                "python": "def twoSum(nums, target):\n    pass",
                "javascript": "function twoSum(nums, target) {}",
                "cpp": "class Solution { public: vector<int> twoSum(vector<int>& nums, int target) {} };",
                "java": "class Solution { public int[] twoSum(int[] nums, int target) { return new int[]{}; } }"
            },
            "hints": ["Use a Hash Map for O(1) lookup.", "Calculate complement = target - nums[i]."],
            "solution_approach": "Hash Map pass",
            "time_complexity": "O(N)",
            "space_complexity": "O(N)",
            "estimated_time_mins": 15
        },
        {
            "id": "q-2",
            "title": "Valid Anagram",
            "difficulty": "Easy",
            "topic": "Strings",
            "companies": ["Amazon", "Google"],
            "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`.",
            "input_format": "s = \"anagram\", t = \"nagaram\"",
            "output_format": "true",
            "constraints": "1 <= s.length <= 5 * 10^4",
            "examples": [{"input": "s = \"anagram\", t = \"nagaram\"", "output": "true"}],
            "initial_code": {"python": "def isAnagram(s, t): pass", "javascript": "function isAnagram(s, t) {}"},
            "hints": ["Count character frequencies."],
            "solution_approach": "Frequency Array",
            "time_complexity": "O(N)",
            "space_complexity": "O(1)",
            "estimated_time_mins": 15
        }
    ]

def get_seed_experiences() -> List[Dict[str, Any]]:
    return [
        {
            "id": "exp-1",
            "company": "Amazon",
            "role": "SDE Intern",
            "graduation_year": "2025",
            "difficulty": "Medium-Hard",
            "candidate_name": "Rohan Sharma",
            "rounds": [{"round_name": "Round 1: OA", "details": "2 Coding Qs"}],
            "tips": ["Practice Leadership Principles"],
            "topics_asked": ["Trees", "Two Pointers"],
            "verdict": "Selected"
        }
    ]

def get_seed_jobs() -> List[Dict[str, Any]]:
    return [
        {
            "id": "job-1",
            "title": "Software Development Engineer - 1",
            "company": "Amazon",
            "location": "Bengaluru, India",
            "job_type": "Full-time",
            "experience_level": "0-1 Years",
            "skills_required": ["Java", "Python", "Data Structures"],
            "salary_range": "₹18 - ₹24 LPA",
            "posted_date": "2 Days ago",
            "deadline": "2026-09-30",
            "apply_url": "https://amazon.jobs/demo",
            "description": "Join AWS team building high-scale distributed services.",
            "recommended": True
        }
    ]

def get_seed_internships() -> List[Dict[str, Any]]:
    return [
        {
            "id": "intern-1",
            "title": "Software Engineering Intern",
            "company": "Google",
            "location": "Bengaluru, India",
            "mode": "On-site",
            "duration": "3 Months",
            "stipend": "₹1,15,000 / month",
            "skills_required": ["Python", "C++", "DSA"],
            "deadline": "2026-10-10",
            "apply_url": "https://careers.google.com/demo",
            "description": "Summer internship with Google engineering teams.",
            "recommended": True
        }
    ]

def get_seed_hackathons() -> List[Dict[str, Any]]:
    return [
        {
            "id": "hack-1",
            "name": "HackWithInfy 2026",
            "organizer": "Infosys",
            "theme": "AI Solutions",
            "mode": "Online",
            "team_size": "1 - 3 Members",
            "registration_deadline": "2026-09-20",
            "event_date": "2026-10-01",
            "prize_pool": "₹5,00,000 + PPI",
            "skills_focused": ["Python", "DSA"],
            "link": "https://infosys.com/hackwithinfy"
        }
    ]

def get_seed_resources() -> List[Dict[str, Any]]:
    return [
        {"id": "res-1", "title": "Striver's A2Z DSA Sheet", "category": "DSA Roadmap", "type": "Sheet", "url": "https://takeuforward.org", "description": "Complete step-by-step roadmap."}
    ]

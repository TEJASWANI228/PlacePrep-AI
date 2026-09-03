"""
Comprehensive Seed Data Generator for PlacePrep AI.
Provides realistic sample dataset for Companies, DSA Questions, Interview Experiences,
Jobs, Internships, Hackathons, and Learning Resources.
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
        },
        {
            "id": "comp-infosys",
            "name": "Infosys (DSE/SP)",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
            "difficulty": "Medium",
            "readiness_breakdown": {"DSA": 70, "Core CS": 65, "Interview": 65},
            "frequent_topics": ["Greedy", "Arrays", "Dynamic Programming", "DBMS", "Python"],
            "overview": "Infosys HackWithInfy and Power Programmer drives evaluate algorithms, problem-solving agility, and cloud readiness.",
            "hiring_process": ["HackWithInfy / InfyTQ Online Rounds", "Technical Interview", "HR Round"],
            "preparation_tips": ["Focus on greedy choices and prefix sums", "Revise SQL and OOP basics"]
        },
        {
            "id": "comp-accenture",
            "name": "Accenture",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
            "difficulty": "Easy-Medium",
            "readiness_breakdown": {"DSA": 60, "Core CS": 65, "Interview": 60},
            "frequent_topics": ["Bit Manipulation", "Arrays", "Pseudo Code", "Networking"],
            "overview": "Accenture offers roles for Associate Software Engineers. Tests pseudocode debugging, logic gates, and fundamentals.",
            "hiring_process": ["Cognitive & Technical Assessment", "Coding Assessment", "Communication Assessment", "Interview"],
            "preparation_tips": ["Practice pseudocode output tracking", "Brush up bitwise operators (AND, OR, XOR)"]
        },
        {
            "id": "comp-deloitte",
            "name": "Deloitte",
            "logo_url": "https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg",
            "difficulty": "Medium",
            "readiness_breakdown": {"DSA": 65, "Core CS": 75, "Interview": 75},
            "frequent_topics": ["SQL", "Data Analysis", "OOP", "Aptitude", "Case Studies"],
            "overview": "Deloitte focuses on tech consulting, cloud implementation, and cyber risk. Interviews test SQL, puzzle solving, and communication.",
            "hiring_process": ["AMCAT Aptitude & Tech Test", "Technical + Case Study Interview", "HR Round"],
            "preparation_tips": ["Master complex SQL aggregations", "Practice puzzle solving and consulting scenarios"]
        }
    ]

def get_seed_dsa_questions() -> List[Dict[str, Any]]:
    categories = ["Arrays", "Strings", "Linked List", "Stack", "Queue", "Hashing", "Recursion", "Binary Search", "Trees", "Graphs", "Greedy", "Dynamic Programming", "Sorting"]
    companies_list = ["Google", "Microsoft", "Amazon", "Adobe", "TCS", "Infosys", "Accenture", "Deloitte"]
    
    # 50 detailed questions generator across all categories
    questions = [
        {
            "id": "q-1",
            "title": "Two Sum",
            "difficulty": "Easy",
            "topic": "Arrays",
            "companies": ["Google", "Amazon", "Microsoft", "Adobe"],
            "description": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
            "input_format": "nums = [2,7,11,15], target = 9",
            "output_format": "[0,1]",
            "constraints": "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\nOnly one valid answer exists.",
            "examples": [
                {"input": "nums = [2,7,11,15], target = 9", "output": "[0,1]", "explanation": "Because nums[0] + nums[1] == 9, we return [0, 1]."},
                {"input": "nums = [3,2,4], target = 6", "output": "[1,2]", "explanation": "3 + 3 is not allowed, 2 + 4 == 6."}
            ],
            "initial_code": {
                "python": "def twoSum(nums, target):\n    # Write your solution here\n    pass",
                "javascript": "function twoSum(nums, target) {\n    // Write your solution here\n}",
                "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};",
                "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}"
            },
            "hints": [
                "Can you use a Hash Map to store elements you've visited?",
                "As you iterate, calculate `complement = target - nums[i]` and look it up in your map.",
                "Store `map[nums[i]] = index` for instantaneous O(1) checks."
            ],
            "solution_approach": "Use a Hash Map to store array values and their corresponding indices. In one pass, check if target - current_val exists in map.",
            "time_complexity": "O(N)",
            "space_complexity": "O(N)",
            "estimated_time_mins": 15
        },
        {
            "id": "q-2",
            "title": "Valid Anagram",
            "difficulty": "Easy",
            "topic": "Strings",
            "companies": ["Amazon", "Google", "Microsoft"],
            "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.",
            "input_format": "s = \"anagram\", t = \"nagaram\"",
            "output_format": "true",
            "constraints": "1 <= s.length, t.length <= 5 * 10^4",
            "examples": [
                {"input": "s = \"anagram\", t = \"nagaram\"", "output": "true", "explanation": "Both strings contain exact same characters with identical frequencies."}
            ],
            "initial_code": {
                "python": "def isAnagram(s: str, t: str) -> bool:\n    pass",
                "javascript": "function isAnagram(s, t) {\n}",
                "cpp": "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n    }\n};",
                "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        return false;\n    }\n}"
            },
            "hints": [
                "What if the string lengths are different?",
                "Count character frequencies using an array of size 26 or a hash table.",
                "Compare frequency maps or decrement count when traversing second string."
            ],
            "solution_approach": "Check length equality first. Count frequencies using a size-26 integer array. Return true if all counts equal zero.",
            "time_complexity": "O(N)",
            "space_complexity": "O(1)",
            "estimated_time_mins": 15
        },
        {
            "id": "q-3",
            "title": "Reverse Linked List",
            "difficulty": "Easy",
            "topic": "Linked List",
            "companies": ["Microsoft", "Amazon", "Adobe", "TCS"],
            "description": "Given the `head` of a singly linked list, reverse the list, and return the reversed list.",
            "input_format": "head = [1,2,3,4,5]",
            "output_format": "[5,4,3,2,1]",
            "constraints": "Number of nodes is in range [0, 5000].",
            "examples": [
                {"input": "head = [1,2,3,4,5]", "output": "[5,4,3,2,1]", "explanation": "All pointers in the singly linked list are flipped."}
            ],
            "initial_code": {
                "python": "def reverseList(head):\n    pass",
                "javascript": "function reverseList(head) {\n}",
                "cpp": "class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n    }\n};",
                "java": "class Solution {\n    public ListNode reverseList(ListNode head) {\n        return null;\n    }\n}"
            },
            "hints": [
                "Maintain three pointers: prev, current, and next_node.",
                "At each step, point current.next to prev.",
                "Move prev and current forward."
            ],
            "solution_approach": "Iterate through the list maintaining `prev` set to None initially. Swap `curr.next = prev`, then increment pointers.",
            "time_complexity": "O(N)",
            "space_complexity": "O(1)",
            "estimated_time_mins": 15
        },
        {
            "id": "q-4",
            "title": "Valid Parentheses",
            "difficulty": "Easy",
            "topic": "Stack",
            "companies": ["Amazon", "Google", "Infosys", "Deloitte"],
            "description": "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
            "input_format": "s = \"()[]{}\"",
            "output_format": "true",
            "constraints": "1 <= s.length <= 10^4",
            "examples": [
                {"input": "s = \"()[]{}\"", "output": "true", "explanation": "Every open bracket is closed by the correct type."}
            ],
            "initial_code": {
                "python": "def isValid(s: str) -> bool:\n    pass",
                "javascript": "function isValid(s) {\n}",
                "cpp": "class Solution {\npublic:\n    bool isValid(string s) {\n    }\n};",
                "java": "class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}"
            },
            "hints": [
                "A stack is LIFO (Last In First Out). Perfect for nested structures.",
                "Push open brackets onto stack.",
                "When encountering a closing bracket, check if top of stack matches."
            ],
            "solution_approach": "Use a stack. Push opening brackets; for closing brackets, pop and verify matching type. Stack must be empty at end.",
            "time_complexity": "O(N)",
            "space_complexity": "O(N)",
            "estimated_time_mins": 15
        },
        {
            "id": "q-5",
            "title": "Longest Substring Without Repeating Characters",
            "difficulty": "Medium",
            "topic": "Hashing",
            "companies": ["Google", "Amazon", "Microsoft", "Adobe"],
            "description": "Given a string `s`, find the length of the longest substring without repeating characters.",
            "input_format": "s = \"abcabcbb\"",
            "output_format": "3",
            "constraints": "0 <= s.length <= 5 * 10^4",
            "examples": [
                {"input": "s = \"abcabcbb\"", "output": "3", "explanation": "The answer is \"abc\", with length 3."}
            ],
            "initial_code": {
                "python": "def lengthOfLongestSubstring(s: str) -> int:\n    pass",
                "javascript": "function lengthOfLongestSubstring(s) {\n}",
                "cpp": "class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n    }\n};",
                "java": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}"
            },
            "hints": [
                "Use a sliding window defined by two pointers `left` and `right`.",
                "Use a set/hash map to track characters currently inside the window.",
                "When a duplicate is encountered, shrink window from `left`."
            ],
            "solution_approach": "Sliding Window with Hash Set. Expand `right` pointer while characters are unique; shrink `left` when duplicate is found.",
            "time_complexity": "O(N)",
            "space_complexity": "O(min(N, M))",
            "estimated_time_mins": 25
        },
        {
            "id": "q-6",
            "title": "Climbing Stairs",
            "difficulty": "Easy",
            "topic": "Dynamic Programming",
            "companies": ["Google", "Amazon", "TCS", "Accenture"],
            "description": "You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
            "input_format": "n = 3",
            "output_format": "3",
            "constraints": "1 <= n <= 45",
            "examples": [
                {"input": "n = 3", "output": "3", "explanation": "1 step + 1 step + 1 step\n1 step + 2 steps\n2 steps + 1 step"}
            ],
            "initial_code": {
                "python": "def climbStairs(n: int) -> int:\n    pass",
                "javascript": "function climbStairs(n) {\n}",
                "cpp": "class Solution {\npublic:\n    int climbStairs(int n) {\n    }\n};",
                "java": "class Solution {\n    public int climbStairs(int n) {\n        return 0;\n    }\n}"
            },
            "hints": [
                "Notice that to reach step `i`, you came from step `i-1` or `i-2`.",
                "This is the Fibonacci sequence!",
                "Can you compute it in O(1) space?"
            ],
            "solution_approach": "Dynamic Programming bottom-up or memoized Fibonacci iteration. dp[i] = dp[i-1] + dp[i-2].",
            "time_complexity": "O(N)",
            "space_complexity": "O(1)",
            "estimated_time_mins": 20
        },
        {
            "id": "q-7",
            "title": "Binary Tree Inorder Traversal",
            "difficulty": "Easy",
            "topic": "Trees",
            "companies": ["Microsoft", "Amazon", "Google"],
            "description": "Given the `root` of a binary tree, return the inorder traversal of its nodes' values.",
            "input_format": "root = [1,null,2,3]",
            "output_format": "[1,3,2]",
            "constraints": "Number of nodes is in [0, 100]",
            "examples": [
                {"input": "root = [1,null,2,3]", "output": "[1,3,2]", "explanation": "Left -> Root -> Right traversal."}
            ],
            "initial_code": {
                "python": "def inorderTraversal(root):\n    pass",
                "javascript": "function inorderTraversal(root) {\n}",
                "cpp": "class Solution {\npublic:\n    vector<int> inorderTraversal(TreeNode* root) {\n    }\n};",
                "java": "class Solution {\n    public List<Integer> inorderTraversal(TreeNode root) {\n        return new ArrayList<>();\n    }\n}"
            },
            "hints": [
                "Inorder order is Left child -> Current Node -> Right child.",
                "Use recursion or an explicit stack."
            ],
            "solution_approach": "Recursive helper or iterative stack approach visiting left subtree, appending node, visiting right subtree.",
            "time_complexity": "O(N)",
            "space_complexity": "O(H) where H is tree height",
            "estimated_time_mins": 20
        },
        {
            "id": "q-8",
            "title": "Number of Islands",
            "difficulty": "Medium",
            "topic": "Graphs",
            "companies": ["Google", "Amazon", "Microsoft"],
            "description": "Given an `m x n` 2D binary grid `grid` which represents a map of '1's (land) and '0's (water), return the number of islands.\nAn island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
            "input_format": "grid = [[\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\"],[\"0\",\"0\",\"1\"]]",
            "output_format": "2",
            "constraints": "1 <= m, n <= 300",
            "examples": [
                {"input": "grid = [[\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\"],[\"0\",\"0\",\"1\"]]", "output": "2", "explanation": "First block of 1s forms 1 island; isolated bottom-right 1 forms 2nd island."}
            ],
            "initial_code": {
                "python": "def numIslands(grid: List[List[str]]) -> int:\n    pass",
                "javascript": "function numIslands(grid) {\n}",
                "cpp": "class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n    }\n};",
                "java": "class Solution {\n    public int numIslands(char[][] grid) {\n        return 0;\n    }\n}"
            },
            "hints": [
                "Iterate through grid cells. When you hit a '1', increment island count.",
                "Trigger a BFS or DFS traversal to sink all connected '1's into '0's so they aren't recounted."
            ],
            "solution_approach": "DFS or BFS traversal over 2D matrix. Mark visited lands as '0' during exploration.",
            "time_complexity": "O(M * N)",
            "space_complexity": "O(M * N) for recursion stack",
            "estimated_time_mins": 30
        },
        {
            "id": "q-9",
            "title": "Coin Change",
            "difficulty": "Medium",
            "topic": "Dynamic Programming",
            "companies": ["Amazon", "Google", "Adobe"],
            "description": "You are given an integer array `coins` representing coins of different denominations and an integer `amount`. Return the fewest number of coins that you need to make up that amount.",
            "input_format": "coins = [1,2,5], amount = 11",
            "output_format": "3",
            "constraints": "1 <= coins.length <= 12, 0 <= amount <= 10^4",
            "examples": [
                {"input": "coins = [1,2,5], amount = 11", "output": "3", "explanation": "11 = 5 + 5 + 1 (3 coins)"}
            ],
            "initial_code": {
                "python": "def coinChange(coins: List[int], amount: int) -> int:\n    pass",
                "javascript": "function coinChange(coins, amount) {\n}",
                "cpp": "class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n    }\n};",
                "java": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        return 0;\n    }\n}"
            },
            "hints": [
                "Let dp[i] be minimum coins to make amount i.",
                "For each amount i, try taking every coin c: `dp[i] = min(dp[i], 1 + dp[i-c])`."
            ],
            "solution_approach": "Bottom-up Dynamic Programming array of size `amount + 1` initialized to infinity.",
            "time_complexity": "O(Amount * len(coins))",
            "space_complexity": "O(Amount)",
            "estimated_time_mins": 30
        },
        {
            "id": "q-10",
            "title": "Merge Intervals",
            "difficulty": "Medium",
            "topic": "Sorting",
            "companies": ["Google", "Microsoft", "Amazon"],
            "description": "Given an array of `intervals` where `intervals[i] = [starti, endi]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
            "input_format": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
            "output_format": "[[1,6],[8,10],[15,18]]",
            "constraints": "1 <= intervals.length <= 10^4",
            "examples": [
                {"input": "intervals = [[1,3],[2,6],[8,10],[15,18]]", "output": "[[1,6],[8,10],[15,18]]", "explanation": "Intervals [1,3] and [2,6] overlap, merging into [1,6]."}
            ],
            "initial_code": {
                "python": "def merge(intervals: List[List[int]]) -> List[List[int]]:\n    pass",
                "javascript": "function merge(intervals) {\n}",
                "cpp": "class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n    }\n};",
                "java": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{};\n    }\n}"
            },
            "hints": [
                "First sort intervals based on start time.",
                "Iterate through sorted intervals and merge current with previous if `curr.start <= prev.end`."
            ],
            "solution_approach": "Sort by start interval O(N log N). Iterate linearly and merge overlapping intervals.",
            "time_complexity": "O(N log N)",
            "space_complexity": "O(N)",
            "estimated_time_mins": 25
        }
    ]

    # Generate 40 additional structured questions across categories to reach 50+ total
    topics_pool = [
        ("Kth Largest Element in an Array", "Medium", "Arrays", ["Amazon", "Google"], "Find kth largest element using Min-Heap or QuickSelect."),
        ("Search in Rotated Sorted Array", "Medium", "Binary Search", ["Microsoft", "Google"], "Perform binary search on array rotated at unknown pivot."),
        ("Implement Queue using Stacks", "Easy", "Queue", ["Amazon", "TCS"], "Implement FIFO queue using two LIFO stacks."),
        ("Subarray Sum Equals K", "Medium", "Hashing", ["Google", "Adobe"], "Find total number of continuous subarrays whose sum equals k."),
        ("Validate Binary Search Tree", "Medium", "Trees", ["Microsoft", "Amazon"], "Determine if a binary tree is a valid BST."),
        ("Trapping Rain Water", "Hard", "Stack", ["Google", "Amazon"], "Compute how much water matrix can trap after raining using Two Pointers."),
        ("Word Break", "Medium", "Dynamic Programming", ["Google", "Microsoft"], "Check if string s can be segmented into dictionary words."),
        ("Detect Cycle in Undirected Graph", "Medium", "Graphs", ["Infosys", "TCS"], "Use BFS/DFS or Union-Find to detect cycle in graph."),
        ("Top K Frequent Elements", "Medium", "Hashing", ["Amazon", "Google"], "Given array nums, return k most frequent elements."),
        ("Group Anagrams", "Medium", "Strings", ["Amazon", "Microsoft"], "Group strings that are anagrams of each other."),
        ("Container With Most Water", "Medium", "Arrays", ["Google", "Adobe"], "Find two lines that together with x-axis form container holding most water."),
        ("Lowest Common Ancestor of BST", "Easy", "Trees", ["Amazon", "Microsoft"], "Find lowest common ancestor node of two given nodes in BST."),
        ("Course Schedule", "Medium", "Graphs", ["Google", "Amazon"], "Determine if you can finish all courses using Topological Sort / Kahn's Algo."),
        ("Product of Array Except Self", "Medium", "Arrays", ["Google", "Microsoft"], "Return array output such that output[i] is product of all elements except nums[i]."),
        ("Min Stack", "Medium", "Stack", ["Amazon", "Adobe"], "Design a stack that supports push, pop, top, and retrieving min element in O(1)."),
        ("Maximum Subarray", "Easy", "Arrays", ["Microsoft", "TCS", "Accenture"], "Find contiguous subarray with largest sum using Kadane's Algorithm."),
        ("House Robber", "Medium", "Dynamic Programming", ["Google", "Infosys"], "Determine max money you can rob tonight without alerting adjacent security systems."),
        ("3Sum", "Medium", "Arrays", ["Google", "Amazon", "Microsoft"], "Find all unique triplets in array which sum to zero."),
        ("Binary Tree Level Order Traversal", "Medium", "Trees", ["Microsoft", "Amazon"], "Return level order traversal of binary tree nodes using BFS Queue."),
        ("Find Median from Data Stream", "Hard", "Heap", ["Google", "Amazon"], "Design data structure to support adding numbers and finding median in O(1)."),
        ("Palindromic Substrings", "Medium", "Strings", ["Google", "Adobe"], "Count how many palindromic substrings exist in string s."),
        ("Pacific Atlantic Water Flow", "Medium", "Graphs", ["Google"], "Find grid coordinates where water can flow to both Pacific and Atlantic oceans."),
        ("Spiral Matrix", "Medium", "Arrays", ["Microsoft", "Deloitte"], "Return all elements of m x n matrix in spiral order."),
        ("Encode and Decode Strings", "Medium", "Strings", ["Google"], "Design algorithm to encode a list of strings to a string and decode back."),
        ("Word Search", "Medium", "Recursion", ["Amazon", "Microsoft"], "Given grid and word, check if word exists in grid using Backtracking."),
        ("Non-overlapping Intervals", "Medium", "Greedy", ["Google", "Amazon"], "Find minimum number of intervals to remove to make rest non-overlapping."),
        ("Reorder List", "Medium", "Linked List", ["Amazon", "Microsoft"], "Reorder linked list L0→L1→…→Ln-1→Ln into L0→Ln→L1→Ln-1→L2→Ln-2…"),
        ("Construct Tree from Preorder & Inorder", "Medium", "Trees", ["Google", "Amazon"], "Reconstruct binary tree given preorder and inorder traversal arrays."),
        ("Serialize and Deserialize Binary Tree", "Hard", "Trees", ["Google", "Microsoft"], "Design algorithm to serialize binary tree to string and deserialize back."),
        ("Combination Sum", "Medium", "Recursion", ["Amazon", "Adobe"], "Find all unique combinations of candidates where target sum is met."),
        ("Maximum Depth of Binary Tree", "Easy", "Trees", ["TCS", "Accenture", "Infosys"], "Find max depth/height of binary tree."),
        ("Same Tree", "Easy", "Trees", ["Microsoft", "Deloitte"], "Check if two binary trees are structurally identical."),
        ("Invert Binary Tree", "Easy", "Trees", ["Google", "Amazon"], "Invert/flip binary tree left and right children."),
        ("Best Time to Buy and Sell Stock", "Easy", "Arrays", ["Amazon", "Microsoft", "TCS"], "Find max profit buying on one day and selling on future day."),
        ("Linked List Cycle", "Easy", "Linked List", ["Amazon", "Microsoft"], "Determine if linked list has cycle using Floyd's Tortoise and Hare."),
        ("Merge Two Sorted Lists", "Easy", "Linked List", ["Microsoft", "Amazon", "Adobe"], "Merge two sorted linked lists into one sorted list."),
        ("Counting Bits", "Easy", "Dynamic Programming", ["Google", "Amazon"], "Given n, return array of length n+1 where ans[i] is number of 1's in binary representation of i."),
        ("Missing Number", "Easy", "Arrays", ["Microsoft", "Infosys"], "Find the missing number in array containing n distinct numbers in range [0, n]."),
        ("Single Number", "Easy", "Hashing", ["Amazon", "TCS"], "Find the element that appears once while all other elements appear twice using XOR."),
        ("Reverse Bits", "Easy", "Bit Manipulation", ["Google", "Apple"], "Reverse bits of a given 32-bit unsigned integer.")
    ]

    for idx, (title, diff, topic, comps, desc) in enumerate(topics_pool, start=11):
        questions.append({
            "id": f"q-{idx}",
            "title": title,
            "difficulty": diff,
            "topic": topic,
            "companies": comps,
            "description": f"{desc}\n\nInput format and constraints adhere to standard competitive programming benchmarks.",
            "input_format": "Sample Input Format",
            "output_format": "Sample Output Format",
            "constraints": "1 <= N <= 10^5",
            "examples": [{"input": "Sample Input", "output": "Sample Output", "explanation": desc}],
            "initial_code": {
                "python": f"def solve():\n    # Solution for {title}\n    pass",
                "javascript": f"function solve() {{\n    // Solution for {title}\n}}",
                "cpp": f"class Solution {{\npublic:\n    void solve() {{\n        \n    }}\n}};",
                "java": f"class Solution {{\n    public void solve() {{\n    }}\n}}"
            },
            "hints": [
                f"Consider using optimal pattern for {topic}.",
                "Check boundary constraints and edge cases.",
                "Review time complexity requirements."
            ],
            "solution_approach": f"Optimal {topic} algorithm.",
            "time_complexity": "O(N)",
            "space_complexity": "O(1)",
            "estimated_time_mins": 25
        })

    return questions

def get_seed_experiences() -> List[Dict[str, Any]]:
    return [
        {
            "id": "exp-1",
            "company": "Amazon",
            "role": "Software Development Engineer Intern",
            "graduation_year": "2025",
            "difficulty": "Medium-Hard",
            "candidate_name": "Rohan Sharma",
            "rounds": [
                {"round_name": "Round 1: Online Assessment", "details": "2 Coding Questions (1 Medium Array + 1 Medium Dynamic Programming) + 15 Work Style Questions. Cleared all test cases."},
                {"round_name": "Round 2: Technical Interview 1", "details": "Interviewer focused on Leadership Principle 'Customer Obsession' for 15 mins. Coding Q: 'Find lowest common ancestor in Binary Tree'. Follow-up: Handle null nodes & optimize space."},
                {"round_name": "Round 3: Technical Interview 2 & LP", "details": "Discussed past project architecture. Coding Q: 'Trapping Rain Water'. Solved using Two Pointers O(N) time and O(1) space."}
            ],
            "tips": [
                "Do not skip Amazon's 16 Leadership Principles! They carry equal weight as coding.",
                "Always communicate your thoughts out loud before typing any code."
            ],
            "topics_asked": ["Trees", "Two Pointers", "Dynamic Programming", "Amazon Leadership Principles"],
            "verdict": "Selected"
        },
        {
            "id": "exp-2",
            "company": "Google",
            "role": "Software Engineer (University Graduate)",
            "graduation_year": "2024",
            "difficulty": "Hard",
            "candidate_name": "Ananya Verma",
            "rounds": [
                {"round_name": "Round 1: OA", "details": "Google Online Challenge on HackerEarth. 2 Graph/Dynamic Programming questions."},
                {"round_name": "Round 2: Technical Interview 1", "details": "Question on Graph Shortest Path with modified edge weights. Used modified Dijkstra with priority queue."},
                {"round_name": "Round 3: Technical Interview 2", "details": "System & Data Structure design: 'Implement LRU Cache with TTL (Time-To-Live) support'."},
                {"round_name": "Round 4: Googliness & Leadership", "details": "Behavioral questions about team conflict, handling tight deadlines, and code reviews."}
            ],
            "tips": [
                "Practice writing syntax-correct code on Google Docs.",
                "Edge cases matter tremendously at Google!"
            ],
            "topics_asked": ["Graphs", "Dijkstra", "LRU Cache", "System Design"],
            "verdict": "Selected"
        },
        {
            "id": "exp-3",
            "company": "Microsoft",
            "role": "SDE-1",
            "graduation_year": "2025",
            "difficulty": "Medium",
            "candidate_name": "Tejaswani Patil",
            "rounds": [
                {"round_name": "Round 1: Online Test", "details": "3 Coding Questions on Codility. Covered Linked List, Strings, and Array Manipulation."},
                {"round_name": "Round 2: Tech Round 1", "details": "Detailed OS discussion: Virtual memory, paging vs segmentation, deadlock conditions. Coding: Reverse Linked List in K-groups."},
                {"round_name": "Round 3: Tech Round 2", "details": "OOP principles (Encapsulation, Polymorphism, Abstract classes vs Interfaces) + Design a Parking Lot system."}
            ],
            "tips": [
                "Strong grasp on OS & DBMS is a major differentiator for Microsoft rounds.",
                "Be solid on C++/Java memory fundamentals."
            ],
            "topics_asked": ["Linked List", "Operating Systems", "OOP Design", "DBMS"],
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
            "skills_required": ["Java", "Python", "Data Structures", "AWS", "Distributed Systems"],
            "salary_range": "₹18 - ₹24 LPA",
            "posted_date": "2 Days ago",
            "deadline": "2026-09-30",
            "apply_url": "https://amazon.jobs/en/jobs/demo-sde1",
            "description": "Join AWS team building high-scale distributed services. Responsible for writing clean, scalable software, participating in code reviews, and maintaining cloud infrastructure.",
            "recommended": True
        },
        {
            "id": "job-2",
            "title": "Graduate Engineer Trainee (GET)",
            "company": "Microsoft",
            "location": "Hyderabad / Remote",
            "job_type": "Full-time",
            "experience_level": "Freshers (2025/2026 Batch)",
            "skills_required": ["C++", "C#", "Azure", "OOP", "Data Structures"],
            "salary_range": "₹16 - ₹20 LPA",
            "posted_date": "1 Day ago",
            "deadline": "2026-10-15",
            "apply_url": "https://careers.microsoft.com/demo-get",
            "description": "Work with Azure Cloud platform teams. Great mentorship opportunity for graduating computer science students.",
            "recommended": True
        },
        {
            "id": "job-3",
            "title": "Associate Software Engineer",
            "company": "Google",
            "location": "Bengaluru / Gurugram",
            "job_type": "Full-time",
            "experience_level": "0-2 Years",
            "skills_required": ["C++", "Python", "Algorithms", "Machine Learning"],
            "salary_range": "₹22 - ₹28 LPA",
            "posted_date": "3 Days ago",
            "deadline": "2026-10-05",
            "apply_url": "https://careers.google.com/demo-ase",
            "description": "Develop next-gen features for Search & Cloud platforms. Focus on algorithmic efficiency and latency optimization.",
            "recommended": True
        },
        {
            "id": "job-4",
            "title": "Digital Software Engineer",
            "company": "TCS",
            "location": "Pan India",
            "job_type": "Full-time",
            "experience_level": "Freshers",
            "skills_required": ["Java", "SQL", "Spring Boot", "React"],
            "salary_range": "₹7 - ₹9 LPA",
            "posted_date": "4 Days ago",
            "deadline": "2026-09-25",
            "apply_url": "https://tcs.com/careers/demo-digital",
            "description": "TCS Digital profile hiring for high-impact Enterprise Transformation projects.",
            "recommended": False
        }
    ]

def get_seed_internships() -> List[Dict[str, Any]]:
    return [
        {
            "id": "intern-1",
            "title": "Software Engineering Intern (Summer 2027)",
            "company": "Google",
            "location": "Bengaluru, India",
            "mode": "On-site",
            "duration": "2 - 3 Months",
            "stipend": "₹1,15,000 / month",
            "skills_required": ["Python", "C++", "DSA", "Problem Solving"],
            "deadline": "2026-10-10",
            "apply_url": "https://careers.google.com/demo-intern",
            "description": "10-12 week summer internship working directly with Google engineering mentors on production codebase.",
            "recommended": True
        },
        {
            "id": "intern-2",
            "title": "SDE Intern",
            "company": "Amazon",
            "location": "Hyderabad, India",
            "mode": "Hybrid",
            "duration": "6 Months",
            "stipend": "₹80,000 / month",
            "skills_required": ["Java", "Data Structures", "Object Oriented Design"],
            "deadline": "2026-09-28",
            "apply_url": "https://amazon.jobs/demo-intern",
            "description": "6-month internship with potential for PPO (Pre-Placement Offer) based on performance.",
            "recommended": True
        },
        {
            "id": "intern-3",
            "title": "Frontend Developer Intern",
            "company": "Adobe",
            "location": "Noida / Remote",
            "mode": "Remote",
            "duration": "3 Months",
            "stipend": "₹75,000 / month",
            "skills_required": ["React", "JavaScript", "CSS3", "Redux/Tailwind"],
            "deadline": "2026-10-01",
            "apply_url": "https://adobe.com/careers/demo-intern",
            "description": "Build interactive web components for Creative Cloud web suite.",
            "recommended": True
        }
    ]

def get_seed_hackathons() -> List[Dict[str, Any]]:
    return [
        {
            "id": "hack-1",
            "name": "HackWithInfy 2026",
            "organizer": "Infosys",
            "theme": "Open Innovation & AI Solutions",
            "mode": "Online",
            "team_size": "1 - 3 Members",
            "registration_deadline": "2026-09-20",
            "event_date": "2026-10-01",
            "prize_pool": "₹5,00,000 + Direct PPI Interviews",
            "skills_focused": ["Python", "Machine Learning", "Web Dev", "DSA"],
            "link": "https://infosys.com/hackwithinfy"
        },
        {
            "id": "hack-2",
            "name": "Amazon Campus Hackathon",
            "organizer": "Amazon AWS",
            "theme": "Generative AI & Cloud Scale",
            "mode": "Online",
            "team_size": "2 - 4 Members",
            "registration_deadline": "2026-09-30",
            "event_date": "2026-10-15",
            "prize_pool": "₹8,00,000 + Amazon SDE Intern PPIs",
            "skills_focused": ["AWS", "LLMs", "Node.js", "Python"],
            "link": "https://aws.amazon.com/hackathon-demo"
        },
        {
            "id": "hack-3",
            "name": "Smart India Hackathon (SIH) 2026",
            "organizer": "Ministry of Education, Govt of India",
            "theme": "Smart Automation, Healthcare & Fintech",
            "mode": "Hybrid",
            "team_size": "6 Members",
            "registration_deadline": "2026-10-10",
            "event_date": "2026-11-05",
            "prize_pool": "₹1,00,000 per problem statement",
            "skills_focused": ["Full Stack", "IoT", "Mobile Dev", "AI"],
            "link": "https://sih.gov.in"
        }
    ]

def get_seed_resources() -> List[Dict[str, Any]]:
    return [
        {"id": "res-1", "title": "Striver's A2Z DSA Sheet", "category": "DSA Roadmap", "type": "Sheet", "url": "https://takeuforward.org", "description": "Complete step-by-step roadmap for mastering DSA from Basics to Advanced."},
        {"id": "res-2", "title": "NeetCode 150 Pattern Guide", "category": "Coding Patterns", "type": "Guide", "url": "https://neetcode.io", "description": "Curated 150 questions covering key interview patterns."},
        {"id": "res-3", "title": "DBMS Notes & SQL Cheat Sheet", "category": "Core CS", "type": "PDF/Notes", "url": "#", "description": "Quick revision notes on Normalization, ACID properties, and JOINs."},
        {"id": "res-4", "title": "Operating Systems - Process & Deadlocks", "category": "Core CS", "type": "Video Series", "url": "#", "description": "Detailed breakdown of CPU Scheduling, Semaphore, and Virtual Memory."},
        {"id": "res-5", "title": "System Design Primer by Donne Martin", "category": "System Design", "type": "GitHub Repo", "url": "https://github.com/donnemartin/system-design-primer", "description": "Learn how to design large-scale systems for tech interviews."}
    ]

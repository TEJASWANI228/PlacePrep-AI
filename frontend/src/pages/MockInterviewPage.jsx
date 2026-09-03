import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Sparkles, Target, Building2, Play, AlertCircle, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

export default function MockInterviewPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [role, setRole] = useState('Software Developer');
  const [company, setCompany] = useState('Google');
  const [interviewType, setInterviewType] = useState('Technical');
  const [difficulty, setDifficulty] = useState('Medium');
  const [questionCount, setQuestionCount] = useState(5);
  const [loading, setLoading] = useState(false);

  const roles = [
    { name: 'Software Developer', desc: 'DSA, OS, DBMS & Coding' },
    { name: 'Frontend Developer', desc: 'React, JS, CSS & UI Design' },
    { name: 'Backend Developer', desc: 'APIs, Databases & Scalability' },
    { name: 'Full Stack Developer', desc: 'System Design & Web Dev' },
    { name: 'Data Analyst', desc: 'SQL, Python & Data Structures' }
  ];

  const companies = ['Google', 'Microsoft', 'Amazon', 'Adobe', 'General Tech'];

  const interviewTypes = [
    { title: 'Technical Interview', desc: 'Core CS subjects, algorithms & system design' },
    { title: 'Behavioral Interview', desc: 'Leadership principles & STAR scenarios' },
    { title: 'Mixed Interview', desc: 'Combined coding + behavioral questions' }
  ];

  const difficulties = ['Easy', 'Medium', 'Hard'];

  const handleStart = async () => {
    setLoading(true);
    try {
      const res = await api.post('/interviews/setup', {
        role,
        company,
        interview_type: interviewType,
        difficulty,
        question_count: questionCount
      });
      addToast('AI Mock Interview initialized!', 'ai');
      navigate(`/interview/${res.data.id}`);
    } catch (err) {
      console.error("Interview setup failed:", err);
      addToast('Failed to setup interview session', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center mx-auto shadow-xl shadow-indigo-500/20">
          <Bot className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-extrabold dark:text-white text-slate-900">AI Mock Interview Room</h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Simulate high-stakes campus placement rounds with real-time AI response evaluation across 5 metrics.
        </p>
      </div>

      <Card hover={false} className="space-y-8 shadow-2xl p-6 sm:p-10">
        
        {/* 1. Target Role Selectable Cards */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">1. Select Target Role</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {roles.map((r) => (
              <div
                key={r.name}
                onClick={() => setRole(r.name)}
                className={`p-4 rounded-2xl border cursor-pointer transition ${
                  role === r.name
                    ? 'dark:bg-indigo-950/40 bg-indigo-50 border-indigo-500 text-indigo-400 dark:text-indigo-300 shadow-md'
                    : 'dark:bg-slate-950 bg-slate-50 dark:border-slate-800 border-slate-200 text-slate-400 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs dark:text-white text-slate-900">{r.name}</span>
                  {role === r.name && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                </div>
                <span className="text-[10px] text-slate-400 block">{r.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Target Company Selectable Cards */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">2. Target Company</label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {companies.map((c) => (
              <button
                key={c}
                onClick={() => setCompany(c)}
                className={`p-3 rounded-2xl border text-xs font-semibold transition ${
                  company === c
                    ? 'bg-purple-600 border-purple-500 text-white shadow-lg'
                    : 'dark:bg-slate-950 bg-slate-50 dark:border-slate-800 border-slate-200 text-slate-400 hover:border-slate-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Interview Type Cards */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">3. Interview Type</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {interviewTypes.map((t) => (
              <div
                key={t.title}
                onClick={() => setInterviewType(t.title.split(' ')[0])}
                className={`p-4 rounded-2xl border cursor-pointer transition ${
                  interviewType === t.title.split(' ')[0]
                    ? 'dark:bg-indigo-950/40 bg-indigo-50 border-indigo-500 text-indigo-300 shadow-md'
                    : 'dark:bg-slate-950 bg-slate-50 dark:border-slate-800 border-slate-200 text-slate-400 hover:border-slate-400'
                }`}
              >
                <h4 className="font-bold text-xs dark:text-white text-slate-900 mb-1">{t.title}</h4>
                <p className="text-[10px] text-slate-400">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty & Question Count Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">4. Difficulty Level</label>
            <div className="flex gap-2">
              {difficulties.map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition ${
                    difficulty === d
                      ? 'bg-slate-800 text-indigo-400 border-indigo-500'
                      : 'dark:bg-slate-950 bg-slate-100 text-slate-400 border-slate-800'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">5. Question Count</label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full dark:bg-slate-950 bg-slate-100 dark:text-white text-slate-900 text-xs font-semibold p-3 rounded-xl border dark:border-slate-800 border-slate-300 focus:outline-none"
            >
              <option value={5}>5 Questions (~15 mins)</option>
              <option value={10}>10 Questions (~30 mins)</option>
            </select>
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-4 border-t dark:border-slate-800 border-slate-200">
          <Button variant="ai" size="lg" className="w-full" onClick={handleStart} loading={loading}>
            START AI INTERVIEW
          </Button>
        </div>
      </Card>
    </div>
  );
}

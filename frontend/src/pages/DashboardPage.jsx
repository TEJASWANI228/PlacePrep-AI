import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CircularProgress from '../components/common/CircularProgress';
import AIInsightCard from '../components/ui/AIInsightCard';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { CardSkeleton } from '../components/ui/Skeleton';
import { 
  Sparkles, CheckSquare, Square, AlertTriangle, ArrowRight, 
  Code2, Bot, Briefcase, Trophy, LineChart, BookOpen, Flame, Zap, CheckCircle2, GraduationCap
} from 'lucide-react';
import { LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [todaysPlan, setTodaysPlan] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/dashboard');
        setData(res.data);
        setTodaysPlan(res.data.todays_plan || []);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const toggleTask = (id) => {
    setTodaysPlan(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  const welcomeName = data?.welcome_name || "Tejaswani";
  const readinessScore = data?.readiness_score || 78;
  
  // Dashboard breakdown per prompt guidelines
  const breakdown = {
    "DSA": 72,
    "Interview": 81,
    "Core CS": 68,
    "Resume": 90
  };

  const completedCount = todaysPlan.filter(t => t.completed).length;

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner Greeting */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900/70 via-purple-900/50 to-slate-900 border border-indigo-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-xl">
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            5-Day Preparation Streak Active
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Good Evening 👋
          </h1>
          <p className="text-sm text-slate-300 max-w-xl">
            Let's continue your placement preparation. You're on track for campus recruitment drives!
          </p>
        </div>

        <div className="flex items-center gap-3 z-10 w-full sm:w-auto">
          <Link to="/interview">
            <Button variant="ai" size="md">
              <Bot className="w-4 h-4" />
              Take Mock Interview
            </Button>
          </Link>
          <Link to="/dsa">
            <Button variant="secondary" size="md">
              <Code2 className="w-4 h-4" />
              Solve DSA
            </Button>
          </Link>
        </div>
      </div>

      {/* Grid Row 1: Placement Readiness Score & Detailed Sub-Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Placement Readiness Card */}
        <Card hover={false} className="flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Placement Readiness
            </h3>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full font-bold">Real-Time</span>
          </div>

          <div className="flex items-center justify-center py-2">
            <CircularProgress percentage={readinessScore} size={140} strokeWidth={12} />
          </div>

          {/* Sub-metrics: DSA 72%, Interview 81%, Core CS 68%, Resume 90% */}
          <div className="space-y-3">
            {Object.entries(breakdown).map(([subject, val]) => (
              <div key={subject} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="dark:text-slate-400 text-slate-600">{subject}</span>
                  <span className="dark:text-slate-200 text-slate-900">{val}%</span>
                </div>
                <ProgressBar percentage={val} height="h-2" />
              </div>
            ))}
          </div>
        </Card>

        {/* 1. Today's Preparation Plan */}
        <Card hover={false} className="flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-100 pb-3">
            <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-400" />
              TODAY'S PLAN
            </h3>
            <span className="text-xs text-indigo-400 font-bold bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
              {completedCount} / {todaysPlan.length} completed
            </span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto">
            {todaysPlan.map((task) => (
              <div 
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-start gap-3 ${
                  task.completed 
                    ? 'dark:bg-slate-950/40 bg-slate-100 dark:border-slate-800/50 border-slate-200 opacity-60' 
                    : 'dark:bg-slate-950/80 bg-slate-50 dark:border-slate-800 border-slate-200 hover:border-slate-400'
                }`}
              >
                <button className="mt-0.5 shrink-0">
                  {task.completed ? <CheckSquare className="w-5 h-5 text-emerald-400" /> : <Square className="w-5 h-5 text-slate-400" />}
                </button>
                <div className="flex-1">
                  <p className={`text-xs font-semibold ${task.completed ? 'line-through dark:text-slate-400 text-slate-500' : 'dark:text-white text-slate-900'}`}>
                    {task.task}
                  </p>
                  <span className="text-[10px] text-indigo-400 font-bold uppercase mt-1 block">
                    {task.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Link to="/dsa" className="text-xs text-indigo-400 font-semibold hover:underline flex items-center justify-center gap-1 pt-2">
            View full preparation roadmap
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        {/* 2. Continue Learning Module */}
        <Card hover={false} className="flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-100 pb-3">
            <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-400" />
              Continue Learning
            </h3>
            <span className="text-xs bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full font-bold">In Progress</span>
          </div>

          <div className="space-y-4 flex-1">
            <div className="p-4 rounded-2xl dark:bg-slate-950/80 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">Recommended Topic</span>
              <h4 className="font-extrabold text-lg dark:text-white text-slate-900">Dynamic Programming</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                "You're improving here. Complete 3 more problems to lock in your algorithm pattern skills."
              </p>
            </div>

            <div className="p-3 rounded-xl dark:bg-slate-950 bg-slate-100 border dark:border-slate-800 border-slate-200 flex justify-between items-center text-xs">
              <span className="text-slate-400">Current Topic Mastery</span>
              <strong className="text-purple-400 font-bold">62% (Medium Level)</strong>
            </div>
          </div>

          <Link to="/dsa?topic=Dynamic Programming" className="w-full">
            <Button variant="primary" size="md" className="w-full">
              Continue Practice
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </Card>

      </div>

      {/* Grid Row 2: AI Recommendation Insight & Upcoming Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 3. AI Recommendation Insight Card */}
        <AIInsightCard
          title="✨ AI INSIGHT"
          insight="Your DSA performance is strong in Arrays, but Dynamic Programming needs more practice."
          recommendation="Solve 3 Medium DP problems before your upcoming mock technical interview."
          actionText="View Recommendations"
          actionLink="/dsa"
          className="lg:col-span-1"
        />

        {/* 4. Upcoming Opportunities Module */}
        <Card hover={false} className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-100 pb-3">
            <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              Upcoming Opportunities For You
            </h3>
            <Link to="/jobs" className="text-xs text-indigo-400 font-bold hover:underline">
              Explore All Opportunities
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Internship */}
            <div className="p-4 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full">INTERNSHIP</span>
                <span className="text-[10px] text-slate-500">Google</span>
              </div>
              <h4 className="font-bold text-xs dark:text-white text-slate-900">Software Intern 2027</h4>
              <p className="text-[11px] text-emerald-400 font-bold">₹1,15,000 / mo</p>
              <Link to="/internships" className="block text-[11px] text-indigo-400 font-semibold hover:underline pt-1">
                Apply Now →
              </Link>
            </div>

            {/* Job */}
            <div className="p-4 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full">FULL-TIME</span>
                <span className="text-[10px] text-slate-500">Amazon</span>
              </div>
              <h4 className="font-bold text-xs dark:text-white text-slate-900">SDE - 1 (Freshers)</h4>
              <p className="text-[11px] text-indigo-400 font-bold">₹18 - ₹24 LPA</p>
              <Link to="/jobs" className="block text-[11px] text-indigo-400 font-semibold hover:underline pt-1">
                View Role →
              </Link>
            </div>

            {/* Hackathon */}
            <div className="p-4 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full">HACKATHON</span>
                <span className="text-[10px] text-amber-400 font-bold">Ends in 4 days</span>
              </div>
              <h4 className="font-bold text-xs dark:text-white text-slate-900">HackWithInfy 2026</h4>
              <p className="text-[11px] text-amber-300 font-bold">₹5 LPA + PPI Pass</p>
              <Link to="/hackathons" className="block text-[11px] text-indigo-400 font-semibold hover:underline pt-1">
                Register →
              </Link>
            </div>

          </div>
        </Card>

      </div>

      {/* Progress Over Time Recharts Chart */}
      <Card hover={false} className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
              <LineChart className="w-4 h-4 text-indigo-400" />
              Readiness Score Growth Trend
            </h3>
            <p className="text-xs text-slate-400">Weekly overall readiness vs DSA & interview score history</p>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">+26% Growth</span>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ReLineChart data={data?.progress_over_time || []}>
              <XAxis dataKey="week" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} 
              />
              <Line type="monotone" dataKey="overall_readiness" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} name="Readiness Score" />
              <Line type="monotone" dataKey="dsa_score" stroke="#a855f7" strokeWidth={2} strokeDasharray="3 3" name="DSA Accuracy" />
              <Line type="monotone" dataKey="interview_score" stroke="#ec4899" strokeWidth={2} strokeDasharray="3 3" name="Interview Score" />
            </ReLineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

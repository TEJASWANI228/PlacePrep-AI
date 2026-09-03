import React, { useState, useEffect } from 'react';
import { LineChart as ReLineChart, Line, BarChart as ReBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { LineChart, Trophy, Target, CheckCircle2, Flame, AlertTriangle, Sparkles } from 'lucide-react';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import api from '../services/api';

export default function ProgressPage() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await api.get('/progress');
        setProgress(res.data);
      } catch (err) {
        console.error("Fetch progress error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  if (loading) return <div className="py-20 text-center text-slate-500 text-sm">Loading analytics dashboard...</div>;
  if (!progress) return <div className="py-20 text-center text-slate-400 text-sm">Progress data unavailable.</div>;

  const topicPerformance = progress.topic_performance || [];
  const weeklyHistory = progress.weekly_history || [];

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b dark:border-slate-800 border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 flex items-center gap-3">
          <LineChart className="w-7 h-7 text-indigo-400" />
          Placement Analytics & Progress Dashboard
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Track algorithmic accuracy, topic mastery, interview response quality, and weekly prep momentum.
        </p>
      </div>

      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card hover={false} padding="p-5" className="space-y-1">
          <span className="text-xs text-slate-400 font-semibold block">DSA Solved</span>
          <strong className="text-2xl font-extrabold dark:text-white text-slate-900">{progress.dsa_solved_count}/{progress.total_questions}</strong>
          <span className="text-[10px] text-emerald-400 block font-medium">+8 this week</span>
        </Card>

        <Card hover={false} padding="p-5" className="space-y-1">
          <span className="text-xs text-slate-400 font-semibold block">DSA Accuracy</span>
          <strong className="text-2xl font-extrabold text-indigo-400">{progress.dsa_accuracy}%</strong>
          <span className="text-[10px] text-indigo-300 block font-medium">Beats 82% of candidates</span>
        </Card>

        <Card hover={false} padding="p-5" className="space-y-1">
          <span className="text-xs text-slate-400 font-semibold block">Mock Interviews</span>
          <strong className="text-2xl font-extrabold text-purple-400">{progress.total_interviews} Completed</strong>
          <span className="text-[10px] text-slate-400 block font-medium">Avg Score: {progress.avg_interview_score}/100</span>
        </Card>

        <Card hover={false} padding="p-5" className="space-y-1">
          <span className="text-xs text-slate-400 font-semibold block">Active Streak</span>
          <strong className="text-2xl font-extrabold text-amber-400 flex items-center gap-1">
            <Flame className="w-6 h-6 fill-amber-400 text-amber-400" />
            {progress.daily_streak} Days
          </strong>
          <span className="text-[10px] text-amber-300 block font-medium">Keep it up!</span>
        </Card>
      </div>

      {/* Your Progress This Week & Areas That Need Attention */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card hover={false} className="space-y-4">
          <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Your Progress This Week
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
              <span>Problems Solved</span>
              <strong className="text-emerald-400">+8 Medium Problems</strong>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
              <span>Mock Interviews Taken</span>
              <strong className="text-indigo-400">1 Amazon Technical Round</strong>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
              <span>Readiness Score Increase</span>
              <strong className="text-purple-400">+4% Growth</strong>
            </div>
          </div>
        </Card>

        <Card hover={false} className="space-y-4 border-amber-500/20">
          <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Areas That Need Attention
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border border-amber-500/20 space-y-1">
              <strong className="text-amber-400 block font-bold">Dynamic Programming (45% Accuracy)</strong>
              <p className="text-slate-400">Practice 3 additional DP problems to increase algorithm speed.</p>
            </div>
            <div className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border border-amber-500/20 space-y-1">
              <strong className="text-amber-400 block font-bold">Operating Systems (60% Rating)</strong>
              <p className="text-slate-400">Revise process scheduling, deadlocks, and virtual memory concepts.</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Grid Row 3: Recharts Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Topic Mastery Bar Chart */}
        <Card hover={false} className="space-y-4">
          <h3 className="font-bold text-base dark:text-white text-slate-900">Topic Performance & Accuracy (%)</h3>
          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={topicPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="topic" stroke="#64748b" fontSize={10} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="accuracy" fill="#6366f1" radius={[6, 6, 0, 0]} name="Accuracy %" />
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weekly Progress Line Chart */}
        <Card hover={false} className="space-y-4">
          <h3 className="font-bold text-base dark:text-white text-slate-900">Weekly Activity & Solved Trend</h3>
          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <ReLineChart data={weeklyHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="dsa" stroke="#a855f7" strokeWidth={3} dot={{ r: 5 }} name="DSA Solved" />
                <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} name="Accuracy %" />
              </ReLineChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>
    </div>
  );
}

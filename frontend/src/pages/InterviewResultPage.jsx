import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Bot, Trophy, CheckCircle2, AlertTriangle, Sparkles, ArrowRight, RotateCcw, Award } from 'lucide-react';
import CircularProgress from '../components/common/CircularProgress';
import ProgressBar from '../components/ui/ProgressBar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import api from '../services/api';

export default function InterviewResultPage() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await api.get(`/interviews/${id}/result`);
        setSession(res.data);
      } catch (err) {
        console.error("Fetch result error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [id]);

  if (loading) return <div className="py-20 text-center text-slate-500 text-sm">Generating evaluation report...</div>;
  if (!session) return <div className="py-20 text-center text-slate-400 text-sm">Session not found.</div>;

  const score = session.overall_score || 78;
  const breakdown = session.breakdown || {
    "Technical Knowledge": 82,
    "Problem Solving": 75,
    "Communication": 70,
    "Completeness": 80
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Top Banner Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-900/70 via-purple-900/50 to-slate-900 border border-indigo-500/20 text-center space-y-4 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
          <Award className="w-4 h-4 text-emerald-400" />
          Mock Interview Completed
        </div>

        <h1 className="text-3xl font-extrabold text-white">Interview Evaluation Report</h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          {session.company} • {session.role} ({session.interview_type})
        </p>

        <div className="flex justify-center pt-2">
          <CircularProgress percentage={score} size={150} strokeWidth={14} />
        </div>
      </div>

      {/* Grid Row 1: Detailed Radial Metric Breakdown & Strengths/Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Metric Breakdown */}
        <Card hover={false} className="space-y-5">
          <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-indigo-400" />
            Evaluation Score Breakdown
          </h3>

          <div className="space-y-3">
            {Object.entries(breakdown).map(([metric, val]) => (
              <div key={metric} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="dark:text-slate-300 text-slate-700">{metric}</span>
                  <span className="text-indigo-400">{val}%</span>
                </div>
                <ProgressBar percentage={val} height="h-2" />
              </div>
            ))}
          </div>
        </Card>

        {/* Strengths & Weaknesses */}
        <Card hover={false} className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Strengths
              </h4>
              <div className="flex flex-wrap gap-2">
                {session.strong_areas?.map((item, idx) => (
                  <span key={idx} className="text-xs bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded-xl border border-emerald-500/20 font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-400" /> Areas to Improve
              </h4>
              <div className="flex flex-wrap gap-2">
                {session.weak_areas?.map((item, idx) => (
                  <span key={idx} className="text-xs bg-amber-500/10 text-amber-300 px-3 py-1 rounded-xl border border-amber-500/20 font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Recommendation Box */}
          <div className="p-4 rounded-2xl dark:bg-indigo-950/40 bg-indigo-50 border border-indigo-500/30 space-y-1 text-xs">
            <h5 className="font-bold text-indigo-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              AI Feedback
            </h5>
            <p className="dark:text-slate-300 text-slate-700 leading-relaxed italic">
              "{session.ai_recommendation}"
            </p>
          </div>
        </Card>

      </div>

      {/* Your Next Best Step Actionable Section */}
      <Card hover={false} className="border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 to-slate-900 p-6 space-y-4">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          Your Next Best Step
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Based on this mock evaluation, solve 3 Medium Dynamic Programming problems and revise OS Process Scheduling before taking your next interview round.
        </p>
        <div className="pt-2 flex items-center gap-3">
          <Link to="/dsa?topic=Dynamic Programming">
            <Button variant="ai" size="sm">
              Practice Recommended DP Problems
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
          <Link to="/interview">
            <Button variant="secondary" size="sm">
              <RotateCcw className="w-3.5 h-3.5" />
              Try Another Interview
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

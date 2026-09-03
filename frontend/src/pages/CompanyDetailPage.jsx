import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Building2, ArrowLeft, Code2, BookOpenCheck, CheckCircle2, Sparkles } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import api from '../services/api';

export default function CompanyDetailPage() {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await api.get(`/companies/${id}`);
        setCompany(res.data);
      } catch (err) {
        console.error("Fetch company detail error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, [id]);

  if (loading) return <div className="py-20 text-center text-slate-500 text-sm">Loading company guide...</div>;
  if (!company) return <div className="py-20 text-center text-slate-400 text-sm">Company not found.</div>;

  const breakdown = company.readiness_breakdown || { DSA: 80, "Core CS": 70, Interview: 60 };

  return (
    <div className="space-y-8 pb-12">
      {/* Back & Header */}
      <div className="flex items-center gap-3">
        <Link to="/companies" className="p-2 rounded-xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 text-slate-400 hover:text-white transition">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white p-2 flex items-center justify-center shadow">
            <img src={company.logo_url} alt={company.name} className="max-h-8 max-w-8 object-contain" />
          </div>
          <div>
            <h1 className="text-2xl font-bold dark:text-white text-slate-900">{company.name} Placement Preparation Guide</h1>
            <p className="text-xs text-slate-400">Target Difficulty: {company.difficulty}</p>
          </div>
        </div>
      </div>

      {/* Grid Row 1: Hiring Gauges & Hiring Process */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Readiness Weight Breakdown */}
        <Card hover={false} className="space-y-6">
          <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            Hiring Assessment Breakdown
          </h3>

          <div className="space-y-4">
            {Object.entries(breakdown).map(([subject, val]) => (
              <div key={subject} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="dark:text-slate-300 text-slate-700">{subject}</span>
                  <span className="text-indigo-400">{val}%</span>
                </div>
                <ProgressBar percentage={val} height="h-2" />
              </div>
            ))}
          </div>

          <div className="pt-2 border-t dark:border-slate-800 border-slate-100">
            <span className="text-xs font-semibold text-slate-400 block mb-2">FREQUENTLY ASKED TOPICS</span>
            <div className="flex flex-wrap gap-2">
              {company.frequent_topics?.map(t => (
                <span key={t} className="text-xs dark:bg-slate-950 bg-slate-100 text-indigo-400 px-3 py-1 rounded-xl border border-indigo-500/20 font-semibold">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* Hiring Process Rounds */}
        <Card hover={false} className="space-y-4 lg:col-span-2">
          <h3 className="font-bold text-base dark:text-white text-slate-900">Hiring Round Structure</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {company.hiring_process?.map((round, idx) => (
              <div key={idx} className="p-4 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-indigo-600/20 text-indigo-400 font-bold text-xs flex items-center justify-center shrink-0 border border-indigo-500/30">
                  R{idx + 1}
                </span>
                <p className="text-xs dark:text-slate-300 text-slate-700 font-medium leading-relaxed">{round}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t dark:border-slate-800 border-slate-100">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Top Candidate Preparation Tips</h4>
            <div className="space-y-2">
              {company.preparation_tips?.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs dark:text-slate-300 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

      </div>

      {/* Grid Row 2: Frequently Asked Questions */}
      <Card hover={false} className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-indigo-400" />
            Top {company.name} DSA Questions ({company.questions?.length || 0})
          </h3>
          <Link to="/dsa" className="text-xs text-indigo-400 font-semibold hover:underline">
            View All Questions
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {company.questions?.map((q) => (
            <div key={q.id} className="p-4 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs dark:text-white text-slate-900">{q.title}</h4>
                <span className="text-[10px] text-slate-400">{q.topic} • {q.difficulty}</span>
              </div>
              <Link to={`/dsa/${q.id}`}>
                <Button variant="primary" size="sm">
                  Solve
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

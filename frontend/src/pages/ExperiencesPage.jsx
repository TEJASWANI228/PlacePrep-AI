import React, { useState, useEffect } from 'react';
import { BookOpenCheck, Sparkles, Filter, CheckCircle2, XCircle, ArrowRight, User } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import api from '../services/api';

export default function ExperiencesPage() {
  const { addToast } = useToast();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companyFilter, setCompanyFilter] = useState('All');
  
  const [aiSummary, setAiSummary] = useState(null);
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    const fetchExperiences = async () => {
      setLoading(true);
      try {
        const params = {};
        if (companyFilter !== 'All') params.company = companyFilter;
        const res = await api.get('/experiences', { params });
        setExperiences(res.data);
      } catch (err) {
        console.error("Fetch experiences error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchExperiences();
  }, [companyFilter]);

  const handleAiSummarize = async () => {
    setLoadingSummary(true);
    try {
      const res = await api.post(`/experiences/summarize?company=${encodeURIComponent(companyFilter === 'All' ? 'Amazon' : companyFilter)}`);
      setAiSummary(res.data);
      addToast('AI Experience Summary generated!', 'ai');
    } catch (err) {
      console.error("Summarize error:", err);
    } finally {
      setLoadingSummary(false);
    }
  };

  const companies = ['All', 'Amazon', 'Google', 'Microsoft', 'Adobe', 'TCS'];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b dark:border-slate-800 border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 flex items-center gap-3">
            <BookOpenCheck className="w-7 h-7 text-indigo-400" />
            Interview Experiences & Transcripts
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Community knowledge platform for campus placement interview rounds and candidate strategies.
          </p>
        </div>

        <Button variant="ai" size="md" onClick={handleAiSummarize} loading={loadingSummary}>
          <Sparkles className="w-4 h-4 text-indigo-300" />
          Summarize Experiences with AI
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-bold text-slate-400 mr-2">COMPANY:</span>
        {companies.map((c) => (
          <button
            key={c}
            onClick={() => setCompanyFilter(c)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
              companyFilter === c
                ? 'bg-indigo-600 text-white shadow-md'
                : 'dark:bg-slate-900 bg-white dark:text-slate-400 text-slate-700 dark:hover:text-white hover:text-slate-900 border dark:border-slate-800 border-slate-200'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* AI Summary Banner */}
      {aiSummary && (
        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/70 to-purple-950/50 border border-indigo-500/30 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-indigo-500/30 pb-3">
            <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              AI Synthesized Interview Patterns ({companyFilter})
            </div>
            <button onClick={() => setAiSummary(null)} className="text-xs text-slate-400 hover:text-white">Close</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <h4 className="font-bold text-slate-300 mb-2">Frequently Asked Topics</h4>
              <div className="flex flex-wrap gap-1.5">
                {aiSummary.frequently_asked_topics?.map(t => (
                  <Badge key={t} variant="ai">{t}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-300 mb-2">Common Round Breakdown</h4>
              <div className="space-y-1 text-slate-400">
                {aiSummary.common_rounds?.map((r, i) => (
                  <p key={i}>• {r}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Experiences List */}
      {loading ? (
        <div className="py-20 text-center text-slate-500 text-sm">Loading candidate experiences...</div>
      ) : (
        <div className="space-y-6">
          {experiences.map((exp) => (
            <Card key={exp.id} hover={false} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b dark:border-slate-800 border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg dark:text-white text-slate-900">{exp.company} - {exp.role}</h3>
                    <Badge variant={exp.verdict === 'Selected' ? 'solved' : 'hard'}>
                      {exp.verdict}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Candidate: {exp.candidate_name} • Batch {exp.graduation_year}</p>
                </div>
                <span className="text-xs font-semibold dark:bg-slate-950 bg-slate-100 dark:text-indigo-300 text-indigo-700 px-3 py-1 rounded-xl border dark:border-slate-800 border-slate-200">
                  Difficulty: {exp.difficulty}
                </span>
              </div>

              {/* Rounds Breakdown */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interview Rounds Breakdown</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {exp.rounds?.map((r, i) => (
                    <div key={i} className="p-3.5 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 text-xs space-y-1">
                      <strong className="text-indigo-400 block font-bold">{r.round_name}</strong>
                      <p className="text-slate-400 leading-relaxed">{r.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Topic tags for DSA, DBMS, OOP, OS, System Design */}
              <div className="pt-2 flex flex-wrap gap-2">
                {exp.topics_asked?.map(t => (
                  <span key={t} className="text-[10px] font-bold dark:bg-slate-950 bg-slate-100 text-indigo-400 px-2.5 py-0.5 rounded-md border dark:border-slate-800 border-slate-200">
                    #{t}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

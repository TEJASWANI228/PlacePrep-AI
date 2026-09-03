import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowRight, Sparkles, Code2, BookOpenCheck } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import api from '../services/api';

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await api.get('/companies');
        setCompanies(res.data);
      } catch (err) {
        console.error("Fetch companies error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b dark:border-slate-800 border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 flex items-center gap-3">
          <Building2 className="w-7 h-7 text-indigo-400" />
          Target Company Hiring Hub
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Explore hiring pattern breakdowns, frequently asked DSA questions, and candidate experiences for top tech companies.
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-500 text-sm">Loading company profiles...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((comp) => {
            const breakdown = comp.readiness_breakdown || { DSA: 80, "Core CS": 70, Interview: 60 };
            return (
              <Card 
                key={comp.id}
                className="flex flex-col justify-between space-y-6 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white p-2 flex items-center justify-center shadow">
                      <img src={comp.logo_url} alt={comp.name} className="max-h-8 max-w-8 object-contain" />
                    </div>
                    <Badge variant={comp.difficulty.toLowerCase().includes('hard') ? 'hard' : 'medium'}>
                      {comp.difficulty}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-bold dark:text-white text-slate-900 group-hover:text-indigo-400 transition mb-2">
                    {comp.name}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">
                    {comp.overview}
                  </p>

                  {/* Readiness Breakdown Gauges */}
                  <div className="space-y-2 mb-4 p-3 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200">
                    {Object.entries(breakdown).map(([subject, val]) => (
                      <div key={subject} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-400">{subject} Weight</span>
                          <span className="text-indigo-400 font-semibold">{val}%</span>
                        </div>
                        <ProgressBar percentage={val} height="h-1.5" />
                      </div>
                    ))}
                  </div>

                  {/* Frequent topics chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {comp.frequent_topics?.slice(0, 4).map((topic) => (
                      <span key={topic} className="text-[10px] dark:bg-slate-950 bg-slate-100 dark:text-slate-300 text-slate-700 px-2 py-0.5 rounded border dark:border-slate-800 border-slate-200">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t dark:border-slate-800 border-slate-100">
                  <Link to={`/companies/${comp.id}`} className="w-full">
                    <Button variant="primary" size="sm" className="w-full">
                      View Hiring Guide & Questions
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

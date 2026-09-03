import React, { useState, useEffect } from 'react';
import { Briefcase, Building2, MapPin, ExternalLink, Sparkles, Bookmark, Search } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import api from '../services/api';

export default function JobsPage() {
  const { addToast } = useToast();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('All');
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const params = {};
        if (roleFilter !== 'All') params.role = roleFilter;
        const res = await api.get('/jobs', { params });
        setJobs(res.data);
      } catch (err) {
        console.error("Fetch jobs error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [roleFilter]);

  const toggleBookmark = async (e, job) => {
    e.preventDefault();
    try {
      if (bookmarkedIds.has(job.id)) {
        setBookmarkedIds(prev => { const next = new Set(prev); next.delete(job.id); return next; });
        addToast(`Removed "${job.title}" from saved items`, 'info');
      } else {
        await api.post('/bookmarks', {
          item_type: 'job',
          item_id: job.id,
          item_title: job.title,
          item_subtitle: `${job.company} • ${job.location}`
        });
        setBookmarkedIds(prev => new Set(prev).add(job.id));
        addToast(`Job "${job.title}" saved to bookmarks!`, 'success');
      }
    } catch (err) {
      addToast('Failed to save bookmark', 'error');
    }
  };

  const roles = ['All', 'Software Development', 'Graduate Engineer', 'Associate Software'];

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b dark:border-slate-800 border-slate-200 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 flex items-center gap-3">
              <Briefcase className="w-7 h-7 text-indigo-400" />
              Full-Time Job Opportunities
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Find your next full-time engineering opportunity matched to your skills.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-bold text-slate-400 mr-2">ROLE:</span>
        {roles.map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
              roleFilter === r
                ? 'bg-indigo-600 text-white shadow-md'
                : 'dark:bg-slate-900 bg-white dark:text-slate-400 text-slate-700 dark:hover:text-white hover:text-slate-900 border dark:border-slate-800 border-slate-200'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Jobs Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-500 text-sm">Loading job opportunities...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => {
            const isSaved = bookmarkedIds.has(job.id);

            return (
              <Card key={job.id} className="flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-bold text-lg dark:text-white text-slate-900 mb-1">{job.title}</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                        <span className="font-semibold text-indigo-400 flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" /> {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {job.location}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {job.recommended && <Badge variant="ai">Recommended</Badge>}
                      <button 
                        onClick={(e) => toggleBookmark(e, job)}
                        className="p-1.5 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-100 text-slate-400"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-indigo-400 text-indigo-400' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 my-3">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {job.skills_required?.map(sk => (
                      <span key={sk} className="text-[10px] dark:bg-slate-950 bg-slate-100 dark:text-slate-300 text-slate-700 px-2 py-0.5 rounded border dark:border-slate-800 border-slate-200">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t dark:border-slate-800 border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-400 block">{job.salary_range}</span>
                    <span className="text-[10px] text-slate-500">Deadline: {job.deadline}</span>
                  </div>

                  <a href={job.apply_url} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="sm">
                      Apply Now
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Button>
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

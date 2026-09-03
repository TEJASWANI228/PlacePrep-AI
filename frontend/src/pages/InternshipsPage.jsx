import React, { useState, useEffect } from 'react';
import { GraduationCap, Building2, MapPin, ExternalLink, Sparkles, Bookmark } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import api from '../services/api';

export default function InternshipsPage() {
  const { addToast } = useToast();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modeFilter, setModeFilter] = useState('All');
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  useEffect(() => {
    const fetchInternships = async () => {
      setLoading(true);
      try {
        const params = {};
        if (modeFilter !== 'All') params.mode = modeFilter;
        const res = await api.get('/internships', { params });
        setInternships(res.data);
      } catch (err) {
        console.error("Fetch internships error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, [modeFilter]);

  const toggleBookmark = async (e, item) => {
    e.preventDefault();
    try {
      if (bookmarkedIds.has(item.id)) {
        setBookmarkedIds(prev => { const next = new Set(prev); next.delete(item.id); return next; });
        addToast(`Removed "${item.title}" from saved items`, 'info');
      } else {
        await api.post('/bookmarks', {
          item_type: 'internship',
          item_id: item.id,
          item_title: item.title,
          item_subtitle: `${item.company} • ${item.stipend}`
        });
        setBookmarkedIds(prev => new Set(prev).add(item.id));
        addToast(`Internship "${item.title}" bookmarked!`, 'success');
      }
    } catch (err) {
      addToast('Failed to bookmark internship', 'error');
    }
  };

  const modes = ['All', 'On-site', 'Remote', 'Hybrid'];

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b dark:border-slate-800 border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 flex items-center gap-3">
          <GraduationCap className="w-7 h-7 text-indigo-400" />
          Campus Internship Portal
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Apply to summer and 6-month internships with high PPO conversion rates.
        </p>
      </div>

      {/* Mode Filters */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-slate-400 mr-2">MODE:</span>
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setModeFilter(m)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
              modeFilter === m
                ? 'bg-indigo-600 text-white shadow-md'
                : 'dark:bg-slate-900 bg-white dark:text-slate-400 text-slate-700 dark:hover:text-white hover:text-slate-900 border dark:border-slate-800 border-slate-200'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Internships Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-500 text-sm">Loading internship listings...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internships.map((item) => {
            const isSaved = bookmarkedIds.has(item.id);

            return (
              <Card key={item.id} className="flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-bold text-lg dark:text-white text-slate-900 mb-1">{item.title}</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                        <span className="font-semibold text-indigo-400 flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" /> {item.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {item.location} ({item.mode})
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {item.recommended && (
                        <span className="text-[10px] font-bold bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-500/30 flex items-center gap-1 shrink-0">
                          <Sparkles className="w-3 h-3 text-indigo-400" /> 92% profile match
                        </span>
                      )}
                      <button 
                        onClick={(e) => toggleBookmark(e, item)}
                        className="p-1.5 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-100 text-slate-400"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-indigo-400 text-indigo-400' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 my-3">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.skills_required?.map(sk => (
                      <span key={sk} className="text-[10px] dark:bg-slate-950 bg-slate-100 dark:text-slate-300 text-slate-700 px-2 py-0.5 rounded border dark:border-slate-800 border-slate-200">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t dark:border-slate-800 border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-400 block">{item.stipend}</span>
                    <span className="text-[10px] text-slate-500">Duration: {item.duration}</span>
                  </div>

                  <a href={item.apply_url} target="_blank" rel="noopener noreferrer">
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

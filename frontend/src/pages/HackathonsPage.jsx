import React, { useState, useEffect } from 'react';
import { Trophy, Calendar, Users, ExternalLink, Clock, Sparkles } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import api from '../services/api';

export default function HackathonsPage() {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modeFilter, setModeFilter] = useState('All');

  useEffect(() => {
    const fetchHackathons = async () => {
      setLoading(true);
      try {
        const params = {};
        if (modeFilter !== 'All') params.mode = modeFilter;
        const res = await api.get('/hackathons', { params });
        setHackathons(res.data);
      } catch (err) {
        console.error("Fetch hackathons error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHackathons();
  }, [modeFilter]);

  const modes = ['All', 'Online', 'Offline', 'Hybrid'];

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b dark:border-slate-800 border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 flex items-center gap-3">
          <Trophy className="w-7 h-7 text-amber-400" />
          Hackathons & Corporate Challenges
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Compete in high-value coding challenges for cash prizes, swags, and direct Pre-Placement Interviews (PPIs).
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
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'dark:bg-slate-900 bg-white dark:text-slate-400 text-slate-700 dark:hover:text-white hover:text-slate-900 border dark:border-slate-800 border-slate-200'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Hackathons Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-500 text-sm">Loading hackathon schedule...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hackathons.map((h) => (
            <Card key={h.id} className="flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <Badge variant="default">{h.mode}</Badge>
                  <Badge variant="countdown">Ends in 4 days</Badge>
                </div>

                <h3 className="font-bold text-lg dark:text-white text-slate-900 mb-1">{h.name}</h3>
                <p className="text-xs text-indigo-400 font-semibold mb-3">Organizer: {h.organizer}</p>

                <div className="p-3 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2 text-xs mb-4">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Theme</span>
                    <strong className="dark:text-slate-200 text-slate-900">{h.theme}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Prize Pool / PPI Pass</span>
                    <strong className="text-emerald-400">{h.prize_pool}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-500" /> {h.team_size}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" /> Event: {h.event_date}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t dark:border-slate-800 border-slate-100">
                <a href={h.link} target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button variant="secondary" size="sm" className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold border-none">
                    Register for Hackathon
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

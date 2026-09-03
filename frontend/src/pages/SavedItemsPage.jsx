import React, { useState, useEffect } from 'react';
import { Bookmark, Trash2, Code2, Briefcase, GraduationCap } from 'lucide-react';
import api from '../services/api';

export default function SavedItemsPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const res = await api.get('/bookmarks');
        setBookmarks(res.data);
      } catch (err) {
        console.error("Fetch bookmarks error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, []);

  const handleRemove = async (id) => {
    try {
      await api.delete(`/bookmarks/${id}`);
      setBookmarks(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error("Remove bookmark error:", err);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
          <Bookmark className="w-7 h-7 text-indigo-400" />
          Saved Items & Bookmarks
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Quick access to your bookmarked DSA questions, jobs, internships, and interview experiences.
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-500 text-sm">Loading bookmarks...</div>
      ) : bookmarks.length === 0 ? (
        <div className="py-20 text-center bg-slate-900 border border-slate-800 rounded-3xl space-y-3">
          <Bookmark className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No saved items yet</h3>
          <p className="text-xs text-slate-400">Bookmark questions or jobs to access them quickly later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookmarks.map((bm) => (
            <div key={bm.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-white">{bm.item_title}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{bm.item_subtitle}</p>
              </div>
              <button
                onClick={() => handleRemove(bm.id)}
                className="p-2 text-rose-400 hover:bg-rose-950/30 rounded-xl transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { BookMarked, ExternalLink, Sparkles, BookOpen } from 'lucide-react';
import api from '../services/api';

export default function ResourcesPage() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Demo learning resources fallback
    setResources([
      { id: "res-1", title: "Striver's A2Z DSA Sheet", category: "DSA Roadmap", type: "Roadmap Sheet", url: "https://takeuforward.org", description: "Complete step-by-step roadmap for mastering DSA from Basics to Advanced." },
      { id: "res-2", title: "NeetCode 150 Pattern Guide", category: "Coding Patterns", type: "Pattern Guide", url: "https://neetcode.io", description: "Curated 150 questions covering key interview patterns." },
      { id: "res-3", title: "DBMS Notes & SQL Cheat Sheet", category: "Core CS", type: "PDF/Notes", url: "#", description: "Quick revision notes on Normalization, ACID properties, and JOINs." },
      { id: "res-4", title: "Operating Systems - Process & Deadlocks", category: "Core CS", type: "Video Series", url: "#", description: "Detailed breakdown of CPU Scheduling, Semaphore, and Virtual Memory." },
      { id: "res-5", title: "System Design Primer by Donne Martin", category: "System Design", type: "GitHub Repo", url: "https://github.com/donnemartin/system-design-primer", description: "Learn how to design large-scale systems for tech interviews." }
    ]);
    setLoading(false);
  }, []);

  return (
    <div className="space-y-8 pb-12">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
          <BookMarked className="w-7 h-7 text-indigo-400" />
          Placement Learning Resources
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Hand-picked study sheets, core CS cheat sheets, and system design roadmaps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((r) => (
          <div key={r.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition duration-300 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-bold bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-500/20 mb-3 inline-block">
                {r.category}
              </span>
              <h3 className="font-bold text-lg text-white mb-2">{r.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">{r.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">{r.type}</span>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition"
              >
                Access Resource
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

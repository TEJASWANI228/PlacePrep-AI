import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AIInsightCard({
  title = "AI INSIGHT",
  insight = "Your DSA performance is strong in Arrays, but Dynamic Programming needs more practice.",
  recommendation = "Practice 3 Medium DP problems to increase your readiness score by +6%.",
  actionText = "View Recommendations",
  actionLink = "/dsa",
  className = ""
}) {
  return (
    <div className={`p-6 rounded-3xl bg-gradient-to-br from-indigo-950/70 via-purple-950/40 to-slate-900 border border-indigo-500/30 space-y-4 shadow-xl relative overflow-hidden group ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-xs font-bold text-indigo-300 tracking-wider uppercase">{title}</span>
        </div>
        <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30 font-semibold">
          Real-Time Analysis
        </span>
      </div>

      <p className="text-xs text-slate-300 font-medium leading-relaxed">
        {insight}
      </p>

      <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-indigo-200">
        <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-semibold mb-0.5">Recommended Action</span>
        <span>{recommendation}</span>
      </div>

      {actionLink && (
        <div className="pt-1">
          <Link
            to={actionLink}
            className="inline-flex items-center gap-2 text-xs font-bold text-indigo-300 hover:text-white group-hover:translate-x-1 transition duration-200"
          >
            {actionText}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}

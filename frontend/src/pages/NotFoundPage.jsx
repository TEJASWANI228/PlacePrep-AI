import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center text-center p-6">
      <div className="space-y-4 max-w-md">
        <span className="text-6xl font-extrabold text-indigo-400 block">404</span>
        <h2 className="text-2xl font-bold text-white">Page Not Found</h2>
        <p className="text-xs text-slate-400">The requested page does not exist or has been moved.</p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

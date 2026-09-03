import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function PublicLayout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen dark:bg-slate-950 bg-slate-50 dark:text-slate-100 text-slate-900 flex flex-col transition-colors">
      {/* Public Navbar */}
      <nav className="h-20 border-b dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/80 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-xl dark:text-white text-slate-900 tracking-tight">PlacePrep <span className="text-indigo-400">AI</span></span>
              <span className="block text-[9px] text-slate-400 font-semibold tracking-wider uppercase">SaaS Placement Companion</span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl dark:bg-slate-800 bg-slate-100 dark:text-slate-300 text-slate-700 hover:scale-105 transition"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <Link 
              to="/login" 
              className="text-xs font-semibold dark:text-slate-300 text-slate-700 hover:dark:text-white hover:text-slate-900 px-4 py-2 rounded-xl transition"
            >
              Sign In
            </Link>

            <Link 
              to="/register" 
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
            >
              Start Preparing
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Public Content */}
      <div className="flex-1">
        <Outlet />
      </div>

      {/* Public Footer */}
      <footer className="border-t dark:border-slate-900 border-slate-200 dark:bg-slate-950 bg-white py-8 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 PlacePrep AI. Built with AI & Placement Precision for College Students.</p>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-slate-400">Features</a>
            <a href="#how-it-works" className="hover:text-slate-400">How it Works</a>
            <Link to="/login" className="hover:text-slate-400">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

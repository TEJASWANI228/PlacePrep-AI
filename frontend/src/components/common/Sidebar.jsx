import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Code2, Building2, Bot, BookOpenCheck, 
  Briefcase, GraduationCap, Trophy, LineChart, BookMarked, 
  Bookmark, Settings, Sparkles, X, HelpCircle, User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const mainNavItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'DSA Practice', path: '/dsa', icon: Code2 },
  { name: 'Companies', path: '/companies', icon: Building2 },
  { name: 'AI Mock Interview', path: '/interview', icon: Bot, highlight: true },
  { name: 'Interview Experiences', path: '/experiences', icon: BookOpenCheck },
  { name: 'Jobs', path: '/jobs', icon: Briefcase },
  { name: 'Internships', path: '/internships', icon: GraduationCap },
  { name: 'Hackathons', path: '/hackathons', icon: Trophy },
  { name: 'Progress', path: '/progress', icon: LineChart },
  { name: 'Resources', path: '/resources', icon: BookMarked },
  { name: 'Saved', path: '/saved', icon: Bookmark },
];

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { user } = useAuth();

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 dark:bg-slate-950/80 bg-slate-900/40 backdrop-blur-sm lg:hidden" 
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-64 dark:bg-slate-900 bg-white dark:border-slate-800 border-slate-200 border-r 
        flex flex-col transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b dark:border-slate-800 border-slate-200">
          <NavLink to="/dashboard" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg dark:text-white text-slate-900 tracking-tight">PlacePrep <span className="text-indigo-400">AI</span></span>
              <span className="block text-[9px] text-slate-400 font-semibold tracking-wider uppercase">SaaS Placement Coach</span>
            </div>
          </NavLink>
          <button 
            className="lg:hidden p-1 text-slate-400 hover:text-white"
            onClick={() => setMobileOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition duration-200 group
                  ${isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                    : item.highlight
                      ? 'text-indigo-400 hover:bg-indigo-950/40 hover:text-indigo-300'
                      : 'text-slate-400 hover:dark:bg-slate-800/60 hover:bg-slate-100 hover:dark:text-slate-200 hover:text-slate-900'}
                `}
              >
                <Icon className="w-4 h-4 shrink-0 group-hover:scale-110 transition duration-200" />
                <span className="flex-1 truncate">{item.name}</span>
                {item.highlight && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30 uppercase tracking-wider">AI</span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Section: Settings & User Profile Card */}
        <div className="p-3 border-t dark:border-slate-800 border-slate-200 space-y-2">
          <NavLink
            to="/settings"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition
              ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:dark:bg-slate-800 hover:bg-slate-100 hover:dark:text-white hover:text-slate-900'}
            `}
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </NavLink>

          {/* User Profile Summary */}
          <div className="p-3 rounded-2xl dark:bg-slate-950/80 bg-slate-100 border dark:border-slate-800 border-slate-200 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-xs text-white shrink-0 shadow">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'T'}
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-bold text-xs text-slate-900 dark:text-white block truncate">{user?.full_name || 'Tejaswani Patil'}</span>
              <span className="text-[10px] text-slate-400 block truncate">{user?.target_role || 'Software Developer'}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

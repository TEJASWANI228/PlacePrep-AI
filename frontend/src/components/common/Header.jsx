import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { Search, Bell, Menu, Sun, Moon, User, LogOut, Settings, ChevronDown, Sparkles, Command } from 'lucide-react';
import api from '../../services/api';

export default function Header({ setMobileOpen }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/notifications');
        setNotifications(res.data);
      } catch (err) {
        console.log("Using default notifications");
      }
    };
    fetchNotifications();
  }, []);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/dsa?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 dark:bg-slate-900/80 bg-white/80 backdrop-blur-md dark:border-slate-800 border-slate-200 border-b px-4 sm:px-6 flex items-center justify-between transition-colors">
      {/* Left: Mobile Menu & SaaS Command Search Bar */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button 
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Command Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search questions, companies, jobs..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full dark:bg-slate-950/70 bg-slate-100 text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 text-xs pl-10 pr-12 py-2 rounded-xl border dark:border-slate-800 border-slate-300 focus:outline-none focus:border-indigo-500 transition"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 text-[10px] text-slate-400 dark:bg-slate-900 bg-slate-200 px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-800 font-mono">
            <Command className="w-2.5 h-2.5" />
            <span>K</span>
          </div>
        </form>
      </div>

      {/* Right: Theme Toggle, Notifications & Profile */}
      <div className="flex items-center gap-3">
        {/* Dark/Light Mode Switcher */}
        <button
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          className="p-2 rounded-xl dark:bg-slate-800/80 bg-slate-100 dark:text-slate-300 text-slate-700 hover:scale-105 transition"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
        </button>

        {/* Notifications Drawer Toggle */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-slate-900 rounded-xl dark:hover:bg-slate-800 hover:bg-slate-100 transition"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 dark:ring-slate-900 ring-white animate-pulse" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 rounded-2xl shadow-2xl z-50 p-4">
              <div className="flex items-center justify-between pb-3 border-b dark:border-slate-800 border-slate-100">
                <h4 className="font-semibold text-xs dark:text-white text-slate-900">Notifications</h4>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full font-bold">{unreadCount} New</span>
              </div>
              <div className="py-2 max-h-80 overflow-y-auto space-y-2">
                {notifications.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-xl dark:bg-slate-950/60 bg-slate-50 border dark:border-slate-800/80 border-slate-200 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <div>
                      <h5 className="text-xs font-semibold dark:text-white text-slate-900">{n.title}</h5>
                      <p className="text-[11px] text-slate-400 mt-0.5">{n.message}</p>
                      <span className="text-[10px] text-slate-500 mt-1 block">{n.created_at}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 p-1.5 rounded-xl dark:hover:bg-slate-800 hover:bg-slate-100 transition text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-xs text-white shadow-md">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'T'}
            </div>
            <div className="hidden sm:block text-xs">
              <span className="font-semibold dark:text-white text-slate-900 block">{user?.full_name || 'Tejaswani Patil'}</span>
              <span className="text-[10px] text-slate-400 block">{user?.target_role || 'Software Developer'}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 rounded-2xl shadow-2xl z-50 py-2">
              <div className="px-4 py-2 border-b dark:border-slate-800 border-slate-100">
                <p className="text-xs font-semibold dark:text-white text-slate-900">{user?.full_name}</p>
                <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
              </div>
              <button 
                onClick={() => { navigate('/settings'); setShowProfileMenu(false); }}
                className="w-full px-4 py-2 text-left text-xs text-slate-300 dark:text-slate-300 text-slate-700 hover:bg-slate-800/50 flex items-center gap-2"
              >
                <Settings className="w-4 h-4 text-slate-400" />
                Profile & Settings
              </button>
              <button 
                onClick={() => { logout(); addToast('Logged out successfully', 'info'); navigate('/login'); }}
                className="w-full px-4 py-2 text-left text-xs text-rose-400 hover:bg-rose-950/30 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

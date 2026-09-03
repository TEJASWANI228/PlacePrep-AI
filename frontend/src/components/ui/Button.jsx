import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  className = '',
  ...props
}) {
  const baseStyle = "inline-flex items-center justify-center font-semibold rounded-xl transition duration-200 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:transform-none";

  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25",
    secondary: "bg-slate-800 hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 bg-slate-100 hover:bg-slate-200 text-slate-200 dark:text-slate-200 text-slate-800 border border-slate-700/60 dark:border-slate-700/60 border-slate-200",
    ai: "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white shadow-xl shadow-indigo-600/30",
    outline: "border border-slate-700 dark:border-slate-700 border-slate-300 text-slate-300 dark:text-slate-300 text-slate-700 hover:bg-slate-800/50 dark:hover:bg-slate-800/50 hover:bg-slate-100",
    ghost: "text-slate-400 hover:text-white dark:hover:text-white hover:bg-slate-800/50 dark:hover:bg-slate-800/50 hover:bg-slate-100",
    danger: "bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/20"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2.5 text-xs font-semibold gap-2",
    lg: "px-6 py-3.5 text-sm font-bold gap-2.5"
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {variant === 'ai' && !Icon && <Sparkles className="w-4 h-4 text-indigo-300" />}
          {Icon && <Icon className="w-4 h-4" />}
          {children}
        </>
      )}
    </button>
  );
}

import React from 'react';
import { Sparkles, CheckCircle2, Clock } from 'lucide-react';

export default function Badge({
  children,
  variant = 'default',
  icon: Icon,
  className = ''
}) {
  const variants = {
    default: "bg-slate-800 dark:bg-slate-800 bg-slate-100 text-slate-300 dark:text-slate-300 text-slate-700 border-slate-700 dark:border-slate-700 border-slate-300",
    easy: "bg-emerald-500/10 text-emerald-400 dark:text-emerald-400 text-emerald-700 border-emerald-500/20",
    medium: "bg-amber-500/10 text-amber-400 dark:text-amber-400 text-amber-700 border-amber-500/20",
    hard: "bg-rose-500/10 text-rose-400 dark:text-rose-400 text-rose-700 border-rose-500/20",
    ai: "bg-indigo-500/20 text-indigo-300 dark:text-indigo-300 text-indigo-700 border-indigo-500/30",
    solved: "bg-emerald-500/10 text-emerald-400 dark:text-emerald-400 text-emerald-700 border-emerald-500/20",
    countdown: "bg-amber-500/10 text-amber-400 dark:text-amber-400 text-amber-700 border-amber-500/20"
  };

  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${variants[variant] || variants.default} ${className}`}>
      {variant === 'ai' && !Icon && <Sparkles className="w-3 h-3 text-indigo-400" />}
      {variant === 'solved' && !Icon && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
      {variant === 'countdown' && !Icon && <Clock className="w-3 h-3 text-amber-400" />}
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}

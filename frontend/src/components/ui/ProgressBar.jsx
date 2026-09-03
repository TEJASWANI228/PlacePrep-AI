import React from 'react';

export default function ProgressBar({
  percentage = 75,
  height = 'h-2',
  gradient = 'from-indigo-500 to-purple-500',
  className = ''
}) {
  return (
    <div className={`w-full dark:bg-slate-950 bg-slate-200 ${height} rounded-full overflow-hidden border dark:border-slate-800 border-slate-300 ${className}`}>
      <div 
        className={`bg-gradient-to-r ${gradient} ${height} rounded-full transition-all duration-700 ease-out`}
        style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
      />
    </div>
  );
}

import React from 'react';

export default function Card({
  children,
  className = '',
  hover = true,
  glow = false,
  padding = 'p-6',
  ...props
}) {
  return (
    <div
      className={`
        rounded-3xl transition duration-300
        dark:bg-slate-900 bg-white
        dark:border-slate-800/80 border-slate-200/80 border
        shadow-sm dark:shadow-none
        ${hover ? 'hover:border-indigo-500/50 dark:hover:border-indigo-500/50 hover:shadow-xl hover:-translate-y-0.5' : ''}
        ${glow ? 'relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-indigo-500/10 before:via-purple-500/10 before:to-pink-500/10 before:pointer-events-none' : ''}
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

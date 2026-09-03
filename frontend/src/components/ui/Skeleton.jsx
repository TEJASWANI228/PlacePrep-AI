import React from 'react';

export function Skeleton({ className = '' }) {
  return (
    <div className={`animate-pulse dark:bg-slate-800/70 bg-slate-200 rounded-xl ${className}`} />
  );
}

export function CardSkeleton() {
  return (
    <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 space-y-4 animate-pulse">
      <div className="flex items-center justify-between">
        <Skeleton className="w-10 h-10 rounded-2xl" />
        <Skeleton className="w-16 h-5 rounded-full" />
      </div>
      <Skeleton className="w-3/4 h-6 rounded-lg" />
      <Skeleton className="w-full h-12 rounded-xl" />
      <div className="pt-4 border-t dark:border-slate-800 border-slate-100 flex justify-between">
        <Skeleton className="w-20 h-4 rounded-md" />
        <Skeleton className="w-24 h-8 rounded-xl" />
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="p-5 rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 space-y-2 animate-pulse">
      <Skeleton className="w-20 h-3 rounded-md" />
      <Skeleton className="w-24 h-8 rounded-lg" />
      <Skeleton className="w-16 h-3 rounded-md" />
    </div>
  );
}

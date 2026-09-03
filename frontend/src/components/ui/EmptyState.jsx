import React from 'react';
import { Search, Bookmark, Code2, Sparkles } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  icon: Icon = Code2,
  title = "No items found",
  description = "Try refining your search terms or clearing applied filters.",
  actionText,
  onAction,
  className = ""
}) {
  return (
    <div className={`py-16 px-6 text-center dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 rounded-3xl space-y-4 max-w-lg mx-auto ${className}`}>
      <div className="w-12 h-12 rounded-2xl dark:bg-slate-800 bg-slate-100 text-indigo-400 flex items-center justify-center mx-auto border dark:border-slate-700 border-slate-200 shadow-sm">
        <Icon className="w-6 h-6" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-bold dark:text-white text-slate-900">{title}</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">{description}</p>
      </div>
      {actionText && onAction && (
        <div className="pt-2">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionText}
          </Button>
        </div>
      )}
    </div>
  );
}

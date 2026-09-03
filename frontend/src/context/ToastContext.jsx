import React, { createContext, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, Sparkles, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      
      {/* Global Toast Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map(toast => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';
          const isAi = toast.type === 'ai';

          return (
            <div
              key={toast.id}
              className={`
                pointer-events-auto p-4 rounded-2xl border shadow-xl flex items-center justify-between gap-3
                transition-all duration-300 animate-slide-up
                ${isSuccess ? 'bg-slate-900 dark:bg-slate-900 bg-white border-emerald-500/40 text-emerald-400 dark:text-emerald-400 text-emerald-600' :
                  isError ? 'bg-slate-900 dark:bg-slate-900 bg-white border-rose-500/40 text-rose-400 dark:text-rose-400 text-rose-600' :
                  isAi ? 'bg-indigo-950/90 dark:bg-indigo-950/90 bg-indigo-50 border-indigo-500/40 text-indigo-300 dark:text-indigo-300 text-indigo-700' :
                  'bg-slate-900 dark:bg-slate-900 bg-white border-slate-700 text-slate-200 dark:text-slate-200 text-slate-800'}
              `}
            >
              <div className="flex items-center gap-2.5 text-xs font-semibold">
                {isSuccess && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                {isError && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                {isAi && <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />}
                {!isSuccess && !isError && !isAi && <Info className="w-4 h-4 text-blue-400 shrink-0" />}
                <span>{toast.message}</span>
              </div>
              <button 
                onClick={() => removeToast(toast.id)}
                className="p-1 hover:opacity-70 text-slate-400 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

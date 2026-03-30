import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import type { ToastType } from '../../context/ToastContext';
import clsx from 'clsx';

const ICONS: Record<ToastType, any> = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const STYLES: Record<ToastType, string> = {
  success: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-400',
  error: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-400',
  info: 'bg-[var(--bg-panel)] border-[var(--border-color)] text-[var(--text-primary)]',
};

const ICON_COLORS: Record<ToastType, string> = {
  success: 'text-emerald-500',
  error: 'text-red-500',
  info: 'text-gridge-accent',
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type];
        
        return (
          <div
            key={toast.id}
            className={clsx(
              "pointer-events-auto w-[320px] rounded-xl border p-4 shadow-lg animate-in slide-in-from-bottom-5 fade-in duration-300 flex items-start gap-3 relative overflow-hidden",
              STYLES[toast.type]
            )}
          >
            <div className={clsx("mt-0.5 shrink-0", ICON_COLORS[toast.type])}>
              <Icon size={18} />
            </div>
            
            <div className="flex-1 text-sm font-medium leading-relaxed pr-6">
              {toast.message}
            </div>
            
            <button 
              onClick={() => removeToast(toast.id)}
              className="absolute top-4 right-4 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5"
            >
               <X size={14} />
            </button>
            
            {/* Minimal progress bar effect feeling */}
            <div className={clsx(
              "absolute bottom-0 left-0 h-0.5 animate-[shrink_3s_linear_forwards]",
              toast.type === 'info' ? 'bg-gridge-accent' : 
              toast.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
            )} />
          </div>
        );
      })}
    </div>
  );
}

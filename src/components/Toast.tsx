import { useEffect, type ReactNode } from 'react';
import { CheckCircle2, X, AlertCircle, Info } from 'lucide-react';

export type ToastKind = 'success' | 'error' | 'info';

export interface ToastData {
  id: string;
  kind: ToastKind;
  title: string;
  message?: string;
}

export function Toast({ toast, onClose }: { toast: ToastData; onClose: (id: string) => void }) {
  useEffect(() => {
    const t = setTimeout(() => onClose(toast.id), 4200);
    return () => clearTimeout(t);
  }, [toast.id, onClose]);

  const config: Record<ToastKind, { icon: ReactNode; ring: string; bg: string; iconColor: string }> = {
    success: {
      icon: <CheckCircle2 className="h-5 w-5" />,
      ring: 'ring-emerald-200',
      bg: 'bg-white',
      iconColor: 'text-emerald-600',
    },
    error: {
      icon: <AlertCircle className="h-5 w-5" />,
      ring: 'ring-red-200',
      bg: 'bg-white',
      iconColor: 'text-red-600',
    },
    info: {
      icon: <Info className="h-5 w-5" />,
      ring: 'ring-brand-200',
      bg: 'bg-white',
      iconColor: 'text-brand-600',
    },
  };

  const c = config[toast.kind];

  return (
    <div
      className={`pointer-events-auto flex w-full items-start gap-3 rounded-xl ${c.bg} p-4 shadow-xl ring-1 ${c.ring} animate-toast-in`}
    >
      <div className={`flex-shrink-0 ${c.iconColor}`}>{c.icon}</div>
      <div className="flex-1">
        <div className="text-sm font-semibold text-slate-900">{toast.title}</div>
        {toast.message && <div className="mt-0.5 text-xs text-slate-600">{toast.message}</div>}
      </div>
      <button
        onClick={() => onClose(toast.id)}
        className="flex-shrink-0 rounded-md p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastContainer({
  toasts,
  onClose,
}: {
  toasts: ToastData[];
  onClose: (id: string) => void;
}) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-3">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onClose={onClose} />
      ))}
    </div>
  );
}

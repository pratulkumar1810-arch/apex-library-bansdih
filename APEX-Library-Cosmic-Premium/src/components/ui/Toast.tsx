import { useState, useCallback, useEffect } from 'react';
import type { ReactElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export interface ToastMessage { id: string; type: 'success' | 'error' | 'info' | 'warning'; message: string; }

const toastConfig: Record<ToastMessage['type'], { tone: string; icon: ReactElement }> = {
  success: { tone: 'border-emerald-400/30', icon: <CheckCircle2 className="w-4 h-4 text-emerald-300" /> },
  error: { tone: 'border-rose-400/30', icon: <AlertCircle className="w-4 h-4 text-rose-300" /> },
  info: { tone: 'border-cyan-400/30', icon: <Info className="w-4 h-4 text-cyan-300" /> },
  warning: { tone: 'border-amber-400/30', icon: <AlertTriangle className="w-4 h-4 text-amber-300" /> },
};

let globalToastFn: ((type: ToastMessage['type'], msg: string) => void) | null = null;
export function setGlobalToast(fn: ((type: ToastMessage['type'], msg: string) => void) | null) { globalToastFn = fn; }
export function showToast(type: ToastMessage['type'], message: string) { globalToastFn?.(type, message); }

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const addToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts(prev => [...prev.slice(-3), { id, type, message }]);
    window.setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4200);
  }, []);
  const removeToast = useCallback((id: string) => setToasts(prev => prev.filter(t => t.id !== id)), []);
  return { toasts, addToast, removeToast };
}

export function ToastContainer({ toasts, onRemove }: { toasts: ToastMessage[]; onRemove: (id: string) => void }) {
  return (
    <div className="fixed bottom-20 sm:bottom-6 left-3 right-3 sm:left-auto sm:right-6 z-[10001] flex flex-col gap-2 items-stretch sm:items-end pointer-events-none" aria-live="polite">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div key={toast.id} initial={{ opacity: 0, y: 16, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }} className={`max-w-md w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#16062c]/95 border ${toastConfig[toast.type].tone} text-white text-sm shadow-2xl backdrop-blur-xl pointer-events-auto`}>
            {toastConfig[toast.type].icon}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button onClick={() => onRemove(toast.id)} aria-label="Close notification" className="p-1 text-white/45 hover:text-white"><X className="w-4 h-4" /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function ToastHost() {
  const { toasts, addToast, removeToast } = useToast();
  useEffect(() => { setGlobalToast(addToast); return () => setGlobalToast(null); }, [addToast]);
  return <ToastContainer toasts={toasts} onRemove={removeToast} />;
}

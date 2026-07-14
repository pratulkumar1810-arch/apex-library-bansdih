import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';

export function Modal({ isOpen, onClose, title, subtitle, icon, children }: { isOpen: boolean; onClose: () => void; title: string; subtitle?: string; icon?: string; children: ReactNode }) {
  useEffect(() => {
    const onKeydown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    if (isOpen) { document.addEventListener('keydown', onKeydown); document.body.style.overflow = 'hidden'; }
    return () => { document.removeEventListener('keydown', onKeydown); document.body.style.overflow = ''; };
  }, [isOpen, onClose]);
  return <AnimatePresence>{isOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[10000] p-3 sm:p-6 bg-[#070011]/85 backdrop-blur-md flex items-end sm:items-center justify-center" onMouseDown={onClose} role="dialog" aria-modal="true" aria-label={title}>
    <motion.div initial={{ opacity: 0, y: 28, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 28, scale: .985 }} transition={{ type: 'spring', damping: 26, stiffness: 290 }} className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-[1.5rem] sm:rounded-[1.75rem] border border-primary/25 bg-[#150628]/95 shadow-[0_28px_90px_rgba(0,0,0,.55)] p-5 sm:p-7" onMouseDown={event => event.stopPropagation()}>
      <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 sm:right-4 sm:top-4 w-9 h-9 rounded-full grid place-items-center text-white/65 bg-white/7 border border-white/10 hover:bg-white/12 hover:text-white"><X className="w-4 h-4" /></button>
      {icon && <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-nebula grid place-items-center text-2xl shadow-lg shadow-primary/25 mb-4">{icon}</div>}
      <h2 className="text-xl sm:text-2xl font-black text-white pr-9">{title}</h2>{subtitle && <p className="text-sm text-white/50 mt-1.5 mb-5">{subtitle}</p>}
      <div className={subtitle ? '' : 'mt-5'}>{children}</div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

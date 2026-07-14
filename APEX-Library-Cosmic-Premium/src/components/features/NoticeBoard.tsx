import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Clock, AlertTriangle, CalendarDays, Info } from 'lucide-react';
import { useState, useEffect } from 'react';

const defaultNotices = [
  { id: 1, title: 'New AC installed', date: 'Latest update', type: 'info', message: 'Library mein naya AC install ho gaya hai — ab study environment aur comfortable hai.' },
  { id: 2, title: 'Shift 2 almost full', date: 'Seat alert', type: 'urgent', message: 'Shift 2 mein limited seats bachi hain. Admission se pehle WhatsApp par confirm karein.' },
  { id: 3, title: 'Mock test series', date: 'Coming soon', type: 'event', message: 'Free mock test series shuru hone wali hai. Details ke liye library se contact karein.' },
] as const;

const variants = {
  info: { icon: <Info className="w-4 h-4" />, line: 'border-l-cyan-400', tint: 'text-cyan-300' },
  urgent: { icon: <AlertTriangle className="w-4 h-4" />, line: 'border-l-rose-400', tint: 'text-rose-300' },
  event: { icon: <CalendarDays className="w-4 h-4" />, line: 'border-l-amber-400', tint: 'text-amber-300' },
};

export function NoticeBoard() {
  const [dismissed, setDismissed] = useState<number[]>([]);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => { try { setDismissed(JSON.parse(localStorage.getItem('apex-dismissed') || '[]')); } catch { /* local storage unavailable */ } }, []);
  const dismiss = (id: number) => { const next = [...dismissed, id]; setDismissed(next); try { localStorage.setItem('apex-dismissed', JSON.stringify(next)); } catch { /* local storage unavailable */ } };
  const visible = defaultNotices.filter(n => !dismissed.includes(n.id));
  const visibleItems = showAll ? visible : visible.slice(0, 2);
  if (!visible.length) return null;

  return (
    <section className="section-wrap pb-1 sm:pb-2">
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3"><div className="icon-orb"><Bell className="w-5 h-5" /></div><div><h2 className="font-bold text-white text-lg">Notice board</h2><p className="text-xs text-white/45">Important updates, always visible</p></div></div>
          {visible.length > 2 && <button onClick={() => setShowAll(!showAll)} className="text-xs font-bold text-accent hover:text-white transition-colors">{showAll ? 'Show less' : `View all (${visible.length})`}</button>}
        </div>
        <div className="space-y-2.5">
          <AnimatePresence initial={false}>
            {visibleItems.map((notice, index) => { const v = variants[notice.type]; return (
              <motion.article key={notice.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 14, height: 0 }} transition={{ delay: index * .06 }} className={`glass-card group border-l-[3px] ${v.line} p-3.5 sm:p-4 flex items-start gap-3`}>
                <span className={`mt-0.5 shrink-0 ${v.tint}`}>{v.icon}</span>
                <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 className="font-semibold text-sm text-white">{notice.title}</h3><span className="inline-flex items-center gap-1 text-[10px] text-white/35"><Clock className="w-3 h-3" />{notice.date}</span></div><p className="mt-1 text-xs sm:text-sm leading-relaxed text-white/55">{notice.message}</p></div>
                <button onClick={() => dismiss(notice.id)} aria-label="Dismiss notice" className="shrink-0 p-1.5 rounded-lg opacity-70 sm:opacity-0 sm:group-hover:opacity-100 text-white/40 hover:text-white hover:bg-white/10 transition-all"><X className="w-3.5 h-3.5" /></button>
              </motion.article>
            ); })}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

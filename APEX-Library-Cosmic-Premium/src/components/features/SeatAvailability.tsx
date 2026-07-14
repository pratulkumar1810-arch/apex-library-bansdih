import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Users, Sparkles } from 'lucide-react';
import { useSeats } from '../../context/AppContexts';

function ProgressRing({ percent, color, size = 92 }: { percent: number; color: string; size?: number }) {
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <div className="relative inline-grid place-items-center">
      <svg width={size} height={size} aria-label={`${percent}% occupied`}>
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,.08)" strokeWidth={stroke} fill="none" />
        <motion.circle cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" initial={{ strokeDashoffset: circumference }} whileInView={{ strokeDashoffset: offset }} viewport={{ once: true }} transition={{ duration: 1.1, ease: 'easeOut' }} style={{ strokeDasharray: circumference, transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }} />
      </svg>
      <span className="absolute text-base font-black text-white">{percent}%</span>
    </div>
  );
}

export function SeatAvailability() {
  const { seats, totalAvailable, totalSeats } = useSeats();
  const [expanded, setExpanded] = useState(false);
  const occupied = totalSeats - totalAvailable;
  const overallPercent = Math.round((occupied / totalSeats) * 100);

  return (
    <section className="section-wrap pt-3 sm:pt-4">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="cosmic-panel overflow-hidden">
        <div className="p-4 sm:p-6">
          <div className="flex items-start gap-3 sm:items-center justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="icon-orb shrink-0"><Users className="w-5 h-5" /></div>
              <div className="min-w-0">
                <div className="flex items-center gap-2"><h2 className="font-bold text-white text-base sm:text-lg">Live seat availability</h2><span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-emerald-300"><i className="w-1.5 h-1.5 bg-emerald-400 rounded-full orbital-dot" />Live</span></div>
                <p className="text-xs text-white/45 mt-0.5">Current spaces at APEX Library</p>
              </div>
            </div>
            <button onClick={() => setExpanded(!expanded)} className="shrink-0 min-h-10 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/70 transition-colors inline-flex items-center gap-1.5" aria-expanded={expanded}>
              {expanded ? <>Hide <ChevronUp className="w-4 h-4" /></> : <>Details <ChevronDown className="w-4 h-4" /></>}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-[1fr_auto] gap-3 items-center rounded-2xl border border-white/[.07] bg-black/10 p-3.5 sm:p-4">
            <div>
              <p className="text-[10px] uppercase tracking-[.16em] text-white/40 font-bold">Seats open now</p>
              <div className="mt-1 flex items-end gap-2"><span className="text-3xl sm:text-4xl font-black gradient-text">{totalAvailable}</span><span className="mb-1 text-sm text-white/45">of {totalSeats}</span></div>
              <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden"><motion.div initial={{ width: 0 }} whileInView={{ width: `${overallPercent}%` }} viewport={{ once: true }} transition={{ duration: 1.1 }} className="h-full rounded-full bg-gradient-to-r from-primary via-nebula to-accent" /></div>
            </div>
            <div className="text-right">
              <span className="inline-flex gap-1 items-center px-2.5 py-1 rounded-full badge-filling text-[10px] font-bold"><Sparkles className="w-3 h-3" />{totalAvailable <= 10 ? 'Limited seats' : 'Admission open'}</span>
              <p className="mt-2 text-[11px] text-white/40">Updated in real time</p>
            </div>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .28 }} className="overflow-hidden border-t border-white/[.07]">
              <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                {seats.map(seat => {
                  const available = seat.total - seat.occupied;
                  const percent = Math.round((seat.occupied / seat.total) * 100);
                  const urgent = percent > 90;
                  return (
                    <div key={seat.category} className="rounded-2xl bg-white/[.035] border border-white/[.07] p-4 flex items-center gap-4">
                      <ProgressRing percent={percent} color={urgent ? '#fb7185' : seat.category === 'Girls' ? '#f472b6' : '#22d3ee'} />
                      <div className="min-w-0"><p className="text-2xl">{seat.icon}</p><h3 className="font-bold text-white mt-1">{seat.category} section</h3><p className="text-xs text-white/50 mt-1">{available} seats available of {seat.total}</p><span className={`mt-2 inline-block px-2 py-0.5 text-[10px] font-bold rounded-full ${urgent ? 'badge-almost-full' : percent > 75 ? 'badge-filling' : 'badge-available'}`}>{urgent ? 'Hurry up' : percent > 75 ? 'Filling fast' : 'Available'}</span></div>
                    </div>
                  );
                })}
              </div>
              <div className="px-4 pb-5 sm:px-6 sm:pb-6 text-center"><a href="https://wa.me/916393361125?text=Hello%20APEX%20Library%2C%20seat%20availability%20confirm%20karni%20hai." target="_blank" rel="noopener noreferrer" className="btn-accent inline-flex text-xs sm:text-sm items-center justify-center">Confirm on WhatsApp</a></div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CalendarDays, Clock3, Users, Award, BriefcaseBusiness, GraduationCap, Palmtree } from 'lucide-react';

const events = [
  { id: 1, title: 'UPSC Workshop', date: 'To be announced', time: '10:00 AM', type: 'workshop', description: 'UPSC preparation strategy session focused on a disciplined study plan.' },
  { id: 2, title: 'NEET Seminar', date: 'To be announced', time: '2:00 PM', type: 'seminar', description: 'Medical entrance preparation guidance for NEET aspirants.' },
  { id: 3, title: 'Weekly Mock Test', date: 'Every week', time: '9:00 AM', type: 'test', description: 'A focused mock-test routine to help you measure progress.' },
  { id: 4, title: 'Holiday update', date: 'Check notice board', time: 'All day', type: 'holiday', description: 'Please confirm holiday timing with the library before visiting.' },
] as const;

const styles = {
  workshop: { icon: <BriefcaseBusiness className="w-4 h-4" />, tone: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/20' },
  seminar: { icon: <GraduationCap className="w-4 h-4" />, tone: 'text-violet-300 bg-violet-400/10 border-violet-400/20' },
  test: { icon: <Award className="w-4 h-4" />, tone: 'text-rose-300 bg-rose-400/10 border-rose-400/20' },
  holiday: { icon: <Palmtree className="w-4 h-4" />, tone: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20' },
};

export function EventCalendar() {
  const [openId, setOpenId] = useState<number | null>(null);
  return (
    <section className="section-wrap pt-5 sm:pt-7">
      <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4"><div className="icon-orb"><CalendarDays className="w-5 h-5" /></div><div><h2 className="font-bold text-white text-lg">Events & study calendar</h2><p className="text-xs text-white/45">Workshops, tests and library updates</p></div></div>
        <div className="cosmic-panel overflow-hidden">
          {events.map((event, index) => { const style = styles[event.type]; const isOpen = openId === event.id; return (
            <motion.div key={event.id} initial={{ opacity: 0, y: 7 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} className="border-b border-white/[.07] last:border-0">
              <button onClick={() => setOpenId(isOpen ? null : event.id)} className="w-full p-3.5 sm:p-4 flex items-center gap-3 text-left hover:bg-white/[.035] transition-colors">
                <div className={`w-10 h-10 rounded-xl grid place-items-center border shrink-0 ${style.tone}`}>{style.icon}</div>
                <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-bold text-white truncate">{event.title}</h3><span className={`capitalize px-2 py-0.5 rounded-full border text-[9px] font-bold ${style.tone}`}>{event.type}</span></div><div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-white/45"><span className="inline-flex items-center gap-1"><CalendarDays className="w-3 h-3" />{event.date}</span><span className="inline-flex items-center gap-1"><Clock3 className="w-3 h-3" />{event.time}</span></div></div>
                <ChevronDown className={`w-4 h-4 text-white/45 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>{isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="px-4 pb-4 pl-[4.25rem] sm:pl-[4.5rem]"><p className="text-xs sm:text-sm text-white/55 leading-relaxed">{event.description}</p><a className="inline-flex mt-3 text-xs items-center gap-1.5 font-bold text-accent hover:text-white" href="https://wa.me/916393361125" target="_blank" rel="noopener noreferrer"><Users className="w-3.5 h-3.5" />Ask about this event</a></div></motion.div>}</AnimatePresence>
            </motion.div>
          ); })}
        </div>
      </motion.div>
    </section>
  );
}

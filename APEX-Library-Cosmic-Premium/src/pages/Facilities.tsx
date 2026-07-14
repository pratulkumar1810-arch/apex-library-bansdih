import { useState } from 'react';
import { motion } from 'framer-motion';
import { AirVent, Wifi, BatteryCharging, Camera, Armchair, VolumeX, Sparkles, Droplets, Utensils, Toilet, Target, ArrowRight } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import { EnquiryForm } from '../components/features/EnquiryForm';
import { PageHero } from '../components/layout/PageHero';

const facilities = [
  { Icon: AirVent, title: 'Fully AC environment', description: 'Long study hours ke liye consistently comfortable temperature.', color: 'text-cyan-300' },
  { Icon: Wifi, title: 'High-speed WiFi', description: 'Mock tests, PDFs aur video lectures ke liye reliable connection.', color: 'text-violet-300' },
  { Icon: BatteryCharging, title: 'Power backup', description: 'Power cut ke time bhi focused study routine continue rahe.', color: 'text-amber-300' },
  { Icon: Camera, title: 'CCTV security', description: '24/7 surveillance for a secure and disciplined environment.', color: 'text-rose-300' },
  { Icon: Armchair, title: 'Fixed seating', description: '8+ hour shifts ke members ke liye dedicated study seat.', color: 'text-emerald-300' },
  { Icon: VolumeX, title: 'Silent study zone', description: 'Strictly focused space — distractions se door.', color: 'text-blue-300' },
  { Icon: Sparkles, title: 'Daily cleaning', description: 'Regular cleaning, so the study space stays fresh.', color: 'text-pink-300' },
  { Icon: Droplets, title: 'RO drinking water', description: 'Pure drinking water available during library hours.', color: 'text-sky-300' },
  { Icon: Utensils, title: 'Lunch space', description: 'Break ke liye separate, comfortable lunch area.', color: 'text-orange-300' },
  { Icon: Toilet, title: 'Separate washrooms', description: 'Boys aur girls ke liye separate washroom facilities.', color: 'text-fuchsia-300' },
  { Icon: Target, title: 'Goal-first culture', description: 'Serious aspirants ke saath a focused peer environment.', color: 'text-yellow-300' },
];
const rules = ['Mobile silent mode par rakhein', 'Study area mein conversation avoid karein', 'Apni seat aur surroundings clean rakhein', 'Apne shift time ka respect karein', 'Study area mein food allowed nahi hai', 'Library ID / admission details accessible rakhein'];

export function FacilitiesPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  return <main className="page-shell"><PageHero eyebrow="Facilities" title="Everything for" highlight="deep focus" description="Comfort, discipline aur practical support — every detail is planned for serious study." />
    <section className="section-wrap"><div className="text-center max-w-2xl mx-auto mb-8 sm:mb-11"><span className="section-badge">Designed to support you</span><h2 className="mt-4 text-2xl sm:text-3xl font-black text-white">A better space for better consistency</h2><p className="mt-2 text-sm text-white/50">Study ke liye sirf seat nahi, ek dependable environment zaroori hota hai.</p></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">{facilities.map(({ Icon, title, description, color }, index) => <motion.article key={title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .035 }} className="feature-card min-h-[142px] flex items-start gap-4"><div className={`icon-orb shrink-0 ${color}`}><Icon className="w-5 h-5" /></div><div><h3 className="text-base font-bold text-white">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-white/52">{description}</p></div></motion.article>)}</div></section>
    <section className="section-wrap pt-0"><div className="cosmic-panel p-5 sm:p-8 relative overflow-hidden"><div className="absolute -right-28 -top-28 w-64 h-64 rounded-full bg-nebula/20 blur-3xl" /><div className="relative"><div className="flex items-center gap-3"><div className="icon-orb text-amber-300"><Sparkles className="w-5 h-5" /></div><div><span className="section-badge">Discipline</span><h2 className="mt-2 text-xl sm:text-2xl font-black text-white">A quiet space, shared standards</h2></div></div><div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">{rules.map((rule, index) => <div key={rule} className="flex items-center gap-3 rounded-xl border border-white/[.07] bg-black/10 px-3.5 py-3"><span className="w-6 h-6 rounded-lg bg-primary/15 text-primary-light text-xs font-black grid place-items-center shrink-0">{index + 1}</span><p className="text-sm text-white/68">{rule}</p></div>)}</div></div></div></section>
    <section className="px-4 sm:px-6 pb-10 sm:pb-14"><div className="max-w-5xl mx-auto p-6 sm:p-9 rounded-3xl text-center border border-primary/30 bg-[radial-gradient(circle_at_50%_0%,rgba(123,47,247,.35),transparent_62%),linear-gradient(135deg,rgba(108,99,255,.18),rgba(0,212,255,.08))]"><span className="section-badge">Start your routine</span><h2 className="mt-4 text-2xl sm:text-3xl font-black text-white">Ready to find your focus?</h2><p className="mt-2 text-sm text-white/55">Plans ₹450/month se start hain. Pehle availability confirm kar lein.</p><div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center"><button onClick={() => setEnquiryOpen(true)} className="btn-accent inline-flex justify-center items-center gap-2 text-sm">Check seat availability <ArrowRight className="w-4 h-4" /></button><a href="/shifts" className="btn-outline text-sm inline-flex justify-center items-center">View shifts & fees</a></div></div></section>
    <Modal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} title="Check seat availability" subtitle="Details bhejein, phir WhatsApp par confirm karein." icon="📋"><EnquiryForm onClose={() => setEnquiryOpen(false)} /></Modal>
  </main>;
}

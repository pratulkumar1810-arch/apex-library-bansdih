import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/layout/Hero';
import { Modal } from '../components/ui/Modal';
import { EnquiryForm } from '../components/features/EnquiryForm';
import { NoticeBoard } from '../components/features/NoticeBoard';
import { EventCalendar } from '../components/features/EventCalendar';
import { FAQAccordion } from '../components/features/FAQAccordion';
import { SeatAvailability } from '../components/features/SeatAvailability';
import { showToast } from '../components/ui/Toast';
import { useInView } from '../hooks/useFeatures';
import { shifts, testimonials } from '../data/libraryData';

const counterData = [
  { icon: '🏛️', label: 'Total', value: 76, gradient: 'linear-gradient(135deg, #6C63FF, #8B83FF)' },
  { icon: '👨‍🎓', label: 'Boys', value: 55, gradient: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
  { icon: '👩‍🎓', label: 'Girls', value: 21, gradient: 'linear-gradient(135deg, #db2777, #ec4899)' },
] as const;

export function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const heroRef = useInView();

  const [counters, setCounters] = useState(counterData.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counterData.forEach((item, idx) => {
            const duration = 1500;
            const startTime = performance.now();
            const animate = (now: number) => {
              const progress = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setCounters(prev => prev.map((v, i) => i === idx ? Math.round(eased * item.value) : v));
              if (progress < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    const el = document.getElementById('seat-stats');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <Hero onOpenModal={() => setModalOpen(true)} />

      <NoticeBoard />

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20" ref={heroRef.ref}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={heroRef.isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-10 sm:mb-14">
            <span className="section-badge">Why APEX?</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mt-4 mb-2">Bansdih Ka Best Study Library</h2>
            <p className="text-sm text-white/50 max-w-lg mx-auto">Hazaaron students ne humein choose kiya — yahan milta hai woh environment jo success ke liye zaroori hai.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              { icon: '❄️', title: 'Fully AC', desc: 'Comfortable temperature — long study sessions bina distraction ke.' },
              { icon: '📶', title: 'High-Speed WiFi', desc: 'Online tests, video lectures — sab fast internet pe.' },
              { icon: '⚡', title: 'Power Backup', desc: 'Bijli jaye ya na jaye — study kabhi nahi rukegi.' },
              { icon: '🪑', title: 'Fixed Seating', desc: 'Apni dedicated seat — baar baar jagah dhundne ki tension nahi.' },
              { icon: '📹', title: 'CCTV Security', desc: '24/7 surveillance — safety aur discipline dono ensure.' },
              { icon: '🎯', title: 'Goal Culture', desc: 'Serious aspirants — motivated peer group = automatic boost!' },
            ].map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }} className="feature-card">
                <div className="text-2xl sm:text-3xl mb-3">{f.icon}</div>
                <h3 className="text-base font-bold text-white mb-1.5">{f.title}</h3>
                <p className="text-xs sm:text-sm text-white/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shifts Preview */}
      <section className="py-16 sm:py-20" style={{ background: 'rgba(108, 99, 255, 0.03)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-14">
            <span className="section-badge">Study Shifts</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 mb-2">6 Flexible Shifts</h2>
            <p className="text-sm text-white/50">Apni routine ke hisaab se choose karein</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {shifts.map((shift, i) => (
              <motion.div key={shift.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileTap={{ scale: 0.97 }} onClick={() => showToast('info', `💬 ${shift.name} — WhatsApp: 6393361125`)} className={`feature-card cursor-pointer text-center relative ${shift.featured ? 'border-accent/30' : ''}`}>
                {shift.featured && <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-accent to-primary text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap z-10">{shift.name.includes('Full') ? '🔥 Best' : '⭐ Popular'}</div>}
                <div className="text-[10px] font-bold text-accent uppercase tracking-wider mb-1">{shift.name}</div>
                <div className="text-xs font-semibold text-white mb-0.5">{shift.time.split('–')[0]?.trim() || shift.time}</div>
                <div className="text-[10px] text-white/40 mb-2">{shift.duration}</div>
                <div className="text-lg font-extrabold text-white">₹{shift.price}</div>
                <div className={`mt-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full inline-block ${shift.fixedSeat ? 'badge-available' : 'badge-filling'}`}>{shift.fixedSeat ? 'Fixed ✓' : 'Open'}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/shifts" className="inline-flex items-center gap-2 btn-primary text-sm px-5 py-2.5">📅 Complete Details <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      <SeatAvailability />

      {/* Seat Stats */}
      <section id="seat-stats" className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="section-badge">Availability</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 mb-2">76 Total Seats</h2>
            <p className="text-sm text-white/50">Limited availability — pehle aao, pehle pao!</p>
          </motion.div>
          <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-8">
            {counterData.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="feature-card !p-0 overflow-hidden" style={{ border: 'none' }}>
                <div className="rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center shadow-lg" style={{ background: item.gradient }}>
                  <div className="text-2xl sm:text-3xl mb-2">{item.icon}</div>
                  <div className="text-xl sm:text-3xl font-extrabold text-white">{counters[i]}</div>
                  <div className="text-[10px] sm:text-xs text-white/70 uppercase tracking-wider mt-1">{item.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center glass-card p-4">
            <p className="text-xs sm:text-sm text-white/70">⚠️ <strong>Seats limited!</strong> WhatsApp ya call karein — <a href="https://wa.me/916393361125" target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline">6393361125</a></p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20" style={{ background: 'rgba(108, 99, 255, 0.03)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="section-badge">Reviews</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 mb-2">Students Kya Kehte Hain</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="feature-card">
                <div className="text-accent text-sm mb-3">{'⭐'.repeat(t.rating)}</div>
                <p className="text-xs sm:text-sm text-white/60 mb-4 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-nebula rounded-full flex items-center justify-center text-white font-bold text-xs">{t.avatar}</div>
                  <div><div className="text-xs font-bold text-white">{t.name}</div><div className="text-[10px] text-white/40">{t.exam} • {t.shift}</div></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <EventCalendar />
      <FAQAccordion />

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/20 to-nebula/10">
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-3">Aaj Hi Seat Book Karein! 🎯</motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm sm:text-base text-white/50 mb-8">₹450/month se shuru — registration sirf ₹100 one-time.</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap gap-3 justify-center">
            <button onClick={() => setModalOpen(true)} className="btn-primary text-sm">🎯 Enquiry</button>
            <a href="tel:6393361125" className="btn-outline text-sm">📞 Call</a>
            <a href="https://wa.me/916393361125" target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">💬 WhatsApp</a>
          </motion.div>
        </div>
      </section>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Seat Enquiry" subtitle="Apni details bharein — hum contact karenge" icon="📋">
        <EnquiryForm onClose={() => setModalOpen(false)} />
      </Modal>
    </div>
  );
}

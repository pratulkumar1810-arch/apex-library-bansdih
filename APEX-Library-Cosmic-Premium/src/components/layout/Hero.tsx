import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Users, Clock, MapPin, MessageCircle } from 'lucide-react';

export function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated cosmic layers are intentionally shown on mobile too. */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cosmic/45 to-cosmic/90" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-comet" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary-light px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-1.5 h-1.5 bg-accent rounded-full pulse-dot" />
              Bansdih, Ballia — Now Open
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Apne <span className="gradient-text">Dreams</span> Ko<br/>Do Ek <span className="gradient-text">Perfect Space</span>
            </motion.h1>

            <motion.p
              className="text-sm sm:text-base text-white/60 max-w-lg mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Competitive exams ki taiyaari ke liye <strong className="text-white/90">AC environment</strong>, <strong className="text-white/90">high-speed WiFi</strong>, <strong className="text-white/90">fixed seating</strong> aur <strong className="text-white/90">disciplined study culture</strong> — sab kuch ek jagah.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="flex gap-4 sm:gap-8 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {[
                { value: '76', label: 'Seats', icon: Users },
                { value: '6', label: 'Shifts', icon: Clock },
                { value: '₹450', label: 'From/mo', icon: MapPin },
              ].map((stat, i) => (
                <div key={i} className="text-center flex-1">
                  <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent mx-auto mb-1" />
                  <div className="text-lg sm:text-2xl font-extrabold text-white">{stat.value}</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <button
                onClick={onOpenModal}
                className="btn-primary text-sm flex items-center gap-2 px-5 py-2.5"
              >
                🎯 Seat Book
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <Link
                to="/shifts"
                className="btn-outline text-sm flex items-center gap-2 px-5 py-2.5"
              >
                📅 View Fees
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="block max-w-lg mx-auto lg:max-w-none"
          >
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 text-white font-bold mb-4 pb-3 border-b border-white/5">
                🏛️ <span className="text-sm">Quick Info</span>
              </div>
              <div className="space-y-3">
                {[
                  { icon: '📍', label: 'Location', value: 'Bansdih Maniyar Road, Near Rudra Bharat Gas Office' },
                  { icon: '🕐', label: 'Timing', value: '06:00 AM – 08:00 PM (Daily)' },
                  { icon: '📞', label: 'Phone', value: '6393361125', link: 'tel:6393361125' },
                  { icon: '💰', label: 'From', value: '₹450/month + ₹100 Reg.', highlight: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                    <div className="w-8 h-8 bg-primary/15 rounded-lg flex items-center justify-center flex-shrink-0 text-xs">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-[10px] text-white/30 uppercase tracking-widest font-semibold">{item.label}</div>
                      {item.link ? (
                        <a href={item.link} className="text-sm font-semibold text-accent hover:underline">{item.value}</a>
                      ) : (
                        <div className={`text-sm ${item.highlight ? 'text-accent font-bold' : 'text-white/80'}`}>{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile CTA Bar - sticky bottom on mobile */}
        <div className="fixed bottom-0 left-0 right-0 z-[100] md:hidden bg-cosmic/95 backdrop-blur-xl border-t border-white/5 px-4 py-3">
          <div className="flex items-center gap-3 max-w-lg mx-auto">
            <button onClick={onOpenModal} className="flex-1 btn-primary text-xs py-2.5 text-center">
              🎯 Book Seat
            </button>
            <a href="tel:6393361125" className="flex-1 btn-outline text-xs py-2.5 text-center flex items-center justify-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> Call Now
            </a>
            <a href="https://wa.me/916393361125" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center text-green-400 hover:bg-green-500/30 transition-colors">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

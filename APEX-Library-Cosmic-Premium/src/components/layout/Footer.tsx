import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock3, ExternalLink, MessageCircle, ArrowUpRight, ShieldCheck } from 'lucide-react';

const links = [
  { label: 'Home', path: '/' }, { label: 'Facilities', path: '/facilities' }, { label: 'Shifts & Fees', path: '/shifts' },
  { label: 'Admission', path: '/admission' }, { label: 'Gallery', path: '/gallery' }, { label: 'Contact', path: '/contact' },
];
const shiftLinks = ['Shift 1 — ₹450', 'Shift 2 — ₹700', 'Shift 3 — ₹650', 'Shift 4 — ₹700', 'Shift 5 — ₹450', 'Full Day — ₹900'];

export function Footer() {
  return (
    <footer className="relative mt-4 border-t border-primary/15 bg-[#090115]/75 backdrop-blur-xl pb-20 md:pb-0">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/55 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.9fr_1.25fr] gap-9 sm:gap-8 pb-10 border-b border-white/[.08]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 group"><motion.span whileHover={{ rotate: 8, scale: 1.06 }} className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-primary via-nebula to-accent shadow-lg shadow-primary/25">📚</motion.span><span><b className="block text-white tracking-wide text-lg leading-none">APEX LIBRARY</b><small className="block mt-1 text-[9px] tracking-[.18em] text-accent font-bold">EDUVILLAGE TRUST</small></span></Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/48">A focused, comfortable and disciplined study space for Bansdih's serious aspirants.</p>
            <div className="mt-5 flex items-center gap-2.5"><a aria-label="WhatsApp" href="https://wa.me/916393361125" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl grid place-items-center bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 hover:bg-emerald-400/20"><MessageCircle className="w-4 h-4" /></a><a aria-label="Call APEX Library" href="tel:6393361125" className="w-9 h-9 rounded-xl grid place-items-center bg-primary/15 border border-primary/25 text-primary-light hover:bg-primary/25"><Phone className="w-4 h-4" /></a><a aria-label="Open location in Maps" href="https://maps.app.goo.gl/xodnSFtjkzM1ykuu9" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl grid place-items-center bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 hover:bg-cyan-400/20"><MapPin className="w-4 h-4" /></a></div>
          </div>
          <div><h2 className="font-bold text-sm text-white mb-4">Explore</h2><ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-2.5">{links.map(link => <li key={link.path}><Link to={link.path} className="group inline-flex items-center gap-1.5 text-sm text-white/52 hover:text-accent"><ArrowUpRight className="w-3.5 h-3.5 text-primary-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />{link.label}</Link></li>)}</ul></div>
          <div><h2 className="font-bold text-sm text-white mb-4">Monthly shifts</h2><ul className="space-y-2.5">{shiftLinks.map(label => <li key={label}><Link to="/shifts" className="text-sm text-white/52 hover:text-accent transition-colors">{label}<span className="text-white/25 ml-1">/ mo</span></Link></li>)}</ul></div>
          <div><h2 className="font-bold text-sm text-white mb-4">Visit or contact</h2><ul className="space-y-3.5 text-sm text-white/55"><li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" /><span>Bansdih Maniyar Road, Near Rudra Bharat Gas Office, Bansdih, Ballia, Uttar Pradesh</span></li><li className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-accent shrink-0" /><a className="hover:text-accent" href="tel:6393361125">6393361125</a></li><li className="flex items-center gap-2.5"><Clock3 className="w-4 h-4 text-accent shrink-0" /><span>06:00 AM – 08:00 PM, daily</span></li><li><a className="inline-flex items-center gap-1.5 text-accent font-semibold hover:text-white" href="https://maps.app.goo.gl/xodnSFtjkzM1ykuu9" target="_blank" rel="noopener noreferrer">Open Google Maps <ExternalLink className="w-3.5 h-3.5" /></a></li></ul></div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-[11px] text-white/35"><p>© {new Date().getFullYear()} APEX Library · EduVillage Library Trust</p><p className="inline-flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-accent" />Focused environment. Serious goals.</p></div>
      </div>
    </footer>
  );
}

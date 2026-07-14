import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageCircle, WifiOff } from 'lucide-react';
import { useOffline } from '../../context/AppContexts';

export function FloatingActions() {
  const [showBackTop, setShowBackTop] = useState(false);
  const { isOnline } = useOffline();
  useEffect(() => { const listener = () => setShowBackTop(window.scrollY > 550); window.addEventListener('scroll', listener, { passive: true }); return () => window.removeEventListener('scroll', listener); }, []);
  return <><AnimatePresence>{!isOnline && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="fixed top-[4.65rem] left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-[1001] rounded-xl border border-rose-400/30 bg-rose-950/85 px-4 py-2.5 text-xs text-rose-100 backdrop-blur-xl flex justify-center items-center gap-2"><WifiOff className="w-4 h-4" />You're offline — some features may be limited.</motion.div>}</AnimatePresence>
    <motion.a initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ y: -3 }} whileTap={{ scale: .94 }} href="https://wa.me/916393361125?text=Hello%20APEX%20Library%2C%20seat%20enquiry%20karni%20hai." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed right-4 sm:right-6 bottom-[5.4rem] sm:bottom-6 z-[998] w-12 h-12 sm:w-14 sm:h-14 rounded-2xl grid place-items-center bg-emerald-500 text-white shadow-xl shadow-emerald-950/50 border border-emerald-300/30"><MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" /></motion.a>
    <AnimatePresence>{showBackTop && <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed right-4 sm:right-6 bottom-4 sm:bottom-[5.5rem] z-[998] w-10 h-10 rounded-xl grid place-items-center border border-primary/35 bg-[#1a0533]/95 text-white shadow-xl backdrop-blur-xl"><ArrowUp className="w-4 h-4" /></motion.button>}</AnimatePresence>
  </>;
}

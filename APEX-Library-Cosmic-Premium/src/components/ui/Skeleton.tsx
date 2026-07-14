import { motion } from 'framer-motion';

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />;
}

export function LoadingScreen() {
  return <div className="fixed inset-0 z-[99999] grid place-items-center overflow-hidden bg-[#090116]" role="status" aria-label="Loading APEX Library"><div className="absolute w-[32rem] h-[32rem] rounded-full bg-primary/20 blur-3xl" /><div className="relative flex flex-col items-center"><motion.div animate={{ y: [0, -5, 0], rotate: [0, 3, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} className="w-20 h-20 rounded-3xl grid place-items-center text-4xl bg-gradient-to-br from-primary via-nebula to-accent shadow-2xl shadow-primary/30">📚</motion.div><h1 className="mt-5 font-black tracking-[.14em] text-white">APEX LIBRARY</h1><p className="text-xs mt-2 text-white/45">Preparing your study universe</p><div className="mt-5 h-1 w-32 rounded-full bg-white/10 overflow-hidden"><motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }} className="h-full w-1/2 rounded-full bg-gradient-to-r from-primary to-accent" /></div></div></div>;
}

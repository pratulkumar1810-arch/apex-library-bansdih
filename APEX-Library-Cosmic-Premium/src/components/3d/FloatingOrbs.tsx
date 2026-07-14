import { motion } from 'framer-motion';

export function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      <motion.div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" style={{ top: '-8rem', right: '-6rem' }} animate={{ x: [0, 30, -20, 0], y: [0, -40, 30, 0] }} transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute w-72 h-72 bg-amber-500/5 rounded-full blur-3xl" style={{ bottom: '-6rem', left: '10%' }} animate={{ x: [0, -20, 30, 0], y: [0, 30, -20, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }} />
      <motion.div className="absolute w-48 h-48 bg-blue-400/10 rounded-full blur-3xl" style={{ top: '30%', left: '60%' }} animate={{ x: [0, 25, -15, 0], y: [0, -25, 20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }} />
    </div>
  );
}

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHero({ eyebrow, title, highlight, description }: { eyebrow: string; title: string; highlight?: string; description: string }) {
  return (
    <header className="page-hero">
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-1 text-[11px] sm:text-xs text-white/45 mb-4">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>{eyebrow}</span>
        </div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <span className="section-badge">{eyebrow}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mt-4 leading-tight">
            {title} {highlight && <span className="gradient-text">{highlight}</span>}
          </h1>
          <p className="text-sm sm:text-base text-white/55 max-w-xl mx-auto mt-3 leading-relaxed">{description}</p>
        </motion.div>
      </div>
    </header>
  );
}

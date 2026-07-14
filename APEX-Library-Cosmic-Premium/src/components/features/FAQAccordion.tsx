import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { faqs } from '../../data/libraryData';

export function FAQAccordion({ compact = false }: { compact?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section className={compact ? '' : 'section-wrap'}>
      <div className={`${compact ? '' : 'max-w-3xl mx-auto'}`}>
        {!compact && <div className="text-center mb-7 sm:mb-9"><span className="section-badge">Frequently asked</span><h2 className="text-2xl sm:text-3xl font-black text-white mt-4">Aksar puche jaane wale sawal</h2><p className="mt-2 text-sm text-white/45">Clear answers, so you can choose your study routine with confidence.</p></div>}
        <div className="space-y-2.5">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return <motion.div key={faq.question} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .035 }} className={`rounded-2xl border overflow-hidden transition-colors ${isOpen ? 'border-primary/45 bg-primary/[.07]' : 'border-white/[.09] bg-white/[.025]'}`}>
              <button onClick={() => setOpenIndex(isOpen ? null : i)} className="w-full min-h-14 px-4 sm:px-5 flex items-center gap-3 text-left hover:bg-white/[.035]">
                <MessageCircleQuestion className={`w-4 h-4 shrink-0 ${isOpen ? 'text-accent' : 'text-white/40'}`} />
                <span className="flex-1 pr-2 text-sm font-semibold text-white/90">{faq.question}</span>
                <ChevronDown className={`w-4 h-4 shrink-0 text-white/50 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>{isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="px-5 pb-5 pl-11 text-sm text-white/58 leading-relaxed">{faq.answer}</p></motion.div>}</AnimatePresence>
            </motion.div>;
          })}
        </div>
      </div>
    </section>
  );
}

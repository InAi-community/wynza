import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faq } from '@/data/siteData';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div
      className={`glass rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen ? 'border-wynza-yellow/20' : 'hover:border-white/12'
      }`}
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-raleway font-semibold text-sm md:text-base text-white pr-4">{question}</span>
        <span className="flex-shrink-0 w-7 h-7 rounded-full glass flex items-center justify-center">
          {isOpen ? (
            <Minus size={13} className="text-wynza-yellow" />
          ) : (
            <Plus size={13} className="text-white/50" />
          )}
        </span>
      </button>
      {isOpen && (
        <div className="px-6 pb-6">
          <div className="h-px bg-white/5 mb-5" />
          <p className="font-inter text-sm text-white/40 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)' }}
        />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-inter text-xs text-wynza-yellow tracking-widest uppercase mb-3">
            {faq.eyebrow}
          </p>
          <h2 className="font-raleway font-extrabold text-4xl md:text-5xl text-white">
            {faq.headline}
          </h2>
        </div>

        <div className="space-y-3">
          {faq.items.map((item, i) => (
            <FAQItem
              key={i}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

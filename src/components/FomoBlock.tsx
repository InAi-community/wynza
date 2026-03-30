import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { fomoBlock } from '@/data/siteData';

const STAGGER_MS = 2000; // 2 seconds between each point

export default function FomoBlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointsRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [headlineInView, setHeadlineInView] = useState(false);

  useEffect(() => {
    const el = pointsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRevealed(true);
      },
      { threshold: 0, rootMargin: '-25% 0px -25% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeadlineInView(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex items-center px-6"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.15), transparent)' }}
        />
      </div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-10">
        {/* Left — eyebrow + headline (matches ProblemFilter / SocialProof) */}
        <div ref={headlineRef} className="lg:col-span-5 text-left">
          <p className="font-inter text-xs text-wynza-yellow tracking-widest uppercase mb-4">
            {fomoBlock.eyebrow}
          </p>
          <h2 className="font-raleway text-white leading-tight">
            <span className="block font-normal text-xl md:text-2xl lg:text-3xl mb-2">
              This is the year
            </span>
            <span className="block font-extrabold text-2xl md:text-3xl lg:text-4xl">
              You either <span className="text-wynza-yellow">{fomoBlock.highlightWord}</span>
            </span>
            <span
              className={`block font-extrabold text-2xl md:text-3xl lg:text-4xl ${
                headlineInView ? 'animate-fade-juggle' : 'opacity-0'
              }`}
            >
              or fade out.
            </span>
          </h2>
        </div>

        {/* Right — points + closing + CTA, with subtle reveal */}
        <div ref={pointsRef} className="lg:col-span-7 flex flex-col gap-8">
          <div className="grid grid-cols-1 gap-4">
            {fomoBlock.points.map((point, i) => (
              <p
                key={i}
                className={`font-raleway font-semibold text-lg md:text-xl text-white/80 leading-snug transition-all duration-700 ease-out ${
                  revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: revealed ? `${i * STAGGER_MS}ms` : '0ms' }}
              >
                {point}
              </p>
            ))}
          </div>

          <p
            className={`font-raleway font-bold text-xl md:text-2xl text-wynza-yellow transition-all duration-700 ease-out ${
              revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: revealed ? `${fomoBlock.points.length * STAGGER_MS}ms` : '0ms' }}
          >
            {fomoBlock.closingLine}
          </p>

          <div
            className={`transition-all duration-700 ease-out ${
              revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: revealed ? `${fomoBlock.points.length * STAGGER_MS + 400}ms` : '0ms' }}
          >
            <a
              href={fomoBlock.ctaHref}
              className="group inline-flex items-center gap-2 bg-white text-black font-raleway font-bold text-sm px-8 py-4 rounded-full hover:bg-white/90 transition-all duration-200"
            >
              {fomoBlock.ctaLabel}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

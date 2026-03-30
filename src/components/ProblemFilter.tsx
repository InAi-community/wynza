import { useEffect, useRef, useState } from 'react';
import { problemFilter } from '@/data/siteData';

const TOTAL = problemFilter.problems.length; // 6

export default function ProblemFilter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrolledIn = -rect.top; // px scrolled past section top
      const vh = window.innerHeight;

      if (scrolledIn <= 0) {
        setVisibleCount(0);
        return;
      }
      // Each item needs half a viewport-height of scroll to appear
      const step = Math.floor(scrolledIn / (vh * 0.5)) + 1;
      setVisibleCount(Math.min(step, TOTAL));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    // Section is tall enough to hold TOTAL scroll steps (0.5vh each) + 1 viewport for the sticky frame
    <section
      ref={sectionRef}
      id="about"
      style={{ height: `${(TOTAL * 0.5 + 1) * 100}vh` }}
      className="relative"
    >
      {/* Sticky frame — stays locked until section ends */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden px-6">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.2), transparent)' }}
          />
        </div>

        <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left — always visible headline */}
          <div className="lg:col-span-4 text-left">
            <p className="font-inter text-xs text-wynza-yellow tracking-widest uppercase mb-4">
              {problemFilter.eyebrow}
            </p>
            <h2 className="font-raleway font-extrabold text-5xl md:text-6xl lg:text-7xl text-white leading-tight">
              {problemFilter.headline}
            </h2>
            {/* Progress dots */}
            <div className="flex gap-1.5 mt-8">
              {problemFilter.problems.map((_, i) => (
                <span
                  key={i}
                  className={`block h-1 rounded-full transition-all duration-300 ${
                    i < visibleCount
                      ? 'w-4 bg-wynza-yellow'
                      : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right — lines revealed one by one; previous lines fade to half white */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-5">
            {problemFilter.problems.map((text, i) => {
              const isVisible = i < visibleCount;
              const isNewest = i === visibleCount - 1;
              return (
                <p
                  key={i}
                  className={`font-raleway font-semibold text-xl md:text-2xl lg:text-3xl leading-snug transition-all duration-500 ${
                    !isVisible
                      ? 'opacity-0 translate-y-5 pointer-events-none text-white/90'
                      : isNewest
                        ? 'opacity-100 translate-y-0 text-white'
                        : 'opacity-100 translate-y-0 text-white/50'
                  }`}
                >
                  {text}
                </p>
              );
            })}
          </div>
        </div>

        {/* Closing hint — visible only after all cards shown */}
        <p
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 font-inter text-xs text-white/30 italic transition-all duration-500 ${
            visibleCount >= TOTAL ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {problemFilter.closing}
        </p>
      </div>
    </section>
  );
}

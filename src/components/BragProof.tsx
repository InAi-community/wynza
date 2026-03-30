import { bragProof } from '@/data/siteData';

export default function BragProof() {
  return (
    <section id="works" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="font-inter text-xs text-wynza-yellow tracking-widest uppercase mb-6">
            {bragProof.eyebrow}
          </p>

          <div className="space-y-6 mb-10">
            {bragProof.stats.map((stat, i) => (
              <div key={i} className="flex items-baseline gap-4">
                <span className="font-raleway font-extrabold text-4xl md:text-5xl text-gradient-yellow whitespace-nowrap">
                  {stat.value}
                </span>
                <span className="font-inter text-sm text-white/40 leading-snug">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-white/5 mb-8" />

          <p className="font-inter text-sm text-white/30 leading-relaxed">
            We don&apos;t optimize ads.{' '}
            <span className="text-white/60 font-medium">{bragProof.supportingLine}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {bragProof.imagePlaceholders.map((item, i) => (
            <div
              key={i}
              className={`glass rounded-xl overflow-hidden relative group ${
                i === 1 ? 'col-span-2 aspect-video' : 'aspect-square'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-white/[0.01]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="7" width="2" height="6" fill="#38bdf8" opacity="0.5" />
                    <rect x="4.5" y="4" width="2" height="9" fill="#38bdf8" opacity="0.7" />
                    <rect x="8" y="2" width="2" height="11" fill="#38bdf8" opacity="0.9" />
                    <rect x="11.5" y="5" width="2" height="8" fill="#38bdf8" opacity="0.6" />
                  </svg>
                </div>
                <p className="font-inter text-[10px] text-white/20 tracking-wider uppercase">{item.label}</p>
              </div>
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.3), transparent)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

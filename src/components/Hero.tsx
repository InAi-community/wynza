import { ArrowRight } from 'lucide-react';
import GlowBackground from '@/components/GlowBackground';
import GradientBlinds from '@/components/GradientBlinds';
import { hero } from '@/data/siteData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 w-full h-full" aria-hidden>
        <GradientBlinds
          gradientColors={['#38bdf8', '#5227FF']}
          angle={45}
          noise={0}
          blindCount={16}
          blindMinWidth={80}
          spotlightRadius={0.5}
          spotlightSoftness={1}
          spotlightOpacity={1}
          mouseDampening={0.15}
          distortAmount={5}
          shineDirection="left"
          mixBlendMode="lighten"
        />
      </div>
      <GlowBackground />

      <div className="relative z-10 text-center px-6 w-full max-w-3xl mx-auto pointer-events-none">
        <div className="px-8 py-12 mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <h1 className="font-raleway font-extrabold text-2xl md:text-3xl lg:text-4xl text-white leading-[1.05] tracking-tight mb-6">
            {hero.headlineLine1}
            <br />
            {hero.headlineLine2}
          </h1>
          <p className="font-inter text-xs md:text-sm text-white/50 max-w-xl mx-auto leading-relaxed">
            {hero.subline}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up pointer-events-auto" style={{ animationDelay: '0.25s' }}>
          <a
            href={hero.primaryCta.href}
            className="group flex items-center gap-2 bg-white text-black font-raleway font-bold text-sm px-7 py-3.5 rounded-full hover:bg-white/90 transition-all duration-200"
          >
            {hero.primaryCta.label}
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={hero.secondaryCta.href}
            className="flex items-center gap-2 border-2 border-white text-white font-raleway font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-white/10 transition-all duration-200"
          >
            {hero.secondaryCta.label}
          </a>
        </div>

      </div>
    </section>
  );
}

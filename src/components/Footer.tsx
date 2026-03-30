import { MessageCircle } from 'lucide-react';
import { brand, footer, navLinks, socialLinks } from '@/data/siteData';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-24 pb-12 px-6">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.15), transparent)' }}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none" aria-hidden="true">
        <span
          className="font-raleway font-extrabold select-none"
          style={{
            fontSize: 'clamp(6rem, 25vw, 22rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.025)',
            letterSpacing: '0.05em',
            lineHeight: 1,
          }}
        >
          {brand.name}
        </span>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-inter text-xs text-wynza-yellow tracking-widest uppercase mb-4">
            {footer.eyebrow}
          </p>
          <h2 className="font-raleway font-extrabold text-4xl md:text-6xl text-white mb-4">
            {footer.tagline.replace('Skyward.', '')}{' '}
            <span className="text-gradient-yellow">Skyward.</span>
          </h2>
          <p className="font-inter text-sm text-white/30 mb-10 max-w-sm mx-auto">
            {footer.subline}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={footer.primaryCta.href}
              className="flex items-center gap-2 bg-cloud-blue text-black font-raleway font-bold text-sm px-7 py-3.5 rounded-full hover:bg-cloud-blue-hover transition-all duration-200 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]"
            >
              {footer.primaryCta.label}
            </a>
            <a
              href={footer.whatsappCta.href}
              className="flex items-center gap-2 glass border border-white/10 text-white font-raleway font-semibold text-sm px-7 py-3.5 rounded-full hover:border-wynza-yellow/40 hover:bg-white/5 transition-all duration-200"
            >
              <MessageCircle size={15} className="text-wynza-yellow" />
              {footer.whatsappCta.label}
            </a>
          </div>
        </div>

        <div className="h-px w-full bg-white/5 mb-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#home" className="font-raleway font-extrabold text-xl tracking-widest text-white">
            WYN<span className="text-wynza-yellow">ZA</span>
          </a>

          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-inter text-xs text-white/40 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 glass rounded-full flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-200"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="font-inter text-xs text-white/15">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brand, navLinks } from '@/data/siteData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:pt-5 transition-all duration-500 flex justify-center pointer-events-none">
      <div className="w-full max-w-2xl mx-auto pointer-events-none">
        <div className="rounded-full px-4 py-3 md:px-5 md:py-2.5 flex items-center justify-between bg-white/[0.05] backdrop-blur-md border border-white/10 pointer-events-none">
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 pointer-events-auto"
          >
            <span className="rounded-full px-3 py-1.5 font-raleway font-extrabold text-lg md:text-xl tracking-widest text-white bg-white/[0.06] backdrop-blur-sm border border-white/10">
              WYN<span className="text-wynza-yellow">ZA</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-inter text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 pointer-events-auto"
              >
                {link.label}
              </a>
            ))}
            <a
              href={brand.ctaHref}
              className="font-inter text-sm font-semibold bg-white text-black px-5 py-2.5 rounded-full hover:bg-white/90 transition-all duration-200 pointer-events-auto"
            >
              {brand.ctaLabel}
            </a>
          </div>

            <button
            className="md:hidden text-white/80 hover:text-white p-1 pointer-events-auto"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-2 rounded-2xl border border-white/10 px-6 py-5 flex flex-col gap-4 bg-white/[0.05] backdrop-blur-md max-w-xl mx-auto pointer-events-auto">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-inter text-sm font-medium text-white/60 hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={brand.ctaHref}
            className="font-inter text-sm font-semibold bg-white text-black px-5 py-2.5 rounded-full text-center hover:bg-white/90 transition-all"
            onClick={() => setMobileOpen(false)}
          >
            {brand.ctaLabel}
          </a>
        </div>
      )}
    </nav>
  );
}

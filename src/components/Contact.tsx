import { contactForm } from '@/data/siteData';
import ContactForm from '@/components/ContactForm';

export default function Contact() {
  const c = contactForm;
  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.15), transparent)' }}
        />
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-inter text-xs text-wynza-yellow tracking-widest uppercase mb-3">
            {c.eyebrow}
          </p>
          <h2 className="font-raleway font-extrabold text-4xl md:text-5xl text-white mb-4">
            {c.headline}
          </h2>
          <p className="font-inter text-sm text-white/50 max-w-md mx-auto">
            {c.subline}
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

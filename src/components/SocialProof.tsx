import { socialProof } from '@/data/siteData';
import Testimonials from '@/components/ui/twitter-testimonial-cards';
import type { TestimonialCardProps } from '@/components/ui/twitter-testimonial-cards';

const testimonialCardsFromData: TestimonialCardProps[] = [
  {
    className:
      "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:rounded-2xl before:outline before:outline-1 before:outline-white/10 before:h-[100%] before:content-[''] before:bg-neutral-950/80 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-500 hover:grayscale-0 before:left-0 before:top-0",
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face',
    username: socialProof.testimonials[0].name.split(',')[0].trim() || 'Founder',
    handle: '@wynza_client',
    content: `"${socialProof.testimonials[0].quote}"`,
    date: 'Jan 3, 2026',
    verified: true,
    likes: 42,
    retweets: 8,
    tweetUrl: 'https://x.com',
  },
  {
    className:
      "[grid-area:stack] translate-x-8 sm:translate-x-16 translate-y-6 sm:translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:rounded-2xl before:outline before:outline-1 before:outline-white/10 before:h-[100%] before:content-[''] before:bg-neutral-950/80 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-500 hover:grayscale-0 before:left-0 before:top-0",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face',
    username: socialProof.testimonials[1].name.split(',')[0].trim() || 'CEO',
    handle: '@d2c_ceo',
    content: `"${socialProof.testimonials[1].quote}"`,
    date: 'Jan 2, 2026',
    verified: true,
    likes: 28,
    retweets: 5,
    tweetUrl: 'https://x.com',
  },
  {
    className:
      '[grid-area:stack] translate-x-16 sm:translate-x-32 translate-y-12 sm:translate-y-20 hover:translate-y-6 sm:hover:translate-y-10',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=face',
    username: socialProof.testimonials[2].name.split(',')[0].trim() || 'Co-Founder',
    handle: '@b2b_agency',
    content: `"${socialProof.testimonials[2].quote}"`,
    date: 'Jan 1, 2026',
    verified: true,
    likes: 156,
    retweets: 23,
    tweetUrl: 'https://x.com',
  },
];

export default function SocialProof() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center px-6">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.15), transparent)' }}
        />
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="flex flex-col gap-4">
          <p className="font-inter text-xs text-wynza-yellow tracking-widest uppercase mb-2">
            {socialProof.eyebrow}
          </p>
          <p className="font-raleway font-extrabold text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
            {socialProof.beliefLine}
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <p className="font-inter text-xs text-white/30 tracking-widest uppercase mb-2">
            {socialProof.testimonialsEyebrow}
          </p>
          <Testimonials cards={testimonialCardsFromData} />
        </div>
      </div>
    </section>
  );
}

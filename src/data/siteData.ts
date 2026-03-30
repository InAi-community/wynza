import { Linkedin, Instagram, MessageCircle, type LucideIcon } from 'lucide-react';

export const brand = {
  name: 'WYNZA',
  tagline: 'Take your business Skyward.',
  badge: 'Digital Marketing Agency',
  whatsappNumber: '',
  ctaLabel: "Let's Speak",
  ctaHref: '#contact',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  headline: "The only digital marketing agency you'll ever need.",
  headlineLine1: "The only digital marketing agency",
  headlineLine2: "you'll ever need.",
  subline: 'We enable founders build authority and demand using ads, content, and systems.',
  primaryCta: { label: 'See Works', href: '#works' },
  secondaryCta: { label: "Let's Speak", href: '#contact' },
};

export const problemFilter = {
  eyebrow: "You're here for a reason",
  headline: 'If you are…',
  closing: 'If this feels familiar, scroll.',
  problems: [
    'Struggling to get quality leads',
    'Posting but not converting',
    'Running ads without clarity',
    'Building a brand but not authority',
    'Getting views but no trust',
    'Watching competitors move faster',
  ],
};

export const bragProof = {
  eyebrow: 'Results that speak',
  supportingLine: 'We engineer momentum.',
  stats: [
    { value: '$2.4M+', label: 'in revenue generated for clients' },
    { value: '10K+', label: 'people brought together through campaigns' },
    { value: '1/5th', label: 'of the typical ad budget used' },
  ],
  imagePlaceholders: [
    { label: 'Campaign Dashboard' },
    { label: 'Analytics Overview' },
    { label: 'Ad Performance' },
    { label: 'Growth Metrics' },
  ],
};

export const socialProof = {
  eyebrow: 'Proof in motion',
  beliefLine: 'We believe in systems and thus we are!',
  testimonialsEyebrow: 'What clients say',
  testimonials: [
    {
      quote: 'We stopped guessing. Wynza gave us clarity.',
      name: 'Founder, SaaS Platform',
      role: 'Series A',
    },
    {
      quote: 'Our brand finally feels serious.',
      name: 'CEO, D2C Brand',
      role: 'Consumer Goods',
    },
    {
      quote: 'Leads became predictable.',
      name: 'Co-Founder, B2B Agency',
      role: 'Professional Services',
    },
  ],
};

export const fomoBlock = {
  eyebrow: 'The hard truth',
  headline: 'This is the year you either nail it or fade out.',
  highlightWord: 'nail it',
  closingLine: 'Waiting is the most expensive decision.',
  ctaLabel: "Let's Speak Now",
  ctaHref: '#contact',
  points: [
    'Your competitors are building authority faster than you think.',
    'Loyal audiences are forming without you.',
    'Big deals are going to people who show up with clarity.',
    'Thousands miss this window every year.',
  ],
};

export const faq = {
  eyebrow: 'Got questions?',
  headline: "Let's clear it up.",
  items: [
    {
      question: 'What exactly does Wynza do?',
      answer:
        'Wynza is a full-stack digital growth partner. We combine paid advertising, content strategy, and brand systems to enable founders and businesses build authority, generate leads, and scale consistently — without the guesswork.',
    },
    {
      question: 'Do you work with early-stage founders?',
      answer:
        "Yes. We work with founders at every stage — from pre-revenue to scaling. What matters more than your current size is your commitment to building something real. If you're serious about growth, we're the right partner.",
    },
    {
      question: 'Is this only about ads?',
      answer:
        'Not at all. Ads are one part of the system. We build the full growth engine — positioning, content, paid media, and conversion strategy. Each piece is designed to compound into long-term authority and predictable revenue.',
    },
    {
      question: 'How do we start?',
      answer:
        "Simple. Hit \"Let's Speak\" and book a strategy call. We'll spend 30 minutes understanding your business, where you're stuck, and whether we're the right fit. No sales pressure. Just clarity.",
    },
    {
      question: 'What makes Wynza different?',
      answer:
        "Most agencies execute tactics. We engineer momentum. We focus on building systems that work for you long-term, not just campaigns that spike and fade. We measure success in brand authority and predictable pipeline — not just impressions.",
    },
  ],
};

export const emailCapture = {
  placeholder: 'Your email',
  buttonLabel: 'Get insights',
  successMessage: 'You’re on the list. We’ll be in touch.',
};

export const contactForm = {
  eyebrow: 'Get in touch',
  headline: "Let's start the conversation.",
  subline: 'Tell us about your project and we’ll get back within 24 hours.',
  fields: {
    name: { label: 'Name', placeholder: 'Your name' },
    email: { label: 'Email', placeholder: 'you@company.com' },
    phone: { label: 'Phone (optional)', placeholder: '+1 234 567 8900' },
    message: { label: 'Message', placeholder: 'What are you looking to achieve?' },
  },
  submitLabel: 'Send message',
  successMessage: 'Thanks! We’ll be in touch soon.',
  errorMessage: 'Something went wrong. Please try again or reach out via WhatsApp.',
};

export const footer = {
  eyebrow: 'Ready to elevate?',
  tagline: 'Take your business Skyward.',
  subline: 'One conversation can change the trajectory of your brand.',
  primaryCta: { label: "Let's Speak", href: '#contact' },
  whatsappCta: { label: 'WhatsApp', href: 'https://wa.me/' },
  copyright: `© ${new Date().getFullYear()} WYNZA. All rights reserved.`,
};

export interface SocialLink {
  icon: LucideIcon;
  label: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: '#' },
];

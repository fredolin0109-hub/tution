import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HERO_MEDIA, SITE_CONFIG } from '../data/siteData';
import { scrollToSection } from '../hooks/useActiveSection';

const HERO_HIGHLIGHTS = [
  'Concept-Based Teaching',
  'Individual Attention',
  'Regular Assessments',
];

export default function Hero({ onEnquireClick }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#071B3A] pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pt-28"
    >
      {/* Subtle grid & radial accent layers strictly using theme palette */}
      <div
        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#102B55] blur-3xl opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-160px] left-[-120px] h-[420px] w-[420px] rounded-full bg-[#FACC15]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column — Brand & copy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#FACC15]/30 bg-[#132E55] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#CBD5E1] sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5 text-[#FACC15]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-white/25" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
              Nagercoil
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
            className="text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
          >
            Your <span className="text-[#FACC15]">Future</span> Starts With The{' '}
            <span className="relative inline-block text-[#FACC15]">
              Right Education.
              <svg
                className="absolute -bottom-2 left-0 w-full text-[#FACC15]"
                viewBox="0 0 280 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9.5C72 2.5 198 1.5 278 8.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: 'easeOut' }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg"
          >
            Empowering school students in Nagercoil with strong academic
            fundamentals, concept clarity, and personal mentorship designed for
            confident exam performance and lifelong growth.
          </motion.p>

          {/* Two primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: 'easeOut' }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => scrollToSection('courses')}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#FACC15] px-7 py-3.5 text-sm font-bold text-[#071B3A] shadow-yellowGlow transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAB308] sm:text-base"
            >
              <span>Explore Courses</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                if (onEnquireClick) onEnquireClick();
                scrollToSection('contact');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#102B55] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FACC15] hover:text-[#FACC15] sm:text-base"
            >
              <span>Admission Enquiry</span>
            </button>
          </motion.div>

          {/* Trust pillars strip */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: 'easeOut' }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-7 text-sm font-medium text-[#CBD5E1]"
          >
            {HERO_HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right column — Editorial educational visual with subtle accents */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: 'easeOut' }}
          className="relative lg:col-span-6"
        >
          {/* Decorative offset frame */}
          <div
            className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[2rem] border border-[#FACC15]/30 sm:block"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#132E55] shadow-card">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              {!imgFailed ? (
                <img
                  src={HERO_MEDIA.imageUrl}
                  alt={HERO_MEDIA.alt}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#102B55] p-8 text-center">
                  <BookOpenCheck
                    className="h-14 w-14 text-[#FACC15]"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg font-bold text-white">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="max-w-xs text-sm text-[#CBD5E1]">
                    Focused classroom mentoring for steady academic excellence.
                  </p>
                </div>
              )}

              {/* Subtle navy gradient vignette to unify photo with theme */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B3A]/85 via-[#071B3A]/20 to-transparent"
                aria-hidden="true"
              />

              {/* Bottom caption inside hero frame */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FACC15]">
                    Guided Student Growth
                  </p>
                  <p className="mt-1 text-sm font-medium text-white sm:text-base">
                    Mathematics • English • Tamil • Science
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/15 bg-[#071B3A]/80 px-3 py-1 text-[11px] font-medium text-[#CBD5E1] backdrop-blur-sm">
                  Sample Photo
                </span>
              </div>
            </div>
          </div>

          {/* Floating accent badge — top left */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: 'easeOut' }}
            className="mt-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#102B55]/95 p-3.5 shadow-card backdrop-blur-md sm:mt-0 sm:absolute sm:-left-6 sm:top-8"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FACC15] text-[#071B3A]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">Focused Mentoring</p>
              <p className="text-xs text-[#CBD5E1]">Personal attention every session</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

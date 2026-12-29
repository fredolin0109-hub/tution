import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Eye, Lightbulb, Target } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/siteData';

const PILLAR_ICONS = {
  eye: Eye,
  target: Target,
  lightbulb: Lightbulb,
};

export default function About() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/5 bg-[#102B55] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left side — Image visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative order-2 lg:order-1 lg:col-span-5"
          >
            <div
              className="pointer-events-none absolute -left-4 -top-4 hidden h-28 w-28 rounded-tl-3xl border-l-4 border-t-4 border-[#FACC15] sm:block"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#132E55] shadow-card">
              <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[4/5]">
                {!imgFailed ? (
                  <img
                    src={ABOUT_CONTENT.imageUrl}
                    alt={ABOUT_CONTENT.imageAlt}
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#071B3A] p-8 text-center">
                    <BookOpen className="h-12 w-12 text-[#FACC15]" aria-hidden="true" />
                    <p className="text-sm text-[#CBD5E1]">
                      Student-centered academic mentoring in Nagercoil
                    </p>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B3A]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <span className="inline-block rounded-full bg-[#FACC15] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#071B3A]">
                    Concept First
                  </span>
                  <p className="mt-2.5 text-sm font-medium leading-snug text-white">
                    Helping students understand clearly, revise consistently, and
                    write exams with confidence.
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#CBD5E1]">
                    Illustrative sample photograph
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side — Introduction, Vision, Mission, Teaching Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15] sm:text-sm">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {ABOUT_CONTENT.intro}
            </p>

            {/* Vision, Mission, Teaching Philosophy cards */}
            <div className="mt-8 grid gap-4 sm:gap-5">
              {ABOUT_CONTENT.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[pillar.icon] || Lightbulb;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: 'easeOut',
                    }}
                    className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#132E55] p-5 transition-all duration-300 hover:border-[#FACC15]/45 sm:flex-row sm:items-start sm:p-6"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#071B3A] text-[#FACC15] ring-1 ring-[#FACC15]/25 transition-colors duration-300 group-hover:bg-[#FACC15] group-hover:text-[#071B3A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1] sm:text-[0.95rem]">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

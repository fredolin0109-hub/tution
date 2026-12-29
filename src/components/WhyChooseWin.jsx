import { motion } from 'framer-motion';
import {
  Brain,
  ClipboardCheck,
  MessageCircleQuestion,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { WHY_WIN_FEATURES } from '../data/siteData';

const FEATURE_ICONS = {
  users: Users,
  brain: Brain,
  userCheck: UserCheck,
  clipboardCheck: ClipboardCheck,
  messageCircleQuestion: MessageCircleQuestion,
  shieldCheck: ShieldCheck,
};

export default function WhyChooseWin() {
  return (
    <section
      id="why-win"
      className="relative border-t border-white/5 bg-[#102B55] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15] sm:text-sm">
            The WIN Difference
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Why Choose <span className="text-[#FACC15]">WIN</span> Tuition Centre
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Every detail of our classroom approach is built to turn hesitation
            into clarity, consistency, and measurable academic growth.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_WIN_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.icon] || ShieldCheck;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#132E55] p-7 shadow-card transition-colors duration-300 hover:border-[#FACC15]/50"
              >
                {/* Top subtle yellow accent bar on hover */}
                <div
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#FACC15] transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071B3A] text-[#FACC15] ring-1 ring-[#FACC15]/25 transition-colors duration-300 group-hover:bg-[#FACC15] group-hover:text-[#071B3A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-bold text-white/25">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-white sm:text-xl">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:text-[0.95rem]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

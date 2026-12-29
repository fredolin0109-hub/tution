import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { scrollToSection } from '../hooks/useActiveSection';

export default function FloatingActions({ showBackToTop }) {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SITE_CONFIG.brandName}, I would like to enquire about admissions.`
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {/* Back-to-top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={() => scrollToSection('home')}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            whileHover={{ y: -2 }}
            aria-label="Back to top"
            title="Back to top"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FACC15]/40 bg-[#132E55] text-[#FACC15] shadow-card transition-colors hover:bg-[#FACC15] hover:text-[#071B3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp CTA strictly aligned to theme */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Chat on WhatsApp with WIN Tuition Centre"
        title="Chat on WhatsApp"
        className="group inline-flex h-14 items-center gap-2 rounded-full bg-[#FACC15] px-4 text-[#071B3A] shadow-yellowGlow transition-colors duration-200 hover:bg-[#EAB308] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B3A]"
      >
        <MessageCircle className="h-6 w-6 shrink-0 stroke-[2.2]" aria-hidden="true" />
        <span className="hidden text-sm font-bold sm:inline">WhatsApp</span>
      </motion.a>
    </div>
  );
}

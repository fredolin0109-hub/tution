import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/siteData';
import { scrollToSection } from '../hooks/useActiveSection';

export default function Navbar({ activeId, onNavigate, isScrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu when pressing Escape or widening viewport to desktop
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (onNavigate) onNavigate(sectionId);
    scrollToSection(sectionId);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/10 bg-[#071B3A]/95 shadow-[0_12px_32px_-12px_rgba(7,27,58,0.9)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#071B3A]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B3A]"
          aria-label="WIN Tuition Centre — Scroll to top"
        >
          <BrandLogo />
        </button>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                  isActive ? 'text-[#FACC15]' : 'text-[#CBD5E1] hover:text-white'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#FACC15]/30 bg-[#132E55]"
                  />
                )}
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="group inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 text-sm font-bold text-[#071B3A] shadow-yellowGlow transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAB308] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B3A]"
          >
            <span>Admission Enquiry</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#102B55] text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-white/10 bg-[#102B55] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-semibold transition-colors ${
                      isActive
                        ? 'border border-[#FACC15]/30 bg-[#132E55] text-[#FACC15]'
                        : 'text-[#CBD5E1] hover:bg-[#132E55]/70 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-[#FACC15]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3.5 text-base font-bold text-[#071B3A] shadow-yellowGlow transition-colors hover:bg-[#EAB308]"
              >
                <span>Admission Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

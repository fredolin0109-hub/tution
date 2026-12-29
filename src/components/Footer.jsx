import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteData';
import { scrollToSection } from '../hooks/useActiveSection';

const SOCIAL_ICONS = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#071B3A] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              aria-label="Scroll to top"
            >
              <BrandLogo />
            </button>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              Quality school tuition in Nagercoil focused on concept clarity,
              individual attention, regular assessments, and steady student
              confidence.
            </p>

            {/* Social media links */}
            <div className="mt-6 flex items-center gap-3">
              {SITE_CONFIG.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.key] || Facebook;
                const isAnchor = social.href.startsWith('#');
                return isAnchor ? (
                  <button
                    key={social.key}
                    type="button"
                    onClick={() => scrollToSection(social.href.slice(1))}
                    aria-label={`${social.name} — ${SITE_CONFIG.brandName}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#132E55] text-[#CBD5E1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#071B3A]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} — ${SITE_CONFIG.brandName}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#132E55] text-[#CBD5E1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#071B3A]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#FACC15]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-[#CBD5E1] transition-colors hover:text-[#FACC15]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#FACC15]">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="transition-colors hover:text-[#FACC15]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#FACC15]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all transition-colors hover:text-[#FACC15]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-[#CBD5E1] sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.brandName}, Nagercoil. All rights reserved.
          </p>
          <p>Sample gallery images are replaceable placeholders.</p>
        </div>
      </div>
    </footer>
  );
}

import { GraduationCap } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

export default function BrandLogo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#FACC15] text-[#071B3A] shadow-yellowGlow">
        <GraduationCap className="h-5 w-5 stroke-[2.3]" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
          {SITE_CONFIG.shortName}{' '}
          <span className="font-semibold text-[#FACC15]">Tuition Centre</span>
        </span>
        {!compact && (
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#CBD5E1]">
            Nagercoil
          </span>
        )}
      </span>
    </span>
  );
}

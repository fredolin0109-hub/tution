import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Info,
  Maximize2,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const markFailed = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="gallery"
      className="relative border-t border-white/5 bg-[#071B3A] py-20 sm:py-24 lg:py-28"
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
            Campus &amp; Learning Preview
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Our Gallery
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            A glimpse into the calm, focused academic atmosphere we aim to
            create for students every day.
          </p>

          {/* Transparent disclosure about sample photographs */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FACC15]/25 bg-[#102B55] px-4 py-1.5 text-xs font-medium text-[#CBD5E1]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
            <span>
              Sample educational photographs shown for preview — easily replaceable
              with actual centre photos.
            </span>
          </div>
        </motion.div>

        {/* Responsive gallery grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.08,
                ease: 'easeOut',
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#132E55] text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              aria-label={`Preview ${item.title} (sample image)`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {!failedImages[item.id] ? (
                  <img
                    src={item.src}
                    alt={item.caption}
                    onError={() => markFailed(item.id)}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#102B55] p-6 text-center">
                    <ImageIcon
                      className="h-10 w-10 text-[#FACC15]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#CBD5E1]">
                      {item.title}
                    </span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B3A]/90 via-[#071B3A]/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#071B3A]/75 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FACC15]">
                    {item.category} • Sample
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive lightbox modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071B3A]/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#132E55] shadow-card"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#071B3A]/85 text-white transition-colors hover:bg-[#FACC15] hover:text-[#071B3A]"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#071B3A]">
                {!failedImages[activeItem.id] ? (
                  <img
                    src={activeItem.src}
                    alt={activeItem.caption}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <ImageIcon className="h-14 w-14 text-[#FACC15]" />
                  </div>
                )}

                {/* Prev / Next arrows */}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#071B3A]/80 text-white transition-colors hover:bg-[#FACC15] hover:text-[#071B3A]"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                  }
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#071B3A]/80 text-white transition-colors hover:bg-[#FACC15] hover:text-[#071B3A]"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FACC15]">
                    {activeItem.category} • Sample Image
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#CBD5E1]">{activeItem.caption}</p>
                </div>
                <span className="mt-2 shrink-0 text-xs font-semibold text-[#CBD5E1] sm:mt-0">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

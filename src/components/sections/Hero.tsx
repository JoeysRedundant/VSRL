import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: string;
  secondaryLinks?: { label: string; href: string }[];
}

export function Hero({
  title,
  subtitle,
  ctaText,
  ctaHref,
  backgroundImage,
  secondaryLinks,
}: HeroProps) {
  const ref = useRef(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${backgroundImage})`,
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-white px-lg max-w-5xl mx-auto"
      >
        <motion.h1
          className="font-display text-display font-semibold mb-6 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {title.split('<br>').map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="text-xs font-medium tracking-[0.12em] mb-12 text-white/90 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href={ctaHref}
            className="inline-flex items-center px-10 py-4 bg-white text-text-primary border-2 border-white text-xs font-medium tracking-widest uppercase transition-all duration-standard hover:bg-transparent hover:text-white active:scale-[0.98] shadow-lg"
          >
            {ctaText}
          </a>
        </motion.div>

        {secondaryLinks?.length ? (
          <motion.div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {secondaryLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 border border-white/70 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90 transition-all duration-standard hover:bg-white hover:text-text-primary active:scale-[0.98] backdrop-blur-[1px]"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-micro font-medium tracking-widest uppercase">Scroll</span>
        <svg width="12" height="20" viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
          <path d="M6 0L6 18M6 18L1 13M6 18L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </section>
  );
}

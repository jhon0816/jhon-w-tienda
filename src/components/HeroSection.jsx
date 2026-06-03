import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function HeroSection({ hero, onExplore }) {
  return (
    <header id="inicio" className="relative flex h-screen w-full items-end overflow-hidden bg-brand-black p-6 md:p-20">
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1.02, opacity: 0.52 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ backgroundImage: `url(${hero.image})` }}
        className="absolute inset-0 z-0 bg-cover bg-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-black via-brand-black/35 to-brand-black/5" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.16, delayChildren: 0.18 } },
        }}
        className="relative z-20 max-w-5xl space-y-7"
      >
        <motion.div variants={fadeUp}>
          <BrandLogo />
        </motion.div>
        <motion.p variants={fadeUp} className="text-[11px] tracking-[0.42em] text-white/50">
          {hero.eyebrow}
        </motion.p>
        <motion.h1 variants={fadeUp} className="max-w-4xl font-display text-6xl font-light leading-[0.86] tracking-tight text-white md:text-9xl">
          {hero.title}
        </motion.h1>
        <motion.p variants={fadeUp} className="max-w-xl text-sm font-light leading-7 text-white/56 md:text-base">
          {hero.copy}
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-wrap gap-5 pt-4">
          <button
            onClick={onExplore}
            className="group inline-flex items-center gap-3 bg-white px-8 py-4 text-[11px] font-semibold tracking-[0.24em] text-black transition duration-500 hover:bg-neutral-200"
          >
            View Archive
            <ArrowRight size={14} className="transition duration-500 group-hover:translate-x-1" />
          </button>
          <a
            href="#historia"
            className="inline-flex items-center border-b border-white/30 pb-1 text-[11px] tracking-[0.24em] text-white/70 transition hover:border-white hover:text-white"
          >
            Read Story
          </a>
        </motion.div>
      </motion.div>
    </header>
  );
}

const fadeUp = {
  hidden: { y: 28, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

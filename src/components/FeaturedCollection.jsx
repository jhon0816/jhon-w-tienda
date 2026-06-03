import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function FeaturedCollection({ collection, onNavigate }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-brand-black">
      <motion.img
        initial={{ scale: 1.06, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.62 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        src={collection.image}
        alt={collection.title}
        className="absolute inset-0 h-full w-full object-cover object-center grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/42 to-black/10" />

      <div className="relative z-10 flex min-h-screen items-center px-6 md:px-20">
        <motion.div
          initial={{ y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-7"
        >
          <p className="text-[11px] tracking-[0.38em] text-white/45">{collection.kicker}</p>
          <h2 className="font-display text-6xl font-light leading-none tracking-tight text-white md:text-9xl">
            {collection.title}
          </h2>
          <p className="max-w-xl text-sm font-light leading-7 text-white/58 md:text-base">{collection.copy}</p>
          <button
            onClick={() => onNavigate('nuevo')}
            className="group inline-flex items-center gap-3 border border-white/30 px-8 py-4 text-[11px] tracking-[0.24em] text-white transition duration-500 hover:border-white hover:bg-white hover:text-black"
          >
            View Collection
            <ArrowRight size={14} className="transition duration-500 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

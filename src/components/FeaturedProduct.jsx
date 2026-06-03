import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function FeaturedProduct({ product, onOpen }) {
  return (
    <section id="featured" className="bg-[#f3f2ef] text-black">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[1.25fr_0.75fr]">
        <motion.button
          initial={{ opacity: 0, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => onOpen(product)}
          className="group relative min-h-[70vh] overflow-hidden bg-neutral-200 text-left md:min-h-screen"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center grayscale transition duration-[1400ms] ease-out group-hover:scale-[1.035] group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-black/0 transition duration-700 group-hover:bg-black/8" />
        </motion.button>

        <div className="flex items-center px-7 py-20 md:px-14">
          <motion.div
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl space-y-9"
          >
            <p className="text-[11px] tracking-[0.36em] text-black/45">Featured Drop</p>
            <div className="space-y-4">
              <h2 className="font-display text-5xl font-light leading-none tracking-tight md:text-7xl">
                {product.name}
              </h2>
              <p className="text-sm leading-7 text-black/58">{product.description}</p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3 border-y border-black/10 py-6">
              {product.metadata.map((item) => (
                <span key={item} className="text-[11px] tracking-[0.24em] text-black/60">
                  {item}
                </span>
              ))}
            </div>
            <button
              onClick={() => onOpen(product)}
              className="group inline-flex items-center gap-3 border border-black px-8 py-4 text-[11px] font-semibold tracking-[0.24em] transition duration-500 hover:bg-black hover:text-white"
            >
              Explore Product
              <ArrowRight size={14} className="transition duration-500 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

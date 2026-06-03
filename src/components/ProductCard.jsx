import { motion } from 'framer-motion';

export function ProductCard({ product, theme = 'light', index = 0, onOpen, onAddToBag }) {
  const isDark = theme === 'dark';

  return (
    <motion.article
      initial={{ y: 42, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.05, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <button
        onClick={() => onOpen(product)}
        className={`relative block w-full overflow-hidden ${isDark ? 'bg-[#111]' : 'bg-[#ecebea]'}`}
      >
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center grayscale transition duration-[1200ms] ease-out group-hover:scale-[1.045] group-hover:-translate-y-1 group-hover:opacity-0"
          />
          <img
            src={product.hoverImage || product.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center grayscale opacity-0 transition duration-[1200ms] ease-out group-hover:scale-[1.035] group-hover:opacity-100"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-700 group-hover:bg-black/10" />
      </button>

      <div className="space-y-4 px-1 py-6">
        <button onClick={() => onOpen(product)} className="block text-left">
          <h3 className={`text-base font-normal tracking-tight ${isDark ? 'text-white' : 'text-black'}`}>
            {product.shortName || product.name}
          </h3>
          <p className={`mt-2 font-mono text-sm ${isDark ? 'text-white/55' : 'text-black/55'}`}>{product.priceStr}</p>
        </button>

        <button
          onClick={() => onAddToBag(product, product.category === 'Accesorios' ? 'Unica' : 'M')}
          className={`border-b pb-1 text-[11px] tracking-[0.22em] transition duration-500 ${
            isDark
              ? 'border-white/30 text-white/70 hover:border-white hover:text-white'
              : 'border-black/30 text-black/70 hover:border-black hover:text-black'
          }`}
        >
          Add to Bag
        </button>
      </div>
    </motion.article>
  );
}

import { ProductCard } from './ProductCard';

export function ProductSection({ id, title, label, products, theme = 'light', onOpen, onAddToBag }) {
  const isDark = theme === 'dark';

  return (
    <section id={id} className={`${isDark ? 'bg-brand-black text-white' : 'bg-[#f5f5f3] text-black'} py-24 md:py-36`}>
      <div className="mb-16 flex flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between md:px-12">
        <div className="space-y-3">
          <p className={`text-[11px] tracking-[0.32em] ${isDark ? 'text-white/35' : 'text-black/38'}`}>{label}</p>
          <h2 className="font-display text-5xl font-light tracking-tight md:text-8xl">{title}</h2>
        </div>
        <a
          href="#nuevo"
          className={`w-fit border-b pb-1 text-[11px] tracking-[0.24em] transition ${
            isDark ? 'border-white/40 text-white/70 hover:border-white hover:text-white' : 'border-black/40 text-black/70 hover:border-black hover:text-black'
          }`}
        >
          View All
        </a>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-16 px-6 sm:grid-cols-2 lg:grid-cols-4 md:px-12">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            theme={theme}
            index={index}
            onOpen={onOpen}
            onAddToBag={onAddToBag}
          />
        ))}
      </div>
    </section>
  );
}

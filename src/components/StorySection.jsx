import { motion } from 'framer-motion';

export function StorySection({ slides, activeIndex, onSetActive }) {
  return (
    <section id="historia" className="bg-brand-black text-white">
      <div className="grid md:grid-cols-2">
        <div className="relative h-[70vh] overflow-hidden md:sticky md:top-0 md:h-screen">
          {slides.map((slide, index) => (
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={slide.title}
              initial={false}
              animate={{ opacity: activeIndex === index ? 1 : 0, scale: activeIndex === index ? 1 : 1.04 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-center grayscale"
            />
          ))}
          <div className="absolute inset-0 bg-black/45" />
        </div>

        <div className="space-y-32 px-6 py-28 md:px-20 md:py-40">
          {slides.map((slide, index) => (
            <motion.article
              key={slide.id}
              onMouseEnter={() => onSetActive(index)}
              onViewportEnter={() => onSetActive(index)}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl space-y-7"
            >
              <p className="text-[11px] tracking-[0.32em] text-white/35">{slide.label}</p>
              <h2 className="font-display text-4xl font-light leading-tight tracking-tight md:text-6xl">
                {slide.title}
              </h2>
              <p className="text-sm font-light leading-7 text-white/55">{slide.copy}</p>
              <div className="flex flex-wrap gap-3">
                {slide.chips.map((chip) => (
                  <span key={chip} className="border border-white/12 px-4 py-2 text-[11px] tracking-[0.2em] text-white/45">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

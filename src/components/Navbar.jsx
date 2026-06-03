import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const navItems = [
  ['featured', 'Featured'],
  ['nuevo', 'New In'],
  ['top', 'Most Popular'],
  ['historia', 'Story'],
  ['lookbook', 'Lookbook'],
];

export function Navbar({ cartCount, isMenuOpen, isScrolled, onOpenMenu, onCloseMenu, onOpenBag, onNavigate }) {
  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          backgroundColor: isScrolled ? 'rgba(5,5,5,0.86)' : 'rgba(5,5,5,0)',
          borderColor: isScrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0)',
        }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 top-0 z-50 flex w-full items-center justify-between border-b px-6 py-5 backdrop-blur-md"
      >
        <button
          onClick={onOpenMenu}
          className="group flex items-center gap-3 text-[11px] tracking-[0.24em] text-white/75 transition hover:text-white"
          aria-label="Open menu"
        >
          <Menu size={18} />
          <span className="hidden md:inline">Menu</span>
        </button>

        <button onClick={() => onNavigate('inicio')} className="absolute left-1/2 flex -translate-x-1/2 items-center gap-3">
          <BrandLogo compact />
          <span className="hidden text-[11px] font-semibold tracking-[0.36em] text-white md:block">JWAYNER</span>
        </button>

        <button
          onClick={onOpenBag}
          className="text-[11px] tracking-[0.24em] text-white/75 transition hover:text-white"
          aria-label="BAG"
        >
          BAG{cartCount > 0 ? ` (${cartCount})` : ''}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#050505]/98 p-8 md:p-16"
          >
            <div className="flex items-start justify-between">
              <BrandLogo />
              <button onClick={onCloseMenu} className="text-white/45 transition hover:text-white" aria-label="Close menu">
                <X size={30} />
              </button>
            </div>

            <div className="max-w-4xl space-y-4">
              <p className="mb-8 text-[11px] tracking-[0.35em] text-white/35">Navigation</p>
              {navItems.map(([id, label], index) => (
                <motion.button
                  key={id}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.06, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onNavigate(id)}
                  className="block text-left font-display text-4xl font-light tracking-tight text-white/38 transition hover:translate-x-3 hover:text-white md:text-7xl"
                >
                  {label}
                </motion.button>
              ))}
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-[11px] tracking-[0.26em] text-white/35 md:flex-row md:justify-between">
              <span>Cali, Colombia</span>
              <span>Instagram / TikTok / WhatsApp</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

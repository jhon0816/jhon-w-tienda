import logo from '../assets/logo.png';

export function BrandLogo({ compact = false }) {
  return (
    <div className="group flex flex-col items-center">
      <div
        className={`grid place-items-center overflow-hidden rounded-full bg-[#050505] ring-1 ring-white/10 transition duration-700 group-hover:ring-white/30 ${
          compact ? 'h-10 w-10' : 'h-24 w-24'
        }`}
      >
        <img
          src={logo}
          alt="Jwayner Studios"
          className={`${compact ? 'h-8 w-8' : 'h-20 w-20'} rounded-full object-cover object-center mix-blend-screen transition duration-700 group-hover:scale-105`}
        />
      </div>
      {!compact && (
        <span className="mt-4 text-[9px] tracking-[0.42em] text-white/45 transition group-hover:text-white">
          JWAYNER STUDIOS
        </span>
      )}
    </div>
  );
}

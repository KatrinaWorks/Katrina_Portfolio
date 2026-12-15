import { Button } from './Button';

export function BottomNav() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-white/95 backdrop-blur-md rounded-full px-5 sm:px-7 py-2 flex items-center gap-5 sm:gap-7 shadow-[0_1px_2px_0_rgba(5,26,36,0.08),0_8px_24px_rgba(5,26,36,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] border border-[#051A24]/8"
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="font-serif-accent text-2xl font-semibold text-[#051A24] leading-none hover:opacity-70 transition-opacity cursor-pointer px-1"
      >
        K
      </button>

      <div className="hidden md:flex items-center gap-5 text-sm font-medium text-[#273C46]">
        <a href="#services" className="hover:text-[#051A24] transition-colors whitespace-nowrap">
          Services
        </a>
        <a href="#portfolio" className="hover:text-[#051A24] transition-colors whitespace-nowrap">
          Work
        </a>
        <a href="#about" className="hover:text-[#051A24] transition-colors whitespace-nowrap">
          About
        </a>
      </div>

      <Button variant="primary" href="#contact" className="px-5 py-2 text-xs sm:text-sm">
        Start a chat
      </Button>
    </nav>
  );
}

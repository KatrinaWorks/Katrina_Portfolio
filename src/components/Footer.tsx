export function Footer() {
  return (
    <footer className="w-full py-10 px-6 lg:px-10 2xl:px-12 max-w-[1680px] mx-auto border-t border-[#051A24]/10 mt-10">
      <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 sm:gap-10 text-left">
        <a
          href="#services"
          className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
        >
          Services
        </a>
        <a
          href="#portfolio"
          className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
        >
          Work
        </a>
        <a
          href="#about"
          className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
        >
          About
        </a>
        <a
          href="#feedback"
          className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
        >
          Feedback
        </a>
      </nav>
    </footer>
  );
}

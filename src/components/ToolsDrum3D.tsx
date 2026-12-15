import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toolsList, type ToolItem } from '../data/portfolioData';
import { ToolLogoMark } from './ToolLogos';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const PRIMARY_TOOL_KEYS: ToolItem['iconKey'][] = [
  'excel',
  'sheets',
  'shopify',
  'airtable',
  'zendesk',
  'chargebee',
];

export function ToolsDrum3D() {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLDivElement>(0.08);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [hasOverflow, setHasOverflow] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const primaryTools = useMemo(
    () =>
      PRIMARY_TOOL_KEYS.map((key) => toolsList.find((t) => t.iconKey === key)).filter(
        (t): t is ToolItem => Boolean(t)
      ),
    []
  );

  const secondaryTools = useMemo(
    () => toolsList.filter((t) => !PRIMARY_TOOL_KEYS.includes(t.iconKey)),
    []
  );

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const overflow = el.scrollWidth - el.clientWidth > 2;
    setHasOverflow(overflow);
    setCanPrev(el.scrollLeft > 2);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();

    const ro = new ResizeObserver(() => {
      updateScrollState();
    });
    ro.observe(el);
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const slideByTile = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstTile = el.querySelector<HTMLElement>('[data-tool-tile]');
    const step = firstTile ? firstTile.offsetWidth + 12 : 244;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div
      ref={sectionRef}
      className="max-w-[1680px] mx-auto mt-20 md:mt-24 pt-12 border-t border-[#051A24]/10 overflow-x-clip"
    >
      <div
        className={`flex flex-col items-start text-left gap-2.5 mb-8 ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.08s' }}
      >
        <div className="text-left">
          <p className="font-mono-label text-xs uppercase tracking-wider text-[#273C46] mb-2">
            Tools &amp; Platforms
          </p>
          <h3 className="text-2xl md:text-3xl text-[#0D212C] tracking-tight">
            Systems I <span className="font-serif-accent">work</span> with
          </h3>
        </div>
        <p className="text-sm text-[#273C46] max-w-2xl leading-relaxed text-left">
          Core spreadsheet, catalog, and support platforms I use every day.
        </p>
      </div>

      {/* Fixed Primary Tools Grid: 2 cols mobile, 3 cols desktop, stationary flat tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {primaryTools.map((tool) => (
          <div
            key={tool.iconKey}
            className="rounded-2xl bg-[#F8FAFC] border border-[#051A24]/8 p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-3.5 min-w-0 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-white border border-[#051A24]/8 flex items-center justify-center shrink-0">
              <ToolLogoMark iconKey={tool.iconKey} className="w-6 h-6" flat />
            </div>
            <div className="min-w-0 text-left">
              <div className="text-sm sm:text-[15px] font-medium text-[#051A24] leading-snug">
                {tool.name}
              </div>
              <div className="text-xs text-[#273C46] leading-snug mt-0.5">
                {tool.detail}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Secondary Tools Row: Single Horizontal Swipeable/Arrow-Controlled Strip */}
      <div className="mt-6 pt-5 border-t border-[#051A24]/8">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#273C46] text-left">
            Additional platforms
          </span>

          {hasOverflow && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => slideByTile(-1)}
                disabled={!canPrev}
                aria-label="Previous platforms"
                className="w-8 h-8 rounded-full border border-[#051A24]/15 bg-white text-[#051A24] flex items-center justify-center transition-opacity hover:bg-[#F8FAFC] disabled:opacity-35 disabled:cursor-default cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => slideByTile(1)}
                disabled={!canNext}
                aria-label="Next platforms"
                className="w-8 h-8 rounded-full border border-[#051A24]/15 bg-white text-[#051A24] flex items-center justify-center transition-opacity hover:bg-[#F8FAFC] disabled:opacity-35 disabled:cursor-default cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Additional tools and platforms"
          className="w-full max-w-full flex flex-nowrap gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1"
        >
          {secondaryTools.map((tool) => (
            <div
              key={tool.iconKey}
              data-tool-tile
              className="snap-start shrink-0 w-[246px] sm:w-[252px] rounded-2xl bg-[#F8FAFC] border border-[#051A24]/8 px-4 py-3.5 flex items-center gap-3 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-[#051A24]/8 flex items-center justify-center shrink-0">
                <ToolLogoMark iconKey={tool.iconKey} className="w-6 h-6" flat />
              </div>
              <div className="min-w-0 text-left">
                <div className="text-sm font-medium text-[#051A24] leading-snug">
                  {tool.name}
                </div>
                <div className="text-[11px] text-[#273C46] leading-snug">
                  {tool.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

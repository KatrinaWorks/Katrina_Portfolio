import { useEffect, useRef, useState } from 'react';
import { whyMeList } from '../data/portfolioData';

export function WorkProcessSteps() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const mobileStepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const desktopStartedRef = useRef(false);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [desktopStage, setDesktopStage] = useState<0 | 1 | 2 | 3>(0);
  const [mobileReached, setMobileReached] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyPreference = (matches: boolean) => {
      setReducedMotion(matches);
      if (matches) {
        desktopStartedRef.current = true;
        setDesktopStage(3);
        setMobileReached([true, true, true]);
      }
    };
    applyPreference(mq.matches);

    const onChange = (e: MediaQueryListEvent) => applyPreference(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Desktop: play horizontal left-to-right progress sequence once when section enters view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || desktopStartedRef.current) return;

    if (typeof IntersectionObserver === 'undefined') {
      desktopStartedRef.current = true;
      setDesktopStage(3);
      return;
    }

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((entry) => entry.isIntersecting);
        if (!hit || desktopStartedRef.current) return;

        desktopStartedRef.current = true;
        observer.disconnect();
        setDesktopStage(1);
        timers.push(window.setTimeout(() => setDesktopStage(2), 550));
        timers.push(window.setTimeout(() => setDesktopStage(3), 1100));
      },
      { threshold: 0.2, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [reducedMotion]);

  // Mobile: fill each vertical segment once as the next stacked step enters view
  useEffect(() => {
    if (reducedMotion) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMobileReached([true, true, true]);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idxAttr = entry.target.getAttribute('data-step-index');
          const idx = idxAttr ? Number(idxAttr) : -1;
          if (idx >= 0) {
            setMobileReached((prev) => prev.map((v, i) => (i <= idx ? true : v)));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -30px 0px' }
    );

    mobileStepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      id="why"
      ref={sectionRef}
      className="max-w-[1680px] mx-auto mt-20 md:mt-24 pt-12 border-t border-[#051A24]/10"
    >
      <div className="flex flex-col items-start text-left mb-8">
        <p className="font-mono-label text-xs uppercase tracking-wider text-[#273C46] mb-2">
          Why Work With Me
        </p>
        <h3 className="text-2xl md:text-3xl text-[#0D212C] tracking-tight text-left">
          What you can expect when we{' '}
          <span className="font-serif-accent">work together</span>
        </h3>
      </div>

      {/* Desktop: 3 Side-by-Side Cards With Connected Horizontal Green Progress Line */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-6">
        {whyMeList.map((item, idx) => {
          const isHighlighted = reducedMotion || desktopStage >= idx + 1;
          const lineFilled = reducedMotion || desktopStage >= idx + 1;
          const zClass = idx === 0 ? 'z-30' : idx === 1 ? 'z-20' : 'z-10';

          return (
            <div
              key={item.title}
              className={`relative ${zClass} p-7 rounded-2xl bg-[#F8FAFC] shadow-[0_4px_16px_rgba(5,26,36,0.04)] text-left`}
            >
              <div className="relative flex items-center mb-4">
                <span
                  className={`relative z-10 w-8 h-8 rounded-lg font-mono-label text-xs font-medium tabular-nums flex items-center justify-center border ${
                    reducedMotion ? '' : 'transition-colors duration-300'
                  } ${
                    isHighlighted
                      ? 'bg-[#11402c] border-[#11402c] text-white'
                      : 'bg-white border-[#051A24]/15 text-[#273C46]/70'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {/* Thin Horizontal Connector Reaching Next Card's Numbered Marker */}
                {idx < whyMeList.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute left-[32px] top-1/2 -translate-y-1/2 w-[calc(100%+48px)] h-[2px] bg-[#051A24]/12 overflow-hidden pointer-events-none"
                  >
                    <div
                      className={`h-full w-full bg-[#188038] origin-left ${
                        reducedMotion ? '' : 'transition-transform duration-[550ms] ease-out'
                      }`}
                      style={{
                        transform: lineFilled ? 'scaleX(1)' : 'scaleX(0)',
                      }}
                    />
                  </div>
                )}
              </div>

              <h4 className="text-base font-medium text-[#051A24] mb-1.5 text-left">
                {item.title}
              </h4>
              <p className="text-sm text-[#273C46] leading-relaxed text-left">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet: Stacked Cards With Vertical Green Progress Line Beside Them */}
      <div className="flex flex-col lg:hidden">
        {whyMeList.map((item, idx) => {
          const isLast = idx === whyMeList.length - 1;
          const isHighlighted = reducedMotion || mobileReached[idx];
          const nextSegmentFilled =
            !isLast && (reducedMotion || mobileReached[idx + 1]);

          return (
            <div
              key={item.title}
              ref={(el) => {
                mobileStepRefs.current[idx] = el;
              }}
              data-step-index={idx}
              className="grid grid-cols-[32px_minmax(0,1fr)] gap-3.5 items-stretch"
            >
              {/* Left Vertical Marker & Segment Rail */}
              <div className="flex flex-col items-center pt-5">
                <span
                  className={`w-8 h-8 rounded-lg font-mono-label text-xs font-medium tabular-nums flex items-center justify-center shrink-0 border ${
                    reducedMotion ? '' : 'transition-colors duration-300'
                  } ${
                    isHighlighted
                      ? 'bg-[#11402c] border-[#11402c] text-white'
                      : 'bg-white border-[#051A24]/15 text-[#273C46]/70'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="w-[2px] flex-1 bg-[#051A24]/12 mt-2 -mb-5 relative overflow-hidden"
                  >
                    <div
                      className={`w-full h-full bg-[#188038] origin-top ${
                        reducedMotion ? '' : 'transition-transform duration-500 ease-out'
                      }`}
                      style={{
                        transform: nextSegmentFilled ? 'scaleY(1)' : 'scaleY(0)',
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className={isLast ? '' : 'pb-4'}>
                <div className="p-6 rounded-2xl bg-[#F8FAFC] shadow-[0_4px_16px_rgba(5,26,36,0.04)] text-left">
                  <h4 className="text-base font-medium text-[#051A24] mb-1.5 text-left">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#273C46] leading-relaxed text-left">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

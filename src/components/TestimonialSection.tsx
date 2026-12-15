import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { aboutHighlights, PROFILE_IMAGE_URL } from '../data/portfolioData';

export function TestimonialSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLElement>(0.1);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const el = imageWrapRef.current;
    if (!el) return;

    let isVisible = false;
    let rafId = 0;

    const updateParallax = () => {
      if (!el || !isVisible) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const progress = Math.min(
        Math.max((viewportHeight - rect.top) / (viewportHeight + rect.height), 0),
        1
      );
      const offset = (progress - 0.5) * 44;
      setParallaxOffset(Math.max(-24, Math.min(24, offset)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            updateParallax();
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-16 md:py-24 px-6 lg:px-10 2xl:px-12">
      <div className="max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Editorial Quote, Credentials & Highlights */}
        <div className="lg:col-span-7 text-left">
          <div
            className={`flex items-center gap-3 mb-5 ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.1s' }}
          >
            <Quote className="w-5 h-5 text-[#051A24]" aria-hidden="true" />
            <span className="font-mono-label text-xs uppercase tracking-wider text-[#273C46]">
              About Katrina
            </span>
          </div>

          <blockquote
            className={`text-[30px] md:text-[38px] lg:text-[42px] leading-[1.12] text-[#0D212C] tracking-tight text-left ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            I keep orders <span className="font-serif-accent">moving</span>, records{' '}
            <span className="font-serif-accent">current</span>, and customers informed.
          </blockquote>

          <div
            className={`mt-5 flex flex-wrap items-center justify-start gap-x-3 gap-y-1 text-xs md:text-sm text-[#273C46] text-left ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.3s' }}
          >
            <span className="font-medium text-[#051A24]">Katrina Rose Calvez</span>
            <span aria-hidden="true">·</span>
            <span>Biñan City, Philippines</span>
            <span aria-hidden="true">·</span>
            <span>English C1</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Latest typing test: 74 WPM at 97% accuracy</span>
          </div>

          <div className="mt-10 pt-8 border-t border-[#051A24]/10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {aboutHighlights.map((item, idx) => (
              <div
                key={item.title}
                className={`text-left ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.35 + idx * 0.06}s` }}
              >
                <h3 className="text-sm md:text-base font-medium text-[#051A24] mb-1 text-left">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-[#273C46] leading-relaxed text-left">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Clean Parallax Portrait */}
        <div
          ref={imageWrapRef}
          className={`lg:col-span-5 flex flex-col items-center lg:items-end ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.35s' }}
        >
          <div className="w-full max-w-[360px] 2xl:max-w-[400px]">
            <div className="w-full overflow-hidden rounded-[28px] shadow-[0_16px_44px_rgba(5,26,36,0.12)] bg-[#F4F7F9]">
              {!imgFailed ? (
                <img
                  src={PROFILE_IMAGE_URL}
                  alt="Katrina Rose Calvez, Data Entry Specialist and Virtual Assistant"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  style={{
                    transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.08)`,
                  }}
                  className="w-full h-[420px] object-cover object-top block transition-transform duration-150 ease-out will-change-transform"
                />
              ) : (
                <div className="w-full h-[420px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4F7F9] to-[#E6EEF2] text-[#051A24]">
                  <span className="font-serif-accent text-4xl mb-2">Katrina Rose</span>
                  <span className="text-xs font-mono-label text-[#273C46]">
                    Data & Operations Support Specialist
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

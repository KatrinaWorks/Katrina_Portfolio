import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Linkedin, MessageCircle } from 'lucide-react';
import { Button } from './Button';
import {
  CONTACT_LINKS,
  getTrailThumbnails,
  PROFILE_IMAGE_URL,
} from '../data/portfolioData';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface TrailItem {
  id: number;
  x: number;
  y: number;
  src: string;
  rotation: number;
  fading: boolean;
}

export function PartnerSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLElement>(0.1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastSpawnRef = useRef<number>(0);
  const idCounterRef = useRef<number>(0);
  const imageIndexRef = useRef<number>(0);
  const timersRef = useRef<number[]>([]);
  const [trails, setTrails] = useState<TrailItem[]>([]);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const thumbnails = useMemo(() => getTrailThumbnails(), []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const now = performance.now();
      if (now - lastSpawnRef.current < 80) return;
      lastSpawnRef.current = now;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const id = ++idCounterRef.current;
      const src = thumbnails[imageIndexRef.current % thumbnails.length];
      imageIndexRef.current += 1;
      const rotation = Math.random() * 20 - 10;

      setTrails((prev) => [
        ...prev.slice(-14),
        { id, x, y, src, rotation, fading: false },
      ]);

      const fadeTimer = window.setTimeout(() => {
        setTrails((prev) =>
          prev.map((item) => (item.id === id ? { ...item, fading: true } : item))
        );
      }, 30);

      const removeTimer = window.setTimeout(() => {
        setTrails((prev) => prev.filter((item) => item.id !== id));
      }, 1030);

      timersRef.current.push(fadeTimer, removeTimer);
    },
    [thumbnails]
  );

  return (
    <section id="contact" ref={sectionRef} className="w-full py-12 px-6 lg:px-10 2xl:px-12">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className={`relative max-w-[1680px] mx-auto py-20 md:py-28 px-8 md:px-14 rounded-[40px] bg-white shadow-[0_4px_30px_rgba(0,0,0,0.06)] border border-[#051A24]/6 overflow-hidden ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.1s' }}
      >
        {/* Interactive Mouse-Trail Thumbnails (Always Layered Behind Text) */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          {trails.map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt=""
              className="absolute w-[180px] h-[114px] rounded-xl shadow-[0_12px_28px_rgba(5,26,36,0.14)] object-cover transition-all duration-1000 ease-out select-none"
              style={{
                left: item.x,
                top: item.y,
                transform: `translate(-50%, -50%) rotate(${item.rotation}deg) scale(${
                  item.fading ? 0.84 : 1
                })`,
                opacity: item.fading ? 0 : 0.88,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-7 lg:gap-10 text-left">
          <div className="max-w-xl text-left">
            <h2 className="font-serif-accent text-[44px] sm:text-[54px] md:text-[64px] leading-[1.02] text-[#0D212C] tracking-tight mb-5 text-left">
              Partner with me
            </h2>

            <p className="text-sm md:text-base text-[#273C46] leading-relaxed text-left">
              Tell me what you need help with.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-center gap-6 shrink-0">
            <div className="flex flex-col items-center gap-3">
              <Button
                variant="primary"
                href={CONTACT_LINKS.emailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="pl-3 pr-7 py-2.5"
              >
                {!avatarFailed ? (
                  <img
                    src={PROFILE_IMAGE_URL}
                    alt="Katrina Rose Calvez"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-10 h-10 rounded-full object-cover object-top"
                  />
                ) : (
                  <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-serif-accent text-base">
                    K
                  </span>
                )}
                <span>Start chat with Katrina</span>
              </Button>

              {CONTACT_LINKS.calendlyUrl?.trim() ? (
                <a
                  href={CONTACT_LINKS.calendlyUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#051A24] underline underline-offset-4 hover:opacity-75 transition-opacity text-center"
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Book a 15-minute intro call</span>
                </a>
              ) : null}
            </div>

            {/* Direct Contact Channels */}
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-5 text-sm text-[#051A24]">
              <a
                href={CONTACT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <span className="text-[#051A24]/25" aria-hidden="true">·</span>
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

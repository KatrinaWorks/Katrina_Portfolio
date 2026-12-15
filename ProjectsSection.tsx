import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  categoryLabels,
  getProjectCardPreview,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.08);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const searchMatchedProjects = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return projects;
    return projects.filter((project) => {
      const categoryName =
        categoryLabels.find(([key]) => key === project.category)?.[1] ?? '';
      const haystack = [
        project.id,
        project.title,
        project.client,
        project.label,
        project.category,
        categoryName,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [searchTerm]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return searchMatchedProjects;
    return searchMatchedProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter, searchMatchedProjects]);

  const [orderedProjects, setOrderedProjects] = useState<ProjectItem[]>(filteredProjects);

  useEffect(() => {
    offsetRef.current = 0;
    setOrderedProjects(filteredProjects);
    if (trackRef.current) {
      trackRef.current.style.transform = 'translate3d(0px, 0, 0)';
    }
  }, [filteredProjects]);

  const cardWidthPx = isMobile ? 310 : 420;
  const gapPx = 24;
  const stepPx = cardWidthPx + gapPx;
  const canSlide = orderedProjects.length >= (isMobile ? 2 : 3);

  useLayoutEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
    }
  }, [orderedProjects]);

  useEffect(() => {
    if (isPaused || !canSlide) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = isMobile ? 42 : 58;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      offsetRef.current += speedPxPerSec * dt;

      if (offsetRef.current >= stepPx) {
        offsetRef.current -= stepPx;
        setOrderedProjects((prev) =>
          prev.length > 1 ? [...prev.slice(1), prev[0]] : prev
        );
      } else if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, canSlide, stepPx, isMobile]);

  const handlePrev = () => {
    if (orderedProjects.length <= 1) return;
    offsetRef.current = 0;
    setOrderedProjects((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  const handleNext = () => {
    if (orderedProjects.length <= 1) return;
    offsetRef.current = 0;
    setOrderedProjects((prev) => [...prev.slice(1), prev[0]]);
  };

  return (
    <section id="portfolio" ref={ref} className="w-full py-16 md:py-20 overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-6 lg:px-10 2xl:px-12">
        {/* Header & Search */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.1s' }}
        >
          <div className="text-left">
            <p className="font-mono-label text-xs uppercase tracking-wider text-[#273C46] mb-2">
              Portfolio Categories · 20 Systems
            </p>
            <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight">
              Spreadsheet <span className="font-serif-accent">portfolio</span>
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-[#273C46] max-w-xl text-left">
              All 20 spreadsheet samples organized by operational category. Click any card to preview the live workbook inside this portfolio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <label className="relative flex items-center w-full sm:w-[300px]">
              <Search
                className="w-4 h-4 text-[#273C46] absolute left-4 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search project, client, or system..."
                aria-label="Search spreadsheet projects"
                className="w-full rounded-full bg-white pl-11 pr-4 py-2.5 text-sm text-[#051A24] placeholder:text-[#273C46]/60 shadow-[0_0_0_1px_rgba(5,26,36,0.1),0_4px_16px_rgba(0,0,0,0.04)] focus:outline-none focus:ring-2 focus:ring-[#051A24]"
              />
            </label>

            {orderedProjects.length > 1 && (
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous spreadsheet"
                  className="w-11 h-11 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#051A24] hover:bg-[#051A24] hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next spreadsheet"
                  className="w-11 h-11 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#051A24] hover:bg-[#051A24] hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className={`flex items-center justify-between gap-2 overflow-x-auto pb-4 mb-4 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
          role="tablist"
          aria-label="Portfolio categories"
        >
          {categoryLabels.map(([key, label]) => {
            const count =
              key === 'all'
                ? searchMatchedProjects.length
                : searchMatchedProjects.filter((p) => p.category === key).length;
            const active = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(key)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#051A24] text-white shadow-[0_4px_14px_rgba(5,26,36,0.18)]'
                    : 'bg-white text-[#273C46] hover:text-[#051A24] shadow-[0_0_0_1px_rgba(5,26,36,0.08)]'
                }`}
              >
                {label} <span className="opacity-75 tabular-nums ml-1">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Continuous Sliding Spreadsheet Track (Zero Duplicates) */}
      <div
        className="w-full overflow-hidden py-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {orderedProjects.length === 0 ? (
          <div className="max-w-[1680px] mx-auto px-6 lg:px-10 2xl:px-12">
            <div className="rounded-2xl bg-white shadow-[0_4px_24px_rgba(5,26,36,0.06)] py-16 px-6 text-left text-sm text-[#273C46]">
              No matching projects found. Try another category or search term.
            </div>
          </div>
        ) : (
          <div
            ref={trackRef}
            className="flex gap-6 will-change-transform"
            style={{ width: 'max-content' }}
          >
              {orderedProjects.map((project, idx) => {
                const preview = getProjectCardPreview(project);
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    style={{
                      width: `${cardWidthPx}px`,
                      animationDelay: `${Math.min(idx * 0.04, 0.3)}s`,
                    }}
                    className={`group shrink-0 flex flex-col justify-between text-left h-[360px] md:h-[390px] p-6 md:p-7 rounded-2xl bg-white shadow-[0_4px_24px_rgba(5,26,36,0.08)] hover:shadow-[0_14px_38px_rgba(5,26,36,0.14)] transition-shadow duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#051A24] ${
                      isInView ? 'animate-slide-in' : 'opacity-0'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#273C46] tabular-nums">
                          #{project.id} · {project.label}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#051A24]/5 group-hover:bg-[#051A24] text-[#051A24] group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <h3 className="font-serif-accent text-xl md:text-2xl leading-[1.18] text-[#051A24] tracking-tight line-clamp-2 mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-xs md:text-sm text-[#273C46] truncate">
                        {project.client}
                      </p>
                    </div>

                    <div className="mt-4 rounded-xl border border-[#051A24]/10 overflow-hidden bg-[#F9FBFC]">
                      <div className="grid grid-cols-[1.3fr_0.85fr_0.75fr] bg-[#051A24] text-[#F6FCFF] px-3 py-2 text-[10px] font-mono-label uppercase tracking-wider">
                        <span>{preview.columns[0]}</span>
                        <span>{preview.columns[1]}</span>
                        <span className="text-right">{preview.columns[2]}</span>
                      </div>
                      <div className="divide-y divide-[#051A24]/8 bg-white">
                        {preview.rows.map((row, rIdx) => (
                          <div
                            key={rIdx}
                            className="grid grid-cols-[1.3fr_0.85fr_0.75fr] items-center px-3 py-2.5 text-[11px] md:text-xs text-[#0D212C] tabular-nums"
                          >
                            <span className="font-medium truncate pr-2">{row[0]}</span>
                            <span className="text-[#273C46] truncate pr-2">{row[1]}</span>
                            <span className="text-right font-medium text-[#051A24]">
                              {row[2]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs text-[#273C46]">
                      <span className="tabular-nums">
                        System {project.id} of {projects.length}
                      </span>
                      <span className="font-medium text-[#051A24] group-hover:translate-x-0.5 transition-transform">
                        Open live sheet →
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>
        )}
      </div>
    </section>
  );
}

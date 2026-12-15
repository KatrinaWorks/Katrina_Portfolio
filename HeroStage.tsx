import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  PROFILE_IMAGE_URL,
  projects,
  type ProjectItem,
} from '../data/portfolioData';
import { FORMULA_CASES, HeroVisual } from './HeroVisual';

interface HeroStageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function HeroStage({ onSelectProject }: HeroStageProps) {
  const [viewMode, setViewMode] = useState<'studio' | 'dive'>('studio');
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [flashKey, setFlashKey] = useState(1);
  const [badgeSwingKey, setBadgeSwingKey] = useState(0);
  const [badgeEntered, setBadgeEntered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeCase = FORMULA_CASES[activeCaseIdx] ?? FORMULA_CASES[0];
  const activeProject = projects[activeCase.projectIndex] ?? projects[0];

  useEffect(() => {
    const id = window.setTimeout(() => setBadgeEntered(true), 1400);
    return () => window.clearTimeout(id);
  }, []);

  const enterDive = () => {
    setViewMode('dive');
    setFlashKey((k) => k + 1);
  };

  const exitDive = () => {
    setViewMode('studio');
  };

  const handleNextCase = () => {
    setActiveCaseIdx((idx) => (idx + 1) % FORMULA_CASES.length);
    setFlashKey((k) => k + 1);
  };

  const handlePrevCase = () => {
    if (viewMode === 'dive' && activeCaseIdx === 0) {
      exitDive();
    } else {
      setActiveCaseIdx((idx) => (idx - 1 + FORMULA_CASES.length) % FORMULA_CASES.length);
      setFlashKey((k) => k + 1);
    }
  };

  useEffect(() => {
    if (viewMode !== 'dive') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        exitDive();
      } else if (e.key === 'ArrowRight') {
        setActiveCaseIdx((idx) => (idx + 1) % FORMULA_CASES.length);
        setFlashKey((k) => k + 1);
      } else if (e.key === 'ArrowLeft') {
        setActiveCaseIdx((idx) => {
          if (idx === 0) {
            setViewMode('studio');
            return 0;
          }
          setFlashKey((k) => k + 1);
          return idx - 1;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode]);

  return (
    <header
      id="hero"
      className="relative w-full overflow-hidden text-white"
      style={{
        background:
          'linear-gradient(180deg, #0b2f20 0%, #11402c 48%, #1a5a40 82%, #246f50 100%)',
      }}
    >
      {/* Subtle Studio Radial Key Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 760px 520px at 72% 48%, rgba(207, 238, 224, 0.14), transparent 70%)',
        }}
      />

      {/* Top Brand Bar */}
      <div className="relative z-30 max-w-[1680px] mx-auto px-5 lg:px-8 2xl:px-12 pt-4 pb-3.5 flex items-center border-b border-white/10">
        <a
          href="#hero"
          onClick={(e) => {
            if (viewMode === 'dive') {
              e.preventDefault();
              exitDive();
            }
          }}
          className="font-serif-accent text-2xl sm:text-[27px] font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          Katrina Rose
        </a>
      </div>

      {/* Interactive Hero Stage Content */}
      <div className="relative z-10 max-w-[1680px] mx-auto px-5 lg:px-8 2xl:px-12 pt-6 md:pt-9 pb-12 md:pb-16">
        {viewMode === 'studio' ? (
          /* ================= STUDIO OVERVIEW MODE ================= */
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-5 xl:gap-6 2xl:gap-10">
            {/* Left Column: Handwritten Accent + Headline + Intro + CTAs */}
            <div className="lg:w-[350px] xl:w-[375px] 2xl:w-[445px] relative z-20 shrink-0 text-left">
              <div className="mb-2.5 py-0.5 overflow-hidden">
                <span className="font-script-note inline-block text-[25px] sm:text-[28px] leading-[1.12] text-[#cfeee0] -rotate-2 animate-script-write text-left">
                  data · e-commerce · customer support
                </span>
              </div>

              <h1 className="text-[34px] sm:text-[38px] xl:text-[42px] 2xl:text-[46px] leading-[1.06] font-semibold tracking-tight text-white">
                Accurate data.{' '}
                <span className="font-serif-accent font-normal text-[#cfeee0]">
                  Clean formulas.
                </span>{' '}
                <span className="block">Audit-ready spreadsheets.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-white/88 leading-relaxed max-w-xl">
                I help teams turn messy data into reliable spreadsheets they can use for reporting
                and day-to-day work.
              </p>

              {/* Primary + Secondary Hero CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={enterDive}
                  className="paper-tag-btn inline-flex items-center gap-2 bg-white text-[#0d0f0e] font-semibold text-[13px] xl:text-sm px-4 xl:px-5 py-2.5 xl:py-3 rounded-[2px] cursor-pointer whitespace-nowrap"
                >
                  Inspect formula work
                  <ArrowRight className="w-4 h-4 text-[#11402c]" aria-hidden="true" />
                </button>
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center border border-white/25 hover:border-white/55 hover:bg-white/10 text-white font-semibold text-[13px] xl:text-sm px-4 xl:px-5 py-2.5 xl:py-3 rounded-[2px] transition-colors whitespace-nowrap"
                >
                  Browse 20 sheets
                </a>
              </div>

              {/* Unboxed Metadata Line */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-label text-[#cfeee0]/90">
                <span>Available now</span>
                <span aria-hidden="true">·</span>
                <span>Part-time or full-time remote</span>
              </div>
            </div>

            {/* Right Column: Fixed-Size Realistic Laptop + Hanging Lanyard Specialist Badge (xl+ only when space allows) */}
            <div className="lg:flex-1 relative flex flex-col xl:flex-row items-center xl:items-start lg:justify-end gap-6 xl:gap-4 2xl:gap-6 min-w-0 w-full max-w-[620px] mx-auto md:max-w-none lg:mx-0">
              {/* Studio Laptop Locked to Fixed 620px Desktop Width Across All Monitor Sizes */}
              <div className="order-1 w-full max-w-[620px] md:w-[620px] md:shrink-0">
                <div className="animate-laptop-dive-in">
                  <HeroVisual
                    caseSpec={activeCase}
                    inDiveMode={true}
                    flashKey={flashKey}
                    onAutoAdvance={handleNextCase}
                    onSelectProject={onSelectProject}
                  />
                </div>

                {/* Compact Studio Case Strip Under Laptop */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div
                    key={`studio-ticket-${activeCase.id}`}
                    className="animate-ticket-drop relative bg-white text-[#0d0f0e] rounded-[3px] px-4 py-1.5 shadow-[0_10px_22px_rgba(0,0,0,0.28)] flex items-center gap-3 min-w-0"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#11402c] shrink-0"
                    />
                    <span className="font-ticket text-sm tracking-tight leading-none whitespace-nowrap">
                      {activeCase.ticketTitle}
                    </span>
                    <span className="font-mono-label text-[10px] text-[#188038] font-medium truncate">
                      {activeCase.ticketRows[0]?.value}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevCase}
                      aria-label="Previous formula case"
                      className="w-8 h-8 rounded-full border border-white/75 text-white hover:bg-white/10 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono-label text-[10.5px] text-[#cfeee0] tabular-nums">
                      {activeCase.numLabel}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextCase}
                      aria-label="Next formula case"
                      className="w-8 h-8 rounded-full bg-white hover:bg-[#cfeee0] text-[#11402c] flex items-center justify-center shadow transition-transform hover:scale-105 cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Hanging Lanyard Specialist ID Card (Shown Only at 1280px+ Where It Fits Side-by-Side) */}
              <div
                onPointerEnter={() => setBadgeSwingKey((k) => k + 1)}
                className={`order-2 hidden xl:block shrink-0 w-[154px] 2xl:w-[172px] xl:-mt-3 z-20 ${
                  badgeEntered ? 'animate-lanyard-sway' : 'animate-lanyard-drop'
                }`}
              >
                <div
                  key={badgeSwingKey}
                  className={badgeSwingKey > 0 ? 'animate-lanyard-swing' : ''}
                >
                  {/* Woven Strap + Silver Swivel Clasp */}
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-8 bg-gradient-to-r from-[#e2e7e4] via-[#ffffff] to-[#d9e0dc] shadow-sm border-x border-black/10" />
                    <div className="w-6 h-2.5 rounded-t-sm bg-gradient-to-b from-[#d5dce0] to-[#98a3aa] border border-black/20 flex items-center justify-center">
                      <div className="w-2.5 h-1 rounded-full bg-[#444e54]" />
                    </div>
                  </div>

                  {/* Clear Plastic Sleeve + Specialist Card */}
                  <div className="relative rounded-[10px] bg-white/20 backdrop-blur-[2px] p-[5px] border border-white/40 shadow-[0_18px_36px_rgba(0,0,0,0.34)]">
                    {/* Clear Sleeve Specular Highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[10px] z-10"
                      style={{
                        background:
                          'linear-gradient(125deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.04) 38%, rgba(255,255,255,0) 60%)',
                      }}
                    />

                    <div className="bg-[#f8faf9] text-[#141615] rounded-[6px] px-2.5 pt-2 pb-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-[15.5px] leading-[0.95] font-extrabold tracking-tight">
                          SPECIALIST
                          <br />
                          CARD
                        </h2>
                        <span className="text-[9px] font-bold tabular-nums text-[#11402c] pt-0.5">
                          2026
                        </span>
                      </div>

                      <div className="mt-1.5 pt-1.5 border-t border-[#141615]/80 text-[7.5px] font-bold tracking-[0.04em] uppercase text-[#11402c]">
                        DATA &amp; SPREADSHEET OPS
                      </div>

                      {/* Real Photo Cutout Inside Card */}
                      <div className="my-2 mx-auto w-[62px] h-[70px] rounded-[5px] overflow-hidden bg-[#dfe4e1] ring-1 ring-black/10">
                        {!imgFailed ? (
                          <img
                            src={PROFILE_IMAGE_URL}
                            alt="Katrina Rose Calvez"
                            referrerPolicy="no-referrer"
                            onError={() => setImgFailed(true)}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-serif-accent text-xl text-[#11402c]">
                            KR
                          </div>
                        )}
                      </div>

                      {/* Dotted Credential Rows */}
                      <div className="space-y-1 text-[7.5px] font-bold">
                        <div className="flex items-end justify-between gap-2 pb-0.5 border-b border-dotted border-[#333]">
                          <span className="text-[#273C46]">NAME</span>
                          <span className="font-semibold text-[#0d0f0e]">KATRINA ROSE</span>
                        </div>
                        <div className="flex items-end justify-between gap-2 pb-0.5 border-b border-dotted border-[#333]">
                          <span className="text-[#273C46]">FOCUS</span>
                          <span className="font-semibold text-[#0d0f0e]">FORMULAS &amp; QA</span>
                        </div>
                        <div className="flex items-end justify-between gap-2 pb-0.5 border-b border-dotted border-[#333]">
                          <span className="text-[#273C46]">STATUS</span>
                          <span className="font-semibold text-[#188038]">AVAILABLE REMOTE</span>
                        </div>
                        <div className="flex items-end justify-between gap-2 pb-0.5 border-b border-dotted border-[#333]">
                          <span className="text-[#273C46]">STACK</span>
                          <span className="font-semibold text-[#0d0f0e]">EXCEL · SHEETS</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ================= LAPTOP DIVE MODE (CENTERED CASE INSPECTION) ================= */
          <div>
            {/* Top Dive Bar: Intro Overview + Case Utility */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <button
                type="button"
                onClick={exitDive}
                className="paper-tag-btn inline-flex items-center gap-2 bg-white text-[#0d0f0e] font-semibold text-xs sm:text-sm px-4 py-2 rounded-[2px] cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 text-[#11402c]" aria-hidden="true" />
                Intro &amp; ID badge
              </button>

              <div className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#cfeee0] tabular-nums">
                Data &amp; Formula Cleanup · {activeCase.numLabel}
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="paper-tag-btn inline-flex items-center gap-1.5 bg-[#cfeee0] hover:bg-white text-[#0d0f0e] font-semibold text-xs sm:text-sm px-4 py-2 rounded-[2px] cursor-pointer whitespace-nowrap"
              >
                Open Google Sheet
                <ArrowUpRight className="w-4 h-4 text-[#11402c]" aria-hidden="true" />
              </button>
            </div>

            {/* 3-Column Dive Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-[232px_minmax(0,1fr)_300px] gap-8 items-center">
              {/* Left Column: Specialist Tag + Case Summary & Previous Button */}
              <div className="order-2 lg:order-1 flex flex-col justify-between gap-8">
                <div>
                  <p className="font-mono-label text-[11px] uppercase tracking-wider text-white/70 mb-2">
                    Data Verification · Excel &amp; Sheets
                  </p>
                  <div className="text-sm font-semibold text-[#cfeee0] tracking-tight mb-3">
                    {activeCase.caseTitle}
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    — {activeCase.summary}
                  </p>
                  <div className="mt-5 font-mono-label text-xs font-bold tracking-[0.16em] text-white/75 tabular-nums">
                    {activeCase.numLabel}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handlePrevCase}
                    className="group inline-flex items-center lg:flex-col lg:items-start gap-3 cursor-pointer text-left"
                  >
                    <span className="w-12 h-12 rounded-full border border-white/85 flex items-center justify-center text-white group-hover:scale-[1.08] group-hover:bg-white/10 transition-all duration-200">
                      <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-tight text-white">
                      {activeCaseIdx === 0 ? 'intro & badge' : 'previous case'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Center Column: Moving 3D Laptop Landing Square-On + Live Formula Typing */}
              <div className="order-1 lg:order-2 w-full max-w-[620px] md:w-[620px] mx-auto animate-laptop-dive-in">
                <HeroVisual
                  caseSpec={activeCase}
                  inDiveMode={true}
                  flashKey={flashKey}
                  onAutoAdvance={handleNextCase}
                  onSelectProject={onSelectProject}
                />
                <p className="mt-4 text-center font-mono-label text-[11px] text-[#cfeee0]/85">
                  Click any spreadsheet row to preview the live workbook · Scroll below for all 20 sheets
                </p>
              </div>

              {/* Right Column: Punched Paper Audit Ticket + Next Button */}
              <div className="order-3 flex flex-col items-stretch lg:items-end justify-between gap-8">
                {/* Punched Paper Audit Ticket */}
                <div
                  key={activeCase.id}
                  className="animate-ticket-drop relative bg-white text-[#0d0f0e] rounded-[4px] px-8 pt-9 pb-8 w-full max-w-[320px] shadow-[0_18px_40px_rgba(0,0,0,0.34)] overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-3 w-3.5 h-3.5 rounded-full bg-[#11402c] shadow-[inset_0_2px_3px_rgba(0,0,0,0.4)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-3.5 h-3.5 rounded-full bg-[#11402c] shadow-[inset_0_2px_3px_rgba(0,0,0,0.4)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-3 w-3.5 h-3.5 rounded-full bg-[#11402c] shadow-[inset_0_2px_3px_rgba(0,0,0,0.4)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 w-3.5 h-3.5 rounded-full bg-[#11402c] shadow-[inset_0_2px_3px_rgba(0,0,0,0.4)]"
                  />

                  <h2 className="font-ticket text-[24px] sm:text-[26px] leading-none tracking-tight text-[#0d0f0e] truncate">
                    {activeCase.ticketTitle}
                  </h2>

                  <div className="mt-3.5 space-y-1.5">
                    {activeCase.ticketRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-2.5 pt-1 pb-0.5 border-b border-dotted border-[#2a2a2a] text-[10px] font-bold tracking-wide min-w-0"
                      >
                        <span className="text-[#273C46] shrink-0">{row.label}</span>
                        <span className="font-mono-label text-[#0d0f0e] text-right truncate">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Case Round Button */}
                <div className="self-start lg:self-end">
                  <button
                    type="button"
                    onClick={handleNextCase}
                    className="group inline-flex items-center lg:flex-col lg:items-end gap-3 cursor-pointer text-right"
                  >
                    <span className="w-12 h-12 rounded-full bg-white group-hover:bg-[#cfeee0] flex items-center justify-center text-[#11402c] group-hover:scale-[1.08] transition-all duration-200 shadow-md">
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-tight text-white">
                      next case
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Studio Drip Indicator Cue (Studio View Only) */}
        {viewMode === 'studio' && (
          <div className="mt-10 md:mt-14 flex items-center justify-center gap-3 text-[11px] font-mono-label uppercase tracking-[0.18em] text-white/80">
            <span
              aria-hidden="true"
              className="relative w-[1.5px] h-5 bg-white/30 overflow-hidden inline-block"
            >
              <span className="absolute left-0 top-0 w-full h-2 bg-white animate-drip-line" />
            </span>
            <span>Scroll for 20 workbooks · Or inspect formula dive above</span>
          </div>
        )}
      </div>

      {/* Crisp Editorial Bottom Transition Edge into Services Canvas */}
      <div
        aria-hidden="true"
        className="w-full h-5 bg-gradient-to-b from-transparent to-white/95"
      />
    </header>
  );
}

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonialsList } from '../data/portfolioData';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export function TestimonialCarousel() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.1);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = () => {
    setActiveIndex((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <section id="feedback" ref={ref} className="w-full py-20 px-6 lg:px-10 2xl:px-12">
      <div className="max-w-[1680px] mx-auto">
        {/* Header Row */}
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.1s' }}
        >
          <div className="text-left">
            <p className="font-mono-label text-xs uppercase tracking-wider text-[#273C46] mb-3">
              What Clients Say
            </p>
            <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight">
              What <span className="font-serif-accent">teams</span> say
            </h2>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-3 text-left">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 text-[#051A24] fill-[#051A24]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-[#051A24]">
                Verified Feedback · Slack & MS Teams
              </span>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={handleToggle}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#051A24] hover:bg-[#051A24] hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleToggle}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#051A24] hover:bg-[#051A24] hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Two Verified Client Reviews */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          {testimonialsList.map((item, idx) => (
            <article
              key={item.id}
              className={`bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-8 md:p-10 flex flex-col justify-between transition-all duration-300 ${
                idx === activeIndex ? 'block' : 'hidden md:flex'
              }`}
            >
              <div className="text-left">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <svg
                    width="24"
                    height="18"
                    viewBox="0 0 24 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="text-[#051A24]"
                  >
                    <path
                      d="M9.6 0H4.2L0 8.4V18H9.6V8.4H4.8L9.6 0ZM24 0H18.6L14.4 8.4V18H24V8.4H19.2L24 0Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="font-mono-label text-[11px] text-[#273C46]">
                    {item.source}
                  </span>
                </div>

                <p className="text-base text-[#0D212C] leading-relaxed text-left">
                  “{item.quote}”
                </p>
                <p className="mt-3 text-xs italic text-[#273C46] text-left">
                  {item.note}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3.5 text-left">
                <div className="w-12 h-12 rounded-full bg-[#051A24] text-[#F6FCFF] flex items-center justify-center font-serif-accent text-lg shrink-0">
                  {item.initials}
                </div>
                <div className="min-w-0 text-left">
                  <div className="font-semibold text-sm text-[#051A24] truncate">
                    {item.author}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          className={`mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs md:text-sm text-[#273C46] ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          <span>More references from past clients and team leads are available upon request.</span>
          <span className="font-mono-label text-[11px]">5.0 Verified Operations Rating</span>
        </div>
      </div>
    </section>
  );
}

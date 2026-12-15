import {
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  Headset,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { servicesList } from '../data/portfolioData';
import { ToolsDrum3D } from './ToolsDrum3D';
import { WorkProcessSteps } from './WorkProcessSteps';

const serviceIcons = [
  ClipboardCheck,
  CheckCircle2,
  FileSpreadsheet,
  ShoppingBag,
  Headset,
  TrendingUp,
] as const;

export function PricingSection() {
  const { ref: servicesRef, isInView: servicesInView } = useInViewAnimation<HTMLDivElement>(0.04);

  return (
    <section id="services" className="w-full py-14 md:py-20 px-6 lg:px-10 2xl:px-12">
      {/* 1. Services — Aligned With Resume & Portfolio */}
      <div ref={servicesRef} className="max-w-[1680px] mx-auto">
        <div
          className={`flex flex-col items-start text-left gap-4 pb-10 border-b border-[#051A24]/10 ${
            servicesInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.05s' }}
        >
          <div className="text-left">
            <p className="font-mono-label text-xs uppercase tracking-wider text-[#273C46] mb-3">
              Services
            </p>
            <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight text-balance">
              What you get{' '}
              <span className="font-serif-accent">when you work</span> with me
            </h2>
          </div>

          <p className="text-sm md:text-base text-[#273C46] max-w-2xl leading-relaxed text-left">
            I help teams clean up spreadsheets, keep records accurate, and stay on top of orders, billing, and support requests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {servicesList.map((svc, idx) => {
            const Icon = serviceIcons[idx % serviceIcons.length];
            return (
              <div
                key={svc.id}
                className={`p-7 rounded-2xl bg-[#F8FAFC] shadow-[0_4px_18px_rgba(5,26,36,0.04)] flex flex-col justify-between text-left ${
                  servicesInView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
              >
                <div className="text-left">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#051A24] text-[#F6FCFF] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-label text-xs text-[#273C46]/65 tabular-nums">
                      {svc.id}
                    </span>
                  </div>

                  <h3 className="font-serif-accent text-[23px] leading-snug text-[#051A24] tracking-tight mb-2.5 text-left">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[#273C46] leading-relaxed text-left">
                    {svc.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Landscape 3D Logo Drum for Tools & Platforms */}
      <div id="tools">
        <ToolsDrum3D />
      </div>

      {/* 3. How I Work / Why Work With Me Connected Progress Steps */}
      <WorkProcessSteps />
    </section>
  );
}

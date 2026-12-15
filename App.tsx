/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TestimonialSection } from './components/TestimonialSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { BottomNav } from './components/BottomNav';
import { ProjectViewerModal } from './components/ProjectViewerModal';
import { HeroStage } from './components/HeroStage';
import type { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-white text-[#051A24]">
      {/* 1. HERO STUDIO & LAPTOP DIVE FORMULA STAGE */}
      <HeroStage onSelectProject={setSelectedProject} />

      <main>
        {/* 2. SERVICES, TOOLS & ENGAGEMENT OPTIONS */}
        <PricingSection />

        {/* 3. SPREADSHEET PORTFOLIO (CONTINUOUS SLIDING) */}
        <ProjectsSection onSelectProject={setSelectedProject} />

        {/* 4. ABOUT KATRINA & PARALLAX PORTRAIT */}
        <TestimonialSection />

        {/* 5. CLIENT FEEDBACK */}
        <TestimonialCarousel />

        {/* 6. PARTNER / CONTACT SECTION WITH CURSOR TRAIL */}
        <PartnerSection />
      </main>

      {/* 8. FOOTER */}
      <Footer />

      {/* 9. COPYRIGHT BAR */}
      <CopyrightBar />

      {/* 10. FIXED FLOATING BOTTOM NAV */}
      <BottomNav />

      {/* INTERACTIVE GOOGLE SHEETS VIEWER MODAL */}
      <ProjectViewerModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

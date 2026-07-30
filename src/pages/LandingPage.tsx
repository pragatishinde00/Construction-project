import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { HeroSection } from '../components/sections/HeroSection';
import { ProblemSection } from '../components/sections/ProblemSection';
import { SolutionSection } from '../components/sections/SolutionSection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { IntelligenceSection } from '../components/sections/IntelligenceSection';
import { CostMaterialsShowcaseSection } from '../components/sections/CostMaterialsShowcaseSection';
import { ScenariosShowcaseSection } from '../components/sections/ScenariosShowcaseSection';
import { VisualisationSection } from '../components/sections/VisualisationSection';
import { OptimisationSection } from '../components/sections/OptimisationSection';
import { AudienceSection } from '../components/sections/AudienceSection';
import { CtaSection } from '../components/sections/CtaSection';
import { Footer } from '../components/sections/Footer';
import ParticleBackground from '../components/common/ParticleBackground';
import AnimatedHeroSequence from '../components/sections/AnimatedHeroSequence';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import MagicBento from '../components/common/MagicBento';
import DecayCard from '../components/common/DecayCard';

export const LandingPage: React.FC = () => {
  return (
    <div className="bg-[#FAFBF7] dark:bg-[#0B1712] text-[#10271D] dark:text-[#F0F4F2] min-h-screen relative selection:bg-[#2D6A4F]/20 selection:text-[#2D6A4F] font-sans antialiased transition-colors duration-300">
      {/* Aceternity UI Particle Field */}
      <ParticleBackground />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Marketing Storytelling Trajectory */}
      <main className="relative z-10">
        {/* 1. Hero with Cinematic Villa Construction Sequence */}
        <HeroSection />

        {/* Hero Auto Transformation Sequence Showcase */}
        <div className="px-6 py-12 max-w-7xl mx-auto space-y-12">
          <AnimatedHeroSequence />
          <div className="pt-6">
            <div className="text-center space-y-2 mb-8">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2D6A4F] dark:text-[#8BB69E] px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20">
                INTERACTIVE COMPUTER VISION COMPARISON
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-[#10271D] dark:text-white">
                From Raw 2D Blueprint to 3D AI Digital Twin
              </h2>
            </div>
            <BeforeAfterSlider />
          </div>
        </div>

        {/* 2. Construction Problem */}
        <ProblemSection />
        <SolutionSection />

        {/* 3.5 React Bits Magic Bento Grid Section */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="text-center space-y-3 mb-10">
            <span className="px-3.5 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-xs font-mono font-bold uppercase tracking-wider">
              NEXBUILD BENTO SYSTEM
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#10271D] dark:text-white">
              ENTERPRISE CONSTRUCTION INTELLIGENCE BENTO
            </h2>
            <p className="text-sm font-mono text-[#3F5A4C] dark:text-[#8BB69E]/80 max-w-2xl mx-auto">
              Interactive 3D spotlight, tilt magnetism & star particle matrix across all engineering modules.
            </p>
          </div>

          <MagicBento
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={14}
            glowColor="45, 106, 79"
          />
        </section>

        {/* 4. 5-Step Process: How It Works */}
        <HowItWorksSection />

        {/* 5. AI Construction Intelligence */}
        <IntelligenceSection />

        {/* 6. Cost + Material Intelligence Showcase */}
        <CostMaterialsShowcaseSection />

        {/* 7. What-If Scenario Simulator Showcase */}
        <ScenariosShowcaseSection />

        {/* 8. Stage Visualisation Progression */}
        <VisualisationSection />

        {/* 8.5 Decay Card Architectural Displacement Showcase */}
        <section className="py-16 px-6 max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-xs font-mono font-bold uppercase tracking-wider">
              DYNAMIC TURBULENCE DISPLACEMENT
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-[#10271D] dark:text-white">
              FEATURED ARCHITECTURAL MASTERPIECES
            </h2>
            <p className="text-sm font-mono text-[#3F5A4C] dark:text-[#8BB69E]/80 max-w-xl mx-auto">
              Move your mouse across cards to trigger real-time SVG turbulence displacement & fluid physics deformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            <DecayCard
              width="100%"
              height={380}
              image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
              maxDisplacement={350}
            >
              <div className="space-y-1 text-left">
                <span className="text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 border border-emerald-400/30">
                  MODERN VILLA
                </span>
                <h3 className="text-2xl font-black font-heading text-white">THE GLASS HAVEN</h3>
                <p className="text-xs font-mono text-white/80">3,400 sqft · Bangalore, IN</p>
              </div>
            </DecayCard>

            <DecayCard
              width="100%"
              height={380}
              image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
              maxDisplacement={420}
              baseFrequency={0.02}
            >
              <div className="space-y-1 text-left">
                <span className="text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 border border-emerald-400/30">
                  ECO TOWERS
                </span>
                <h3 className="text-2xl font-black font-heading text-white">GREENFIELD PLAZA</h3>
                <p className="text-xs font-mono text-white/80">12,500 sqft · Mumbai, IN</p>
              </div>
            </DecayCard>

            <DecayCard
              width="100%"
              height={380}
              image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              maxDisplacement={380}
            >
              <div className="space-y-1 text-left">
                <span className="text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 border border-emerald-400/30">
                  SMART ESTATES
                </span>
                <h3 className="text-2xl font-black font-heading text-white">HIGHLAND SUITES</h3>
                <p className="text-xs font-mono text-white/80">8,200 sqft · Hyderabad, IN</p>
              </div>
            </DecayCard>
          </div>
        </section>

        {/* 9. AI Value Engineering Optimisation */}
        <OptimisationSection />

        {/* 10. Audience Pillars */}
        <AudienceSection />

        {/* 11. Final Conversion CTA */}
        <CtaSection />
      </main>

      {/* 12. Minimal Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;

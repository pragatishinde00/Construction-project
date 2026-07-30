import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AppSidebar } from '../../components/layout/AppSidebar';
import { useProject } from '../../context/ProjectContext';
import type { CurrencyCode } from '../../context/ProjectContext';
import { useTheme } from '../../context/ThemeContext';
import { MapPin, Plus, Sparkles, Play, Search, Bell, Sun, Moon, Mic, ShieldCheck, Printer, WifiOff, Globe } from 'lucide-react';
import { AiCopilotDrawer } from '../../components/app/AiCopilotDrawer';
import { NewProjectModal } from '../../components/project/NewProjectModal';
import VoiceAssistantModal from '../../components/common/VoiceAssistantModal';
import ComplianceModal from '../../components/common/ComplianceModal';
import PrintableReportModal from '../../components/common/PrintableReportModal';
import AiPlannerModal from '../../components/project/AiPlannerModal';
import ParticleBackground from '../../components/common/ParticleBackground';

const DEMO_STEPS = [
  { id: 1, name: 'Create Project', path: '/app/project' },
  { id: 2, name: 'Blueprint AI', path: '/app/blueprint' },
  { id: 3, name: '3D Digital Twin', path: '/app/construction' },
  { id: 4, name: 'Cost & BOQ', path: '/app/budget' },
  { id: 5, name: 'Optimization', path: '/app/optimizer' },
  { id: 6, name: 'Quote Verifier', path: '/app/quote-verifier' },
  { id: 7, name: 'Scenarios', path: '/app/scenarios' },
  { id: 8, name: 'Dashboard & Score', path: '/app' },
];

export const AppLayout: React.FC = () => {
  const { project, currency, setCurrency, unitSystem, setUnitSystem, isOffline } = useProject();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [modalOpen, setModalOpen] = useState(false);
  const [aiPlannerOpen, setAiPlannerOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [complianceModalOpen, setComplianceModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [demoBannerOpen, setDemoBannerOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-[#FAFBF7] dark:bg-[#0B1712] text-[#10271D] dark:text-[#F0F4F2] flex font-sans antialiased relative transition-colors duration-300">
      {/* Global WebGL LiquidEther + Particle Constellation Field */}
      <ParticleBackground />

      {/* App Workspace Resizable Sidebar */}
      <AppSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Top Architectural Header Bar */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#10271D]/95 backdrop-blur-xl border-b border-[#10271D]/10 dark:border-white/10 px-6 py-3 flex items-center justify-between shadow-xs">
          
          {/* Left: Active Project Switcher & Info */}
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <select
                  value={project.id}
                  onChange={() => navigate('/app')}
                  className="text-lg font-black font-heading bg-transparent text-[#10271D] dark:text-white cursor-pointer focus:outline-none"
                >
                  <option value={project.id} className="dark:bg-[#10271D] dark:text-white">
                    {project.name.toUpperCase()}
                  </option>
                  <option value="p2" className="dark:bg-[#10271D] dark:text-white">
                    GREENFIELD VILLA B-12
                  </option>
                </select>

                <span className="px-2.5 py-0.5 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] dark:bg-[#8BB69E]/20 dark:text-[#8BB69E] border border-[#2D6A4F]/20 text-[10px] font-mono font-bold uppercase">
                  {project.quality} SPEC
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#3F5A4C] dark:text-white/70 font-mono font-medium mt-0.5">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#8BB69E]" />
                  {project.location.city}, {project.location.district}
                </span>
                <span>•</span>
                <span>{project.plotSize} sq.ft</span>
                <span>•</span>
                <span>{project.floors} Floors (G+1)</span>
              </div>
            </div>
          </div>

          {/* Center Search Input Bar */}
          <div className="hidden lg:flex items-center gap-2 bg-[#F5F7F2] dark:bg-white/05 border border-[#10271D]/10 dark:border-white/10 px-3.5 py-2 rounded-2xl w-64 xl:w-72">
            <Search className="w-4 h-4 text-[#3F5A4C] dark:text-white/50 shrink-0" />
            <input
              type="text"
              placeholder="Search BOQ, drawings, structural risk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs font-mono text-[#10271D] dark:text-white placeholder-gray-400 focus:outline-none w-full"
            />
          </div>

          {/* Right Actions: Currency, Unit, Voice AI, Compliance, PDF, Theme, Notifications & New Project */}
          <div className="flex items-center gap-2">
            {/* AI Project Planner Button */}
            <button
              onClick={() => setAiPlannerOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-[#2D6A4F] hover:bg-[#234735] text-white text-xs font-mono font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
              title="Natural Language AI Project Planner"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8BB69E]" />
              <span className="hidden lg:inline">AI Planner</span>
            </button>

            {/* Currency Selector */}
            <div className="hidden sm:flex items-center gap-1 bg-[#FAFBF7] dark:bg-white/05 border border-[#10271D]/15 dark:border-white/15 px-2 py-1 rounded-xl text-xs font-mono font-bold">
              <Globe className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-[#10271D] dark:text-white cursor-pointer focus:outline-none"
              >
                <option value="INR" className="dark:bg-[#10271D]">₹ INR</option>
                <option value="USD" className="dark:bg-[#10271D]">$ USD</option>
                <option value="EUR" className="dark:bg-[#10271D]">€ EUR</option>
                <option value="GBP" className="dark:bg-[#10271D]">£ GBP</option>
              </select>
            </div>

            {/* Units Toggle */}
            <button
              onClick={() => setUnitSystem(unitSystem === 'sqft' ? 'sqm' : 'sqft')}
              className="hidden sm:inline-block px-2.5 py-1 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[11px] font-mono font-bold text-[#3F5A4C] dark:text-white/80 hover:bg-[#FAFBF7] dark:hover:bg-white/10 cursor-pointer"
              title="Toggle Unit System"
            >
              {unitSystem.toUpperCase()}
            </button>

            {/* Voice AI Trigger */}
            <button
              onClick={() => setVoiceModalOpen(true)}
              className="p-2 rounded-xl border border-[#2D6A4F]/40 bg-[#2D6A4F]/10 text-[#2D6A4F] dark:text-[#8BB69E] hover:bg-[#2D6A4F]/20 transition-all cursor-pointer"
              title="Launch AI Voice Assistant"
            >
              <Mic className="w-4 h-4" />
            </button>

            {/* Compliance Modal Trigger */}
            <button
              onClick={() => setComplianceModalOpen(true)}
              className="p-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/80 hover:bg-[#FAFBF7] dark:hover:bg-white/10 transition-all cursor-pointer"
              title="Local Building Code Compliance"
            >
              <ShieldCheck className="w-4 h-4 text-[#2D6A4F]" />
            </button>

            {/* Printable PDF Report Trigger */}
            <button
              onClick={() => setReportModalOpen(true)}
              className="p-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/80 hover:bg-[#FAFBF7] dark:hover:bg-white/10 transition-all cursor-pointer"
              title="Export Printable PDF Report"
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Theme Switcher */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/80 hover:bg-[#FAFBF7] dark:hover:bg-white/10 transition-all cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2D6A4F]" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/80 hover:bg-[#FAFBF7] dark:hover:bg-white/10 transition-all cursor-pointer relative"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-2 right-2 animate-ping" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 rounded-2xl p-4 shadow-2xl z-50 text-xs font-mono space-y-3">
                  <div className="font-bold border-b border-[#10271D]/10 dark:border-white/10 pb-2 flex items-center justify-between">
                    <span>AI NOTIFICATIONS</span>
                    <span className="text-[10px] text-[#2D6A4F] dark:text-[#8BB69E]">3 NEW</span>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2 rounded-xl bg-[#FAFBF7] dark:bg-white/05">
                      <div className="font-bold text-[#10271D] dark:text-white">Steel Price Audit</div>
                      <div className="text-[10px] text-[#3F5A4C] dark:text-white/70">Fe550D rebar rates reduced by ₹1,200/ton in Pune market.</div>
                    </div>
                    <div className="p-2 rounded-xl bg-[#FAFBF7] dark:bg-white/05">
                      <div className="font-bold text-[#10271D] dark:text-white">IS 456 Structural Pass</div>
                      <div className="text-[10px] text-[#3F5A4C] dark:text-white/70">Ground floor RCC column moment shear check verified.</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* New Project Button */}
            <button
              onClick={() => setModalOpen(true)}
              className="px-3.5 py-2 rounded-full bg-[#10271D] dark:bg-white dark:text-[#10271D] hover:bg-[#1B3C2D] text-white font-mono font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer ml-1"
            >
              <Plus className="w-3.5 h-3.5 text-[#8BB69E] dark:text-[#2D6A4F]" />
              <span className="hidden sm:inline">+ New</span>
            </button>
          </div>
        </header>

        {/* Offline Mode Sync Status Banner */}
        {isOffline && (
          <div className="bg-amber-600 text-white px-6 py-1.5 text-center font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-sm">
            <WifiOff className="w-4 h-4 animate-bounce" />
            <span>OFFLINE MODE ACTIVE — Local changes will automatically sync when connectivity restores.</span>
          </div>
        )}

        {/* Interactive 5-Minute Hackathon Demo Flow Strip */}
        {demoBannerOpen && (
          <div className="bg-[#10271D] dark:bg-black text-white px-6 py-2.5 border-b border-white/10 flex items-center justify-between font-mono text-xs overflow-x-auto">
            <div className="flex items-center gap-3 shrink-0 mr-4">
              <span className="px-2.5 py-0.5 rounded bg-[#2D6A4F] text-[#8BB69E] text-[10px] font-bold uppercase flex items-center gap-1">
                <Play className="w-3 h-3 fill-[#8BB69E]" />
                5-MIN DEMO FLOW
              </span>
              <span className="text-white/80 font-semibold hidden md:inline text-[11px]">Walkthrough Steps:</span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              {DEMO_STEPS.map((step) => {
                const isActive = location.pathname === step.path;
                return (
                  <button
                    key={step.id}
                    onClick={() => navigate(step.path)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1 ${
                      isActive
                        ? 'bg-[#2D6A4F] text-white border border-[#8BB69E]'
                        : 'bg-white/10 hover:bg-white/20 text-white/80'
                    }`}
                  >
                    <span>{step.name}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setDemoBannerOpen(false)}
              className="text-white/50 hover:text-white text-[10px] ml-4 shrink-0 cursor-pointer"
              title="Dismiss Demo Banner"
            >
              ✕
            </button>
          </div>
        )}

        {/* View Outlet */}
        <main className="p-6 md:p-10 flex-1">
          <Outlet />
        </main>
      </div>

      {/* FLOATING BOTTOM-RIGHT NEXBUILD AI BUTTON */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setAiDrawerOpen(true)}
          className="px-5 py-3 rounded-full bg-[#10271D] dark:bg-white dark:text-[#10271D] hover:bg-[#1B3C2D] text-white border border-[#2D6A4F]/40 shadow-2xl hover:shadow-emerald-900/30 transition-all flex items-center gap-3 group font-mono font-bold text-xs hover:scale-105 cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8BB69E] dark:bg-[#2D6A4F] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8BB69E] dark:bg-[#2D6A4F]"></span>
          </span>
          <Sparkles className="w-4 h-4 text-[#8BB69E] dark:text-[#2D6A4F]" />
          <span>✦ NexBuild AI</span>
        </button>
      </div>

      {/* Floating AI Copilot Slide-Over Drawer */}
      <AiCopilotDrawer isOpen={aiDrawerOpen} onClose={() => setAiDrawerOpen(false)} />

      {/* Voice Assistant Modal */}
      <VoiceAssistantModal isOpen={voiceModalOpen} onClose={() => setVoiceModalOpen(false)} />

      {/* Natural Language AI Project Planner Modal */}
      <AiPlannerModal isOpen={aiPlannerOpen} onClose={() => setAiPlannerOpen(false)} />

      {/* Local Building Code Compliance Modal */}
      <ComplianceModal isOpen={complianceModalOpen} onClose={() => setComplianceModalOpen(false)} />

      {/* One-Click Printable PDF Report Modal */}
      <PrintableReportModal isOpen={reportModalOpen} onClose={() => setReportModalOpen(false)} />

      {/* Modal: Create New Project */}
      <NewProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onProjectCreated={() => navigate('/app/designer')}
      />
    </div>
  );
};

export default AppLayout;


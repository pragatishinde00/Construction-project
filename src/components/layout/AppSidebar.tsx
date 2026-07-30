import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { NexBuildLogo } from '../common/NexBuildLogo';
import {
  FolderKanban,
  Layers,
  PieChart,
  Boxes,
  Calendar,
  Sparkles,
  GitCompare,
  Hammer,
  LogOut,
  Wand2,
  History,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileText,
  Leaf,
  Award,
  Building2,
} from 'lucide-react';

const CORE_MODULES = [
  { path: '/app', label: 'EXECUTIVE DASHBOARD', icon: Building2, end: true },
  { path: '/app/designer', label: 'AI HOME DESIGNER', icon: Wand2 },
  { path: '/app/history', label: 'PROJECTS HISTORY', icon: History },
  { path: '/app/project', label: 'PROJECT CONFIG', icon: FolderKanban },
  { path: '/app/blueprint', label: 'BLUEPRINT CAD AI', icon: Layers },
  { path: '/app/construction', label: '3D DIGITAL TWIN', icon: Hammer },
  { path: '/app/budget', label: 'COST ENGINE', icon: PieChart },
  { path: '/app/materials', label: 'MATERIAL BOQ', icon: Boxes },
  { path: '/app/timeline', label: 'TIMELINE GANTT', icon: Calendar },
  { path: '/app/optimizer', label: 'AI OPTIMIZER', icon: Sparkles },
  { path: '/app/scenarios', label: 'SCENARIO LAB', icon: GitCompare },
];

const ADVANCED_AI_MODULES = [
  { path: '/app/structural-risk', label: 'STRUCTURAL RISK', icon: Cpu },
  { path: '/app/quote-verifier', label: 'QUOTE VERIFIER', icon: FileText },
  { path: '/app/sustainability', label: 'SUSTAINABILITY', icon: Leaf },
  { path: '/app/score-card', label: 'AI BUILD SCORE', icon: Award },
];

export const AppSidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('nexbuild_sidebar_collapsed') === 'true';
    } catch {}
    return false;
  });

  const toggleCollapse = () => {
    const next = !collapsed;
    setCollapsed(next);
    try {
      localStorage.setItem('nexbuild_sidebar_collapsed', String(next));
    } catch {}
  };

  return (
    <aside
      className={`bg-white border-r border-[#10271D]/10 flex flex-col justify-between h-screen sticky top-0 shrink-0 select-none z-40 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-col h-full overflow-hidden">
        {/* Brand Header */}
        <div className="p-4 border-b border-[#10271D]/10 flex items-center justify-between shrink-0">
          <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-sm border border-[#10271D]/10 shrink-0 overflow-hidden">
              <NexBuildLogo size={32} />
            </div>
            {!collapsed && (
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-heading font-extrabold text-lg tracking-tight text-[#10271D]">
                  NexBuild
                </span>
                <span className="text-[10px] uppercase font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded bg-[#2E5A44]/10 text-[#2E5A44] border border-[#2E5A44]/20">
                  AI PRO
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={toggleCollapse}
            className="w-7 h-7 rounded-lg bg-[#FAFBF7] border border-[#10271D]/15 flex items-center justify-center text-[#3F5A4C] hover:text-[#10271D] transition-colors shrink-0 cursor-pointer"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="p-3 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
          {/* Core Section */}
          <div className="space-y-1">
            {!collapsed && (
              <div className="px-3 pb-1 text-[9px] font-mono uppercase tracking-widest text-[#2D6A4F] font-bold">
                CORE WORKFLOW MODULES
              </div>
            )}
            {CORE_MODULES.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-[11px] font-mono font-bold transition-all ${
                      isActive
                        ? 'bg-[#10271D] text-white shadow-md'
                        : 'text-[#3F5A4C] hover:text-[#10271D] hover:bg-[#FAFBF7]'
                    } ${collapsed ? 'justify-center' : ''}`
                  }
                >
                  <Icon className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              );
            })}
          </div>

          {/* Advanced Section */}
          <div className="space-y-1">
            {!collapsed && (
              <div className="px-3 pb-1 text-[9px] font-mono uppercase tracking-widest text-[#2D6A4F] font-bold pt-2 border-t border-[#10271D]/10">
                ADVANCED AI & INTELLIGENCE
              </div>
            )}
            {ADVANCED_AI_MODULES.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-[11px] font-mono font-bold transition-all ${
                      isActive
                        ? 'bg-[#10271D] text-white shadow-md'
                        : 'text-[#3F5A4C] hover:text-[#10271D] hover:bg-[#FAFBF7]'
                    } ${collapsed ? 'justify-center' : ''}`
                  }
                >
                  <Icon className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Profile */}
      <div className="p-3 border-t border-[#10271D]/10 shrink-0">
        <div
          className={`p-2.5 rounded-2xl bg-[#FAFBF7] border border-[#10271D]/10 flex items-center justify-between ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/30 flex items-center justify-center font-mono font-bold text-xs text-[#2D6A4F] shrink-0">
              AD
            </div>
            {!collapsed && (
              <div className="truncate">
                <div className="text-xs font-bold text-[#10271D] truncate">Ananya Deshmukh</div>
                <div className="text-[10px] text-[#3F5A4C] font-mono truncate">Lead Architect</div>
              </div>
            )}
          </div>

          {!collapsed && (
            <Link to="/" title="Sign Out" className="text-[#3F5A4C] hover:text-[#10271D] p-1">
              <LogOut className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;

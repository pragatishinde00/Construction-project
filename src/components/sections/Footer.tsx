import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NexBuildLogo } from '../common/NexBuildLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full py-16 bg-[#FAFBF7] border-t border-[#10271D]/10 text-[#3F5A4C] font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#10271D]/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-md border border-[#10271D]/10 overflow-hidden">
                <NexBuildLogo size={32} />
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-[#10271D]">
                NexBuild
              </span>
            </Link>

            <p className="text-xs text-[#3F5A4C] max-w-sm leading-relaxed font-semibold">
              The AI Construction Co-Pilot. Plan. Estimate. Optimize. Build.
            </p>

            <div className="text-xs font-mono text-[#3F5A4C]/80">
              © {new Date().getFullYear()} NexBuild Inc. All rights reserved.
            </div>
          </div>

          {/* Product Links */}
          <div className="md:col-span-3 space-y-3 text-xs font-mono">
            <div className="text-[#10271D] font-bold uppercase tracking-wider text-[11px] mb-3">Product</div>
            <div><a href="#hero" className="hover:text-[#2D6A4F] transition-colors">Overview</a></div>
            <div><a href="#how-it-works" className="hover:text-[#2D6A4F] transition-colors">How It Works</a></div>
            <div><a href="#cost-materials" className="hover:text-[#2D6A4F] transition-colors">Materials Intelligence</a></div>
            <div><a href="#optimisation" className="hover:text-[#2D6A4F] transition-colors">AI Optimizer</a></div>
            <div><a href="#cta" className="hover:text-[#2D6A4F] transition-colors">Pricing & Plans</a></div>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 space-y-3 text-xs font-mono">
            <div className="text-[#10271D] font-bold uppercase tracking-wider text-[11px] mb-3">Company</div>
            <div><a href="#solution" className="hover:text-[#2D6A4F] transition-colors">About</a></div>
            <div><a href="#cta" className="hover:text-[#2D6A4F] transition-colors">Contact</a></div>
          </div>

          {/* Start Planning Action */}
          <div className="md:col-span-2 space-y-3 text-xs font-mono flex flex-col items-start justify-start">
            <div className="text-[#10271D] font-bold uppercase tracking-wider text-[11px] mb-1">Get Started</div>
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white font-semibold text-xs tracking-wide shadow-md flex items-center gap-2 group transition-all"
            >
              <span>Start Planning</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#3F5A4C]/80 gap-4">
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#10271D]">Privacy Policy</a>
            <a href="#" className="hover:text-[#10271D]">Terms of Service</a>
            <a href="#" className="hover:text-[#10271D]">IS 456 Standards</a>
          </div>
          <div>
            <span>Architectural Intelligence for Homeowners</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

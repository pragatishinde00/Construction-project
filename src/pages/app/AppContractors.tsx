import React from 'react';
import { useProject } from '../../context/ProjectContext';
import { Users, Star, ShieldCheck, MapPin, PhoneCall, Award } from 'lucide-react';

interface Professional {
  name: string;
  role: string;
  rating: number;
  reviews: number;
  projectsCompleted: number;
  location: string;
  verified: boolean;
  specialty: string;
}

const PROFESSIONALS: Professional[] = [
  { name: 'Kulkarni & Associates Structural Engineers', role: 'Civil / Structural Engineer', rating: 4.9, reviews: 42, projectsCompleted: 128, location: 'Kothrud, Pune', verified: true, specialty: 'IS 456 Seismic RCC Frames & Steel Framing' },
  { name: 'Deshmukh Architects & Associates', role: 'Lead Architect', rating: 4.9, reviews: 58, projectsCompleted: 94, location: 'Baner, Pune', verified: true, specialty: 'Modern Vastu Villas & Green Building Design' },
  { name: 'Vanguard Infrastructure Contractors', role: 'General Civil Contractor', rating: 4.8, reviews: 36, projectsCompleted: 75, location: 'Wakad, Pune', verified: true, specialty: 'Turnkey Villa Construction & Quality BOQ Execution' },
  { name: 'Aura Interior Design Studio', role: 'Interior Designer', rating: 4.9, reviews: 29, projectsCompleted: 52, location: 'Koregaon Park, Pune', verified: true, specialty: 'Luxury Modular Kitchens & Ambient Lighting' },
];

export const AppContractors: React.FC = () => {
  const { project } = useProject();

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>MODULE 16 — VERIFIED CONTRACTOR & PROFESSIONAL MARKETPLACE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] tracking-tight">
            CONTRACTOR & PROFESSIONAL DIRECTORY
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Connect with verified architects, structural engineers, civil contractors & interior designers in {project.location.city}
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold text-[#2D6A4F]">
          <ShieldCheck className="w-4 h-4" />
          <span>100% VERIFIED CREDENTIALS & PORTFOLIOS</span>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROFESSIONALS.map((prof, idx) => (
          <div key={idx} className="bg-white border border-[#10271D]/15 rounded-3xl p-6 shadow-md flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#2D6A4F] uppercase tracking-wider block">
                    {prof.role}
                  </span>
                  <h3 className="font-bold font-heading text-[#10271D] text-lg mt-0.5">{prof.name}</h3>
                </div>

                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-mono text-xs font-bold">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {prof.rating} ({prof.reviews})
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-[#3F5A4C] mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  {prof.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  {prof.projectsCompleted} Projects
                </span>
              </div>

              <p className="text-xs text-[#3F5A4C] mt-3 font-sans leading-relaxed">
                Specialty: <strong className="text-[#10271D] font-mono">{prof.specialty}</strong>
              </p>
            </div>

            <div className="pt-4 border-t border-[#10271D]/10 flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#2D6A4F] font-bold">VERIFIED NEXBUILD PARTNER</span>
              <button className="px-4 py-2 rounded-full bg-[#10271D] hover:bg-[#234735] text-white font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer">
                <PhoneCall className="w-3.5 h-3.5 text-[#8BB69E]" />
                <span>Request Quotation</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AppContractors;

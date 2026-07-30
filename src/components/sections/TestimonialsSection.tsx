import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'NexBuild accurately predicted our RCC steel and concrete requirements within a 1.5% margin of error. It saved our firm over ₹14 Lakhs on a 40,000 sq.ft commercial villa project.',
    author: 'Vikramaditya Singhania',
    role: 'Principal Architect & Founder',
    firm: 'Singhania & Partners Architects',
    project: '40k sq.ft Contemporary Villa',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  },
  {
    quote:
      'The construction frame time-lapse visualizer blew our clients away during pitch meetings. NexBuild is the modern standard for funding-ready construction planning.',
    author: 'Ananya Deshmukh',
    role: 'Head of Structural Design',
    firm: 'Apex Luxury Developments',
    project: 'G+2 Residential Estate',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
  },
  {
    quote:
      'Value engineering used to take 3 weeks of manual quantity surveying. With NexBuild AI, we optimize material schedules in under 10 minutes.',
    author: 'Marcus Vance',
    role: 'VP of Construction Operations',
    firm: 'Vance & Co Builders',
    project: 'Coastal Villa Project',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="relative w-full py-24 bg-[#FAFBF7] border-b border-[#18221B]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            SECTION 08 — TRUSTED BY TOP ARCHITECTS
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
            Loved by Visionary Architects & <br />
            <span className="gradient-text-forest">Luxury Developers.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="glass-panel-interactive rounded-3xl p-8 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-6">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-[#2E5A44]/20 mb-3" />
                <p className="text-[#18221B] text-sm leading-relaxed mb-6 font-normal">"{item.quote}"</p>
              </div>

              <div className="pt-6 border-t border-[#18221B]/10 flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border border-[#2E5A44]/30"
                />
                <div>
                  <h3 className="text-sm font-bold text-[#18221B]">{item.author}</h3>
                  <p className="text-xs text-[#5C6B61] font-mono">{item.role}</p>
                  <span className="text-[11px] text-[#2E5A44] font-mono font-semibold block mt-0.5">{item.firm}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

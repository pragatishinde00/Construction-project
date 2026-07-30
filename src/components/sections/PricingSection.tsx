import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const PLANS = [
  {
    name: 'Starter Co-Pilot',
    category: 'Individual Homeowners & Single Villa Projects',
    priceMonthly: '₹14,999',
    priceYearly: '₹11,999',
    unit: '/ project',
    badge: null,
    features: [
      'Single Villa CAD Ingestion',
      'AI BOQ & Material Estimation',
      'Basic Cost Optimization Engine',
      'IS Code Compliance Report',
      'PDF & Excel Export',
      'Email Support',
    ],
    cta: 'Start Single Project',
    popular: false,
  },
  {
    name: 'Pro Co-Pilot',
    category: 'Architects, Contractors & Design Studios',
    priceMonthly: '₹49,999',
    priceYearly: '₹39,999',
    unit: '/ month',
    badge: 'Most Popular',
    features: [
      'Unlimited CAD & BIM Ingestion',
      'Interactive Villa Construction Frame Inspector',
      'Full Value Engineering Suggestions (Fly Ash, Steel)',
      'Step-by-Step Erection Simulation',
      'Multi-Vendor Live Price Feeds',
      'Dedicated Structural AI Specialist',
      'Priority Support (2-hour response)',
    ],
    cta: 'Get Started Pro',
    popular: true,
  },
  {
    name: 'Enterprise Co-Pilot',
    category: 'Large Real Estate Developers & Infrastructure',
    priceMonthly: 'Custom',
    priceYearly: 'Custom',
    unit: '',
    badge: 'Enterprise',
    features: [
      'Multi-Tower & Township Scale Analysis',
      'Custom ERP & Primavera/MS Project Integration',
      'On-Premises Dedicated AI Deployment',
      'Custom Machine Learning Cost Algorithms',
      '24/7 SLA & Dedicated Solutions Architect',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  const handlePlanSelect = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  return (
    <section id="pricing" className="relative w-full py-24 bg-[#F4F6F1] border-b border-[#18221B]/10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#2E5A44]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono mb-4">
            <Zap className="w-3.5 h-3.5" />
            SECTION 09 — TRANSPARENT SAAS PRICING
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#18221B] tracking-tight">
            Invest in Precision. <br />
            <span className="gradient-text-forest">Save Millions in Construction.</span>
          </h2>
          <p className="text-[#5C6B61] mt-4 text-lg">
            Choose the AI co-pilot plan tailored for your architectural practice or development pipeline.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-full bg-white border border-[#18221B]/10 shadow-sm">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full text-xs font-semibold font-mono transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-[#18221B]/10 text-[#18221B] shadow-sm'
                  : 'text-[#5C6B61] hover:text-[#18221B]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-full text-xs font-semibold font-mono transition-all flex items-center gap-1.5 ${
                billingCycle === 'yearly'
                  ? 'bg-[#2E5A44] text-white shadow-md'
                  : 'text-[#5C6B61] hover:text-[#18221B]'
              }`}
            >
              Yearly Billing
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full text-white font-bold">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className={`rounded-3xl p-8 relative flex flex-col justify-between transition-all ${
                plan.popular
                  ? 'bg-white border-2 border-[#2E5A44] shadow-2xl shadow-[#2E5A44]/15 scale-105 z-10'
                  : 'glass-panel border border-[#18221B]/10 hover:border-[#18221B]/30'
              }`}
            >
              <div>
                {plan.badge && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E5A44]/10 border border-[#2E5A44]/20 text-[#2E5A44] text-xs font-mono font-bold mb-6">
                    <Sparkles className="w-3.5 h-3.5" />
                    {plan.badge}
                  </div>
                )}

                <h3 className="text-2xl font-bold font-heading text-[#18221B]">{plan.name}</h3>
                <p className="text-xs text-[#5C6B61] mt-1 min-h-[32px]">{plan.category}</p>

                <div className="my-6">
                  <span className="text-4xl font-extrabold font-mono text-[#18221B]">
                    {billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly}
                  </span>
                  <span className="text-xs font-mono text-[#5C6B61] ml-1">{plan.unit}</span>
                </div>

                <div className="space-y-3 pt-6 border-t border-[#18221B]/10 text-xs font-mono text-[#18221B]">
                  {plan.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E5A44] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handlePlanSelect}
                className={`mt-8 w-full py-4 rounded-full font-semibold text-xs font-mono tracking-wide flex items-center justify-center gap-2 transition-all ${
                  plan.popular
                    ? 'bg-[#2E5A44] hover:bg-[#234735] text-white shadow-lg shadow-[#2E5A44]/20 hover:scale-[1.02]'
                    : 'bg-[#18221B]/5 hover:bg-[#18221B]/10 text-[#18221B] border border-[#18221B]/10'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

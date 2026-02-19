"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Essential",
    revenue: "Under $5M revenue",
    price: "$1,200",
    period: "/year",
    description: "Perfect for small businesses needing foundational cyber protection.",
    features: [
      "Up to $1M coverage limit",
      "Data breach notification",
      "Basic ransomware response",
      "24/7 incident hotline",
      "1 policy review per year",
      "Online claims portal",
    ],
    missing: ["Business interruption", "Regulatory defense", "Dedicated IR team"],
    cta: "Get Essential",
    highlight: false,
  },
  {
    name: "Professional",
    revenue: "$5M–$50M revenue",
    price: "$3,800",
    period: "/year",
    description: "Comprehensive coverage for growing mid-market businesses.",
    features: [
      "Up to $5M coverage limit",
      "All Essential features",
      "Business interruption (30 days)",
      "Social engineering coverage",
      "Regulatory defense up to $1M",
      "Dedicated IR manager",
      "Quarterly security assessment",
    ],
    missing: ["Extended BI coverage", "CISO advisory services"],
    cta: "Get Professional",
    highlight: true,
  },
  {
    name: "Enterprise",
    revenue: "$50M–$500M revenue",
    price: "$12,500",
    period: "/year",
    description: "Full-spectrum protection for established enterprise companies.",
    features: [
      "Up to $20M coverage limit",
      "All Professional features",
      "Business interruption (90 days)",
      "Supply chain coverage",
      "Regulatory defense up to $5M",
      "24/7 CISO advisory",
      "Annual penetration testing",
      "Threat intelligence feeds",
      "Board-level reporting",
    ],
    missing: [],
    cta: "Get Enterprise",
    highlight: false,
  },
  {
    name: "Platinum",
    revenue: "$500M+ revenue",
    price: "Custom",
    period: "",
    description: "Bespoke coverage for large enterprises with complex risk profiles.",
    features: [
      "Unlimited coverage limit",
      "All Enterprise features",
      "Tailored policy structure",
      "Global subsidiary coverage",
      "Dedicated claims team",
      "Pre-breach retainer services",
      "Board cyber education program",
      "Real-time threat monitoring",
    ],
    missing: [],
    cta: "Request Quote",
    highlight: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#3B82F6] font-medium text-sm uppercase tracking-widest mb-3 block">
            Transparent Pricing
          </span>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Plans by Revenue Size
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Coverage that scales with your business. No hidden fees, no surprise exclusions.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-[#111111] border border-[#2A2A2A] rounded-full p-1.5">
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                annual
                  ? "bg-[#3B82F6] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Annual
            </button>
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual
                  ? "bg-[#3B82F6] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            {annual && (
              <span className="text-xs text-[#22C55E] font-medium pr-2">Save 15%</span>
            )}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-2xl p-6 flex flex-col ${
                plan.highlight
                  ? "bg-gradient-to-b from-[#3B82F6]/20 to-[#1D4ED8]/10 border-2 border-[#3B82F6]"
                  : "card-dark"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#3B82F6] text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-5">
                <h3 className="font-grotesk font-bold text-xl text-white mb-1">
                  {plan.name}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{plan.revenue}</p>
                <div className="flex items-end gap-1 mb-2">
                  {plan.price === "Custom" ? (
                    <span className="font-grotesk font-bold text-3xl text-white">Custom</span>
                  ) : (
                    <>
                      <span className="font-grotesk font-bold text-3xl text-white">
                        {annual
                          ? plan.price
                          : `$${Math.round(parseInt(plan.price.replace(/\D/g, "")) / 12 / 0.85)}`}
                      </span>
                      <span className="text-gray-500 text-sm mb-1">
                        {annual ? "/year" : "/month"}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-[#22C55E] mt-0.5 flex-shrink-0">✓</span>
                    {f}
                  </li>
                ))}
                {plan.missing.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="mt-0.5 flex-shrink-0">✕</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#quote"
                className={`text-center text-sm font-semibold py-3 rounded-xl transition-all ${
                  plan.highlight
                    ? "bg-[#3B82F6] text-white hover:bg-[#2563EB]"
                    : "border border-[#3B82F6]/40 text-[#3B82F6] hover:bg-[#3B82F6]/10"
                }`}
              >
                {plan.cta} →
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-gray-600 text-sm mt-8">
          All prices are indicative. Final premiums depend on your specific risk profile and industry.{" "}
          <a href="#quote" className="text-[#3B82F6] hover:underline">
            Get an accurate quote
          </a>
        </p>
      </div>
    </section>
  );
}

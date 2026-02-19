"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const industries = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: "🏥",
    riskLevel: "Critical",
    riskColor: "#EF4444",
    description:
      "HIPAA compliance, EHR systems, and life-critical operations make healthcare the #1 target for ransomware. We specialize in rapid recovery without patient care disruption.",
    keyRisks: ["EHR ransomware", "PHI data theft", "Medical device attacks", "HIPAA violations"],
    avgBreach: "$10.9M",
    stat: "Healthcare is #1 targeted sector",
  },
  {
    id: "financial",
    name: "Financial Services",
    icon: "🏦",
    riskLevel: "High",
    riskColor: "#F97316",
    description:
      "Banks, credit unions, and fintechs face sophisticated nation-state actors and financial fraud. Our policies cover swift fraud, trading system attacks, and regulatory investigations.",
    keyRisks: ["Wire fraud / BEC", "API attacks", "Trading manipulation", "PCI-DSS violations"],
    avgBreach: "$5.9M",
    stat: "200% increase in fintech attacks",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "🏭",
    riskLevel: "High",
    riskColor: "#F97316",
    description:
      "Operational technology (OT) and supply chain vulnerabilities create unique exposures. Downtime costs can exceed $1M per hour — we cover both IT and OT environments.",
    keyRisks: ["OT/SCADA attacks", "Supply chain compromise", "IP theft", "Production downtime"],
    avgBreach: "$4.7M",
    stat: "OT attacks up 87% in 2024",
  },
  {
    id: "retail",
    name: "Retail & E-Commerce",
    icon: "🛍️",
    riskLevel: "Moderate",
    riskColor: "#F59E0B",
    description:
      "Payment card data, customer PII, and inventory systems are high-value targets. Seasonal attack spikes around holidays require always-on coverage.",
    keyRisks: ["POS system breaches", "Card skimming", "Customer data theft", "DDoS attacks"],
    avgBreach: "$3.3M",
    stat: "Peak season attacks up 40%",
  },
  {
    id: "legal",
    name: "Legal & Professional",
    icon: "⚖️",
    riskLevel: "Moderate",
    riskColor: "#F59E0B",
    description:
      "Law firms hold privileged client communications and sensitive case files. A breach can destroy client trust and trigger massive liability. We understand attorney-client privilege implications.",
    keyRisks: ["Client data theft", "Email compromise", "M&A information leaks", "Privilege violations"],
    avgBreach: "$4.2M",
    stat: "80% of AmLaw 100 firms targeted",
  },
  {
    id: "education",
    name: "Education",
    icon: "🎓",
    riskLevel: "Moderate",
    riskColor: "#3B82F6",
    description:
      "Universities and K-12 institutions hold student financial aid data, research IP, and personal records. Underfunded IT teams make them easy targets — we fill the gap.",
    keyRisks: ["Student data breaches", "Research IP theft", "Ransomware outages", "FERPA violations"],
    avgBreach: "$3.7M",
    stat: "K-12 attacks tripled since 2020",
  },
];

export default function Industries() {
  const [active, setActive] = useState("healthcare");
  const activeIndustry = industries.find((i) => i.id === active)!;

  return (
    <section id="industries" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#3B82F6] font-medium text-sm uppercase tracking-widest mb-3 block">
            Sector Expertise
          </span>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Industry Specializations
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cyber risks vary dramatically by industry. TrustGuard policies are underwritten
            with deep sector-specific knowledge.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Industry selector */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {industries.map((industry) => (
              <button
                key={industry.id}
                onClick={() => setActive(industry.id)}
                className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200 border ${
                  active === industry.id
                    ? "bg-[#3B82F6]/10 border-[#3B82F6]/50 text-white"
                    : "border-transparent hover:border-[#2A2A2A] text-gray-400 hover:text-white hover:bg-[#111111]"
                }`}
              >
                <span className="text-2xl">{industry.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{industry.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: industry.riskColor }}>
                    {industry.riskLevel} Risk
                  </div>
                </div>
                {active === industry.id && (
                  <motion.div
                    layoutId="arrow"
                    className="text-[#3B82F6] text-sm"
                  >
                    →
                  </motion.div>
                )}
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="card-dark rounded-2xl p-8 h-full"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl">{activeIndustry.icon}</span>
                  <div>
                    <h3 className="font-grotesk font-bold text-2xl text-white">
                      {activeIndustry.name}
                    </h3>
                    <span
                      className="text-sm font-medium"
                      style={{ color: activeIndustry.riskColor }}
                    >
                      {activeIndustry.riskLevel} Risk Profile
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {activeIndustry.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-[#111111] rounded-xl p-4">
                    <div className="text-xs text-gray-600 uppercase tracking-widest mb-2">
                      Key Risks Covered
                    </div>
                    <ul className="space-y-1.5">
                      {activeIndustry.keyRisks.map((risk) => (
                        <li key={risk} className="flex items-center gap-2 text-sm text-gray-300">
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: activeIndustry.riskColor }}
                          />
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#111111] rounded-xl p-4">
                    <div className="text-xs text-gray-600 uppercase tracking-widest mb-2">
                      Industry Statistics
                    </div>
                    <div className="text-3xl font-grotesk font-bold text-[#3B82F6] mb-1">
                      {activeIndustry.avgBreach}
                    </div>
                    <div className="text-xs text-gray-500">Avg. breach cost (2024)</div>
                    <div className="mt-3 text-sm text-gray-400 italic">
                      &ldquo;{activeIndustry.stat}&rdquo;
                    </div>
                  </div>
                </div>

                <a href="#quote" className="btn-primary text-sm inline-block">
                  Get {activeIndustry.name} Coverage →
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

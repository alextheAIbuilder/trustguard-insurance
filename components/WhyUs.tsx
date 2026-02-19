"use client";
import { motion } from "framer-motion";

const reasons = [
  {
    number: "01",
    title: "72-Hour Claims Response",
    description:
      "Our incident response team activates within 2 hours. We deploy forensic experts, legal counsel, and PR specialists immediately — not after paperwork.",
    icon: "⚡",
  },
  {
    number: "02",
    title: "AI-Powered Risk Intelligence",
    description:
      "Continuous dark web monitoring, threat intelligence feeds, and vulnerability scanning notify you of risks before they become incidents.",
    icon: "🧠",
  },
  {
    number: "03",
    title: "No Coverage Gaps",
    description:
      "We underwrite against real-world attack vectors — not just theoretical risks. Our policies evolve with the threat landscape every 90 days.",
    icon: "🛡️",
  },
  {
    number: "04",
    title: "Pre-Breach Support",
    description:
      "Policyholders get free annual security assessments, employee phishing training, and a dedicated security advisor — helping prevent claims entirely.",
    icon: "🔍",
  },
  {
    number: "05",
    title: "Transparent Underwriting",
    description:
      "No exclusion surprises. We walk through every policy clause in plain English before you sign. Our 94% claims approval rate speaks for itself.",
    icon: "✅",
  },
  {
    number: "06",
    title: "Global Coverage Network",
    description:
      "With incident response partners in 40+ countries and multi-jurisdiction regulatory expertise, we protect you wherever your business operates.",
    icon: "🌐",
  },
];

const logos = [
  "IBM Security", "CrowdStrike", "Palo Alto Networks",
  "Splunk", "Mandiant", "Arctic Wolf",
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#3B82F6] font-medium text-sm uppercase tracking-widest mb-3 block">
            The TrustGuard Difference
          </span>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Enterprises Choose TrustGuard
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We&apos;re not just an insurer — we&apos;re your cyber resilience partner from
            prevention through recovery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {reasons.map((reason, idx) => (
            <motion.div
              key={reason.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="card-dark rounded-2xl p-6 group hover:border-[#3B82F6]/40 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <span className="text-2xl">{reason.icon}</span>
                <span className="font-grotesk font-bold text-4xl text-[#3B82F6]/20 group-hover:text-[#3B82F6]/40 transition-colors leading-none">
                  {reason.number}
                </span>
              </div>
              <h3 className="font-grotesk font-semibold text-lg text-white mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Partner logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-600 text-sm uppercase tracking-widest mb-8">
            Incident response powered by trusted security partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {logos.map((logo) => (
              <div
                key={logo}
                className="text-gray-600 font-grotesk font-semibold text-sm hover:text-gray-400 transition-colors"
              >
                {logo}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid sm:grid-cols-3 gap-6 text-center"
        >
          {[
            { label: "A+ AM Best Rating", sub: "Financial strength excellence" },
            { label: "SOC 2 Type II", sub: "Data handling certified" },
            { label: "NAIC Licensed", sub: "All 50 U.S. states" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="border border-[#3B82F6]/20 rounded-xl p-4"
            >
              <div className="font-grotesk font-bold text-white mb-1">{badge.label}</div>
              <div className="text-gray-500 text-sm">{badge.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

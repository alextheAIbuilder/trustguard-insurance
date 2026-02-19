"use client";
import { motion } from "framer-motion";

const claims = [
  {
    industry: "Healthcare",
    type: "Ransomware Attack",
    amount: "$2.3M",
    outcome: "Full recovery + compliance",
    story:
      "A regional hospital network had 23,000 patient records encrypted. TrustGuard deployed incident responders within 4 hours, coordinated with law enforcement, covered the $850K ransom decision, and funded full system restoration — all within 14 days.",
    timeframe: "14 days",
    tag: "Ransomware",
    tagColor: "#EF4444",
  },
  {
    industry: "FinTech",
    type: "Third-Party Data Breach",
    amount: "$4.7M",
    outcome: "Regulatory defense success",
    story:
      "A payment processor suffered a supply-chain attack exposing 180,000 credit card records. TrustGuard covered GDPR fines, PCI-DSS penalties, customer notification, 2 years of credit monitoring, and defended a $3.2M class-action lawsuit to settlement.",
    timeframe: "8 months",
    tag: "Data Breach",
    tagColor: "#3B82F6",
  },
  {
    industry: "Manufacturing",
    type: "Business Email Compromise",
    amount: "$890K",
    outcome: "Fraud recovery + controls upgrade",
    story:
      "A CEO impersonation attack tricked the CFO into wiring $890K to a fraudulent account. TrustGuard's social engineering coverage funded recovery efforts, forensic investigation, and a complete zero-trust security architecture upgrade.",
    timeframe: "6 weeks",
    tag: "Social Engineering",
    tagColor: "#F59E0B",
  },
];

export default function Claims() {
  return (
    <section id="claims" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#3B82F6] font-medium text-sm uppercase tracking-widest mb-3 block">
            Real Coverage. Real Results.
          </span>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Claims in Action
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See how TrustGuard has protected businesses across industries. Names
            anonymized for confidentiality.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {claims.map((claim, idx) => (
            <motion.div
              key={claim.type}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card-dark rounded-2xl p-6 hover:border-[#3B82F6]/40 transition-all duration-300 group"
            >
              {/* Tag + industry */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">
                  {claim.industry}
                </span>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    color: claim.tagColor,
                    backgroundColor: `${claim.tagColor}15`,
                    border: `1px solid ${claim.tagColor}30`,
                  }}
                >
                  {claim.tag}
                </span>
              </div>

              <h3 className="font-grotesk font-bold text-xl text-white mb-1">
                {claim.type}
              </h3>
              <div className="text-3xl font-grotesk font-bold text-[#3B82F6] mb-4">
                {claim.amount}
                <span className="text-gray-500 text-sm font-normal ml-2">covered</span>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">{claim.story}</p>

              <div className="flex items-center justify-between pt-4 border-t border-[#2A2A2A]">
                <div>
                  <div className="text-xs text-gray-600 mb-0.5">Resolution time</div>
                  <div className="text-sm font-semibold text-white">{claim.timeframe}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-600 mb-0.5">Outcome</div>
                  <div className="text-sm font-semibold text-[#22C55E]">{claim.outcome}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 text-sm">
            94% of TrustGuard claims are acknowledged within 2 hours and resolved within our SLA.{" "}
            <a href="#quote" className="text-[#3B82F6] hover:underline">
              Learn about our claims process →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

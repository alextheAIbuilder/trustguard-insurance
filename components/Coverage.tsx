"use client";
import { motion } from "framer-motion";

const coverageTypes = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#3B82F6" strokeWidth="1.5" fill="rgba(59,130,246,0.1)" />
        <path d="M9.5 12l1.5 1.5L15 9" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Data Breach Coverage",
    description: "Covers notification costs, credit monitoring, forensic investigation, and legal defense when sensitive customer or employee data is compromised.",
    highlights: ["Notification expenses", "Credit monitoring services", "Forensic investigations", "Regulatory fines"],
    limit: "Up to $10M",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <rect x="3" y="11" width="18" height="11" rx="2" stroke="#EF4444" strokeWidth="1.5" fill="rgba(239,68,68,0.1)" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="16" r="1.5" fill="#EF4444" />
      </svg>
    ),
    title: "Ransomware Response",
    description: "Full ransomware incident coverage including ransom payment consideration, data recovery, system rebuild, and business continuity support.",
    highlights: ["Ransom payment coverage", "Data recovery costs", "System rebuild expenses", "Negotiation specialists"],
    limit: "Up to $5M",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="#3B82F6" strokeWidth="1.5" fill="rgba(59,130,246,0.1)" />
        <path d="M9 22V12h6v10" stroke="#3B82F6" strokeWidth="1.5" />
      </svg>
    ),
    title: "Business Interruption",
    description: "Compensates for lost revenue and extra expenses when a cyber incident forces your business operations to slow down or stop completely.",
    highlights: ["Lost revenue replacement", "Ongoing expenses", "Extra operating costs", "Dependent business loss"],
    limit: "Up to $15M",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#60A5FA" strokeWidth="1.5" fill="rgba(96,165,250,0.1)" />
        <path d="M12 8v4l3 3" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Cyber Liability",
    description: "Defends against third-party claims arising from a cyber attack, including privacy violations, copyright infringement, and network security failures.",
    highlights: ["Third-party claims", "Privacy violation defense", "Media liability", "Network security failures"],
    limit: "Up to $20M",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#EF4444" strokeWidth="1.5" fill="rgba(239,68,68,0.1)" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Regulatory Defense",
    description: "Covers defense costs and penalties from GDPR, HIPAA, PCI-DSS, and other regulatory investigations following a cyber incident.",
    highlights: ["GDPR compliance fines", "HIPAA violations", "PCI-DSS penalties", "State privacy laws"],
    limit: "Up to $8M",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Coverage() {
  return (
    <section id="coverage" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#3B82F6] font-medium text-sm uppercase tracking-widest mb-3 block">
            Comprehensive Protection
          </span>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Coverage Types
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Every cyber incident is different. TrustGuard policies combine five core
            coverage areas into one comprehensive cyber insurance package.
          </p>
        </motion.div>

        {/* Coverage grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {coverageTypes.map((coverage, idx) => (
            <motion.div
              key={coverage.title}
              variants={cardVariants}
              whileHover={{ y: -6, borderColor: "rgba(59,130,246,0.5)" }}
              className="card-dark rounded-2xl p-6 transition-all duration-300 cursor-default group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-[#111111] border border-[#3B82F6]/20 flex items-center justify-center group-hover:border-[#3B82F6]/50 transition-colors">
                  {coverage.icon}
                </div>
                <span className="text-xs font-medium text-[#3B82F6] bg-[#3B82F6]/10 border border-[#3B82F6]/20 px-3 py-1 rounded-full">
                  {coverage.limit}
                </span>
              </div>

              <h3 className="font-grotesk font-semibold text-xl text-white mb-3">
                {coverage.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {coverage.description}
              </p>

              <ul className="space-y-2">
                {coverage.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 lg:col-span-0 bg-gradient-to-br from-[#3B82F6]/20 to-[#1D4ED8]/20 border border-[#3B82F6]/30 rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-grotesk font-bold text-2xl text-white mb-3">
                Not sure what you need?
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Take our 3-minute risk assessment quiz to receive a personalized
                coverage recommendation tailored to your business profile.
              </p>
            </div>
            <a
              href="#risk-quiz"
              className="btn-primary text-sm text-center inline-block"
            >
              Start Risk Assessment →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

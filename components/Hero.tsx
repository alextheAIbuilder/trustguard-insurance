"use client";
import { motion } from "framer-motion";

function ShieldVisualization() {
  return (
    <div className="relative w-full max-w-lg mx-auto h-96 flex items-center justify-center">
      {/* Outer rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-[#3B82F6]/20"
          style={{ width: `${i * 130}px`, height: `${i * 130}px` }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* Pulse rings */}
      {[1, 2].map((i) => (
        <motion.div
          key={`pulse-${i}`}
          className="absolute rounded-full border border-[#3B82F6]/30"
          style={{ width: `${i * 200}px`, height: `${i * 200}px` }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 1.5 }}
        />
      ))}

      {/* Threat nodes orbiting */}
      {[0, 60, 120, 180, 240, 300].map((angle, idx) => (
        <motion.div
          key={`node-${idx}`}
          className="absolute"
          style={{
            left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * 160}px)`,
            top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * 160}px)`,
            transform: "translate(-50%, -50%)",
          }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
        >
          <div className="w-3 h-3 rounded-full bg-[#EF4444] blur-sm" />
          <div className="absolute inset-0 w-3 h-3 rounded-full bg-[#EF4444] opacity-60" />
        </motion.div>
      ))}

      {/* Center shield */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        <div className="absolute inset-0 bg-[#3B82F6] rounded-full opacity-20 blur-2xl scale-150" />
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg viewBox="0 0 100 120" fill="none" className="w-32 h-36">
            <defs>
              <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M50 5L10 20v35c0 28 18 52 40 60 22-8 40-32 40-60V20L50 5z"
              fill="url(#shieldGrad)"
              filter="url(#glow)"
              opacity="0.9"
            />
            <path
              d="M50 5L10 20v35c0 28 18 52 40 60 22-8 40-32 40-60V20L50 5z"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.5"
              opacity="0.6"
            />
            {/* Checkmark */}
            <path
              d="M32 58l12 12 24-24"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Lock dots pattern */}
            <circle cx="50" cy="40" r="3" fill="white" opacity="0.5" />
          </svg>
        </div>
      </motion.div>

      {/* Connecting lines from threats to shield */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid meet"
      >
        {[0, 60, 120, 180, 240, 300].map((angle, idx) => (
          <motion.line
            key={`line-${idx}`}
            x1={200 + Math.cos((angle * Math.PI) / 180) * 160}
            y1={200 + Math.sin((angle * Math.PI) / 180) * 160}
            x2="200"
            y2="200"
            stroke="#EF4444"
            strokeWidth="0.5"
            opacity="0.3"
            animate={{ opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0A0A0A] bg-grid overflow-hidden flex items-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-[#3B82F6]/10 via-transparent to-transparent" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#EF4444]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-full px-4 py-2 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
            <span className="text-[#EF4444] text-sm font-medium">
              Cyber threats increased 300% in 2025
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-grotesk text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Protect Your Business{" "}
            <span className="gradient-text">From Cyber</span>{" "}
            <span className="text-white">Threats</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg"
          >
            Comprehensive cybersecurity insurance that covers data breaches, ransomware
            attacks, and business interruptions. Enterprise-grade protection, tailored
            to your industry risk profile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a href="#quote" className="btn-primary text-base">
              Get Your Free Quote →
            </a>
            <a href="#risk-quiz" className="btn-outline text-base">
              Assess Your Risk
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-3 gap-6"
          >
            {[
              { value: "$4.45M", label: "Avg breach cost 2024" },
              { value: "2,800+", label: "Businesses protected" },
              { value: "94%", label: "Claims paid in <72h" },
            ].map((stat) => (
              <div key={stat.label} className="border-l border-[#3B82F6]/30 pl-4">
                <div className="font-grotesk font-bold text-2xl text-[#3B82F6]">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Shield visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ShieldVisualization />
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
      >
        <span className="text-xs">Scroll to explore</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </section>
  );
}

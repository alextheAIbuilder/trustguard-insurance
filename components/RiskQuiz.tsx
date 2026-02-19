"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    id: "employees",
    question: "How many employees does your company have?",
    options: [
      { label: "1–50", value: "small", risk: 1 },
      { label: "51–250", value: "mid", risk: 2 },
      { label: "251–1,000", value: "large", risk: 3 },
      { label: "1,000+", value: "enterprise", risk: 4 },
    ],
  },
  {
    id: "data",
    question: "What types of sensitive data do you handle?",
    options: [
      { label: "No personal data", value: "none", risk: 0 },
      { label: "Customer emails & names", value: "basic", risk: 2 },
      { label: "Financial / payment data", value: "financial", risk: 4 },
      { label: "Health / medical records", value: "hipaa", risk: 5 },
    ],
  },
  {
    id: "cloud",
    question: "Which best describes your IT infrastructure?",
    options: [
      { label: "Fully on-premise", value: "onprem", risk: 2 },
      { label: "Hybrid cloud", value: "hybrid", risk: 3 },
      { label: "Fully cloud-based", value: "cloud", risk: 3 },
      { label: "Multiple SaaS tools", value: "saas", risk: 4 },
    ],
  },
  {
    id: "incidents",
    question: "Have you experienced a security incident in the last 3 years?",
    options: [
      { label: "No incidents", value: "none", risk: 0 },
      { label: "Minor phishing attempt", value: "phishing", risk: 1 },
      { label: "Data exposure event", value: "exposure", risk: 3 },
      { label: "Full breach / ransomware", value: "breach", risk: 5 },
    ],
  },
  {
    id: "controls",
    question: "Which security controls do you currently have?",
    options: [
      { label: "Basic antivirus only", value: "basic", risk: 4 },
      { label: "Firewall + antivirus", value: "medium", risk: 3 },
      { label: "MFA + EDR + backups", value: "good", risk: 1 },
      { label: "Full SOC + zero-trust", value: "excellent", risk: 0 },
    ],
  },
];

const getRiskProfile = (score: number) => {
  if (score <= 5) return { label: "Low Risk", color: "#22C55E", desc: "Your security posture is strong. A basic policy with competitive rates applies.", recommended: "Essential Plan starting at $1,200/yr" };
  if (score <= 10) return { label: "Moderate Risk", color: "#F59E0B", desc: "Some vulnerabilities exist. Standard coverage with incident response is recommended.", recommended: "Professional Plan starting at $3,800/yr" };
  if (score <= 15) return { label: "High Risk", color: "#F97316", desc: "Significant exposure detected. Comprehensive coverage with active monitoring needed.", recommended: "Enterprise Plan starting at $8,500/yr" };
  return { label: "Critical Risk", color: "#EF4444", desc: "Immediate action required. You need our maximum coverage tier and rapid deployment.", recommended: "Platinum Plan — custom quote required" };
};

export default function RiskQuiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const riskProfile = getRiskProfile(totalScore);
  const progress = (current / questions.length) * 100;

  const handleAnswer = (value: string, risk: number) => {
    setSelected(value);
    setTimeout(() => {
      const newAnswers = { ...answers, [questions[current].id]: risk };
      setAnswers(newAnswers);
      if (current < questions.length - 1) {
        setCurrent(current + 1);
        setSelected(null);
      } else {
        setCompleted(true);
      }
    }, 400);
  };

  const reset = () => {
    setCurrent(0);
    setAnswers({});
    setCompleted(false);
    setSelected(null);
  };

  return (
    <section id="risk-quiz" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#EF4444] font-medium text-sm uppercase tracking-widest mb-3 block">
            Interactive Tool
          </span>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Assess Your Cyber Risk
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Answer 5 questions to get a personalized risk score and coverage recommendation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="card-dark rounded-3xl p-8 lg:p-10">
            {!completed ? (
              <>
                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>Question {current + 1} of {questions.length}</span>
                    <span>{Math.round(progress)}% complete</span>
                  </div>
                  <div className="h-1.5 bg-[#1A1A1A] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] rounded-full"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-grotesk font-semibold text-xl text-white mb-6">
                      {questions[current].question}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {questions[current].options.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleAnswer(opt.value, opt.risk)}
                          className={`p-4 rounded-xl text-left border transition-all duration-200 font-medium text-sm ${
                            selected === opt.value
                              ? "bg-[#3B82F6] border-[#3B82F6] text-white"
                              : "border-[#2A2A2A] text-gray-300 hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/5"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </>
            ) : (
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div
                    className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold font-grotesk border-4"
                    style={{
                      borderColor: riskProfile.color,
                      color: riskProfile.color,
                      backgroundColor: `${riskProfile.color}15`,
                    }}
                  >
                    {totalScore}
                  </div>
                  <h3
                    className="font-grotesk text-3xl font-bold mb-3"
                    style={{ color: riskProfile.color }}
                  >
                    {riskProfile.label}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{riskProfile.desc}</p>
                  <div className="bg-[#111111] border border-[#3B82F6]/20 rounded-xl p-4 mb-6 text-left">
                    <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                      Recommended Coverage
                    </div>
                    <div className="text-[#3B82F6] font-grotesk font-semibold">
                      {riskProfile.recommended}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <a href="#quote" className="btn-primary flex-1 text-center text-sm">
                      Get My Quote →
                    </a>
                    <button onClick={reset} className="btn-outline flex-1 text-sm">
                      Retake Quiz
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

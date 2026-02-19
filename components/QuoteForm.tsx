"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    revenue: "",
    industry: "",
    employees: "",
    coverage: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="quote" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-28"
          >
            <span className="text-[#3B82F6] font-medium text-sm uppercase tracking-widest mb-3 block">
              Free No-Obligation Quote
            </span>
            <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Cyber Insurance Quote
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Complete this form and a TrustGuard specialist will respond within 4
              business hours with a customized coverage proposal.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: "🕐", text: "Response within 4 business hours" },
                { icon: "🔒", text: "Your data is never shared or sold" },
                { icon: "✅", text: "No commitment, no pressure" },
                { icon: "📊", text: "Includes free risk assessment report" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-gray-300">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="card-dark rounded-2xl p-6">
              <div className="text-xs text-gray-600 uppercase tracking-widest mb-3">
                Average TrustGuard Client
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="font-grotesk font-bold text-2xl text-[#3B82F6]">68%</div>
                  <div className="text-gray-500 text-xs">reduce premium costs vs competitors</div>
                </div>
                <div>
                  <div className="font-grotesk font-bold text-2xl text-[#3B82F6]">4.8★</div>
                  <div className="text-gray-500 text-xs">average client satisfaction score</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-dark rounded-3xl p-10 text-center"
              >
                <div className="text-6xl mb-4">🛡️</div>
                <h3 className="font-grotesk font-bold text-2xl text-white mb-3">
                  Request Received!
                </h3>
                <p className="text-gray-400 mb-6">
                  A TrustGuard specialist will reach out within 4 business hours with your
                  customized quote and risk assessment report.
                </p>
                <div className="bg-[#3B82F6]/10 border border-[#3B82F6]/20 rounded-xl p-4 text-sm text-[#3B82F6]">
                  Check your email — we&apos;ll send a risk assessment worksheet to help prepare for your consultation.
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="card-dark rounded-3xl p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Company Name *</label>
                    <input
                      required
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                      placeholder="Acme Corporation"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Your Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                      placeholder="Jane Smith"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Work Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                      placeholder="jane@acme.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Annual Revenue *</label>
                    <select
                      required
                      value={form.revenue}
                      onChange={(e) => setForm({ ...form, revenue: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                    >
                      <option value="">Select range</option>
                      <option>Under $5M</option>
                      <option>$5M – $50M</option>
                      <option>$50M – $500M</option>
                      <option>$500M+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Industry *</label>
                    <select
                      required
                      value={form.industry}
                      onChange={(e) => setForm({ ...form, industry: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                    >
                      <option value="">Select industry</option>
                      <option>Healthcare</option>
                      <option>Financial Services</option>
                      <option>Manufacturing</option>
                      <option>Retail / E-Commerce</option>
                      <option>Legal / Professional</option>
                      <option>Education</option>
                      <option>Technology</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Employees</label>
                    <select
                      value={form.employees}
                      onChange={(e) => setForm({ ...form, employees: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                    >
                      <option value="">Select range</option>
                      <option>1–50</option>
                      <option>51–250</option>
                      <option>251–1,000</option>
                      <option>1,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Coverage Interest</label>
                    <select
                      value={form.coverage}
                      onChange={(e) => setForm({ ...form, coverage: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                    >
                      <option value="">Select plan</option>
                      <option>Essential (under $5M rev)</option>
                      <option>Professional ($5M–$50M)</option>
                      <option>Enterprise ($50M–$500M)</option>
                      <option>Platinum ($500M+)</option>
                      <option>Not sure — need help</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors resize-none"
                    placeholder="Any specific coverage concerns, prior incidents, or questions..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full text-base">
                  Request My Free Quote →
                </button>

                <p className="text-center text-gray-600 text-xs">
                  By submitting you agree to our Privacy Policy. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

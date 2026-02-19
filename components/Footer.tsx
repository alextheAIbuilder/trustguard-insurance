"use client";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#1A1A1A] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] rounded-lg flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z"
                    fill="white"
                    fillOpacity="0.9"
                  />
                  <path
                    d="M9 12l2 2 4-4"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-grotesk font-bold text-xl text-white">
                Trust<span className="text-[#3B82F6]">Guard</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-4">
              Enterprise cybersecurity insurance engineered for the modern threat
              landscape. Protecting 2,800+ businesses globally.
            </p>
            <div className="flex gap-3">
              {["𝕏", "in", "▶"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-[#111111] border border-[#2A2A2A] flex items-center justify-center text-gray-500 hover:text-[#3B82F6] hover:border-[#3B82F6]/40 transition-colors text-sm"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Coverage",
              links: ["Data Breach", "Ransomware", "Business Interruption", "Cyber Liability", "Regulatory Defense"],
            },
            {
              title: "Company",
              links: ["About Us", "Careers", "Press", "Partners", "Contact"],
            },
            {
              title: "Resources",
              links: ["Risk Calculator", "Claims Process", "Blog", "Webinars", "Report a Claim"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-grotesk font-semibold text-white text-sm mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Emergency bar */}
        <div className="bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
            <span className="text-sm text-gray-300">
              <strong className="text-white">Experiencing a cyber incident?</strong> Our emergency response team is available 24/7.
            </span>
          </div>
          <a
            href="tel:+18005551234"
            className="text-[#EF4444] font-grotesk font-bold text-sm hover:underline whitespace-nowrap"
          >
            📞 1-800-555-GUARD
          </a>
        </div>

        <hr className="section-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-600 text-xs">
          <p>© 2025 TrustGuard Insurance, Inc. All rights reserved. Licensed in all 50 states.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

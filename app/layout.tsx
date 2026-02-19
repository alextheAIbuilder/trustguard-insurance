import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrustGuard — Cybersecurity Insurance for Enterprise",
  description:
    "Protect your business from cyber threats with TrustGuard's comprehensive cybersecurity insurance. Coverage for data breach, ransomware, business interruption, and more.",
  keywords: "cybersecurity insurance, data breach insurance, ransomware coverage, cyber liability",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0A] text-white antialiased">{children}</body>
    </html>
  );
}

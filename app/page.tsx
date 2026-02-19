import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Coverage from "@/components/Coverage";
import RiskQuiz from "@/components/RiskQuiz";
import Claims from "@/components/Claims";
import Pricing from "@/components/Pricing";
import Industries from "@/components/Industries";
import WhyUs from "@/components/WhyUs";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <Coverage />
      <RiskQuiz />
      <Claims />
      <Pricing />
      <Industries />
      <WhyUs />
      <QuoteForm />
      <Footer />
    </main>
  );
}

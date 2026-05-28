import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import TrustStrip from "@/components/site/TrustStrip";
import ProblemSection from "@/components/site/ProblemSection";
import SolutionSection from "@/components/site/SolutionSection";
import WhyMobileTrailers from "@/components/site/WhyMobileTrailers";
import UseCases from "@/components/site/UseCases";
import RentBuySection from "@/components/site/RentBuySection";
import ProcessSection from "@/components/site/ProcessSection";
import QuoteForm from "@/components/site/QuoteForm";
import Footer from "@/components/site/Footer";
import MobileCTA from "@/components/site/MobileCTA";

export default function Home() {
  return (
    <div className="relative bg-bg">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <ProblemSection />
        <SolutionSection />
        <WhyMobileTrailers />
        <UseCases />
        <RentBuySection />
        <ProcessSection />
        <QuoteForm />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}

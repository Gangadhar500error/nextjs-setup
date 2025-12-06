export const metadata = {
  title: "Education CRM for Smarter Admissions",
  description:
    "LeadsConqr helps institutions manage leads, automate follow-ups, and streamline student admissions.",
  alternates: { canonical: "/" },
};
import Hero from "@/components/Hero";
import WhyDoWeNeed from "@/components/WhyDoWeNeed";
import CtaSection from "@/components/CtaSection";
import Empower from "@/components/Empower";
import Features from "@/components/Features";
import WhyChoose from "@/components/WhyChoose";
import NaviProNxt from "@/components/NaviProNxt";
import Faqs from "@/components/Faqs";
import EducationCrm from "@/components/EducationCrm";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyDoWeNeed />
      <EducationCrm />
      <CtaSection />
      <Empower />
      <Features />
      <WhyChoose />
      <NaviProNxt />
      <Faqs />
      {/* <CtaSection /> */}
    </>
  );
}

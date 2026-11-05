
import { HeroSlider } from "./components/HeroSlider";
import { ValueHighlights } from "./components/ValueHighlights";
import { BriefAboutMGS } from "./components/BriefAboutMGS";
import { DiscoverSplit } from "./components/DiscoverSplit";
import { AcademicPrograms } from "./components/AcademicPrograms";
import { CommunitySplit } from "./components/CommunitySplit";
import { WhyMGS } from "./components/WhyMGS";
import { FourFeatureStrip } from "./components/FourFeatureStrip";
import { LifeAtSchool } from "./components/LifeAtSchool";
import { AdmissionsBanner } from "./components/AdmissionsBanner";
import { AdmissionsForm } from "./components/AdmissionsForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-raya-ink">
      {/* 1. Large Hero Section */}
      <HeroSlider />

      {/* 2. Four Key Value / Highlight Items */}
      <ValueHighlights />

      {/* Brief introduction to MGS */}
      <BriefAboutMGS />

      {/* Discover / Introduction Split Section */}
      <DiscoverSplit />

      {/* IB & Cambridge Programmes Section */}
      <AcademicPrograms />

      {/* Community / School Experience Section */}
      <CommunitySplit />

      {/* Why families may choose MGS */}
      <WhyMGS />

      {/* Four Feature / Value Strip */}
      <FourFeatureStrip />

      {/* Life at MGS Section */}
      <LifeAtSchool />

      {/* Admissions CTA and Inquiry Form */}
      <AdmissionsBanner />
      <AdmissionsForm />
    </main>
  );
}

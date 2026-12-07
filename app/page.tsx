import { HeroSlider } from "./components/HeroSlider";
import { ValueHighlights } from "./components/ValueHighlights";
import BriefAboutMGS from "./components/Homenavbar/BriefAboutMGS";
import { DiscoverSplit } from "./components/DiscoverSplit";
import { AcademicPrograms } from "./components/AcademicPrograms";
import { CommunitySplit } from "./components/CommunitySplit";
import WhyMGS from "./components/Homenavbar/WhyMGS";
import { FourFeatureStrip } from "./components/FourFeatureStrip";
import { LifeAtSchool } from "./components/LifeAtSchool";
import { AdmissionsBanner } from "./components/AdmissionsBanner";
import { AdmissionsForm } from "./components/AdmissionsForm";
import { navigation } from "./content/navigation";

const homePage = navigation.find((item) => item.path === "/")?.children ?? [];
const briefAboutSections =
  homePage.find((item) => item.path === "/home/brief-about-mgs")?.sections ?? [];
const whyMgsSections = homePage.find((item) => item.path === "/home/why-mgs")?.sections ?? [];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-raya-ink">
      <HeroSlider />
      <ValueHighlights />
      {/* <BriefAboutMGS sections={briefAboutSections} /> */}
      <DiscoverSplit />
      <AcademicPrograms />
      <CommunitySplit />
      {/* <WhyMGS sections={whyMgsSections} /> */}
      <FourFeatureStrip />
      <LifeAtSchool />
      <AdmissionsBanner />
      <AdmissionsForm />
    </main>
  );
}

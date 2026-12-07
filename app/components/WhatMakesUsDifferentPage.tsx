
import type { WhatMakesUsDifferentPage as PageContent } from "@/app/content/whatMakesUsDifferent";
import type { ComponentType } from "react";

import AfterSchoolActivities from "./what-makes-us-different/AfterSchoolActivities";
import CommunityServices from "./what-makes-us-different/CommunityServices";
import ExtendedMusicProgramme from "./what-makes-us-different/ExtendedMusicProgramme";
import MakerSpace from "./what-makes-us-different/MakerSpace";
import PrimarySchoolTrips from "./what-makes-us-different/PrimarySchoolTrips";
import SecondarySchoolTrips from "./what-makes-us-different/SecondarySchoolTrips";
import SocialEmotionalLearning from "./what-makes-us-different/SocialEmotionalLearning";
import Sports from "./what-makes-us-different/Sports";
import SustainabilityAtMGS from "./what-makes-us-different/SustainabilityAtMGS";
import Technology from "./what-makes-us-different/Technology";
import TheArts from "./what-makes-us-different/TheArts";

const featurePageComponents: Record<  
  string,
  ComponentType<{ page: PageContent }>
> = {
  "/what-makes-us-different/technology": Technology,
  "/what-makes-us-different/sports": Sports,
  "/what-makes-us-different/maker-space": MakerSpace,
  "/what-makes-us-different/after-school-activities": AfterSchoolActivities,
  "/what-makes-us-different/extended-music-programme": ExtendedMusicProgramme,
  "/what-makes-us-different/social-emotional-learning": SocialEmotionalLearning,
  "/what-makes-us-different/primary-school-trips": PrimarySchoolTrips,
  "/what-makes-us-different/secondary-school-trips": SecondarySchoolTrips,
  "/what-makes-us-different/community-services": CommunityServices,
  "/what-makes-us-different/sustainability": SustainabilityAtMGS,
};

type WhatMakesUsDifferentPageProps =
  | { page: PageContent }
  | { variant: "arts" };

export default function WhatMakesUsDifferentPage(
  props: WhatMakesUsDifferentPageProps,
) {
  if ("variant" in props) {
    return <TheArts />;
  }

  const { page } = props;

  if (page.path.startsWith("/what-makes-us-different/")) {
    const FeaturePage = featurePageComponents[page.path];

    if (FeaturePage) {
      return <FeaturePage page={page} />;
    }

    return (
      <main className="min-h-[40vh] bg-[#faf8f3] px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-[#730404]">
          Page not found
        </h1>
        <p className="mt-4 text-gray-600">
          This topic has no component mapped to its URL yet.
        </p>
      </main>
    );
  }

  // Keep the existing generic layout here for any other pages
  // that still depend on this component.
  return (
    <main className="bg-[#faf8f3] px-6 py-16 text-[#292321]">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-widest text-[#b38a49]">
          {page.eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-bold text-[#730404] sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-700">
          {page.introduction}
        </p>
      </div>
    </main>
  );
}

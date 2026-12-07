
import { notFound } from "next/navigation";

// import { Footer } from "@/app/components/Footer";
// import { Navbar } from "@/app/components/Navbar";

import WhatMakesUsDifferentPage from "@/app/components/WhatMakesUsDifferentPage";

// Home components
import BriefAboutMGS from "@/app/components/Homenavbar/BriefAboutMGS";
// import LocationMap from "@/app/components/Homenavbar/LocationMap";
// import WhyMGS from "@/app/components/Homenavbar/WhyMGS";

// About Us components
// import EvolvingCampus from "@/app/components/AboutUs/EvolvingCampus";
// import VisionMission from "@/app/components/AboutUs/VisionMission";
import Leadership from "@/app/components/AboutUs/Leadership";
// import Faculty from "@/app/components/AboutUs/Faculty";
// import Infrastructure from "@/app/components/AboutUs/Infrastructure";
// import AwardsHonours from "@/app/components/AboutUs/AwardsHonours";
// import Testimonials from "@/app/components/AboutUs/Testimonials";

// Programmes components
// import IBCurriculum from "@/app/components/Programmes/IBCurriculum";
// import PYP from "@/app/components/Programmes/PYP";
// import MYP from "@/app/components/Programmes/MYP";
// import DP from "@/app/components/Programmes/DP";
// import IBCP from "@/app/components/Programmes/IBCP";
// import Cambridge from "@/app/components/Programmes/Cambridge";
// import CBSE from "@/app/components/Programmes/CBSE";
// import StudentSupportServices from "@/app/components/Programmes/StudentSupportServices";
// import Library from "@/app/components/Programmes/Library";

import { zipAsset } from "@/app/components/data";
import { contentPages, getPage } from "@/app/content/navigation";
import { infoPages } from "@/app/content/pages";
import { whatMakesUsDifferentPages } from "@/app/content/whatMakesUsDifferent";
import { schoolContact } from "@/app/content/contact";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

type RenderSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  image?: string;
  imageAlt?: string;
};

const schoolBusImage =
  "https://images.pexels.com/photos/28203486/pexels-photo-28203486/free-photo-of-school-bus-of-indian-schools-the-travel-soul-sandeep-kr-singh.jpeg";

const careerCounsellingImage =
  "https://images.pexels.com/photos/5306432/pexels-photo-5306432.jpeg";

const pageImages: Record<string, string> = {
  // Home
  "/home/brief-about-mgs": "/assets/hero-students-campus.jpg",
  "/home/why-mgs": zipAsset("global-desk"),

  // About Us
  "/about-us": "/assets/hero-students-campus.jpg",
  "/about-us/evolving-campus": "/assets/hero-students-campus.jpg",
  "/about-us/vision-mission": zipAsset("maharisi-ji"),
  "/about-us/leadership": zipAsset("girl-with-book"),
  "/about-us/faculty": zipAsset("stem-learning"),
  "/about-us/infrastructure": "/images/home/campus.jpg",
  "/about-us/awards-honours": zipAsset("champion"),
  "/about-us/testimonials": zipAsset("group-of-student"),

  // Programmes
  "/programmes": zipAsset("global-desk"),

  "/programmes/ib": zipAsset("stem-learning"),
  "/programmes/ib/pyp": zipAsset("story-nook-2"),
  "/programmes/ib/myp": zipAsset("group-of-student"),
  "/programmes/ib/dp": zipAsset("thinkers-haven"),
  "/programmes/ib/ibcp": zipAsset("innovation-forge"),

  "/programmes/cambridge": zipAsset("global-desk"),
  "/programmes/cbse": zipAsset("girl-with-book"),
  "/programmes/student-support-services": zipAsset("melody-makers"),
  "/programmes/library": zipAsset("story-nook"),

  // Legacy Programme paths
  "/programmes/primary-years-programme": zipAsset("story-nook-2"),
  "/programmes/middle-years-programme": zipAsset("group-of-student"),
  "/programmes/diploma-programme": zipAsset("thinkers-haven"),
  "/programmes/career-related-programme": zipAsset("innovation-forge"),
  "/programmes/ib-curriculum": zipAsset("stem-learning"),

  // Admissions
  "/admissions": "/assets/hero-students-campus.jpg",
  "/admissions/apply-now": zipAsset("main-image"),
  "/admissions/schedule-a-tour": "/assets/hero-students-campus.jpg",
  "/admissions/process": "/assets/hero-students-campus.jpg",
  "/admissions/fee-structure": zipAsset("girl-with-book"),
  "/admissions/scholarship": zipAsset("girl-with-book"),
  "/admissions/transport": schoolBusImage,
  "/admissions/faq": zipAsset("main-image"),

  // What Makes Us Different
  "/what-makes-us-different": zipAsset("global-desk"),

  // University & Career Counselling
  "/university-career-counselling": careerCounsellingImage,
  "/university-career-counselling/career-exploration":
    zipAsset("innovation-forge"),
  "/university-career-counselling/university-course-guidance":
    careerCounsellingImage,
  "/university-career-counselling/pathway-planning":
    zipAsset("global-desk"),
  "/university-career-counselling/application-support":
    careerCounsellingImage,
  "/university-career-counselling/entrance-tests-scholarships":
    careerCounsellingImage,
  "/university-career-counselling/guidance-sessions":
    careerCounsellingImage,

  // Events Gallery
  "/events-gallery": "/assets/webp/18-grand-finale.webp",
  "/events-gallery/programme-wise": zipAsset("choroegraphy-zone"),

  // Career
  "/career": zipAsset("stem-learning"),
  "/career/opportunities": zipAsset("global-desk"),
  "/career/work-life-at-mgs": zipAsset("stem-learning"),
};

const pageImageAlts: Record<string, string> = {
  // Home
  "/home/brief-about-mgs":
    "Students walking together across a school campus",
  "/home/why-mgs": "Students collaborating around a table",

  // About Us
  "/about-us":
    "Students walking together across a school campus",
  "/about-us/evolving-campus":
    "Students walking together across a school campus",
  "/about-us/faculty":
    "A teacher supporting students in a STEM classroom",
  "/about-us/awards-honours":
    "Students celebrating a school achievement",
  "/about-us/testimonials":
    "Students learning together",

  // Programmes
  "/programmes":
    "Students collaborating on an academic project",
  "/programmes/ib":
    "Students learning through an international curriculum",
  "/programmes/ib/pyp":
    "Young students learning together in a library",
  "/programmes/ib/myp":
    "Middle school students collaborating",
  "/programmes/ib/dp":
    "Senior students studying together",
  "/programmes/ib/ibcp":
    "Students working on a practical STEM project",
  "/programmes/cambridge":
    "Students collaborating on an academic project",
  "/programmes/cbse":
    "A student reading a book",
  "/programmes/student-support-services":
    "Students learning in a supportive environment",
  "/programmes/library":
    "Students reading and learning together",

  // Admissions
  "/admissions":
    "Students walking together across a school campus",
  "/admissions/apply-now":
    "A student holding a school book",
  "/admissions/schedule-a-tour":
    "Students walking together across a school campus",
  "/admissions/process":
    "Students walking together across a school campus",
  "/admissions/fee-structure":
    "A student reading a book",
  "/admissions/scholarship":
    "A student reading a book",
  "/admissions/transport":
    "School buses parked outside a school in India",
  "/admissions/faq":
    "Students walking together across a school campus",

  // What Makes Us Different
  "/what-makes-us-different":
    "Students collaborating around a table",

  // University & Career Counselling
  "/university-career-counselling":
    "A student meeting with a career counsellor",
  "/university-career-counselling/career-exploration":
    "Students working on a practical STEM project",
  "/university-career-counselling/university-course-guidance":
    "A student meeting with a career counsellor",
  "/university-career-counselling/pathway-planning":
    "Students discussing academic opportunities",
  "/university-career-counselling/application-support":
    "A student meeting with a career counsellor",
  "/university-career-counselling/entrance-tests-scholarships":
    "A student meeting with a career counsellor",
  "/university-career-counselling/guidance-sessions":
    "A student meeting with a career counsellor",

  // Events Gallery
  "/events-gallery":
    "Students taking part in a school celebration",
  "/events-gallery/programme-wise":
    "Students performing together at school",

  // Career
  "/career":
    "A teacher supporting students in a STEM classroom",
  "/career/opportunities":
    "Students collaborating around a table",
  "/career/work-life-at-mgs":
    "A teacher supporting students in a STEM classroom",
};

/** Derive a pages.ts key from a navigation page's path or legacy paths. */
function getInfoPageKey(
  pagePath: string,
  legacyPaths?: string[]
): string | undefined {
  const lastSegment = pagePath.split("/").filter(Boolean).at(-1);

  if (lastSegment && infoPages[lastSegment]) {
    return lastSegment;
  }

  for (const legacyPath of legacyPaths ?? []) {
    const legacySegment = legacyPath.split("/").filter(Boolean).at(-1);

    if (legacySegment && infoPages[legacySegment]) {
      return legacySegment;
    }
  }

  return undefined;
}

export function generateStaticParams() {
  return contentPages
    .flatMap((page) => [page.path, ...(page.legacyPaths ?? [])])
    .map((path) => ({
      slug: path.slice(1).split("/"),
    }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;

  if (!slug || !Array.isArray(slug)) {
    return {};
  }

  const page = getPage(`/${slug.join("/")}`);

  return page
    ? {
        title: `${page.title} | Maharishi Global School`,
      }
    : {};
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;

  if (!slug || !Array.isArray(slug)) {
    notFound();
  }

  const path = `/${slug.join("/")}`;

  // =====================================================
  // DEDICATED FEATURE PAGES
  // =====================================================

  if (path === "/what-makes-us-different/the-arts") {
    return <WhatMakesUsDifferentPage variant="arts" />;
  }

  const featurePage = whatMakesUsDifferentPages.find(
    (candidate) => candidate.path === path
  );

  if (featurePage) {
    return <WhatMakesUsDifferentPage page={featurePage} />;
  }

  // =====================================================
  // GET PAGE DATA
  // =====================================================

  const page = getPage(path);

  if (!page) {
    notFound();
  }

  const heroImage = pageImages[page.path] ?? zipAsset("main-image");

  // Prefer navigation.ts sections; fall back to pages.ts content.
  const hasNavigationSections = Boolean(
    page.sections && page.sections.length > 0
  );

  const infoKey = getInfoPageKey(page.path, page.legacyPaths);
  const infoPage = infoKey ? infoPages[infoKey] : undefined;

  // Normalize content sources into one renderable section shape.
  const sections: RenderSection[] = hasNavigationSections
    ? (page.sections ?? []).map((section) => ({
        heading: section.heading,
        paragraphs: section.paragraphs,
        bullets: section.bullets,
        image: section.image,
        imageAlt: section.imageAlt,
      }))
    : infoPage
      ? infoPage.sections.map((section) => ({
          heading: section.heading,
          paragraphs: section.body,
        }))
      : [];

  const eyebrow = infoPage?.eyebrow ?? "Maharishi Global School";

  // =====================================================
  // DEDICATED ABOUT US PAGES
  // =====================================================

  // if (path === "/about-us/evolving-campus") {
  //   return <EvolvingCampus sections={sections} />;
  // }

  // if (path === "/about-us/vision-mission") {
  //   return <VisionMission sections={sections} />;
  // }

  if (path === "/about-us/leadership") {
    return <Leadership sections={sections} />;
  }

  // if (path === "/about-us/faculty") {
  //   return <Faculty sections={sections} />;
  // }

  // if (path === "/about-us/infrastructure") {
  //   return <Infrastructure sections={sections} />;
  // }

  // if (path === "/about-us/awards-honours") {
  //   return <AwardsHonours sections={sections} />;
  // }

  // if (path === "/about-us/testimonials") {
  //   return <Testimonials sections={sections} />;
  // }

  // =====================================================
  // DEDICATED PROGRAMMES PAGES
  // =====================================================

  // Main IB Curriculum
  // if (path === "/programmes/ib") {
  //   return <IBCurriculum sections={sections} />;
  // }

  // IB Primary Years Programme
  // if (path === "/programmes/ib/pyp") {
  //   return <PYP sections={sections} />;
  // }

  // IB Middle Years Programme
  // if (path === "/programmes/ib/myp") {
  //   return <MYP sections={sections} />;
  // }

  // IB Diploma Programme
  // if (path === "/programmes/ib/dp") {
  //   return <DP sections={sections} />;
  // }

  // IB Career-related Programme
  // if (path === "/programmes/ib/ibcp") {
  //   return <IBCP sections={sections} />;
  // }

  // Cambridge
  // if (path === "/programmes/cambridge") {
  //   return <Cambridge sections={sections} />;
  // }

  // CBSE
  // if (path === "/programmes/cbse") {
  //   return <CBSE sections={sections} />;
  // }

  // Student Support Services
  // if (path === "/programmes/student-support-services") {
  //   return <StudentSupportServices sections={sections} />;
  // }

  // Library
  // if (path === "/programmes/library") {
  //   return <Library sections={sections} />;
  // }

  // =====================================================
  // DEDICATED HOME PAGE: BRIEF ABOUT MGS
  // =====================================================

  // if (path === "/home/brief-about-mgs") {
  //   return (
  //     <main className="min-h-screen">
  //       <section className="overflow-hidden bg-[#fffaf0] px-5 py-10 sm:px-8 md:px-10 md:py-14">
  //         <div className="mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-2">
  //           <div>
  //             <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#b38a49]">
  //               {eyebrow}
  //             </p>

  //             <h1 className="font-serif text-4xl font-medium leading-tight text-[#730404] md:text-6xl">
  //               {page.title}
  //             </h1>

  //             <div className="mt-5 h-1 w-16 rounded-full bg-[#c59139]" />

  //             {infoPage?.intro && (
  //               <p className="mt-5 max-w-xl leading-8 text-slate-600">
  //                 {infoPage.intro}
  //               </p>
  //             )}
  //           </div>

  //           <figure className="overflow-hidden rounded-3xl shadow-xl">
  //             <img
  //               src={heroImage}
  //               alt={
  //                 pageImageAlts[page.path] ??
  //                 `${page.title} at Maharishi Global School`
  //               }
  //               className="aspect-[16/10] w-full object-cover"
  //               loading="eager"
  //             />
  //           </figure>
  //         </div>
  //       </section>

  //       <BriefAboutMGS sections={sections} />
  //     </main>
  //   );
  // }

  // =====================================================
  // DEDICATED HOME PAGE: LOCATION MAP
  // =====================================================

  // if (path === "/home/location-map") {
  //   return (
  //     <LocationMap
  //       sections={sections}
  //       address={schoolContact.addressLines.join(" ")}
  //       googleMapsUrl={schoolContact.googleMapsUrl}
  //       googleMapsEmbed={schoolContact.googleMapsEmbed}
  //     />
  //   );
  // }

  // =====================================================
  // DEDICATED HOME PAGE: WHY MGS
  // =====================================================

  // if (path === "/home/why-mgs") {
  //   return <WhyMGS sections={sections} />;
  // }

  // =====================================================
  // DEFAULT PAGE UI FOR ALL OTHER CONTENT PAGES
  // =====================================================

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fffaf0] text-[#072338]">
      {/* <Navbar /> */}

      {/* Consistent page hero */}
      <section className="overflow-hidden bg-[radial-gradient(circle_at_82%_12%,rgba(197,145,57,0.18),transparent_30%),radial-gradient(circle_at_12%_32%,rgba(0,168,204,0.12),transparent_32%),linear-gradient(145deg,#fffaf0_0%,#e5f5f1_58%,#f4fbfc_100%)] px-5 pb-9 pt-9 sm:px-8 sm:pb-12 sm:pt-12 md:px-10 md:pb-14 md:pt-14 lg:pb-16 lg:pt-16">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#b38a49] sm:text-xs">
              {eyebrow}
            </p>

            <h1 className="max-w-[760px] font-serif text-[clamp(2.35rem,5.8vw,5rem)] font-medium leading-[1.04] text-[#730404]">
              {page.title}
            </h1>

            <div className="mt-5 h-[3px] w-14 rounded-full bg-[#c59139]" />

            {infoPage?.intro && (
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#52616b] sm:text-base sm:leading-8">
                {infoPage.intro}
              </p>
            )}
          </div>

          <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-[#072338] shadow-[0_18px_48px_rgba(7,35,56,0.14)] sm:rounded-3xl">
            <img
              src={heroImage}
              alt={
                pageImageAlts[page.path] ??
                `${page.title} at Maharishi Global School`
              }
              className="aspect-[16/10] w-full object-cover sm:aspect-[1.45] lg:aspect-[1.35]"
              loading="eager"
            />
          </figure>
        </div>
      </section>

      {/* Compact numbered content with optional section images */}
      <section className="bg-white px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1280px]">
          {sections.length === 0 ? (
            <p className="py-8 text-base leading-7 text-[#52616b]">
              Content for this page is coming soon.
            </p>
          ) : (
            <>
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#b38a49] sm:text-xs">
                Learning in Context
              </p>

              <div className="divide-y divide-[#e7e3dc] border-y border-[#e7e3dc]">
                {sections.map((section, index) => {
                  const hasImage = Boolean(section.image);
                  const hasHeading = Boolean(section.heading);

                  return (
                    <article
                      key={`${section.heading ?? "section"}-${index}`}
                      className={`grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-3 py-5 sm:items-center sm:gap-x-6 sm:py-6 lg:gap-x-8 lg:py-7 ${
                        hasImage
                          ? "sm:grid-cols-[3rem_9rem_minmax(0,0.85fr)_minmax(0,1.2fr)]"
                          : "sm:grid-cols-[3rem_minmax(0,0.85fr)_minmax(0,1.2fr)]"
                      }`}
                    >
                      {/* Number */}
                      <span className="col-start-1 row-start-1 font-serif text-2xl font-normal text-[#b38a49] sm:text-3xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Heading */}
                      {hasHeading ? (
                        <h2
                          className={`col-start-2 row-start-1 min-w-0 font-serif text-xl font-normal leading-snug text-[#730404] sm:text-[21px] lg:text-2xl ${
                            hasImage
                              ? "sm:col-start-3"
                              : "sm:col-start-2"
                          }`}
                        >
                          {section.heading}
                        </h2>
                      ) : (
                        <div className="col-start-2 row-start-1 sm:hidden" />
                      )}

                      {/* Optional section image */}
                      {section.image && (
                        <figure className="col-start-2 row-start-2 w-full max-w-[420px] overflow-hidden rounded-xl bg-[#f5f4f0] shadow-[0_5px_18px_rgba(7,35,56,0.08)] sm:col-start-2 sm:row-start-1 sm:max-w-none">
                          <img
                            src={section.image}
                            alt={
                              section.imageAlt ??
                              section.heading ??
                              page.title
                            }
                            className="aspect-[16/9] w-full object-cover transition-transform duration-500 hover:scale-[1.03] sm:aspect-[4/3]"
                            loading="lazy"
                          />
                        </figure>
                      )}

                      {/* Description and bullets */}
                      <div
                        className={`col-start-2 min-w-0 space-y-3 ${
                          hasImage
                            ? "row-start-3 sm:col-start-4 sm:row-start-1"
                            : hasHeading
                              ? "row-start-2 sm:col-start-3 sm:row-start-1"
                              : "row-start-2 sm:col-start-2 sm:row-start-1"
                        }`}
                      >
                        {section.paragraphs?.map(
                          (paragraph, paragraphIndex) => (
                            <p
                              key={paragraphIndex}
                              className="whitespace-pre-line text-sm font-normal leading-7 text-[#52616b] sm:text-[15px] lg:text-base"
                            >
                              {paragraph}
                            </p>
                          )
                        )}

                        {section.bullets && (
                          <ul className="grid list-disc gap-2 pl-5 text-sm leading-7 text-[#52616b] marker:text-[#b38a49] sm:text-base">
                            {section.bullets.map((bullet, bulletIndex) => (
                              <li key={`${index}-${bulletIndex}`}>
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* <Footer /> */}
    </main>
  );
}

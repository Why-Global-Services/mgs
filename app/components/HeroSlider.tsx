// "use client";

// import { useGSAPScope, gsap } from "@/lib/motion";
// import { homepageImages } from "@/lib/images";

// export function HeroSlider() {
//   const containerRef = useGSAPScope<HTMLElement>((ctx, isReduced) => {
//     if (isReduced) return;

//     const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

//     // 1. Hero Image: Clip-path + scale reveal (scale 1.05 -> 1)
//     tl.fromTo(
//       ".hero-bg-wrapper",
//       {
//         clipPath: "inset(2% 0% 2% 0%)",
//         scale: 1.03,
//         opacity: 0.85,
//       },
//       {
//         clipPath: "inset(0% 0% 0% 0%)",
//         scale: 1,
//         opacity: 1,
//         duration: 0.8,
//         ease: "power2.inOut",
//       }
//     );

//     // 2. Exact Order of Text Reveals:
//     // (1) Eyebrow
//     tl.fromTo(
//       ".hero-eyebrow",
//       { opacity: 0, y: 14 },
//       { opacity: 1, y: 0, duration: 0.45 },
//       "-=0.5"
//     );

//     // (2) Main Heading: Line-by-line mask reveal
//     tl.fromTo(
//       ".hero-heading .line-mask-inner",
//       { yPercent: 110, opacity: 0 },
//       { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.1 },
//       "-=0.3"
//     );

//     // Gold underline under 'Here'
//     tl.fromTo(
//       ".hero-heading-underline",
//       { scaleX: 0, transformOrigin: "left center" },
//       { scaleX: 1, duration: 0.4, ease: "power2.out" },
//       "-=0.2"
//     );

//     // (3) Subtitle
//     tl.fromTo(
//       ".hero-subtitle",
//       { opacity: 0, y: 14 },
//       { opacity: 1, y: 0, duration: 0.4 },
//       "-=0.2"
//     );

//     // (4) Apply Now button
//     tl.fromTo(
//       ".hero-btn-apply",
//       { opacity: 0, y: 12 },
//       { opacity: 1, y: 0, duration: 0.35 },
//       "-=0.15"
//     );

//     // (5) Explore Our School button
//     tl.fromTo(
//       ".hero-btn-explore",
//       { opacity: 0, y: 12 },
//       { opacity: 1, y: 0, duration: 0.35 },
//       "-=0.25"
//     );

//     // (6) Right-Side Editorial Quote Card
//     tl.fromTo(
//       ".hero-quote-card",
//       { opacity: 0, y: 14 },
//       { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
//       "-=0.2"
//     );

//     // Hero Scroll: subtle parallax on image and text
//     gsap.to(".hero-bg-img", {
//       yPercent: 10,
//       ease: "none",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top top",
//         end: "bottom top",
//         scrub: true,
//       },
//     });

//     gsap.to(".hero-content-col", {
//       yPercent: -4,
//       ease: "none",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top top",
//         end: "bottom top",
//         scrub: true,
//       },
//     });
//   }, []);

//   return (
//     <section
//       ref={containerRef}
//       className="relative flex min-h-[580px] w-full items-center overflow-hidden bg-[#fafaf9] sm:min-h-[640px] lg:min-h-[740px] xl:min-h-[820px]"
//     >
//       {/* FULL-WIDTH HERO IMAGE BACKGROUND (NO SPLIT CONTAINER) */}
//       <div className="hero-bg-wrapper pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
//         <img
//           src={homepageImages.hero.src}
//           alt={homepageImages.hero.alt}
//           className="hero-bg-img h-full w-full object-cover object-[52%_top] sm:object-[50%_top] lg:object-[48%_top]"
//           loading="eager"
//         />

//         {/* Localized Crisp Gradient Overlay behind Text for High Contrast & Zero Guruji Obstruction */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-white via-white/80 to-transparent sm:w-[50%] lg:w-[38%] xl:w-[34%]"
//         />
//       </div>

//       {/* TEXT & HERO CONTENT OVERLAY ON THE LEFT SIDE */}
     
// <div className="relative z-20 mx-auto w-full max-w-[1400px] px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-18 lg:px-12 lg:pt-60 lg:pb-24">        <div className="hero-content-col max-w-[320px] xs:max-w-[380px] sm:max-w-[480px] lg:max-w-[580px]">
//           {/* 1. Top Motto Eyebrow */}
//           <div>
//             <p className="hero-eyebrow text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#072338] sm:text-[12px] sm:tracking-[0.18em] md:text-[13px]">
//               Knowledge is Structured in Consciousness
//             </p>
//           </div>

//           {/* 2. Main Headline: Line-By-Line Text Mask Reveal */}
//           <h1 className="hero-heading mt-3 font-serif text-[30px] font-bold leading-[1.1] text-[#072338] xs:text-[34px] sm:mt-4 sm:text-[44px] md:text-[52px] lg:text-[60px] xl:text-[66px]">
//             <span className="line-mask block">
//               <span className="line-mask-inner block">A Brighter</span>
//             </span>
//             <span className="line-mask block">
//               <span className="line-mask-inner block">Tomorrow Begins</span>
//             </span>
//             <span className="line-mask block">
//               <span className="line-mask-inner block">
//                 <span className="relative inline-block">
//                   Here
//                   <span className="hero-heading-underline absolute -bottom-1 left-0 h-[2.5px] w-12 bg-[#c59139] sm:h-[3px] sm:w-14" />
//                 </span>
//               </span>
//             </span>
//           </h1>

//           {/* 3. Subtitle */}
//           <p className="hero-subtitle mt-4 max-w-[480px] text-[13px] font-medium leading-relaxed text-[#2d4756] sm:mt-5 sm:text-[16px] md:text-[18px]">
//             A Future Ready IB &amp; Cambridge School at PMR Campus
//           </p>

//           {/* 4. CTAs: side by side, same width & height */}
//           <div className="hero-buttons mt-6 grid w-full max-w-[440px] grid-cols-2 gap-3 sm:mt-8 sm:gap-4">
//             <a
//               href="#admissions"
//               className="hero-btn-apply btn-editorial group inline-flex h-full min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#730404] bg-[#730404] px-3 py-3 text-center text-[11px] font-bold uppercase leading-tight tracking-wider text-white shadow-md hover:border-[#051d2d] hover:bg-[#051d2d] sm:px-6 sm:text-[13px]"
//             >
//               <span>Apply Now</span>
//               <span className="btn-arrow font-sans">→</span>
//             </a>
//             <a
//               href="#discover"
//               className="hero-btn-explore btn-editorial group inline-flex h-full min-h-[48px] w-[280px] items-center justify-center gap-2 rounded-full border-2 border-[#072338] bg-white px-3 py-3 text-center text-[11px] font-bold uppercase leading-tight tracking-wider text-[#072338] shadow-xs hover:bg-[#072338] hover:text-white sm:px-6 sm:text-[13px]"
//             >
//               <span>Explore Our School</span>
//               <span className="btn-arrow font-sans">→</span>
//             </a>
//           </div>
//         </div>

//         {/* 5. RIGHT-SIDE BANNER CARD - Fully Visible, Responsive, Unclipped */}
//         <div className="hero-quote-card pointer-events-auto z-20 mt-6 w-auto min-w-[200px] max-w-[240px] rounded-lg border border-white/10 bg-[#072338]/95 p-4 text-white shadow-2xl sm:absolute sm:bottom-8 sm:right-6 sm:mt-0 sm:p-5 lg:bottom-12 lg:right-8 lg:p-6 xl:right-12">
//           <p className="font-serif text-[17px] font-normal leading-[1.28] tracking-normal text-[#f8fafc] sm:text-[19px] lg:text-[22px]">
//             Curiosity<br />
//             Creates<br />
//             a Brighter World
//           </p>
//           <div className="mt-3 h-[2px] w-8 bg-[#9a1827] sm:mt-3.5 sm:h-[2.5px] sm:w-10" />
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useEffect, useRef, useState } from "react";

export function HeroSlider() {
  const [showText, setShowText] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowText(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
    >
      {/* Hero Background Image */}
      <img
        src="/images/hero/school_banner.png"
        alt="Maharishi Global School"
        className="block h-auto w-full object-cover"
        loading="eager"
      />

      {/* School Logo - Arch Position */}
      <div
        className={`
          pointer-events-none absolute z-20
          left-1/2 top-[2%]
          -translate-x-1/2
          transition-all duration-1000 ease-out
          motion-reduce:transition-none
          ${
            showText
              ? "translate-y-0 opacity-100 scale-100"
              : "-translate-y-3 opacity-0 scale-90"
          }
        `}
      >
        {/* <img
          src="/images/mgs-logo.png"
          alt="Maharishi Global School Logo"
          className="
            h-auto w-10
            min-[375px]:w-12
            min-[425px]:w-14
            min-[768px]:w-20
            min-[1024px]:w-24
            min-[1440px]:w-28
            object-contain
          "
        /> */}
      </div>

   
      <div
        className={`
          pointer-events-none absolute z-10
          right-[5%] top-[28%]
          min-[375px]:right-[6%] min-[375px]:top-[28%]
          min-[768px]:right-[8%] min-[768px]:top-[30%]
          min-[1024px]:right-[9%] min-[1024px]:top-[30%]
          min-[1440px]:right-[2%] min-[1440px]:top-[40%]
        `}
      >
        {/* MGS */}
        <p
          className={`
            origin-right text-right
            font-serif font-bold leading-none
            text-mgs-navy
            drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]
            text-[10px] tracking-[0.08em]
            min-[375px]:text-xs
            min-[425px]:text-sm
            min-[768px]:text-2xl
            min-[1024px]:text-3xl
            min-[1440px]:text-[40px]
            transition-all duration-1000
            ease-[cubic-bezier(0.22,1,0.36,1)]
            motion-reduce:transition-none
            ${
              showText
                ? "translate-y-0 scale-100 opacity-100 blur-0"
                : "-translate-y-3 scale-90 opacity-0 blur-sm"
            }
          `}
        >
          MGS
        </p>

        {/* Gold Underline */}
        <div
          className={`
            ml-auto mt-1 h-[2px] w-7
            rounded-full bg-mgs-gold
            min-[768px]:mt-2 min-[768px]:w-10
            min-[1024px]:w-12
            min-[1440px]:w-[55px]
            transition-transform duration-700 delay-200
            ease-out motion-reduce:transition-none
            ${showText ? "scale-x-100" : "scale-x-0"}
          `}
        />

        {/* PMR Campus */}
        <p
          className={`
            mt-1 text-right
            font-sans font-extrabold uppercase
            leading-tight text-mgs-crimson
            drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]
            text-[6px] tracking-[0.1em]
            min-[375px]:text-[7px]
            min-[425px]:text-[8px]
            min-[768px]:text-[11px] min-[768px]:tracking-[0.16em]
            min-[1024px]:text-sm min-[1024px]:tracking-[0.2em]
            min-[1440px]:text-base
            transition-all duration-1000 delay-300
            ease-[cubic-bezier(0.22,1,0.36,1)]
            motion-reduce:transition-none
            ${
              showText
                ? "translate-x-0 translate-y-0 opacity-100 blur-0"
                : "translate-x-3 translate-y-2 opacity-0 blur-sm"
            }
          `}
        >
          PMR CAMPUS
        </p>
      </div>
    </section>
  );
}

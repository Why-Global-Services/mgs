
"use client";

import { useRef } from "react";
import { useGSAPScope, gsap } from "@/lib/motion";

export function LifeAtSchool() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startTranslate: 0,
  });

  // Restart automatic scrolling from the current drag position
  const startAutoScroll = () => {
    const track = trackRef.current;
    const container = containerRef.current;

    if (!track || !container) return;

    const maxScroll = Math.max(
      0,
      track.scrollWidth - container.clientWidth
    );

    if (maxScroll <= 0) return;

    const currentX = Number(gsap.getProperty(track, "x"));
    const safeX = Math.max(-maxScroll, Math.min(0, currentX));

    tweenRef.current?.kill();

    gsap.set(track, { x: safeX });

    const distance = Math.abs(-maxScroll - safeX);
    const duration = Math.max(1, distance / 42);

    tweenRef.current = gsap.to(track, {
      x: -maxScroll,
      duration,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const track = trackRef.current;

    if (!track) return;

    tweenRef.current?.kill();

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startTranslate: Number(gsap.getProperty(track, "x")),
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const track = trackRef.current;
    const container = containerRef.current;

    if (!track || !container || !dragRef.current.active) return;

    const maxScroll = Math.max(
      0,
      track.scrollWidth - container.clientWidth
    );

    const movement = event.clientX - dragRef.current.startX;

    const nextX = Math.max(
      -maxScroll,
      Math.min(
        0,
        dragRef.current.startTranslate + movement
      )
    );

    gsap.set(track, { x: nextX });
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!dragRef.current.active) return;

    dragRef.current.active = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    startAutoScroll();
  };

  const sectionRef = useGSAPScope<HTMLElement>((ctx, isReduced) => {
    const headTl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        once: true,
      },
      defaults: { ease: "power3.out" },
    });

    headTl.fromTo(
      ".life-heading .line-mask-inner",
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.8 }
    );

    headTl.fromTo(
      ".life-copy",
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6 },
      "-=0.4"
    );

    headTl.fromTo(
      ".life-cta",
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5 },
      "-=0.3"
    );

    if (isReduced) return;

    const timer = setTimeout(startAutoScroll, 100);

    let resizeTimer: ReturnType<typeof setTimeout>;

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!dragRef.current.active) {
          startAutoScroll();
        }
      }, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      tweenRef.current?.kill();
    };
  }, []);

  // Brochure activities: 01–16
  const cards = [
    { number: "01", title: "Learning Spaces", image: "/images/home/life-activities/activity-01.png" },
    { number: "02", title: "TechSpark Studio", image: "/images/home/life-activities/activity-02.png" },
    { number: "03", title: "Reading Realm", image: "/images/home/life-activities/activity-03.png" },
    { number: "04", title: "Story Nook", image: "/images/home/life-activities/activity-04.png" },
    { number: "05", title: "Language Hub", image: "/images/home/life-activities/activity-05.png" },
    { number: "06", title: "Reader's Stage", image: "/images/home/life-activities/activity-06.png" },
    { number: "07", title: "Maker's Den", image: "/images/home/life-activities/activity-07.png" },
    { number: "08", title: "Design Hive", image: "/images/home/life-activities/activity-08.png" },
    { number: "09", title: "Innovation Forge", image: "/images/home/life-activities/activity-09.png" },
    { number: "10", title: "Voices of Change", image: "/images/home/life-activities/activity-10.png" },
    { number: "11", title: "Global Desk", image: "/images/home/life-activities/activity-11.png" },
    { number: "12", title: "Startup Studio", image: "/images/home/life-activities/activity-12.png" },
    { number: "13", title: "The Sketch Spot", image: "/images/home/life-activities/activity-13.png" },
    { number: "14", title: "Melody Makers", image: "/images/home/life-activities/activity-14.png" },
    { number: "15", title: "Choreography Zone", image: "/images/home/life-activities/activity-15.png" },
    { number: "16", title: "Champion's Court", image: "/images/home/life-activities/activity-16.png" },
  ];

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
      id="life-at-mgs"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-14">

          {/* LEFT COLUMN */}
          <div className="max-w-[360px]">
            <h2 className="life-heading font-serif text-[34px] font-bold text-[#072338] sm:text-[42px] lg:text-[46px]">
              <span className="line-mask">
                <span className="line-mask-inner">Life at MGS</span>
              </span>
            </h2>

            <div className="my-4 h-[2px] w-12 bg-[#9a1827]" />

            <p className="life-copy text-[15px] leading-[1.7] text-[#2d4756] sm:text-[16px]">
              A vibrant campus life with endless opportunities to explore,
              create and grow.
            </p>

            <div className="life-cta mt-7">
              <a
                href="/events-and-gallery"
                className="btn-editorial group inline-flex items-center gap-2 rounded-sm border border-[#9a1827] bg-white px-5 py-2.5 text-[12px] font-bold uppercase tracking-wider text-[#072338] transition-all duration-200 hover:bg-[#9a1827] hover:text-white"
              >
                <span>Events &amp; Gallery</span>
                <span className="btn-arrow font-sans transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: DRAGGABLE 16 ACTIVITY IMAGES */}
          <div
            ref={containerRef}
            className="life-slider-container relative w-full overflow-hidden"
          >
            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="flex w-full cursor-grab select-none gap-4 touch-pan-y active:cursor-grabbing sm:gap-5 lg:gap-6 will-change-transform"
            >
              {cards.map((card) => (
                <article
                  key={card.number}
                  className="life-card group relative flex w-[260px] shrink-0 flex-col sm:w-[280px] lg:w-[calc((100%-48px)/3)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#f4f0e8] shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                    <img
                      src={card.image}
                      alt={`${card.title} - Maharishi Global School students`}
                      draggable={false}
                      className="life-card-img pointer-events-none h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <h3 className="mt-4 min-h-10 text-center text-[13px] font-bold uppercase tracking-wider text-[#072338] transition-colors duration-200 group-hover:text-[#c59139] sm:text-[14px]">
                    {card.title}
                  </h3>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

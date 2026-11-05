
"use client";

import { useEffect, useRef } from "react";
import type { PointerEvent, TouchEvent } from "react";
import { createCardFlow, useGSAPScope, gsap } from "../lib/motion";
import { homepageImages } from "../lib/images";

const cursorImages = [
  "/scratch/trail-01-stem.webp",
  "/scratch/trail-02-sports.webp",
  "/scratch/trail-03-music.webp",
  "/scratch/trail-04-creative-design.webp",
  "/scratch/trail-05-classroom.webp",
  "/scratch/trail-06-teamwork.webp",
  "/scratch/trail-07-celebration.webp",
  "/scratch/trail-08-innovation.webp",
  "/scratch/trail-09-reading.webp",
  "/scratch/trail-10-leadership.jpg",
];

const TRAIL_COUNT = 6;

const DESKTOP_MOVE_GAP = 145;
const TABLET_MOVE_GAP = 115;
const MOBILE_MOVE_GAP = 40;

const MOUSE_IDLE_DELAY = 180;
const MOBILE_HIDE_DELAY = 900;

const features = [
  { title: "Global\nCurriculum" },
  { title: "Holistic\nLearning" },
  { title: "Future-Ready\nSkills" },
  { title: "Lifelong\nValues" },
];

export function FourFeatureStrip() {
  const layerRef = useRef<HTMLDivElement>(null);
  const trailImageRefs = useRef<(HTMLImageElement | null)[]>([]);

  const imageIndex = useRef(0);
  const trailIndex = useRef(0);
  const lastPosition = useRef<{ x: number; y: number } | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const containerRef = useGSAPScope<HTMLElement>((ctx, isReduced) => {
    if (isReduced) return;

    createCardFlow({
      root: containerRef.current,
      cardSelector: ".dark-feature-item",
      motions: [
        { x: -70, y: 52, rotation: -4.8, scale: 0.9, zIndex: 4 },
        { x: -24, y: -42, rotation: 3.4, scale: 0.94, zIndex: 2 },
        { x: 30, y: 38, rotation: -3.7, scale: 0.93, zIndex: 3 },
        { x: 70, y: -32, rotation: 4.6, scale: 0.9, zIndex: 1 },
      ],
      start: "top 92%",
      end: "top 34%",
      stagger: 0.15,
      isReduced,
    });

    gsap.fromTo(
      ".dark-feature-underline",
      { scaleX: 0, transformOrigin: "center center" },
      {
        scaleX: 1,
        duration: 0.65,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    gsap.to(".dark-feature-bg", {
      yPercent: 5,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  // Preload all images and clean up.
  useEffect(() => {
    const preloadedImages: HTMLImageElement[] = [];

    cursorImages.forEach((src) => {
      const image = new window.Image();
      image.src = src;
      preloadedImages.push(image);
    });

    return () => {
      if (idleTimer.current) {
        clearTimeout(idleTimer.current);
      }

      trailImageRefs.current.forEach((image) => {
        if (image) {
          gsap.killTweensOf(image);
          image.removeAttribute("src");
        }
      });

      preloadedImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

  // Responsive image dimensions.
  function getImageDimensions() {
    const width = window.innerWidth;

    if (width < 640) {
      return {
        imageWidth: 145,
        imageHeight: 110,
      };
    }

    if (width < 1024) {
      return {
        imageWidth: 190,
        imageHeight: 140,
      };
    }

    return {
      imageWidth: 260,
      imageHeight: 190,
    };
  }

  // Hide all trail images.
  function hideTrailImages() {
    trailImageRefs.current.forEach((image, index) => {
      if (!image) return;

      gsap.killTweensOf(image);

      gsap.to(image, {
        opacity: 0,
        scale: 0.88,
        duration: 0.25,
        delay: index * 0.015,
        ease: "power2.inOut",
      });
    });
  }

  // Keep only the latest image when desktop movement stops.
  function keepOnlyLatestImage() {
    const latestIndex =
      (trailIndex.current - 1 + TRAIL_COUNT) % TRAIL_COUNT;

    trailImageRefs.current.forEach((image, index) => {
      if (!image || index === latestIndex) return;

      gsap.killTweensOf(image);

      gsap.to(image, {
        opacity: 0,
        scale: 0.88,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  }

  // Show the next image at the current mouse/touch position.
  function showTrailImage(x: number, y: number) {
    const layer = layerRef.current;
    if (!layer) return;

    const { imageWidth, imageHeight } = getImageDimensions();

    const image = trailImageRefs.current[trailIndex.current];
    if (!image) return;

    trailIndex.current = (trailIndex.current + 1) % TRAIL_COUNT;

    const src = cursorImages[imageIndex.current % cursorImages.length];
    imageIndex.current += 1;

    // Keep images inside the section.
    const minX = Math.min(imageWidth / 2 + 10, layer.clientWidth / 2);
    const maxX = Math.max(
      minX,
      layer.clientWidth - imageWidth / 2 - 10
    );

    const minY = Math.min(imageHeight / 2 + 10, layer.clientHeight / 2);
    const maxY = Math.max(
      minY,
      layer.clientHeight - imageHeight / 2 - 10
    );

    const safeX = gsap.utils.clamp(minX, maxX, x);
    const safeY = gsap.utils.clamp(minY, maxY, y);

    gsap.killTweensOf(image);

    image.src = src;
    image.style.width = `${imageWidth}px`;
    image.style.height = `${imageHeight}px`;

    gsap.set(image, {
      x: safeX,
      y: safeY,
      xPercent: -50,
      yPercent: -50,
      rotation: gsap.utils.random(-5, 5),
      scale: 0.88,
      opacity: 0,
      zIndex: imageIndex.current,
    });

    gsap.to(image, {
      opacity: 1,
      scale: 1,
      duration: 0.35,
      ease: "power3.out",
    });
  }

  // Schedule desktop idle effect.
  function scheduleIdleEffect(isTouch: boolean) {
    if (idleTimer.current) {
      clearTimeout(idleTimer.current);
    }

    idleTimer.current = setTimeout(() => {
      if (isTouch) {
        hideTrailImages();
      } else {
        keepOnlyLatestImage();
      }

      idleTimer.current = null;
    }, isTouch ? MOBILE_HIDE_DELAY : MOUSE_IDLE_DELAY);
  }

  function handleTrailPosition(
    clientX: number,
    clientY: number,
    isTouch = false
  ) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const section = containerRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const previous = lastPosition.current;
    const viewportWidth = window.innerWidth;

    const minimumGap = isTouch
      ? MOBILE_MOVE_GAP
      : viewportWidth < 1024
        ? TABLET_MOVE_GAP
        : DESKTOP_MOVE_GAP;

    if (
      !previous ||
      Math.hypot(previous.x - x, previous.y - y) >= minimumGap
    ) {
      lastPosition.current = { x, y };
      showTrailImage(x, y);
    }

    if (!isTouch) {
      scheduleIdleEffect(false);
    }
  }

  // Desktop and laptop mouse interaction.
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;

    handleTrailPosition(event.clientX, event.clientY);
  }

  // Desktop mouse leave.
  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;

    if (idleTimer.current) {
      clearTimeout(idleTimer.current);
      idleTimer.current = null;
    }

    hideTrailImages();
    lastPosition.current = null;
  }

  // Mobile: show the first image immediately on touch.
  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    const touch = event.touches[0];
    if (!touch) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (idleTimer.current) {
      clearTimeout(idleTimer.current);
      idleTimer.current = null;
    }

    lastPosition.current = null;
    handleTrailPosition(touch.clientX, touch.clientY, true);
  }

  // Mobile: create image trail while finger moves.
  function handleTouchMove(event: TouchEvent<HTMLElement>) {
    const touch = event.touches[0];
    if (!touch) return;

    handleTrailPosition(touch.clientX, touch.clientY, true);
  }

  // Mobile: hide all images immediately after finger release.
  function handleTouchEnd() {
    if (idleTimer.current) {
      clearTimeout(idleTimer.current);
      idleTimer.current = null;
    }

    hideTrailImages();
    lastPosition.current = null;
  }

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      className="
        relative isolate overflow-hidden
        bg-[#071c2a]
        py-20 sm:py-28 lg:py-32
        [touch-action:pan-y]
      "
    >
      {/* Campus background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={homepageImages.campusDark.src}
          alt={homepageImages.campusDark.alt}
          className="
            dark-feature-bg
            h-[110%] w-full
            object-cover object-center
            opacity-30
            will-change-transform
          "
          loading="lazy"
        />

        <div className="absolute inset-0 bg-[#071c2a]/85" />
      </div>

      {/* Floating image trail */}
      <div
        ref={layerRef}
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-30
          overflow-hidden
        "
      >
        {Array.from({ length: TRAIL_COUNT }).map((_, index) => (
          <img
            key={index}
            ref={(element) => {
              trailImageRefs.current[index] = element;
            }}
            alt=""
            draggable={false}
            className="
              absolute left-0 top-0
              rounded-xl
              border border-white/70
              object-cover
              opacity-0
              shadow-[0_20px_55px_rgba(0,0,0,0.45)]
              will-change-transform
            "
          />
        ))}
      </div>

      {/* Original four feature boxes */}
      <div className="relative z-40 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div
          className="
            relative isolate
            grid grid-cols-2
            divide-y divide-white/10
            sm:grid-cols-4
            sm:divide-x sm:divide-y-0 sm:divide-white/15
          "
        >
          {features.map((item) => (
            <div
              key={item.title}
              className="
                dark-feature-item group relative
                flex h-full min-h-[220px]
                flex-col items-center justify-center
                p-6 text-center
                transition-all duration-300
                hover:bg-white/[0.04]
                sm:min-h-[280px] lg:min-h-[320px]
              "
            >
              <h3
                className="
                  relative z-30 whitespace-pre-line
                  font-serif text-[20px] font-bold
                  leading-snug tracking-wide text-white
                  transition-colors duration-300
                  group-hover:text-[#c59139]
                  sm:text-[24px] lg:text-[28px]
                "
              >
                {item.title}
              </h3>

              <div
                className="
                  dark-feature-underline
                  relative z-30 mt-4
                  h-[2px] w-10
                  bg-[#c59139]
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

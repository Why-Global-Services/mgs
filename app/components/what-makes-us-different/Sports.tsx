
"use client";

import Image from "next/image";
import { useState } from "react";

type Sport = {
  name: string;
  description: string;
  image: string;
};

const outdoorSports: Sport[] = [
  {
    name: "Football",
    description: "Develop coordination, teamwork, endurance and sportsmanship.",
    image: "/images/sports/football.jpg",
  },
  {
    name: "Basketball",
    description: "Build agility, speed, coordination and strategic thinking.",
    image: "/images/sports/basketball.jpg",
  },
  {
    name: "Volleyball",
    description: "Encourage communication, coordination and team spirit.",
    image: "/images/sports/volleyball.jpg",
  },
  {
    name: "Athletics & Track and Field",
    description: "Develop stamina, speed, strength and balance.",
    image: "/images/sports/athletics.jpg",
  },
  {
    name: "Tennis",
    description: "Improve reflexes, footwork, concentration and precision.",
    image: "/images/sports/tennis.jpg",
  },
  {
    name: "Badminton",
    description: "Improve agility, reaction time and coordination.",
    image: "/images/sports/badminton.jpg",
  },
  {
    name: "Cricket",
    description: "Develop batting, bowling, fielding and team cooperation.",
    image: "/images/sports/cricket.jpg",
  },
  {
    name: "Archery",
    description: "Build focus, patience, precision and self-discipline.",
    image: "/images/sports/archery.jpg",
  },
  {
    name: "Swimming",
    description: "Promote water safety, stamina, coordination and fitness.",
    image: "/images/sports/swimming.jpg",
  },
];

const indoorSports: Sport[] = [
  {
    name: "Indoor Badminton",
    description: "Develop agility, balance, reflexes and sporting skills.",
    image: "/images/sports/indoor-badminton.jpg",
  },
  {
    name: "Table Tennis",
    description: "Improve reaction speed, hand-eye coordination and precision.",
    image: "/images/sports/table-tennis.jpg",
  },
  {
    name: "Chess",
    description: "Encourage logical reasoning, patience and strategic thinking.",
    image: "/images/sports/chess.jpg",
  },
  {
    name: "Carrom",
    description: "Strengthen concentration, precision and fine motor control.",
    image: "/images/sports/carrom.jpg",
  },
  {
    name: "Indoor Basketball & Skill Training",
    description: "Practice ball control, coordination and fundamental skills.",
    image: "/images/sports/indoor-basketball.jpg",
  },
  {
    name: "Martial Arts",
    description: "Develop discipline, balance, flexibility and self-control.",
    image: "/images/sports/martial-arts.jpg",
  },
  {
    name: "Gymnastics & Movement",
    description: "Improve flexibility, balance, strength and body awareness.",
    image: "/images/sports/gymnastics.jpg",
  },
  {
    name: "Rifle Shooting",
    description: "Develop concentration, precision and discipline with appropriate supervision.",
    image: "/images/sports/rifle-shooting.jpg",
  },
];

function SportsGrid({
  sports,
  id,
}: {
  sports: Sport[];
  id: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const visibleSports = showAll ? sports : sports.slice(0, 6);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSports.map((sport) => (
          <article
            key={sport.name}
            className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
              <Image
                src={sport.image}
                alt={sport.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a08043]">
                Physical Education
              </p>

              <h3 className="mt-2 text-xl font-semibold text-[#702337]">
                {sport.name}
              </h3>

              <p className="mt-3 text-sm leading-7 text-stone-600">
                {sport.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {sports.length > 6 && (
        <div className="mt-8 text-center">
          <button
            type="button"
            aria-controls={id}
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full border border-[#702337] px-6 py-3 text-sm font-semibold text-[#702337] transition hover:bg-[#702337] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702337] focus-visible:ring-offset-2"
          >
            {showAll ? "Show less" : `View all ${sports.length} sports`}
          </button>
        </div>
      )}
    </>
  );
}

export default function Sports() {
  return (
    <main className="min-h-screen bg-[#fcfbf8]">
      {/* HERO: content left, image right */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a08043]">
              Maharishi Global School · PMR Campus
            </p>

            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-[#702337] sm:text-5xl lg:text-6xl">
              Sports &amp; Physical Education
            </h1>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#bd9854]" />

            <p className="mt-6 text-base leading-8 text-stone-600">
              At Maharishi Global School @ PMR Campus, sports are an integral
              part of a well-rounded education. We encourage every student to
              develop physical fitness, teamwork, discipline, resilience, and
              sportsmanship through a wide range of indoor and outdoor games.
              Our approach helps students discover their strengths, build
              confidence, and embrace an active, healthy lifestyle.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#outdoor-sports"
                className="rounded-full bg-[#702337] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#541b2a]"
              >
                Explore sports <span aria-hidden="true">↓</span>
              </a>

              <a
                href="#indoor-sports"
                className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-[#702337] hover:text-[#702337]"
              >
                Indoor activities
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone-200 shadow-xl">
              <Image
                src="/images/sport/sports2.jpg"
                alt="Students participating in outdoor sports"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-stone-100 bg-white p-4 shadow-lg sm:left-8 sm:right-8 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a08043]">
                Learn · Play · Grow
              </p>
              <p className="mt-1 text-lg font-semibold text-[#702337]">
                Building strength. Inspiring teamwork.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUTDOOR SPORTS */}
      <section
        id="outdoor-sports"
        className="scroll-mt-20 border-t border-stone-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="mb-8 sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08043]">
              Explore &amp; Play
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#702337] sm:text-4xl">
              Outdoor Sports
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
              Discover opportunities to develop physical fitness, teamwork,
              focus, and a spirit of healthy competition.
            </p>
          </div>

          <SportsGrid sports={outdoorSports} id="outdoor-sports-list" />
        </div>
      </section>

      {/* INDOOR SPORTS */}
      <section
        id="indoor-sports"
        className="scroll-mt-20 bg-[#f6f2ec]"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="mb-8 sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08043]">
              Focus &amp; Skill
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#702337] sm:text-4xl">
              Indoor Sports
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
              Build concentration, precision, balance, and confidence through
              indoor games and structured physical activities.
            </p>
          </div>

          <SportsGrid sports={indoorSports} id="indoor-sports-list" />
        </div>
      </section>
    </main>
  );
}

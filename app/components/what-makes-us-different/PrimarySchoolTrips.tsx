import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function PrimarySchoolTrips({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#faf8f3] text-[#292a2a]">
      <section className="px-5 pb-10 pt-12 sm:px-8 md:pb-14 md:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-serif text-5xl leading-[1.04] text-[#730404] sm:text-6xl">
              Primary School Trips
            </h1>
            <p className="mt-6 text-base leading-8 text-[#565650] sm:text-lg">
              {page.introduction}
            </p>
            <FeatureLink page={page} />
          </div>
          <figure className="w-full max-w-2xl justify-self-center lg:justify-self-end">
            <div className="aspect-[1.35] overflow-hidden bg-[#e6e4dc]">
              <PageImage
                src={page.heroImage}
                alt={page.heroImageAlt}
                loading="eager"
                className="object-[center_55%]"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 border-b border-[#ded8cc] pb-3 text-xs text-[#6b6a64]">
              <span>{page.highlight}</span>
              <span>LEARNING BEYOND THE CLASSROOM</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section id="page-experiences" className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-serif text-4xl text-[#730404]">A journey of discovery</h2>
            <p className="hidden text-sm text-[#777168] sm:block">Observe · Explore · Connect</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.cards.map((card, index) => (
              <article key={card.title}>
                <div className="aspect-[1.22] overflow-hidden bg-[#e9e4da]">
                  <PageImage src={card.image} alt={card.imageAlt} />
                </div>
                <div className="mt-4 flex gap-3">
                  <span className="pt-1 text-xs font-bold text-[#9a7438]">0{index + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl text-[#730404]">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#62625d]">{card.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function SecondarySchoolTrips({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#f5f4f0] text-[#292a2a]">
      <section className="px-5 pb-14 pt-12 sm:px-8 md:pb-20 md:pt-16">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-[1.04] text-[#730404] sm:text-7xl">
            Secondary School Trips
          </h1>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <figure>
              <div className="aspect-[1.55] overflow-hidden bg-[#e3e5e1]">
                <PageImage
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  loading="eager"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#6b6a64]">
                Connecting academic ideas with the world around us
              </figcaption>
            </figure>
            <div className="border-l border-[#b38a49] py-2 pl-6 sm:pl-9">
              <p className="text-base leading-8 text-[#565650] sm:text-lg">
                {page.introduction}
              </p>
              <p className="mt-6 font-serif text-2xl leading-snug text-[#730404]">
                {page.highlight}
              </p>
              <FeatureLink page={page} />
            </div>
          </div>
        </div>
      </section>
      <section id="page-experiences" className="border-y border-[#e2dfd7] bg-white px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Learning in context</Eyebrow>
          <div className="mt-5 divide-y divide-[#e7e3dc] border-y border-[#e7e3dc]">
            {page.cards.map((card, index) => (
              <article key={card.title} className="grid gap-4 py-5 sm:grid-cols-[3rem_0.8fr_1.2fr] sm:items-center sm:gap-7">
                <span className="font-serif text-2xl text-[#b38a49]">0{index + 1}</span>
                <h2 className="font-serif text-xl text-[#730404]">{card.title}</h2>
                <p className="text-sm leading-7 text-[#62625d]">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


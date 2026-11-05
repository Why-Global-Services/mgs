import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function CommunityServices({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#faf8f3] text-[#292a2a]">
      <section className="px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-serif text-5xl leading-tight text-[#730404] sm:text-6xl">
              Community Services
            </h1>
            <p className="mt-6 text-base leading-8 text-[#565650] sm:text-lg">
              {page.introduction}
            </p>
            <p className="mt-7 border-t border-[#ded8cc] pt-5 font-serif text-2xl text-[#8b6a36]">
              {page.highlight}
            </p>
            <FeatureLink page={page} />
          </div>
          <figure>
            <div className="aspect-[1.3] overflow-hidden bg-[#e8e2d8]">
              <PageImage
                src={page.heroImage}
                alt={page.heroImageAlt}
                loading="eager"
                className="object-[center_70%]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#6b6a64]">
              Responsibility grows through meaningful participation
            </figcaption>
          </figure>
        </div>
      </section>
      <section id="page-experiences" className="bg-[#f0ece4] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>From awareness to action</Eyebrow>
          <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {page.cards.map((card, index) => (
              <article key={card.title} className="border-t border-[#cfc5b3] pt-5">
                <span className="font-serif text-3xl text-[#b38a49]">0{index + 1}</span>
                <h2 className="mt-4 font-serif text-xl text-[#730404]">{card.title}</h2>
                <p className="mt-2 text-sm leading-7 text-[#62625d]">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


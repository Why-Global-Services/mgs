import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function Technology({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#faf8f3] text-[#292a2a]">
      <section className="px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div>
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-serif text-5xl leading-[1.04] text-[#730404] sm:text-6xl lg:text-7xl">
              ICT Lab
            </h1>
            <div className="my-6 h-px w-16 bg-[#b38a49]" />
            <p className="max-w-xl text-base leading-8 text-[#565650] sm:text-lg">
              {page.introduction}
            </p>
            <FeatureLink page={page} />
          </div>
          <figure>
            <div className="aspect-[1.35] overflow-hidden bg-[#e5e8e7]">
              <PageImage
                src="/images/home/ict.lab.png"
                alt={page.heroImageAlt}
                loading="eager"
                className="transition duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 flex justify-between gap-4 border-b border-[#ded8cc] pb-3 text-xs text-[#6b6a64]">
              <span>Learning through thoughtful technology</span>
              <span className="shrink-0">MGS · INNOVATION</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section id="page-experiences" className="border-y border-[#e6e0d5] bg-white px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.68fr_1.32fr]">
          <div>
            <Eyebrow>Innovation in practice</Eyebrow>
            <h2 className="mt-4 max-w-md font-serif text-4xl leading-tight text-[#730404] sm:text-5xl">
              {page.highlight}
            </h2>
          </div>
          <div className="divide-y divide-[#e9e4da] border-y border-[#e9e4da]">
            {page.cards.map((card, index) => (
              <article key={card.title} className="grid gap-4 py-5 sm:grid-cols-[3.25rem_1fr_0.8fr] sm:items-center sm:gap-6">
                <span className="font-serif text-2xl text-[#b38a49]">0{index + 1}</span>
                <h3 className="font-serif text-xl text-[#283946]">{card.title}</h3>
                <p className="text-sm leading-6 text-[#62625d]">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


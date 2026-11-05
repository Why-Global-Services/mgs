import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function ExtendedMusicProgramme({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#faf8f3] text-[#292a2a]">
      <section className="px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <figure className="order-2 lg:order-1">
            <div className="aspect-[0.94] max-h-[620px] overflow-hidden bg-[#e7dfcf]">
              <PageImage
                src={page.heroImage}
                alt={page.heroImageAlt}
                loading="eager"
                className="object-[center_38%]"
              />
            </div>
            <figcaption className="mt-3 border-b border-[#ded8cc] pb-3 text-xs text-[#6b6a64]">
              Music-making as a shared practice
            </figcaption>
          </figure>
          <div className="order-1 lg:order-2">
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-[#730404] sm:text-6xl">
              Extended Music Programme
            </h1>
            <p className="mt-6 text-base leading-8 text-[#565650] sm:text-lg">
              {page.introduction}
            </p>
            <FeatureLink page={page} />
            <p className="mt-8 border-l border-[#b38a49] pl-5 font-serif text-2xl leading-snug text-[#6e552d]">
              {page.highlight}
            </p>
          </div>
        </div>
      </section>
      <section id="page-experiences" className="bg-[#f1ece3] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <Eyebrow>Practice, listening and performance</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#730404]">
              A thoughtful musical journey
            </h2>
          </div>
          <ol className="divide-y divide-[#d9d1c5] border-y border-[#d9d1c5]">
            {page.cards.map((card, index) => (
              <li key={card.title} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr_1.1fr] sm:items-center sm:gap-5">
                <span className="font-serif text-2xl text-[#b38a49]">0{index + 1}</span>
                <h3 className="font-serif text-xl text-[#730404]">{card.title}</h3>
                <p className="text-sm leading-6 text-[#62625d]">{card.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}


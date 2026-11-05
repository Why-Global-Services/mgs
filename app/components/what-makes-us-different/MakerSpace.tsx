import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function MakerSpace({ page }: { page: Page }) {
  const steps = ["Imagine", "Design", "Build", "Experiment"];
  return (
    <main className="overflow-hidden bg-[#f6f3eb] text-[#292a2a]">
      <section className="px-5 pb-14 pt-12 sm:px-8 md:pb-20 md:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] text-[#730404] sm:text-7xl">
              Maker Space
            </h1>
            <p className="mt-5 text-base leading-8 text-[#565650] sm:text-lg">
              {page.introduction}
            </p>
            <FeatureLink page={page} />
          </div>
          <figure className="w-full max-w-xl justify-self-center lg:justify-self-end">
            <div className="aspect-[1.35] overflow-hidden bg-[#e4e1d8]">
              <PageImage
                src={page.heroImage}
                alt={page.heroImageAlt}
                loading="eager"
                className="object-[center_45%]"
              />
            </div>
            <figcaption className="mt-3 border-b border-[#ded8cc] pb-3 text-xs text-[#6b6a64]">
              {page.highlight}
            </figcaption>
          </figure>
        </div>
      </section>
      <section id="page-experiences" className="bg-white px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>A practical creative process</Eyebrow>
          <h2 className="mt-3 font-serif text-4xl text-[#730404] sm:text-5xl">
            From first thought to finished idea
          </h2>
          <div className="mt-9 grid border-y border-[#e6e0d5] sm:grid-cols-2 lg:grid-cols-4">
            {page.cards.map((card, index) => (
              <article key={card.title} className="border-b border-[#e6e0d5] px-5 py-6 first:pl-0 last:border-b-0 sm:border-r sm:odd:pl-0 sm:even:pr-0 lg:border-b-0 lg:py-8 lg:even:px-5 lg:last:border-r-0">
                <p className="font-serif text-4xl text-[#b38a49]">0{index + 1}</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-[#627844]">
                  {steps[index]}
                </p>
                <h3 className="mt-2 font-serif text-xl text-[#730404]">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#62625d]">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


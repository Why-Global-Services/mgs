import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function SustainabilityAtMGS({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#f4f5ee] text-[#292a2a]">
      <section className="px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-serif text-5xl leading-[1.04] text-[#405b37] sm:text-6xl">
              Sustainability
              <span className="block text-[#730404]">at MGS</span>
            </h1>
            <p className="mt-6 text-base leading-8 text-[#565a50] sm:text-lg">
              {page.introduction}
            </p>
            <FeatureLink page={page} />
          </div>
          <figure>
            <div className="aspect-[1.25] overflow-hidden bg-[#e1e6dd]">
              <PageImage
                src={page.heroImage}
                alt={page.heroImageAlt}
                loading="eager"
              />
            </div>
            <figcaption className="mt-3 border-b border-[#d8ddd2] pb-3 text-xs text-[#6b6a64]">
              Care for our shared environment
            </figcaption>
          </figure>
        </div>
      </section>
      <section id="page-experiences" className="bg-white px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Eyebrow>Everyday action</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#405b37]">
              {page.highlight}
            </h2>
            <figure className="mt-6">
              <div className="aspect-[1.5] overflow-hidden bg-[#e1e6dd]">
                <PageImage src={page.supportingImage} alt={page.supportingImageAlt} />
              </div>
            </figure>
          </div>
          <div className="divide-y divide-[#e2e5dc] border-y border-[#e2e5dc]">
            {page.cards.map((card, index) => (
              <article key={card.title} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr_1fr] sm:items-center sm:gap-5">
                <span className="font-serif text-2xl text-[#718766]">0{index + 1}</span>
                <h3 className="font-serif text-xl text-[#405b37]">{card.title}</h3>
                <p className="text-sm leading-6 text-[#62625d]">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function SocialEmotionalLearning({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#f7f7f2] text-[#292a2a]">
      <section className="px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-tight text-[#730404] sm:text-6xl">
              Understanding ourselves. Caring for one another.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#565650] sm:text-lg">
              {page.introduction}
            </p>
            <FeatureLink page={page} />
          </div>
          <figure>
            <div className="aspect-[1.08] overflow-hidden bg-[#e4e9e2]">
              <PageImage src={page.heroImage} alt={page.heroImageAlt} loading="eager" />
            </div>
            <figcaption className="mt-3 text-xs text-[#6b6a64]">
              {page.highlight}
            </figcaption>
          </figure>
        </div>
      </section>
      <section id="page-experiences" className="border-y border-[#e1e4dc] bg-white px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Skills for learning and life</Eyebrow>
          <div className="mt-6 grid gap-x-10 md:grid-cols-2">
            {page.cards.map((card, index) => (
              <article key={card.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-[#e1e4dc] py-6">
                <span className="font-serif text-3xl text-[#9a7438]">0{index + 1}</span>
                <div>
                  <h2 className="font-serif text-2xl text-[#730404]">{card.title}</h2>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-[#62625d]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <p className="px-5 py-10 text-center font-serif text-3xl text-[#730404] sm:text-4xl">
        {page.closing}
      </p>
    </main>
  );
}


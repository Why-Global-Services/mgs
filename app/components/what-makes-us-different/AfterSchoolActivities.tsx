import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

import { Eyebrow, FeatureLink, PageImage } from "./shared";

export default function AfterSchoolActivities({ page }: { page: Page }) {
  return (
    <main className="overflow-hidden bg-[#faf8f3] text-[#292a2a]">
      <section className="px-5 pb-12 pt-12 text-center sm:px-8 md:pb-16 md:pt-20">
        <div className="mx-auto max-w-4xl">
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1 className="mt-5 font-serif text-5xl leading-tight text-[#730404] sm:text-7xl">
            A little more room to discover
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#565650] sm:text-lg">
            {page.introduction}
          </p>
          <FeatureLink page={page} />
        </div>
      </section>
      <section id="page-experiences" className="px-5 pb-16 sm:px-8 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {page.cards.map((card, index) => (
            <article key={card.title} className={index % 2 ? "sm:mt-12" : ""}>
              <figure>
                <div className="aspect-[0.92] overflow-hidden bg-[#e9e3da]">
                  <PageImage
                    src={card.image}
                    alt={card.imageAlt}
                    className="transition duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7438]">
                  Activity {String(index + 1).padStart(2, "0")}
                </figcaption>
              </figure>
              <h2 className="mt-2 font-serif text-2xl text-[#730404]">{card.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#62625d]">{card.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-[#e6e0d5] bg-[#f2eee6] px-5 py-10 text-center sm:px-8">
        <p className="font-serif text-3xl text-[#730404]">{page.highlight}</p>
      </section>
    </main>
  );
}


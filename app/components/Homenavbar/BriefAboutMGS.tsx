
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function BriefAboutMGS({ sections }: Props) {
  return (
    <main className="overflow-hidden bg-white text-[#756a62]">
      {/* Hero Section */}
      <section className="bg-[#faf6ed] px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a47b3e]">
              Discover MGS
            </p>

            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight text-[#730404] sm:text-5xl md:text-6xl">
              Brief About MGS
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#756a62] sm:text-lg">
              Discover our learning community, educational approach and
              commitment to helping every learner grow with confidence
              and purpose.
            </p>
          </div>

          {sections[0]?.image && (
            <figure>
              <div className="aspect-[1.08] overflow-hidden bg-[#eee3d2]">
                <img
                  src={sections[0].image}
                  alt={
                    sections[0].imageAlt ||
                    sections[0].heading ||
                    "MGS"
                  }
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-x-10 md:grid-cols-2">
            {sections.map((section, index) => (
              <article
                key={`${section.heading ?? "section"}-${index}`}
                className="grid items-start gap-5 border-t border-[#eee3d2] py-7 md:grid-cols-2 md:gap-6"
              >
                <div className="md:col-span-2">
                  {section.heading && (
                    <h2 className="text-2xl font-semibold text-[#730404] md:text-3xl">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs && (
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-base leading-8 text-[#756a62]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-base leading-7 text-[#756a62]"
                        >
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#bd914b]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {section.image && index !== 0 && (
                  <div className="md:col-span-2">
                    <img
                      src={section.image}
                      alt={
                        section.imageAlt ||
                        section.heading ||
                        "MGS"
                      }
                      className="aspect-[1.8] w-full object-cover"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-[#faf6ed] px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-2xl font-semibold text-[#730404] md:text-3xl">
            Growing Together at MGS
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#756a62]">
            A supportive learning environment where curiosity,
            confidence and purpose come together.
          </p>
        </div>
      </section>
    </main>
  );
}

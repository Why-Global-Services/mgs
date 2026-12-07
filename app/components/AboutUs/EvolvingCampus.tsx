
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

// Online image references
// Replace these with official MGS photographs when available.

const heroImage =
  "https://www.unicef.org/india/sites/unicef.org.india/files/styles/large_tile/public/AM200937.webp?itok=L9Sa_Ooo";

const campusImage =
  "https://upload.wikimedia.org/wikipedia/commons/8/83/Ssvm_world_school.jpg";

const libraryImage =
  "https://ops.edu.np/uploads/page_image/60023576-60.jpg";

const learningImage =
  "https://tvsschoolranchi.com/content/img_gallery/14.jpg";

const campusSectionImages = [
  {
    src: libraryImage,
    alt: "Students reading and learning in a school library",
  },
  {
    src: heroImage,
    alt: "Indian school students learning together in a classroom",
  },
  {
    src: learningImage,
    alt: "Students participating in a practical science activity",
  },
  {
    src: campusImage,
    alt: "Modern school campus surrounded by greenery",
  },
];

export default function EvolvingCampus({ sections }: Props) {
  const intro = sections[0];
  const remainingSections = sections.slice(1);

  return (
    <main className="overflow-hidden bg-[#fffdf9] text-[#342522]">

      {/* Hero */}
      <section className="relative bg-[#faf6ed] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">

          <div className="mb-14 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#bd914b]" />
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#a47b3e]">
              Maharishi Global School
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">

            <div>
              <p className="mb-6 text-sm font-medium text-[#a47b3e]">
                A Learning Environment That Grows With You
              </p>

              <h1 className="font-serif text-5xl leading-[1.12] text-[#690606] sm:text-6xl md:text-7xl lg:text-[82px]">
                Our Campus,
                <span className="mt-2 block italic text-[#bd914b]">
                  Our Journey.
                </span>
              </h1>

              <p className="mt-8 max-w-lg text-sm leading-8 text-[#756a62] sm:text-base">
                Discover a thoughtfully designed campus where every
                space inspires curiosity, encourages exploration and
                supports the journey of lifelong learning.
              </p>

              <div className="mt-10 flex items-center gap-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#730404] text-lg text-white">
                  ↓
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#690606]">
                  Explore Our Campus
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-[28px] border border-[#d8c39e]" />

              <div className="group relative overflow-hidden rounded-[24px] bg-[#eee3d2]">
                <img
                  src={heroImage}
                  alt="Indian school students learning together"
                  className="h-[380px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[480px]"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142b22]/90 via-[#142b22]/45 to-transparent p-7 sm:p-9">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e6c78e]">
                    The MGS Experience
                  </p>

                  <h2 className="mt-3 max-w-xs font-serif text-3xl leading-tight text-white sm:text-4xl">
                    A Space to Discover.
                  </h2>

                  <div className="mt-5 h-[3px] w-16 bg-[#bd914b]" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Introduction */}
      {intro && (
        <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1100px]">
            <div className="grid gap-8 md:grid-cols-[220px_1fr] md:gap-16">

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a47b3e]">
                  01 / About Our Campus
                </p>
                <div className="mt-5 h-[2px] w-14 bg-[#bd914b]" />
              </div>

              <div className="border-l-[3px] border-[#bd914b] pl-7 sm:pl-10">
                <h2 className="font-serif text-3xl leading-tight text-[#690606] sm:text-4xl md:text-5xl">
                  {intro.heading}
                </h2>

                {intro.paragraphs?.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mt-6 max-w-3xl text-sm leading-8 text-[#756a62] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

            </div>
          </div>
        </section>
      )}

      {/* Campus Sections */}
      <section className="bg-[#faf6ed] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1280px]">

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#a47b3e]">
                Explore the Possibilities
              </p>

              <h2 className="max-w-xl font-serif text-4xl leading-tight text-[#690606] sm:text-5xl md:text-6xl">
                Every Corner Has a Story.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#81756c]">
              Explore the spaces and experiences that make our campus
              a place for discovery, development and growth.
            </p>
          </div>

          <div className="border-t border-[#d8c39e]">
            {remainingSections.map((section, index) => {
              const image = section.image
                ? {
                    src: section.image,
                    alt: section.imageAlt || section.heading || "MGS Campus",
                  }
                : campusSectionImages[index % campusSectionImages.length];

              return (
                <article
                  key={`${section.heading ?? "campus"}-${index}`}
                  className="grid gap-8 border-b border-[#d8c39e] py-10 md:grid-cols-[90px_1fr_0.9fr] md:items-center md:gap-10 md:py-14"
                >

                  {/* Number */}
                  <div className="flex items-center gap-4 md:block">
                    <span className="font-serif text-4xl text-[#bd914b] md:text-5xl">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <span className="h-px w-10 bg-[#bd914b] md:mt-5 md:block" />
                  </div>

                  {/* Content */}
                  <div className="py-2">
                    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a47b3e]">
                      Campus Feature
                    </p>

                    {section.heading && (
                      <h3 className="font-serif text-3xl leading-tight text-[#690606] sm:text-4xl">
                        {section.heading}
                      </h3>
                    )}

                    {section.paragraphs?.map((paragraph, i) => (
                      <p
                        key={i}
                        className="mt-5 text-sm leading-8 text-[#756a62]"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets?.length ? (
                      <ul className="mt-6 space-y-3">
                        {section.bullets.map((bullet, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm leading-7 text-[#756a62]"
                          >
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#bd914b]" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  {/* Campus Image */}
                  <div className="group relative min-h-[240px] overflow-hidden rounded-[20px] bg-[#eee3d2] md:min-h-[280px]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#142b22]/55 to-transparent opacity-70" />

                    <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#730404]">
                      Maharishi Global School
                    </div>
                  </div>

                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* Closing */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-[#730404] px-7 py-16 text-center sm:px-12 md:py-24">

          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d8c39e]">
            The MGS Experience
          </p>

          <h2 className="mx-auto mt-7 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            More Than a Campus.
            <span className="mt-2 block italic text-[#d8c39e]">
              A Place to Become.
            </span>
          </h2>

          <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/75">
            Every experience, every space and every opportunity
            contributes to a meaningful journey of learning and growth.
          </p>

        </div>
      </section>

    </main>
  );
}

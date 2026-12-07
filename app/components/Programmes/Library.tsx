
import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function Library({ sections }: Props) {
  const intro = sections[0];
  const reading = sections[1];
  const resources = sections[2];

  const readingAreas = [
    {
      number: "01",
      title: "Read for Enjoyment",
      description:
        "Discover stories, authors and ideas through a varied range of age-appropriate reading.",
      category: "Reading",
    },
    {
      number: "02",
      title: "Research & Explore",
      description:
        "Build research skills and learn to find, evaluate and use information thoughtfully.",
      category: "Discovery",
    },
    {
      number: "03",
      title: "Learn Independently",
      description:
        "Develop curiosity, independent study habits and confidence in exploring new subjects.",
      category: "Learning",
    },
  ];

  return (
    <main className="bg-[#fffdf9] text-[#756a62]">
      {/* Hero */}
      <section className="overflow-hidden bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#e4c994]">
              Programmes / Library
            </p>

            <h1 className="max-w-2xl font-serif text-6xl leading-[1.05] md:text-8xl">
              A World
              <br />
              Between
              <br />
              <span className="text-[#d8b77d]">Pages.</span>
            </h1>

            <div className="mt-8 h-px w-24 bg-[#bd914b]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#f0e4d3] md:text-lg">
              {intro?.heading || "A space to read, research, imagine and discover."}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#ead8c5]">
              {intro?.paragraphs?.[0]}
            </p>
          </div>

          {/* Book-inspired visual */}
          <div className="relative mx-auto w-full max-w-md py-5">
            <div className="absolute inset-0 rotate-6 border border-[#bd914b]/50" />

            <div className="relative mx-auto flex min-h-[390px] max-w-sm flex-col justify-between border-l-[10px] border-[#bd914b] bg-[#faf6ed] p-9 text-[#690606] shadow-2xl md:min-h-[460px] md:p-12">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a47b3e]">
                  MGS Library
                </span>
                <span className="h-3 w-3 rounded-full bg-[#bd914b]" />
              </div>

              <div>
                <div className="mb-7 h-px w-16 bg-[#bd914b]" />
                <p className="font-serif text-5xl leading-tight md:text-6xl">
                  Read.
                  <br />
                  Wonder.
                  <br />
                  Discover.
                </p>
                <p className="mt-8 max-w-[220px] text-sm leading-7 text-[#81756c]">
                  Every book opens a door to another idea, another perspective
                  and another possibility.
                </p>
              </div>

              <div className="flex items-end justify-between border-t border-[#d8c39e] pt-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#a47b3e]">
                  The Learning Journey
                </span>
                <span className="font-serif text-2xl">01</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-24">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Beyond the Classroom
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
                {reading?.heading || "Encouraging a Love of Reading and Learning"}
              </h2>

              <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
            </div>

            <div className="flex flex-col justify-center">
              <span className="font-serif text-7xl leading-none text-[#d8c39e]">
                “
              </span>

              <p className="-mt-3 text-lg leading-9 text-[#756a62] md:text-xl">
                {reading?.paragraphs?.[0]}
              </p>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-[#a47b3e]">
                Read with Curiosity · Learn with Purpose
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reading Areas */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Explore & Grow
              </p>

              <h2 className="font-serif text-4xl text-[#690606] md:text-5xl">
                More Than Just Books.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#81756c]">
              A library can nurture different ways of learning, from reading
              for pleasure to independent research and thoughtful discovery.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {readingAreas.map((area) => (
              <article
                key={area.number}
                className="group border-t-2 border-[#bd914b] bg-[#fffdf9] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl text-[#d8c39e]">
                    {area.number}
                  </span>

                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a47b3e]">
                    {area.category}
                  </span>
                </div>

                <div className="my-9 h-px bg-[#eee3d2] transition-colors group-hover:bg-[#bd914b]" />

                <h3 className="font-serif text-2xl text-[#690606]">
                  {area.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#81756c]">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Library Philosophy */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">
          <div className="relative min-h-[340px] overflow-hidden bg-[#faf6ed] p-9 md:min-h-[430px] md:p-12">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full border-b border-l border-[#d8c39e]" />

            <div className="relative flex h-full flex-col justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                A Place for Possibilities
              </p>

              <div>
                <p className="font-serif text-5xl leading-tight text-[#690606] md:text-6xl">
                  Think
                  <br />
                  Beyond
                  <br />
                  the Page.
                </p>

                <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
              </div>

              <p className="max-w-xs text-sm leading-7 text-[#81756c]">
                Encouraging learners to question, connect ideas and discover
                new perspectives.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Learning for Life
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              Building Habits That Last Beyond School.
            </h2>

            <p className="mt-7 text-base leading-8 text-[#756a62]">
              Reading, research and information literacy are valuable skills
              that support learners across subjects and throughout their lives.
              The library can be a welcoming space to practise these skills,
              explore interests and develop independent thinking.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Curiosity and exploration",
                "Independent research",
                "Thoughtful use of information",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-[#eee3d2] pb-4"
                >
                  <span className="font-serif text-lg text-[#bd914b]">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-medium text-[#690606]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Library Resources */}
      <section className="bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_0.85fr] md:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#e4c994]">
              Discover the Collection
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              {resources?.heading || "Explore Our Library Resources"}
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#f0e4d3]">
              {resources?.paragraphs?.[0]}
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-4 border border-[#d8c39e] px-6 py-4 text-sm font-semibold transition-all duration-300 hover:bg-[#fffdf9] hover:text-[#730404]"
            >
              {resources?.bullets?.[0] || "Explore library resources"}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="border border-[#bd914b]/60 p-7 md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
              Library Information
            </p>

            <div className="mt-8 space-y-6">
              {[
                "Library collection",
                "Digital resources",
                "Opening hours",
                "Borrowing procedures",
                "Reading programmes",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-b border-[#bd914b]/30 pb-4"
                >
                  <span className="text-sm text-[#f0e4d3]">{item}</span>
                  <span className="font-serif text-lg text-[#e4c994]">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-7 text-xs leading-6 text-[#d9c4ae]">
              Please contact the school for current library details and
              available services.
            </p>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#faf6ed] px-6 py-16 text-center md:px-12 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
          Maharishi Global School
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight text-[#690606] md:text-5xl">
          Open a Book. Discover a World of Possibilities.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />
      </section>
    </main>
  );
}

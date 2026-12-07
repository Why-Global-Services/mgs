
import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function DP({ sections }: Props) {
  const intro = sections[0];
  const core = sections[1];
  const future = sections[2];

  const coreElements = [
    {
      number: "01",
      short: "TOK",
      title: "Theory of Knowledge",
      description:
        "Encourages learners to reflect on the nature of knowledge and consider how we know what we claim to know.",
      accent: "Knowledge",
    },
    {
      number: "02",
      short: "EE",
      title: "Extended Essay",
      description:
        "Develops independent research through an in-depth investigation of a topic of the learner's interest.",
      accent: "Research",
    },
    {
      number: "03",
      short: "CAS",
      title: "Creativity, Activity, Service",
      description:
        "Encourages creative experiences, physical activity and meaningful engagement with the community.",
      accent: "Experience",
    },
  ];

  const academicStrengths = [
    "Subject Knowledge",
    "Critical Thinking",
    "Independent Research",
    "Communication",
    "Time Management",
    "Reflection",
  ];

  return (
    <main className="bg-[#fffdf9] text-[#756a62]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#d8c39e]/60" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#d8c39e]/60" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#a47b3e]">
              International Baccalaureate / DP
            </p>

            <h1 className="font-serif text-7xl leading-[0.95] text-[#690606] md:text-9xl">
              Think
              <br />
              Deeper.
              <br />
              <span className="text-[#bd914b]">Go Further.</span>
            </h1>

            <div className="mt-9 h-[2px] w-20 bg-[#bd914b]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#690606] md:text-xl">
              {intro?.heading ||
                "Academic Depth. Independent Thinking. Global Opportunity."}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#81756c]">
              {intro?.paragraphs?.[0]}
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-4 bg-[#730404] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#8c1717]"
            >
              Explore the DP
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Academic depth visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#bd914b]" />

            <div className="relative flex min-h-[400px] flex-col justify-between bg-[#730404] p-9 text-[#fffdf9] md:min-h-[470px] md:p-12">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
                  MGS / Diploma Programme
                </span>
                <span className="h-3 w-3 rounded-full bg-[#bd914b]" />
              </div>

              <div>
                <p className="font-serif text-8xl leading-none text-[#d8b77d] md:text-9xl">
                  DP
                </p>

                <div className="my-7 h-px w-full bg-[#bd914b]/60" />

                <p className="font-serif text-3xl leading-snug md:text-4xl">
                  A Pathway
                  <br />
                  with Purpose.
                </p>

                <p className="mt-5 max-w-xs text-sm leading-7 text-[#f0e4d3]">
                  Academic challenge, independent thought and meaningful
                  experiences beyond the classroom.
                </p>
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-[#e4c994]">
                Preparing for What Comes Next
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Depth */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-24">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Academic Excellence
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
              Learning with Depth and Purpose.
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-9 text-[#756a62] md:text-xl">
              The DP offers a challenging academic pathway that encourages
              learners to explore subjects in depth while developing a wider
              understanding of the world.
            </p>

            <p className="mt-8 border-l-2 border-[#bd914b] pl-6 font-serif text-2xl leading-relaxed text-[#8a6b49]">
              Academic knowledge becomes more powerful when learners can
              question, research, connect and apply what they discover.
            </p>
          </div>
        </div>
      </section>

      {/* DP Core */}
      <section className="bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#e4c994]">
                Beyond Subject Learning
              </p>

              <h2 className="font-serif text-5xl leading-tight md:text-7xl">
                {core?.heading || "The DP Core"}
              </h2>
            </div>

            <p className="text-base leading-8 text-[#f0e4d3]">
              {core?.paragraphs?.[0]}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {coreElements.map((element) => (
              <article
                key={element.short}
                className="border border-[#bd914b]/50 bg-[#fffdf9] p-8 text-[#690606] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-5xl text-[#bd914b]">
                    {element.short}
                  </span>

                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a47b3e]">
                    {element.accent}
                  </span>
                </div>

                <div className="my-8 h-px bg-[#eee3d2]" />

                <h3 className="font-serif text-2xl">
                  {element.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#81756c]">
                  {element.description}
                </p>

                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3e]">
                  {element.number} / DP Core
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills and Academic Growth */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[390px] overflow-hidden bg-[#faf6ed] p-9 md:min-h-[450px] md:p-12">
            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#d8c39e]" />
            <div className="absolute -right-4 -top-4 h-40 w-40 rounded-full border border-[#bd914b]" />

            <div className="relative flex h-full flex-col justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Skills for the Future
              </p>

              <div>
                <p className="font-serif text-5xl leading-tight text-[#690606] md:text-6xl">
                  Knowledge
                  <br />
                  into
                  <br />
                  Capability.
                </p>

                <div className="mt-8 h-[2px] w-16 bg-[#bd914b]" />
              </div>

              <p className="max-w-xs text-sm leading-7 text-[#81756c]">
                Developing the confidence and independence to approach
                challenging academic and real-world tasks.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Independent Learning
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              More Than Academic Knowledge.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#756a62]">
              The DP encourages learners to strengthen the skills and habits
              that support independent study, thoughtful decision-making and
              preparation for higher education.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-x-6">
              {academicStrengths.map((strength, index) => (
                <div
                  key={strength}
                  className="flex items-center gap-3 border-b border-[#eee3d2] py-4"
                >
                  <span className="font-serif text-lg text-[#bd914b]">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-medium text-[#690606]">
                    {strength}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Higher Education */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                The Next Chapter
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
                {future?.heading ||
                  "Preparing for Higher Education and Beyond"}
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#756a62]">
                {future?.paragraphs?.[0]}
              </p>
            </div>

            <div className="border-l-2 border-[#bd914b] bg-[#fffdf9] p-8 md:p-10">
              <p className="font-serif text-3xl leading-snug text-[#690606] md:text-4xl">
                Think Independently. Learn Deeply. Move Forward with Confidence.
              </p>

              <div className="mt-8 h-px w-full bg-[#eee3d2]" />

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3e]">
                Your Future Begins with Learning
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_0.75fr] md:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#e4c994]">
              Explore the Diploma Programme
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Make Your Next Step Meaningful.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#f0e4d3]">
              Explore subject options and speak with the academic team to
              understand the programme structure, eligibility and availability
              at MGS.
            </p>
          </div>

          <div className="border border-[#bd914b]/60 p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
              Take the Next Step
            </p>

            <div className="mt-8 space-y-5">
              {future?.bullets?.map((bullet) => (
                <Link
                  key={bullet}
                  href="/contact"
                  className="flex items-center justify-between gap-4 border-b border-[#bd914b]/40 pb-5 text-sm font-semibold text-[#fffdf9] transition-colors hover:text-[#e4c994]"
                >
                  <span>{bullet}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#fffdf9] px-6 py-16 text-center md:px-12 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
          Maharishi Global School
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight text-[#690606] md:text-5xl">
          Preparing Independent Thinkers for a World of Opportunity.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />
      </section>
    </main>
  );
}

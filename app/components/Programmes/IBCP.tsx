
import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function IBCP({ sections }: Props) {
  const intro = sections[0];
  const core = sections[1];
  const pathways = sections[2];

  const coreElements = [
    {
      number: "01",
      title: "Personal & Professional Skills",
      description:
        "Developing confidence, adaptability and skills that support personal growth and professional development.",
      label: "Development",
    },
    {
      number: "02",
      title: "Reflective Project",
      description:
        "Encouraging learners to explore an ethical issue connected with their career-related interests through sustained reflection and research.",
      label: "Reflection",
    },
    {
      number: "03",
      title: "Language Development",
      description:
        "Building language skills and confidence to communicate across different contexts and perspectives.",
      label: "Communication",
    },
    {
      number: "04",
      title: "Service Learning",
      description:
        "Connecting learning with meaningful service and engagement with the wider community.",
      label: "Contribution",
    },
  ];

  const pathwayStages = [
    {
      number: "01",
      title: "Discover Interests",
      description:
        "Explore areas of interest and begin identifying possible future directions.",
    },
    {
      number: "02",
      title: "Connect Learning",
      description:
        "Bring academic knowledge together with career-related learning experiences.",
    },
    {
      number: "03",
      title: "Prepare for What’s Next",
      description:
        "Build transferable skills and reflect on future study and workplace expectations.",
    },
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
              International Baccalaureate / IBCP
            </p>

            <h1 className="font-serif text-6xl leading-[1.05] text-[#690606] md:text-8xl">
              Learning
              <br />
              with a
              <br />
              <span className="text-[#bd914b]">Direction.</span>
            </h1>

            <div className="mt-8 h-[2px] w-20 bg-[#bd914b]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#690606] md:text-xl">
              {intro?.heading ||
                "Academic learning connected with career-related interests."}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#81756c]">
              {intro?.paragraphs?.[0]}
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-4 bg-[#730404] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#8c1717]"
            >
              Explore Career Pathways
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Career direction visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#bd914b]" />

            <div className="relative flex min-h-[400px] flex-col justify-between overflow-hidden bg-[#730404] p-9 text-[#fffdf9] md:min-h-[470px] md:p-12">
              <div className="absolute -right-16 top-20 h-64 w-64 rounded-full border border-[#bd914b]/40" />
              <div className="absolute -right-5 top-32 h-40 w-40 rounded-full border border-[#bd914b]/50" />

              <div className="relative flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
                  MGS / IBCP
                </span>
                <span className="h-3 w-3 rounded-full bg-[#bd914b]" />
              </div>

              <div className="relative">
                <p className="font-serif text-8xl leading-none text-[#d8b77d] md:text-9xl">
                  IBCP
                </p>

                <div className="my-7 h-px w-full bg-[#bd914b]/60" />

                <p className="font-serif text-3xl leading-snug md:text-4xl">
                  Knowledge
                  <br />
                  Meets
                  <br />
                  Opportunity.
                </p>

                <p className="mt-5 max-w-xs text-sm leading-7 text-[#f0e4d3]">
                  Connecting academic learning, professional interests and
                  transferable skills.
                </p>
              </div>

              <p className="relative text-xs uppercase tracking-[0.2em] text-[#e4c994]">
                A Pathway with Purpose
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-24">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Academic + Career-related Learning
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
              Two Dimensions. One Learning Journey.
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-9 text-[#756a62] md:text-xl">
              The IBCP brings together academic study and career-related
              interests, encouraging learners to connect classroom knowledge
              with their future aspirations.
            </p>

            <p className="mt-8 border-l-2 border-[#bd914b] pl-6 font-serif text-2xl leading-relaxed text-[#8a6b49]">
              Learning with purpose means understanding not only what we
              study, but also how it can shape what comes next.
            </p>
          </div>
        </div>
      </section>

      {/* Two learning dimensions */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              A Connected Approach
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              Academic Foundations. Career-related Interests.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="relative overflow-hidden bg-[#730404] p-9 text-[#fffdf9] md:p-12">
              <span className="font-serif text-6xl text-[#bd914b]">01</span>

              <div className="my-8 h-px w-full bg-[#bd914b]/50" />

              <h3 className="font-serif text-3xl">Academic Learning</h3>

              <p className="mt-5 max-w-md text-sm leading-8 text-[#f0e4d3]">
                Develop subject knowledge, critical thinking and the ability
                to approach ideas from different perspectives.
              </p>
            </article>

            <article className="border border-[#d8c39e] bg-[#fffdf9] p-9 md:p-12">
              <span className="font-serif text-6xl text-[#bd914b]">02</span>

              <div className="my-8 h-px w-full bg-[#eee3d2]" />

              <h3 className="font-serif text-3xl text-[#690606]">
                Career-related Study
              </h3>

              <p className="mt-5 max-w-md text-sm leading-8 text-[#81756c]">
                Connect learning with a chosen professional or vocational
                area and explore how knowledge can be applied in practice.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* IBCP Core */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Personal & Professional Development
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
                {core?.heading || "The IBCP Core"}
              </h2>
            </div>

            <p className="text-base leading-8 text-[#756a62]">
              {core?.paragraphs?.[0]}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {coreElements.map((element) => (
              <article
                key={element.number}
                className="group border border-[#eee3d2] bg-[#faf6ed] p-8 transition-all duration-300 hover:border-[#bd914b] hover:shadow-lg md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-5xl text-[#bd914b]">
                    {element.number}
                  </span>

                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a47b3e]">
                    {element.label}
                  </span>
                </div>

                <div className="my-7 h-px bg-[#eee3d2] transition-colors group-hover:bg-[#bd914b]" />

                <h3 className="font-serif text-2xl text-[#690606]">
                  {element.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#81756c]">
                  {element.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Career Pathway Journey */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Looking Ahead
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              {pathways?.heading || "Career-related Pathways"}
            </h2>

            <p className="mt-6 text-base leading-8 text-[#756a62]">
              {pathways?.paragraphs?.[0]}
            </p>
          </div>

          <div className="grid gap-0 md:grid-cols-3">
            {pathwayStages.map((stage, index) => (
              <article
                key={stage.number}
                className={`border-[#d8c39e] p-8 md:p-10 ${
                  index !== 2 ? "md:border-r" : ""
                } border-b md:border-b-0`}
              >
                <span className="font-serif text-5xl text-[#bd914b]">
                  {stage.number}
                </span>

                <h3 className="mt-8 font-serif text-2xl text-[#690606]">
                  {stage.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#81756c]">
                  {stage.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_0.75fr] md:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#e4c994]">
              Explore Your Options
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Discover a Pathway That Connects with Your Ambitions.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#f0e4d3]">
              Speak with the school to understand career-related study
              options, programme availability, entry requirements and
              confirmed partner arrangements.
            </p>
          </div>

          <div className="border border-[#bd914b]/60 p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
              Take the Next Step
            </p>

            <Link
              href="/contact"
              className="mt-8 flex items-center justify-between gap-4 border-b border-[#bd914b]/40 pb-5 text-sm font-semibold text-[#fffdf9] transition-colors hover:text-[#e4c994]"
            >
              <span>
                {pathways?.bullets?.[0] ||
                  "Enquire about career-related pathways"}
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#fffdf9] px-6 py-16 text-center md:px-12 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
          Maharishi Global School
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight text-[#690606] md:text-5xl">
          Connecting Learning Today with Opportunities for Tomorrow.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />
      </section>
    </main>
  );
}

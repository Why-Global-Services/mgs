
import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function MYP({ sections }: Props) {
  const intro = sections[0];
  const interdisciplinary = sections[1];
  const future = sections[2];

  const learningConnections = [
    {
      number: "01",
      title: "Think Critically",
      description:
        "Question assumptions, examine ideas and develop informed perspectives.",
    },
    {
      number: "02",
      title: "Make Connections",
      description:
        "Explore how knowledge from different subject areas connects with real-life situations.",
    },
    {
      number: "03",
      title: "Take Action",
      description:
        "Use learning thoughtfully and consider how individual choices can contribute to the wider community.",
    },
  ];

  const skills = [
    "Critical Thinking",
    "Creative Thinking",
    "Communication",
    "Collaboration",
    "Research",
    "Self-management",
  ];

  return (
    <main className="bg-[#fffdf9] text-[#756a62]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-28">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#bd914b]/30" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#bd914b]/40" />
        <div className="absolute bottom-0 right-1/4 h-40 w-40 rounded-full border border-[#bd914b]/20" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#e4c994]">
              International Baccalaureate / MYP
            </p>

            <h1 className="max-w-3xl font-serif text-6xl leading-[1.05] md:text-8xl">
              Learning
              <br />
              Beyond
              <br />
              <span className="text-[#d8b77d]">Boundaries.</span>
            </h1>

            <div className="mt-8 h-[2px] w-20 bg-[#bd914b]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#f0e4d3] md:text-lg">
              {intro?.heading ||
                "Connecting Learning to Life Beyond the Classroom."}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#ead8c5]">
              {intro?.paragraphs?.[0]}
            </p>
          </div>

          {/* Connected ideas visual */}
          <div className="relative mx-auto flex min-h-[390px] w-full max-w-md items-center justify-center border border-[#bd914b]/50 p-8 md:min-h-[460px]">
            <div className="absolute h-72 w-72 rounded-full border border-dashed border-[#bd914b]/50" />
            <div className="absolute h-52 w-52 rounded-full border border-[#bd914b]/50" />

            <div className="absolute left-8 top-14 flex h-16 w-16 items-center justify-center rounded-full bg-[#faf6ed] font-serif text-2xl text-[#690606]">
              T
            </div>

            <div className="absolute right-8 top-20 flex h-16 w-16 items-center justify-center rounded-full border border-[#bd914b] font-serif text-2xl text-[#e4c994]">
              I
            </div>

            <div className="absolute bottom-16 left-12 flex h-16 w-16 items-center justify-center rounded-full border border-[#bd914b] font-serif text-2xl text-[#e4c994]">
              A
            </div>

            <div className="absolute bottom-12 right-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#bd914b] font-serif text-2xl text-[#690606]">
              R
            </div>

            <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[#faf6ed] text-center text-[#690606] shadow-xl">
              <span className="font-serif text-5xl">MYP</span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#a47b3e]">
                Connect & Grow
              </span>
            </div>

            <p className="absolute bottom-3 left-0 right-0 text-center text-[10px] uppercase tracking-[0.25em] text-[#e4c994]">
              Ideas · Perspectives · Possibilities
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-24">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                A Connected Learning Experience
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
                Learning That Relates to Life.
              </h2>

              <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-lg leading-9 text-[#756a62] md:text-xl">
                The MYP encourages learners to see connections between
                different areas of knowledge and the world around them.
              </p>

              <p className="mt-7 border-l-2 border-[#bd914b] pl-6 font-serif text-2xl leading-relaxed text-[#8a6b49]">
                Learning becomes more meaningful when ideas connect with
                experiences beyond the classroom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interdisciplinary Learning */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Inquiry & Interdisciplinary Learning
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              {interdisciplinary?.heading ||
                "Interdisciplinary and Inquiry-based Learning"}
            </h2>

            <p className="mt-6 text-base leading-8 text-[#756a62]">
              {interdisciplinary?.paragraphs?.[0]}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {learningConnections.map((item) => (
              <article
                key={item.number}
                className="group border border-[#eee3d2] bg-[#fffdf9] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#bd914b] hover:shadow-xl md:p-10"
              >
                <span className="font-serif text-5xl text-[#bd914b]">
                  {item.number}
                </span>

                <div className="my-8 h-px w-full bg-[#eee3d2] transition-colors group-hover:bg-[#bd914b]" />

                <h3 className="font-serif text-2xl text-[#690606]">
                  {item.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#81756c]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approaches to Learning */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[390px] overflow-hidden bg-[#730404] p-9 text-[#fffdf9] md:min-h-[450px] md:p-12">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#bd914b]/40" />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#bd914b]/50" />

            <div className="relative flex h-full flex-col justify-between">
              <p className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
                Approaches to Learning
              </p>

              <div>
                <h2 className="font-serif text-5xl leading-tight md:text-6xl">
                  Skills for
                  <br />
                  Every
                  <br />
                  Next Step.
                </h2>

                <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
              </div>

              <p className="max-w-xs text-sm leading-7 text-[#f0e4d3]">
                Developing skills that help learners become independent,
                adaptable and thoughtful.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Skills for Lifelong Learning
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              Learning How to Learn.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#756a62]">
              Through the MYP, learners develop approaches to learning that
              support them in organising their work, thinking creatively,
              researching effectively and working with others.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-3">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="flex items-center gap-3 border-b border-[#eee3d2] py-4"
                >
                  <span className="font-serif text-lg text-[#bd914b]">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-medium text-[#690606]">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Future Pathways */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[1fr_0.8fr] md:items-center">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Looking Ahead
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
                {future?.heading || "Preparing for Future Pathways"}
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#756a62]">
                {future?.paragraphs?.[0]}
              </p>
            </div>

            <div className="border-l-2 border-[#bd914b] bg-[#fffdf9] p-8 md:p-10">
              <p className="font-serif text-3xl leading-snug text-[#690606] md:text-4xl">
                Confidence to Explore. Skills to Adapt. Perspective to Grow.
              </p>

              <div className="mt-8 h-px w-full bg-[#eee3d2]" />

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3e]">
                The Journey Continues
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_0.7fr] md:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#e4c994]">
              Explore the MYP
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Connect Ideas. Discover Possibilities.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#f0e4d3]">
              Discover how inquiry, interdisciplinary learning and the
              development of skills can support learners through this
              important stage of growth.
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
                {future?.bullets?.[0] || "Explore the MYP Learning Approach"}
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
          Preparing Thoughtful Learners for a Connected World.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />
      </section>
    </main>
  );
}

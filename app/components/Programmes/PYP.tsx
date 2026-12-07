
import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function PYP({ sections }: Props) {
  const intro = sections[0];
  const inquiry = sections[1];
  const wholeChild = sections[2];

  const learningSteps = [
    {
      number: "01",
      title: "Ask Questions",
      description:
        "Learners begin with curiosity, ask meaningful questions and explore what they want to understand.",
      symbol: "?",
    },
    {
      number: "02",
      title: "Explore Ideas",
      description:
        "They investigate topics, connect ideas and discover different ways of looking at the world.",
      symbol: "↗",
    },
    {
      number: "03",
      title: "Share Understanding",
      description:
        "Learners communicate their thinking, collaborate with others and reflect on their discoveries.",
      symbol: "✳",
    },
  ];

  const learnerQualities = [
    "Curiosity",
    "Communication",
    "Collaboration",
    "Reflection",
    "Creativity",
    "Responsibility",
  ];

  return (
    <main className="bg-[#fffdf9] text-[#756a62]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#d8c39e]/60" />
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#d8c39e]/60" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a47b3e]">
              International Baccalaureate / PYP
            </p>

            <h1 className="max-w-3xl font-serif text-6xl leading-[1.05] text-[#690606] md:text-8xl">
              Little
              <br />
              Questions.
              <br />
              <span className="text-[#bd914b]">Big Ideas.</span>
            </h1>

            <div className="mt-8 h-[2px] w-20 bg-[#bd914b]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#756a62] md:text-lg">
              {intro?.heading ||
                "Building Strong Foundations Through Curiosity and Inquiry."}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#81756c]">
              {intro?.paragraphs?.[0]}
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-4 bg-[#730404] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#8c1717]"
            >
              Enquire About the PYP
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Curiosity-inspired visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-[#730404] p-9 text-[#fffdf9] md:min-h-[460px] md:p-12">
              <div className="absolute -right-10 top-16 h-48 w-48 rounded-full border border-[#bd914b]/50" />
              <div className="absolute -right-2 top-24 h-32 w-32 rounded-full border border-[#bd914b]/50" />
              <div className="absolute bottom-20 right-16 h-20 w-20 rounded-full bg-[#bd914b]/20" />

              <div className="relative flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
                  MGS · PYP
                </span>
                <span className="h-3 w-3 rounded-full bg-[#bd914b]" />
              </div>

              <div className="relative">
                <p className="font-serif text-5xl leading-tight md:text-6xl">
                  Wonder
                  <br />
                  Leads to
                  <br />
                  Discovery.
                </p>

                <div className="mt-7 h-px w-20 bg-[#bd914b]" />

                <p className="mt-5 max-w-xs text-sm leading-7 text-[#f0e4d3]">
                  A learning journey shaped by questions, exploration and
                  meaningful connections.
                </p>
              </div>

              <p className="relative text-xs uppercase tracking-[0.2em] text-[#e4c994]">
                Learning Begins with Curiosity
              </p>
            </div>

            <div className="absolute -bottom-5 -left-5 flex h-24 w-24 items-center justify-center rounded-full border border-[#bd914b] bg-[#faf6ed] font-serif text-4xl text-[#690606]">
              ?
            </div>
          </div>
        </div>
      </section>

      {/* PYP Introduction */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-24">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Learning Through Inquiry
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
                {inquiry?.heading || "Learning Through Inquiry"}
              </h2>

              <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-lg leading-9 text-[#756a62] md:text-xl">
                {inquiry?.paragraphs?.[0]}
              </p>

              <p className="mt-8 border-l-2 border-[#bd914b] pl-6 font-serif text-2xl leading-relaxed text-[#8a6b49]">
                Learning is not just about finding answers. It is also about
                developing the confidence to ask better questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Journey */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              The Inquiry Journey
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              From a Question to a New Discovery.
            </h2>

            <p className="mt-5 text-base leading-8 text-[#81756c]">
              Learners explore ideas through a process of questioning,
              investigating, communicating and reflecting.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {learningSteps.map((step, index) => (
              <article
                key={step.number}
                className="relative border border-[#eee3d2] bg-[#fffdf9] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#bd914b] hover:shadow-lg md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl text-[#bd914b]">
                    {step.number}
                  </span>

                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d8c39e] font-serif text-3xl text-[#690606]">
                    {step.symbol}
                  </span>
                </div>

                <div className="my-8 h-px bg-[#eee3d2]" />

                <h3 className="font-serif text-2xl text-[#690606]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#81756c]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Developing the Whole Child */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[1fr_0.9fr] md:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Growing Beyond Academics
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              {wholeChild?.heading || "Developing the Whole Child"}
            </h2>

            <p className="mt-7 text-base leading-8 text-[#756a62]">
              {wholeChild?.paragraphs?.[0]}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {learnerQualities.map((quality) => (
                <span
                  key={quality}
                  className="border border-[#d8c39e] bg-[#faf6ed] px-4 py-3 text-xs font-medium text-[#690606]"
                >
                  {quality}
                </span>
              ))}
            </div>
          </div>

          {/* Whole-child visual */}
          <div className="relative mx-auto flex min-h-[390px] w-full max-w-md items-center justify-center bg-[#faf6ed] p-8">
            <div className="absolute h-72 w-72 rounded-full border border-[#d8c39e]" />
            <div className="absolute h-56 w-56 rounded-full border border-[#bd914b]" />

            <div className="relative flex h-40 w-40 flex-col items-center justify-center rounded-full bg-[#730404] text-center text-white shadow-xl">
              <span className="font-serif text-5xl">MGS</span>
              <span className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#e4c994]">
                Whole Child
              </span>
            </div>

            <span className="absolute left-8 top-14 rounded-full border border-[#d8c39e] bg-[#fffdf9] px-4 py-2 text-xs text-[#690606]">
              Thinking
            </span>

            <span className="absolute right-5 top-24 rounded-full border border-[#d8c39e] bg-[#fffdf9] px-4 py-2 text-xs text-[#690606]">
              Creating
            </span>

            <span className="absolute bottom-16 left-7 rounded-full border border-[#d8c39e] bg-[#fffdf9] px-4 py-2 text-xs text-[#690606]">
              Exploring
            </span>

            <span className="absolute bottom-10 right-5 rounded-full border border-[#d8c39e] bg-[#fffdf9] px-4 py-2 text-xs text-[#690606]">
              Connecting
            </span>
          </div>
        </div>
      </section>

      {/* PYP CTA */}
      <section className="bg-[#730404] px-6 py-20 text-[#fffdf9] md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_0.8fr] md:items-center">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#e4c994]">
              Discover the PYP
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              A Strong Beginning for a Lifelong Learning Journey.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#f0e4d3]">
              Explore the PYP learning approach and speak with the school team
              to understand age and grade eligibility.
            </p>
          </div>

          <div className="border border-[#bd914b]/60 p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
              Take the Next Step
            </p>

            <div className="mt-8 space-y-4">
              {wholeChild?.bullets?.map((bullet, index) => (
                <Link
                  key={bullet}
                  href="/contact"
                  className="flex items-center justify-between gap-4 border-b border-[#bd914b]/40 pb-5 text-sm font-medium text-[#fffdf9] transition-colors hover:text-[#e4c994]"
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
      <section className="bg-[#faf6ed] px-6 py-16 text-center md:px-12 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
          Maharishi Global School
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight text-[#690606] md:text-5xl">
          Nurturing Curiosity Today. Inspiring Possibilities for Tomorrow.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />
      </section>
    </main>
  );
}

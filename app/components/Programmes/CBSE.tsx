
import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

const learningPillars = [
  {
    number: "01",
    title: "Subject Knowledge",
    description:
      "Building a strong understanding of subjects and essential academic concepts.",
    symbol: "K",
  },
  {
    number: "02",
    title: "Critical Thinking",
    description:
      "Encouraging learners to analyse information, ask questions and solve problems.",
    symbol: "T",
  },
  {
    number: "03",
    title: "Creative Expression",
    description:
      "Making room for imagination, communication and creative exploration.",
    symbol: "C",
  },
  {
    number: "04",
    title: "Life Skills",
    description:
      "Developing responsibility, confidence and skills for everyday life.",
    symbol: "L",
  },
];

export default function CBSE({ sections }: Props) {
  const introduction = sections?.[0];
  const balancedLearning = sections?.[1];
  const cbsePathway = sections?.[2];

  return (
    <main className="overflow-hidden bg-[#fffdf9] text-[#756a62]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#730404] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#bd914b]/30" />
        <div className="absolute -right-5 -top-5 h-52 w-52 rounded-full border border-[#bd914b]/30" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d8c39e]">
              MGS · Academic Programmes
            </p>

            <h1 className="mt-8 font-serif text-7xl leading-none text-[#fffdf9] md:text-9xl">
              CBSE
            </h1>

            <div className="my-8 h-[2px] w-20 bg-[#bd914b]" />

            <h2 className="max-w-2xl font-serif text-2xl leading-relaxed text-[#f3e5d6] md:text-3xl">
              {introduction?.heading}
            </h2>

            {introduction?.paragraphs?.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 max-w-2xl text-sm leading-8 text-[#eadbd0] md:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative flex aspect-[4/5] flex-col justify-between border border-[#bd914b]/50 bg-[#faf6ed] p-8 md:p-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a47b3e]">
                  Education
                </span>
                <span className="h-3 w-3 rounded-full bg-[#bd914b]" />
              </div>

              <div>
                <p className="font-serif text-8xl text-[#730404] md:text-9xl">
                  360°
                </p>
                <div className="mt-5 h-[2px] w-16 bg-[#bd914b]" />
                <h3 className="mt-6 font-serif text-2xl leading-snug text-[#690606]">
                  Learning for a Changing World.
                </h3>
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a47b3e]">
                Knowledge · Growth · Readiness
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BALANCED LEARNING */}
      <section className="px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">

            <div className="relative bg-[#faf6ed] p-9 md:p-12">
              <span className="absolute right-8 top-5 font-serif text-8xl text-[#d8c39e]/70">
                01
              </span>

              <div className="relative pt-12">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
                  A Holistic Experience
                </p>

                <h2 className="mt-6 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                  Beyond Textbooks. Towards Understanding.
                </h2>

                <div className="mt-8 h-[2px] w-16 bg-[#bd914b]" />
              </div>
            </div>

            <div className="pt-2">
              <h3 className="font-serif text-3xl leading-snug text-[#690606] md:text-4xl">
                {balancedLearning?.heading}
              </h3>

              {balancedLearning?.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-6 text-base leading-8 text-[#756a62]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* LEARNING PILLARS */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
              A Balanced School Experience
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              Learning That Shapes The Whole Learner.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#756a62]">
              Education brings together academic understanding, personal
              development and meaningful experiences.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {learningPillars.map((pillar) => (
              <div
                key={pillar.number}
                className="group border border-[#eee3d2] bg-[#fffdf9] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#bd914b] hover:shadow-lg md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#bd914b]">
                    {pillar.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d8c39e] font-serif text-2xl text-[#730404] transition-colors group-hover:bg-[#730404] group-hover:text-[#fffdf9]">
                    {pillar.symbol}
                  </span>
                </div>

                <h3 className="mt-9 font-serif text-2xl text-[#690606]">
                  {pillar.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#756a62]">
                  {pillar.description}
                </p>

                <div className="mt-7 h-[2px] w-10 bg-[#bd914b] transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CBSE AT MGS */}
      <section className="px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden bg-[#730404] lg:grid-cols-[0.4fr_0.6fr]">

          <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden border-b border-[#bd914b]/30 p-10 lg:border-b-0 lg:border-r">
            <div className="absolute h-64 w-64 rounded-full border border-[#bd914b]/40" />
            <div className="absolute h-48 w-48 rounded-full border border-[#bd914b]/40" />

            <span className="relative font-serif text-8xl text-[#d8c39e]">
              MGS
            </span>
          </div>

          <div className="p-9 md:p-14 lg:p-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d8c39e]">
              Your Academic Journey
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#fffdf9] md:text-5xl">
              {cbsePathway?.heading}
            </h2>

            {cbsePathway?.paragraphs?.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 text-sm leading-8 text-[#f0e2d6] md:text-base"
              >
                {paragraph}
              </p>
            ))}

            {cbsePathway?.bullets?.map((bullet, index) => (
              <Link
                key={index}
                href="/contact"
                className="mt-9 inline-flex items-center gap-4 border border-[#d8c39e] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#fffdf9] transition-all duration-300 hover:bg-[#d8c39e] hover:text-[#690606]"
              >
                {bullet}
                <span>→</span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#faf6ed] px-6 py-20 text-center md:px-12 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
          Learning With Purpose
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
          Strong Foundations Today. Greater Possibilities Tomorrow.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />
      </section>

    </main>
  );
}


import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function StudentSupportServices({ sections }: Props) {
  const intro = sections[0];
  const support = sections[1];
  const wellbeing = sections[2];

  const supportAreas = [
    {
      number: "01",
      title: "Academic Guidance",
      description:
        "Helping learners navigate academic challenges and build confidence in their learning journey.",
      label: "Learning",
    },
    {
      number: "02",
      title: "Pastoral Care",
      description:
        "Encouraging positive relationships, belonging and a respectful school environment.",
      label: "Belonging",
    },
    {
      number: "03",
      title: "Wellbeing Support",
      description:
        "Creating opportunities for learners to express concerns and access appropriate support.",
      label: "Wellbeing",
    },
  ];

  return (
    <main className="bg-[#fffdf9] text-[#756a62]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a47b3e]">
              Programmes / Student Support
            </p>

            <h1 className="max-w-3xl font-serif text-5xl leading-[1.12] text-[#690606] md:text-7xl">
              {intro?.heading || "Every Learner Matters."}
            </h1>

            <div className="mt-8 h-[2px] w-20 bg-[#bd914b]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#756a62] md:text-lg">
              {intro?.paragraphs?.[0]}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[#d8c39e]" />
            <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full border border-[#d8c39e]" />

            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden bg-[#730404] p-9 text-[#fffdf9] md:min-h-[420px] md:p-12">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
                  MGS
                </span>
                <span className="h-10 w-10 rounded-full border border-[#bd914b]" />
              </div>

              <div>
                <p className="font-serif text-4xl leading-tight md:text-5xl">
                  Seen.
                  <br />
                  Heard.
                  <br />
                  Supported.
                </p>
                <div className="mt-7 h-px w-full bg-[#bd914b]/60" />
                <p className="mt-5 max-w-xs text-sm leading-7 text-[#f0e4d3]">
                  A supportive environment where every learner can find their
                  place and move forward with confidence.
                </p>
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-[#e4c994]">
                Growing Together
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Supporting Every Learner */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Our Approach
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                {support?.heading || "Supporting Every Learner"}
              </h2>

              <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />
            </div>

            <div className="border-l-2 border-[#d8c39e] pl-7 md:pl-10">
              <p className="text-base leading-8 text-[#756a62] md:text-lg">
                {support?.paragraphs?.[0]}
              </p>

              <p className="mt-8 font-serif text-2xl leading-relaxed text-[#8a6b49] md:text-3xl">
                Every learner deserves the opportunity to feel valued,
                included and encouraged.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Areas */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              A Whole-Learner Approach
            </p>

            <h2 className="font-serif text-4xl text-[#690606] md:text-5xl">
              Different Needs. Thoughtful Support.
            </h2>

            <p className="mt-5 leading-8 text-[#756a62]">
              Support may take different forms depending on each learner's
              circumstances and the services available within the school.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {supportAreas.map((area) => (
              <article
                key={area.number}
                className="group border border-[#eee3d2] bg-[#fffdf9] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#bd914b] hover:shadow-lg md:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-[#bd914b]">
                    {area.number}
                  </span>
                  <span className="border border-[#d8c39e] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#a47b3e]">
                    {area.label}
                  </span>
                </div>

                <div className="my-8 h-px w-full bg-[#eee3d2] transition-colors group-hover:bg-[#bd914b]" />

                <h3 className="font-serif text-2xl text-[#690606]">
                  {area.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#81756c]">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Working Together */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_0.85fr] md:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              Family & School Partnership
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              {wellbeing?.heading || "Working Together for Learner Wellbeing"}
            </h2>

            <p className="mt-7 text-base leading-8 text-[#756a62]">
              {wellbeing?.paragraphs?.[0]}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {wellbeing?.bullets?.map((bullet, index) => (
                <span
                  key={index}
                  className="border-l-2 border-[#bd914b] bg-[#faf6ed] px-5 py-3 text-sm font-medium text-[#690606]"
                >
                  {bullet}
                </span>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#730404] p-9 text-[#fffdf9] md:p-12">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#bd914b]/50" />
            <div className="absolute -right-7 -top-7 h-32 w-32 rounded-full border border-[#bd914b]/40" />

            <div className="relative">
              <p className="text-xs uppercase tracking-[0.25em] text-[#e4c994]">
                We Are Here to Listen
              </p>

              <h3 className="mt-8 font-serif text-4xl leading-tight md:text-5xl">
                A conversation can be the first step.
              </h3>

              <p className="mt-6 text-sm leading-7 text-[#f0e4d3]">
                Families are welcome to connect with the relevant school team
                to discuss concerns confidentially and understand the
                available support process.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-4 border border-[#d8c39e] px-6 py-4 text-sm font-semibold text-[#fffdf9] transition-all duration-300 hover:bg-[#fffdf9] hover:text-[#730404]"
              >
                Contact Our School Team
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-[#eee3d2] bg-[#faf6ed] px-6 py-16 text-center md:px-12 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
          Maharishi Global School
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl leading-tight text-[#690606] md:text-5xl">
          Every Learner Deserves to Belong, Grow and Thrive.
        </h2>

        <div className="mx-auto mt-7 h-[2px] w-16 bg-[#bd914b]" />
      </section>
    </main>
  );
}

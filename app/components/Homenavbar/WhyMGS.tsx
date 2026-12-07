
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function WhyMGS({ sections }: Props) {
  return (
    <main className="overflow-hidden bg-[#fbfaf6] text-[#342b27]">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-[#edf2ed] px-5 py-16 sm:px-8 md:py-24">
        <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-[#9eaa99]/30" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full border border-[#c59139]/30" />
        <div className="pointer-events-none absolute -bottom-32 left-[-80px] h-72 w-72 rounded-full bg-[#dce7dc]/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Hero text */}
          <div className="relative">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#c59139]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9a7138]">
                The MGS Difference
              </p>
            </div>

            <h1 className="max-w-3xl font-serif text-5xl font-medium leading-[1.12] tracking-tight text-[#730404] sm:text-6xl lg:text-[72px]">
              Education
              <br />
              <span className="italic text-[#a77d43]">Beyond</span> the
              <br />
              Ordinary.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-[#66716a] sm:text-base">
              Discover an educational environment that encourages curiosity,
              inspires creativity and supports the all-round development of
              every learner.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#730404] text-lg text-white">
                ↘
              </span>
              <p className="text-xs font-semibold tracking-wide text-[#62564e]">
                Explore what makes MGS special
              </p>
            </div>
          </div>

          {/* Hero visual card */}
          <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[28px] border border-[#c59139]/40" />

            <div className="relative overflow-hidden rounded-[26px] bg-[#730404] p-8 text-white shadow-[0_24px_60px_rgba(70,20,15,0.15)] sm:p-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#e4c58d]">
                Our Philosophy
              </p>

              <div className="my-10">
                <span className="font-serif text-7xl leading-none text-[#e4c58d]">
                  “
                </span>

                <h2 className="-mt-2 font-serif text-3xl leading-snug sm:text-4xl">
                  Every learner has the potential to shine.
                </h2>
              </div>

              <div className="h-px w-full bg-white/20" />

              <div className="mt-6 flex items-end justify-between gap-4">
                <p className="max-w-[220px] text-xs leading-6 text-white/70">
                  Nurturing knowledge, confidence and character for life.
                </p>

                <span className="font-serif text-4xl text-[#e4c58d]">
                  MGS
                </span>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 rounded-xl border border-[#e9dfce] bg-white px-5 py-3 shadow-lg sm:-left-7">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#a77d43]">
                Learning with purpose
              </p>
              <p className="mt-1 font-serif text-lg text-[#730404]">
                Growing with values
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strengths section */}
      <section className="px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a77d43]">
                Discover Our Strengths
              </p>

              <h2 className="max-w-2xl font-serif text-4xl leading-tight text-[#730404] sm:text-5xl">
                An Experience Beyond the Classroom
              </h2>

              <div className="mt-5 h-[3px] w-16 rounded-full bg-[#c59139]" />
            </div>

            <p className="max-w-md text-sm leading-8 text-[#77716b] md:ml-auto">
              We believe education is more than academic learning. It is about
              discovering abilities, building relationships and preparing
              students for life.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((section, index) => (
              <article
                key={`${section.heading ?? "feature"}-${index}`}
                className="group relative overflow-hidden rounded-[22px] border border-[#eae4d8] bg-white p-7 shadow-[0_8px_30px_rgba(45,35,25,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d2b47e] hover:shadow-[0_18px_45px_rgba(45,35,25,0.08)] sm:p-9"
              >
                {/* Card top accent */}
                <div className="absolute left-0 top-0 h-1 w-16 bg-[#c59139] transition-all duration-300 group-hover:w-full" />

                <div className="mb-7 flex items-center justify-between">
                  <span className="font-serif text-5xl text-[#e2d2b5]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eadfc9] text-lg text-[#730404] transition-all duration-300 group-hover:border-[#730404] group-hover:bg-[#730404] group-hover:text-white">
                    ↗
                  </span>
                </div>

                {section.heading && (
                  <h3 className="mb-5 max-w-xl font-serif text-2xl leading-snug text-[#730404] sm:text-3xl">
                    {section.heading}
                  </h3>
                )}

                <div className="mb-6 h-[2px] w-10 rounded-full bg-[#c59139] transition-all duration-300 group-hover:w-16" />

                {section.paragraphs?.map((paragraph, i) => (
                  <p
                    key={i}
                    className="mb-4 text-sm leading-8 text-[#6e6964] sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets?.length ? (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-7 text-[#6e6964]"
                      >
                        <span className="mt-[10px] h-2 w-2 shrink-0 rounded-full bg-[#c59139]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing section */}
      <section className="px-5 pb-16 sm:px-8 md:pb-24">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] border border-[#e9dfce] bg-[#f1f3ec] px-6 py-12 text-center sm:px-12 md:py-16">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-[#c59139]/20" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full border border-[#aab8a7]/40" />

          <div className="relative mx-auto max-w-3xl">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a77d43]">
              Our Commitment
            </p>

            <h2 className="font-serif text-3xl leading-tight text-[#730404] sm:text-4xl md:text-5xl">
              Learning Today,
              <span className="italic text-[#a77d43]">
                {" "}Leading Tomorrow.
              </span>
            </h2>

            <div className="mx-auto mt-6 h-[3px] w-16 rounded-full bg-[#c59139]" />

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#6e746b] sm:text-base">
              At Maharishi Global School, we aim to nurture confident,
              compassionate and responsible learners prepared for the future.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

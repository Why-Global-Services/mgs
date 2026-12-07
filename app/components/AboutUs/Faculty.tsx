
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function Faculty({ sections }: Props) {
  const introduction = sections?.[0];
  const professionalGrowth = sections?.[1];
  const faculty = sections?.[2];

  return (
    <main className="min-h-screen bg-[#fffdf9] text-[#756a62]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#faf6ed] px-6 py-20 md:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#a47b3e]">
              The People Behind Learning
            </p>

            <h1 className="max-w-3xl font-serif text-4xl leading-[1.15] text-[#690606] sm:text-5xl md:text-6xl lg:text-7xl">
              {introduction?.heading || "Dedicated Professionals. Meaningful Learning Relationships."}
            </h1>

            <div className="mt-8 h-[2px] w-20 bg-[#bd914b]" />

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#756a62] md:text-lg">
              {introduction?.paragraphs?.[0] ||
                "Our faculty members create engaging, purposeful and supportive learning experiences that inspire every learner to grow."}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#d8c39e]" />

            <div className="relative flex min-h-[350px] flex-col justify-between bg-[#730404] p-8 text-[#fffdf9] md:min-h-[420px] md:p-12">
              <span className="text-xs uppercase tracking-[0.3em] text-[#e2c99e]">
                Maharishi Global School
              </span>

              <div>
                <span className="mb-5 block font-serif text-7xl text-[#bd914b]">
                  “
                </span>

                <h2 className="font-serif text-3xl leading-snug md:text-4xl">
                  Great teaching begins with meaningful connections.
                </h2>
              </div>

              <div className="h-px w-full bg-[#bd914b]/60" />

              <p className="text-xs uppercase tracking-[0.2em] text-[#e2c99e]">
                Inspire. Guide. Empower.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching and Professional Growth */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Our Approach
              </p>

              <h2 className="max-w-2xl font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                {professionalGrowth?.heading || "Teaching and Professional Growth"}
              </h2>
            </div>

            <span className="font-serif text-6xl text-[#d8c39e] md:text-7xl">
              01
            </span>
          </div>

          <div className="grid gap-10 border-t border-[#eee3d2] pt-10 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
            <div>
              <p className="max-w-xs font-serif text-2xl leading-relaxed text-[#730404]">
                Learning is a journey of collaboration, reflection and growth.
              </p>
            </div>

            <div>
              <p className="text-base leading-8 text-[#756a62] md:text-lg">
                {professionalGrowth?.paragraphs?.[0] ||
                  "Teaching and learning at MGS are strengthened through collaboration, reflective practice and ongoing professional development."}
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  "Collaborative Planning",
                  "Reflective Practice",
                  "Continuous Growth",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="border-l-2 border-[#bd914b] bg-[#faf6ed] px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <span className="mb-3 block text-xs text-[#a47b3e]">
                      0{index + 1}
                    </span>

                    <p className="font-serif text-lg text-[#690606]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Faculty */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                The MGS Community
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#690606] md:text-6xl">
                {faculty?.heading || "Meet Our Faculty"}
              </h2>

              <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />

              <p className="mt-7 max-w-xl text-base leading-8 text-[#756a62] md:text-lg">
                {faculty?.paragraphs?.[0] ||
                  "Meet our faculty and discover the people who contribute to the learning journey across our programmes and specialist areas."}
              </p>

              {faculty?.bullets?.length ? (
                <div className="mt-8 flex flex-col items-start gap-4">
                  {faculty.bullets.map((bullet, index) => (
                    <div
                      key={`${bullet}-${index}`}
                      className="inline-flex items-center gap-3 border-b border-[#bd914b] pb-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#730404]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#bd914b]" />
                      {bullet}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="relative">
              <div className="absolute -bottom-4 -left-4 h-full w-full border border-[#d8c39e]" />

              <div className="relative flex min-h-[320px] flex-col justify-center bg-[#730404] p-9 text-center md:min-h-[400px] md:p-14">
                <span className="font-serif text-7xl text-[#bd914b]">
                  MGS
                </span>

                <h3 className="mt-5 font-serif text-3xl leading-snug text-[#fffdf9] md:text-4xl">
                  Every learner deserves a teacher who inspires possibility.
                </h3>

                <p className="mt-6 text-xs uppercase tracking-[0.25em] text-[#e2c99e]">
                  Dedicated to Every Learner
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="px-6 py-16 text-center md:px-12 md:py-20">
        <p className="mx-auto max-w-3xl font-serif text-2xl leading-relaxed text-[#690606] md:text-3xl">
          Strong Relationships. Thoughtful Teaching. Meaningful Growth.
        </p>

        <div className="mx-auto mt-7 h-[2px] w-16 bg-[#bd914b]" />
      </section>
    </main>
  );
}

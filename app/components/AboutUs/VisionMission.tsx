
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function VisionMission({ sections }: Props) {
  const vision = sections[0];
  const mission = sections[1];
  const action = sections[2];

  return (
    <main className="overflow-hidden bg-[#fffdf9] text-[#342522]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#730404] px-5 py-20 text-white sm:px-8 md:py-28 lg:px-12">
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-8 -top-12 h-64 w-64 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-[1280px]">
          <p className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#d8c39e]">
            <span className="h-[2px] w-9 bg-[#bd914b]" />
            Maharishi Global School
          </p>

          <div className="grid items-end gap-10 md:grid-cols-[1fr_0.65fr]">
            <div>
              <h1 className="font-serif text-5xl leading-[1.1] sm:text-6xl md:text-7xl lg:text-[86px]">
                Our Vision.
                <span className="block italic text-[#d8c39e]">
                  Our Mission.
                </span>
              </h1>
            </div>

            <div className="border-l border-[#d8c39e]/50 pl-6 md:pb-3">
              <p className="text-sm leading-8 text-white/80 sm:text-base">
                Guiding every learner towards knowledge, confidence,
                compassion and a meaningful future.
              </p>
            </div>
          </div>

          <div className="mt-16 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d8c39e]">
            <span>Our Purpose</span>
            <span className="h-px w-14 bg-[#bd914b]" />
            <span>Our Direction</span>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1280px]">

          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#a47b3e]">
              What Guides Us
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#690606] sm:text-5xl">
              The Foundation of Everything We Do.
            </h2>

            <div className="mt-6 h-[3px] w-16 bg-[#bd914b]" />
          </div>

          <div className="grid gap-7 lg:grid-cols-2">

            {/* Vision Panel */}
            {vision && (
              <article className="group relative overflow-hidden rounded-[26px] border border-[#eee3d2] bg-[#faf6ed] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(70,30,10,0.08)] sm:p-11 md:min-h-[390px]">
                <span className="absolute -right-3 -top-10 font-serif text-[180px] leading-none text-[#730404]/[0.04]">
                  V
                </span>

                <div className="relative">
                  <div className="mb-10 flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#730404] font-serif text-2xl text-white">
                      V
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a47b3e]">
                      01 / Our Vision
                    </span>
                  </div>

                  <h3 className="font-serif text-4xl text-[#690606] sm:text-5xl">
                    {vision.heading}
                  </h3>

                  {vision.paragraphs?.map((paragraph, index) => (
                    <p
                      key={index}
                      className="mt-7 max-w-xl text-sm leading-8 text-[#756a62] sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <div className="mt-9 h-[2px] w-14 bg-[#bd914b] transition-all duration-300 group-hover:w-24" />
                </div>
              </article>
            )}

            {/* Mission Panel */}
            {mission && (
              <article className="group relative overflow-hidden rounded-[26px] bg-[#730404] p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(70,30,10,0.15)] sm:p-11 md:min-h-[390px]">
                <span className="absolute -right-3 -top-10 font-serif text-[180px] leading-none text-white/[0.05]">
                  M
                </span>

                <div className="relative">
                  <div className="mb-10 flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d8c39e]/50 font-serif text-2xl text-[#d8c39e]">
                      M
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d8c39e]">
                      02 / Our Mission
                    </span>
                  </div>

                  <h3 className="font-serif text-4xl text-white sm:text-5xl">
                    {mission.heading}
                  </h3>

                  {mission.paragraphs?.map((paragraph, index) => (
                    <p
                      key={index}
                      className="mt-7 max-w-xl text-sm leading-8 text-white/80 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <div className="mt-9 h-[2px] w-14 bg-[#bd914b] transition-all duration-300 group-hover:w-24" />
                </div>
              </article>
            )}

          </div>
        </div>
      </section>

      {/* Vision and Mission in Action */}
      {action && (
        <section className="bg-[#faf6ed] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1280px]">

            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">

              <div>
                <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#a47b3e]">
                  03 / Putting Purpose into Practice
                </p>

                <h2 className="font-serif text-4xl leading-tight text-[#690606] sm:text-5xl md:text-6xl">
                  {action.heading}
                </h2>

                <div className="mt-7 h-[3px] w-16 bg-[#bd914b]" />
              </div>

              <div className="rounded-[24px] border border-[#eee3d2] bg-white p-8 shadow-[0_12px_35px_rgba(70,30,10,0.05)] sm:p-12">
                <span className="font-serif text-6xl leading-none text-[#bd914b]">
                  “
                </span>

                {action.paragraphs?.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mt-3 text-base leading-9 text-[#756a62] sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="mt-8 flex items-center gap-3">
                  <span className="h-[2px] w-10 bg-[#bd914b]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a47b3e]">
                    The MGS Approach
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* Closing Section */}
      <section className="px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px] border-y border-[#eee3d2] py-14 text-center sm:py-20">

          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a47b3e]">
            Maharishi Global School
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-[#690606] sm:text-5xl md:text-6xl">
            Inspiring Minds.
            <span className="block italic text-[#bd914b]">
              Shaping Futures.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#756a62]">
            Every learner has the potential to make a difference.
            Our vision and mission help make that possibility a reality.
          </p>

        </div>
      </section>

    </main>
  );
}


import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function Infrastructure({ sections }: Props) {
  const introduction = sections?.[0];
  const learningSpaces = sections?.[1];
  const facilities = sections?.[2];

  const facilityItems = [
    {
      number: "01",
      title: "Academic Learning",
      description:
        "Spaces that encourage focused learning, inquiry and academic development.",
    },
    {
      number: "02",
      title: "Reading & Research",
      description:
        "Resources and environments that support exploration, reading and independent research.",
    },
    {
      number: "03",
      title: "Creative Expression",
      description:
        "Opportunities for learners to explore creativity, imagination and artistic interests.",
    },
    {
      number: "04",
      title: "Physical Education",
      description:
        "Spaces that encourage movement, participation and physical development.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf9] text-[#756a62]">

      {/* HERO SECTION */}
      <section className="relative bg-[#faf6ed] px-6 py-24 md:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="mb-8 flex items-center gap-4">
                <span className="h-[2px] w-12 bg-[#bd914b]" />

                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a47b3e]">
                  Our Campus Infrastructure
                </p>
              </div>

              <h1 className="max-w-3xl font-serif text-5xl leading-[1.12] text-[#690606] md:text-6xl lg:text-7xl">
                {introduction?.heading ||
                  "Purposeful Spaces That Support the Whole Learner."}
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-[#756a62] md:text-lg">
                {introduction?.paragraphs?.[0]}
              </p>

              <div className="mt-10 flex items-center gap-4">
                <span className="h-10 w-10 rounded-full border border-[#bd914b] text-center font-serif text-xl leading-10 text-[#a47b3e]">
                  M
                </span>

                <p className="text-xs uppercase tracking-[0.2em] text-[#a47b3e]">
                  Maharishi Global School
                </p>
              </div>
            </div>

            {/* Architectural-style visual */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -right-5 -top-5 h-full w-full border border-[#d8c39e]" />

              <div className="relative flex min-h-[400px] flex-col justify-between overflow-hidden bg-[#730404] p-9 md:min-h-[470px] md:p-12">

                <div className="absolute -right-12 top-20 h-64 w-64 rounded-full border border-[#bd914b]/30" />

                <div className="absolute -right-5 top-28 h-48 w-48 rounded-full border border-[#bd914b]/30" />

                <p className="relative text-xs uppercase tracking-[0.3em] text-[#e2c99e]">
                  Built Around Learning
                </p>

                <div className="relative">
                  <span className="font-serif text-8xl text-[#bd914b] md:text-9xl">
                    01
                  </span>

                  <h2 className="mt-5 max-w-xs font-serif text-3xl leading-snug text-[#fffdf9] md:text-4xl">
                    A Place to Learn. A Space to Grow.
                  </h2>
                </div>

                <div className="relative flex items-center justify-between border-t border-[#bd914b]/50 pt-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#e2c99e]">
                    MGS Campus
                  </p>

                  <span className="font-serif text-2xl text-[#bd914b]">
                    MGS
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEARNING SPACES */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 lg:grid-cols-[0.45fr_1.55fr]">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                01 / The Environment
              </p>

              <div className="mt-6 h-20 w-px bg-[#d8c39e]" />
            </div>

            <div>
              <h2 className="max-w-3xl font-serif text-4xl leading-tight text-[#690606] md:text-5xl lg:text-6xl">
                {learningSpaces?.heading || "Learning Spaces and Facilities"}
              </h2>

              <p className="mt-8 max-w-4xl text-base leading-8 text-[#756a62] md:text-lg">
                {learningSpaces?.paragraphs?.[0]}
              </p>
            </div>

          </div>

          <div className="mt-16 border-t border-[#eee3d2]">
            <div className="grid md:grid-cols-2">

              {facilityItems.map((item, index) => (
                <div
                  key={item.number}
                  className={`group flex gap-6 border-b border-[#eee3d2] px-2 py-9 transition-colors duration-300 hover:bg-[#faf6ed] md:px-8 ${
                    index % 2 === 0 ? "md:border-r md:border-[#eee3d2]" : ""
                  }`}
                >
                  <span className="font-serif text-4xl text-[#bd914b] transition-colors duration-300 group-hover:text-[#730404]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-serif text-2xl text-[#690606]">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-[#81756c]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* CAMPUS PHILOSOPHY */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-12 md:grid-cols-2">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Beyond the Classroom
              </p>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                More Than Buildings. Spaces for Possibility.
              </h2>
            </div>

            <div className="border-l-2 border-[#bd914b] py-3 pl-7 md:pl-10">
              <p className="font-serif text-2xl leading-relaxed text-[#730404] md:text-3xl">
                The right environment can inspire curiosity, encourage
                collaboration and create meaningful learning experiences.
              </p>
            </div>

          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-3">

            {[
              {
                title: "Explore",
                text: "Encouraging curiosity and discovery through learning.",
              },
              {
                title: "Create",
                text: "Supporting creativity, imagination and expression.",
              },
              {
                title: "Connect",
                text: "Building meaningful relationships and collaboration.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="border-t border-[#d8c39e] pt-6"
              >
                <span className="text-xs text-[#a47b3e]">
                  0{index + 1}
                </span>

                <h3 className="mt-4 font-serif text-3xl text-[#690606]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#81756c]">
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* EXPLORE FACILITIES */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden bg-[#730404] px-8 py-14 md:px-16 md:py-20">

            <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#bd914b]/30" />

            <div className="absolute -right-8 -top-12 h-56 w-56 rounded-full border border-[#bd914b]/30" />

            <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e2c99e]">
                  Discover Our Campus
                </p>

                <h2 className="mt-6 font-serif text-4xl leading-tight text-[#fffdf9] md:text-6xl">
                  {facilities?.heading || "Explore Our Facilities"}
                </h2>

                <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />

                <p className="mt-7 max-w-2xl text-base leading-8 text-[#f0e4d5] md:text-lg">
                  {facilities?.paragraphs?.[0]}
                </p>

                {facilities?.bullets?.map((bullet, index) => (
                  <div
                    key={`${bullet}-${index}`}
                    className="mt-8 inline-flex items-center gap-3 border-b border-[#bd914b] pb-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#fffdf9]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#bd914b]" />
                    {bullet}
                  </div>
                ))}
              </div>

              <div className="relative border border-[#bd914b]/50 p-8 md:p-10">
                <span className="font-serif text-7xl text-[#bd914b]">
                  MGS
                </span>

                <h3 className="mt-6 font-serif text-3xl leading-snug text-[#fffdf9] md:text-4xl">
                  Every Space Has a Purpose.
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#e8d8cb]">
                  Supporting the academic, creative, physical and social
                  development of every learner.
                </p>

                <div className="mt-8 h-px w-full bg-[#bd914b]/50" />

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#e2c99e]">
                  Maharishi Global School
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#faf6ed] px-6 py-16 text-center md:px-12 md:py-20">
        <p className="mx-auto max-w-3xl font-serif text-2xl leading-relaxed text-[#690606] md:text-3xl">
          Purposeful Spaces. Meaningful Experiences. Inspired Learners.
        </p>

        <div className="mx-auto mt-7 h-[2px] w-16 bg-[#bd914b]" />
      </section>

    </main>
  );
}


import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function Cambridge({ sections }: Props) {
  const introduction = sections?.[0];
  const progression = sections?.[1];
  const pathway = sections?.[2];

  return (
    <main className="overflow-hidden bg-[#fffdf9] text-[#756a62]">

      {/* HERO */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#a47b3e]">
                MGS · Academic Programmes
              </p>

              <h1 className="mt-7 font-serif text-6xl leading-[1.1] text-[#690606] md:text-8xl">
                Cambridge
                <span className="mt-2 block text-4xl italic text-[#bd914b] md:text-5xl">
                  Learning Pathway
                </span>
              </h1>

              <div className="my-8 h-[2px] w-20 bg-[#730404]" />

              <h2 className="max-w-2xl font-serif text-xl leading-relaxed text-[#690606] md:text-2xl">
                {introduction?.heading}
              </h2>

              {introduction?.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-6 max-w-2xl text-sm leading-8 text-[#756a62] md:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="relative flex aspect-[4/5] items-end overflow-hidden bg-[#730404] p-9 md:p-12">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#bd914b]/40" />
                <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full border border-[#bd914b]/40" />

                <div className="relative">
                  <span className="font-serif text-8xl text-[#d8c39e] md:text-9xl">
                    C
                  </span>

                  <div className="mt-5 h-[2px] w-16 bg-[#bd914b]" />

                  <p className="mt-5 text-xs uppercase tracking-[0.3em] text-[#fffdf9]">
                    Knowledge · Skills · Confidence
                  </p>
                </div>

                <span className="absolute right-8 top-8 font-serif text-5xl text-[#d8c39e]/50">
                  01
                </span>
              </div>
              <p className="mt-4 text-right text-xs uppercase tracking-[0.2em] text-[#a47b3e]">
                A journey of continuous learning
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PROGRESSION */}
      <section className="px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
                Learning Journey
              </p>

              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                {progression?.heading}
              </h2>
            </div>

            <div>
              {progression?.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-[#756a62]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Build Knowledge",
                description:
                  "Developing subject understanding and a strong foundation for learning.",
              },
              {
                number: "02",
                title: "Apply Skills",
                description:
                  "Using ideas, analysis and problem-solving in meaningful contexts.",
              },
              {
                number: "03",
                title: "Move Forward",
                description:
                  "Building confidence and preparing for the next stage of education.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="border-t-2 border-[#bd914b] bg-[#faf6ed] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="font-serif text-5xl text-[#d8c39e]">
                  {item.number}
                </span>

                <h3 className="mt-7 font-serif text-2xl text-[#690606]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#756a62]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CAMBRIDGE AT MGS */}
      <section className="bg-[#730404] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d8c39e]">
              At Maharishi Global School
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#fffdf9] md:text-5xl">
              A Pathway With Purpose.
            </h2>

            <div className="mt-8 h-[2px] w-16 bg-[#bd914b]" />
          </div>

          <div className="border-l border-[#bd914b]/60 pl-7 md:pl-12">
            <span className="font-serif text-6xl text-[#d8c39e]">
              02
            </span>

            <h3 className="mt-5 font-serif text-3xl text-[#fffdf9]">
              {pathway?.heading}
            </h3>

            {pathway?.paragraphs?.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 text-sm leading-8 text-[#f0e2d6] md:text-base"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-9 flex flex-wrap gap-4">
              {pathway?.bullets?.map((bullet, index) => (
                <Link
                  key={index}
                  href="/contact"
                  className={`inline-flex items-center justify-center border px-6 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    index === 0
                      ? "border-[#d8c39e] bg-[#d8c39e] text-[#690606] hover:bg-[#fffdf9]"
                      : "border-[#d8c39e] text-[#fffdf9] hover:bg-[#fffdf9] hover:text-[#690606]"
                  }`}
                >
                  {bullet}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CLOSING */}
      <section className="px-6 py-20 text-center md:px-12 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
          The Future Starts With Learning
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
          Confidence to Learn. Skills to Grow. Possibilities to Explore.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />
      </section>

    </main>
  );
}

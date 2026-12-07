
import Link from "next/link";
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

const programmes = [
  {
    number: "01",
    short: "PYP",
    title: "The Primary Years Programme",
    description:
      "Building strong foundations through curiosity, exploration and inquiry.",
    path: "/programmes/ib/pyp",
  },
  {
    number: "02",
    short: "MYP",
    title: "The Middle Years Programme",
    description:
      "Connecting learning to life beyond the classroom.",
    path: "/programmes/ib/myp",
  },
  {
    number: "03",
    short: "DP",
    title: "The Diploma Programme",
    description:
      "Academic depth, independent thinking and global opportunity.",
    path: "/programmes/ib/dp",
  },
  {
    number: "04",
    short: "IBCP",
    title: "The Career-related Programme",
    description:
      "Academic learning connected with career-related interests.",
    path: "/programmes/ib/ibcp",
  },
];

export default function IBCurriculum({ sections }: Props) {
  const introduction = sections?.[0];
  const inquiry = sections?.[1];
  const exploration = sections?.[2];

  return (
    <main className="overflow-hidden bg-[#fffdf9] text-[#756a62]">

      {/* HERO */}
      <section className="relative bg-[#730404] px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#bd914b]/30" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#bd914b]/30" />
        <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-[#bd914b]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.35em] text-[#d8c39e]">
              MGS · Academic Programmes
            </p>

            <h1 className="max-w-3xl font-serif text-5xl leading-[1.15] text-[#fffdf9] md:text-7xl">
              International
              <span className="block italic text-[#d8c39e]">
                Baccalaureate
              </span>
              Curriculum
            </h1>

            <div className="my-8 h-[2px] w-20 bg-[#bd914b]" />

            <h2 className="max-w-2xl font-serif text-xl leading-relaxed text-[#f3e5d6] md:text-2xl">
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

          <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-full border border-[#bd914b]/50 p-8">
            <div className="absolute inset-5 rounded-full border border-[#bd914b]/40" />
            <div className="absolute inset-12 rounded-full border border-[#bd914b]/30" />

            <div className="relative text-center">
              <span className="font-serif text-8xl text-[#d8c39e]">
                IB
              </span>
              <p className="mt-4 text-[10px] uppercase tracking-[0.35em] text-[#fffdf9]">
                Learn · Explore · Grow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING THROUGH INQUIRY */}
      <section className="px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
              The IB Philosophy
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              Learning Begins With Curiosity.
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#bd914b]" />

            <p className="mt-7 text-sm leading-8 text-[#81756c]">
              An educational approach that encourages learners to question,
              discover, reflect and understand the world around them.
            </p>
          </div>

          <div className="border-l-2 border-[#d8c39e] py-2 pl-7 md:pl-12">
            <span className="font-serif text-6xl text-[#d8c39e]">01</span>

            <h3 className="mt-5 font-serif text-3xl text-[#690606]">
              {inquiry?.heading}
            </h3>

            {inquiry?.paragraphs?.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 text-base leading-8 text-[#756a62]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* IB PROGRAMMES */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
              Explore Our Learning Pathways
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              {exploration?.heading}
            </h2>

            {exploration?.paragraphs?.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 text-sm leading-8 text-[#756a62] md:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {programmes.map((programme) => (
              <Link
                key={programme.short}
                href={programme.path}
                className="group relative flex min-h-[310px] flex-col justify-between overflow-hidden border border-[#eee3d2] bg-[#fffdf9] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#bd914b] hover:shadow-xl md:p-10"
              >
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border border-[#d8c39e]/50 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative flex items-start justify-between">
                  <span className="text-sm font-semibold tracking-widest text-[#bd914b]">
                    {programme.number}
                  </span>

                  <span className="font-serif text-4xl text-[#d8c39e] transition-colors group-hover:text-[#730404]">
                    {programme.short}
                  </span>
                </div>

                <div className="relative mt-12">
                  <h3 className="max-w-sm font-serif text-2xl leading-snug text-[#690606] md:text-3xl">
                    {programme.title}
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-[#756a62]">
                    {programme.description}
                  </p>

                  <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#a47b3e]">
                    Explore Programme
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#fffdf9] px-6 py-20 text-center md:px-12 lg:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a47b3e]">
          Learning Beyond Boundaries
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
          Developing Thinkers. Inspiring Possibilities.
        </h2>

        <div className="mx-auto mt-8 h-[2px] w-16 bg-[#bd914b]" />

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {exploration?.bullets?.map((bullet, index) => (
            <Link
              key={index}
              href="/contact"
              className={`inline-flex items-center justify-center border px-7 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                index === 0
                  ? "border-[#730404] bg-[#730404] text-white hover:bg-[#8c1717]"
                  : "border-[#d8c39e] bg-transparent text-[#730404] hover:border-[#730404] hover:bg-[#faf6ed]"
              }`}
            >
              {bullet}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

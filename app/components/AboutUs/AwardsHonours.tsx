
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function AwardsHonours({ sections }: Props) {
  const introduction = sections?.[0];
  const recognition = sections?.[1];
  const closing = sections?.[2];

  const achievementAreas = [
    {
      number: "01",
      title: "Academic Excellence",
      description:
        "Celebrating academic progress, dedication and a commitment to learning.",
    },
    {
      number: "02",
      title: "Creativity & Innovation",
      description:
        "Recognising imagination, original thinking and creative contributions.",
    },
    {
      number: "03",
      title: "Sports & Participation",
      description:
        "Valuing sporting spirit, teamwork, participation and perseverance.",
    },
    {
      number: "04",
      title: "Leadership & Service",
      description:
        "Honouring responsibility, collaboration and meaningful contributions to the community.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf9] text-[#756a62]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#730404] px-6 py-24 md:px-12 md:py-32">

        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#bd914b]/25" />
        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full border border-[#bd914b]/25" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">

            <div>
              <div className="mb-8 flex items-center gap-4">
                <span className="h-[2px] w-12 bg-[#bd914b]" />

                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e2c99e]">
                  Awards & Honours
                </p>
              </div>

              <h1 className="max-w-4xl font-serif text-5xl leading-[1.12] text-[#fffdf9] md:text-6xl lg:text-7xl">
                {introduction?.heading ||
                  "Celebrating Effort, Achievement and Contribution."}
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-[#f0e4d5] md:text-lg">
                {introduction?.paragraphs?.[0]}
              </p>
            </div>

            {/* Award-inspired visual */}
            <div className="relative mx-auto flex min-h-[350px] w-full max-w-sm items-center justify-center border border-[#bd914b]/50 p-8 md:min-h-[420px]">

              <div className="absolute inset-5 border border-[#bd914b]/30" />

              <div className="relative flex h-64 w-64 flex-col items-center justify-center rounded-full border border-[#bd914b] md:h-72 md:w-72">

                <div className="absolute inset-3 rounded-full border border-[#bd914b]/40" />

                <span className="font-serif text-8xl text-[#bd914b]">
                  M
                </span>

                <span className="mt-3 text-center text-xs uppercase tracking-[0.3em] text-[#e2c99e]">
                  Excellence
                </span>

                <span className="mt-2 text-center text-xs uppercase tracking-[0.2em] text-[#e2c99e]">
                  & Achievement
                </span>
              </div>

              <span className="absolute left-0 top-1/2 -translate-x-1/2 bg-[#730404] px-3 font-serif text-2xl text-[#bd914b]">
                ✦
              </span>

              <span className="absolute right-0 top-1/2 translate-x-1/2 bg-[#730404] px-3 font-serif text-2xl text-[#bd914b]">
                ✦
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* RECOGNITION INTRO */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                01 / Our Philosophy
              </p>

              <h2 className="mt-6 max-w-sm font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                Every Effort Deserves Recognition.
              </h2>
            </div>

            <div className="border-l-2 border-[#bd914b] py-2 pl-7 md:pl-10">

              <p className="font-serif text-2xl leading-relaxed text-[#730404] md:text-3xl">
                Achievement is not measured by awards alone. It is reflected
                in the effort, growth and contribution behind every milestone.
              </p>

              <div className="mt-8 h-px w-full bg-[#eee3d2]" />

              <p className="mt-7 text-sm leading-8 text-[#81756c]">
                At MGS, we value the different ways learners and members of
                our school community develop their abilities, demonstrate
                commitment and make a positive difference.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENT CATEGORIES */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                02 / Areas of Achievement
              </p>

              <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                {recognition?.heading || "Recognising Achievements"}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#81756c]">
              {recognition?.paragraphs?.[0]}
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {achievementAreas.map((item, index) => (
              <div
                key={item.number}
                className={`group relative overflow-hidden border border-[#eee3d2] bg-[#fffdf9] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#d8c39e] md:p-10 ${
                  index === 0 ? "sm:translate-y-8" : ""
                }`}
              >

                <div className="flex items-start justify-between">

                  <span className="font-serif text-5xl text-[#bd914b]">
                    {item.number}
                  </span>

                  <span className="text-3xl text-[#d8c39e] transition-colors duration-300 group-hover:text-[#730404]">
                    ✦
                  </span>

                </div>

                <h3 className="mt-10 font-serif text-2xl text-[#690606] md:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#81756c]">
                  {item.description}
                </p>

                <div className="mt-8 h-[2px] w-12 bg-[#bd914b] transition-all duration-300 group-hover:w-24" />

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* RECOGNITION DETAILS */}
      <section className="px-6 py-20 md:px-12 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            <div className="relative min-h-[350px] overflow-hidden bg-[#730404] p-9 md:min-h-[430px] md:p-14">

              <div className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full border border-[#bd914b]/30" />

              <div className="absolute -bottom-10 -right-6 h-52 w-52 rounded-full border border-[#bd914b]/30" />

              <div className="relative flex h-full flex-col justify-between">

                <p className="text-xs uppercase tracking-[0.25em] text-[#e2c99e]">
                  A Journey of Growth
                </p>

                <div className="my-12">
                  <span className="font-serif text-7xl text-[#bd914b] md:text-8xl">
                    Every
                  </span>

                  <h3 className="mt-2 font-serif text-5xl text-[#fffdf9] md:text-6xl">
                    Milestone
                  </h3>

                  <p className="mt-5 max-w-xs text-sm leading-7 text-[#f0e4d5]">
                    Represents dedication, perseverance and the support of
                    a learning community.
                  </p>
                </div>

                <div className="h-px w-full bg-[#bd914b]/50" />

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#e2c99e]">
                  Maharishi Global School
                </p>

              </div>
            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                Recognition & Milestones
              </p>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                A Community That Celebrates Growth.
              </h2>

              <p className="mt-7 text-base leading-8 text-[#756a62]">
                Our awards and honours section is dedicated to sharing
                verified achievements from across the MGS community.
                Each recognition tells a story of commitment, learning
                and progress.
              </p>

              <div className="mt-10 space-y-6">

                {[
                  "Learner achievements and competition results",
                  "Faculty recognitions and professional milestones",
                  "School awards and institutional honours",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">

                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d8c39e] font-serif text-sm text-[#a47b3e]">
                      {index + 1}
                    </span>

                    <p className="text-sm leading-7 text-[#81756c]">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* CLOSING FEATURE */}
      <section className="bg-[#faf6ed] px-6 py-20 md:px-12 md:py-24">

        <div className="mx-auto max-w-5xl text-center">

          <span className="font-serif text-5xl text-[#bd914b]">
            ✦
          </span>

          <h2 className="mt-7 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
            {closing?.heading || "Every Achievement Matters"}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#756a62]">
            {closing?.paragraphs?.[0]}
          </p>

          {closing?.bullets?.map((bullet, index) => (
            <div
              key={`${bullet}-${index}`}
              className="mt-9 inline-flex items-center gap-3 border-b-2 border-[#bd914b] pb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#730404]"
            >
              {bullet}
              <span className="text-lg">→</span>
            </div>
          ))}

          <div className="mx-auto mt-12 h-px max-w-xs bg-[#d8c39e]" />

          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-[#a47b3e]">
            Celebrate Effort · Inspire Excellence
          </p>

        </div>
      </section>

    </main>
  );
}

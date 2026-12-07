
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function Testimonials({ sections }: Props) {
  const introduction = sections?.[0];
  const authenticity = sections?.[1];

  const communityVoices = [
    {
      number: "01",
      title: "Learners",
      subtitle: "Learning & Discovery",
      description:
        "Perspectives on classroom experiences, friendships, opportunities and personal growth.",
    },
    {
      number: "02",
      title: "Parents",
      subtitle: "Trust & Partnership",
      description:
        "Reflections on the learning environment, communication and the school experience.",
    },
    {
      number: "03",
      title: "Alumni",
      subtitle: "Memories & Milestones",
      description:
        "Stories about school memories, personal journeys and experiences beyond MGS.",
    },
    {
      number: "04",
      title: "Faculty",
      subtitle: "Teaching & Community",
      description:
        "Insights into teaching, collaboration and being part of the MGS community.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf9] text-[#756a62]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#faf6ed] px-6 py-24 md:px-12 md:py-32">

        <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-[#d8c39e]/60" />
        <div className="absolute -right-10 -top-5 h-52 w-52 rounded-full border border-[#d8c39e]/60" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

            <div>

              <div className="mb-8 flex items-center gap-4">
                <span className="h-[2px] w-12 bg-[#bd914b]" />

                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a47b3e]">
                  Voices of MGS
                </p>
              </div>

              <h1 className="max-w-3xl font-serif text-5xl leading-[1.12] text-[#690606] md:text-6xl lg:text-7xl">
                {introduction?.heading ||
                  "The MGS Experience, Shared by Our Community."}
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-[#756a62] md:text-lg">
                {introduction?.paragraphs?.[0]}
              </p>

              <div className="mt-10 flex items-center gap-4">
                <span className="h-px w-12 bg-[#bd914b]" />

                <p className="text-xs uppercase tracking-[0.2em] text-[#a47b3e]">
                  Real Experiences. Meaningful Connections.
                </p>
              </div>

            </div>

            {/* QUOTE VISUAL */}
            <div className="relative mx-auto w-full max-w-md">

              <div className="absolute -right-4 -top-4 h-full w-full border border-[#d8c39e]" />

              <div className="relative flex min-h-[390px] flex-col justify-between bg-[#730404] p-9 md:min-h-[440px] md:p-12">

                <span className="font-serif text-[130px] leading-[0.8] text-[#bd914b]">
                  “
                </span>

                <div>
                  <p className="font-serif text-3xl leading-relaxed text-[#fffdf9] md:text-4xl">
                    Every voice adds a new perspective to the story of our
                    school.
                  </p>

                  <div className="mt-8 h-[2px] w-16 bg-[#bd914b]" />
                </div>

                <p className="text-xs uppercase tracking-[0.25em] text-[#e2c99e]">
                  The MGS Community
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COMMUNITY VOICES */}
      <section className="px-6 py-20 md:px-12 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 max-w-3xl">

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
              01 / Our Community
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
              One School. Many Perspectives.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#81756c]">
              Every member of our school community experiences MGS in a
              different way. Together, these perspectives create a richer
              picture of school life.
            </p>

          </div>

          {/* Editorial voice list */}
          <div className="border-t border-[#eee3d2]">

            {communityVoices.map((voice) => (
              <div
                key={voice.number}
                className="group grid gap-5 border-b border-[#eee3d2] py-9 transition-colors duration-300 hover:bg-[#faf6ed] md:grid-cols-[0.2fr_0.8fr_1.2fr] md:items-center md:px-7"
              >

                <span className="font-serif text-4xl text-[#bd914b]">
                  {voice.number}
                </span>

                <div>
                  <h3 className="font-serif text-3xl text-[#690606] transition-colors duration-300 group-hover:text-[#730404]">
                    {voice.title}
                  </h3>

                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#a47b3e]">
                    {voice.subtitle}
                  </p>
                </div>

                <p className="max-w-xl text-sm leading-7 text-[#81756c]">
                  {voice.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* COMMUNITY QUOTE SECTION */}
      <section className="bg-[#730404] px-6 py-20 md:px-12 md:py-28">

        <div className="mx-auto max-w-6xl">

          <div className="grid gap-10 md:grid-cols-[0.35fr_1.65fr]">

            <div>
              <span className="font-serif text-8xl text-[#bd914b]">
                “
              </span>
            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e2c99e]">
                A Shared School Experience
              </p>

              <h2 className="mt-7 max-w-4xl font-serif text-3xl leading-relaxed text-[#fffdf9] md:text-5xl">
                Learning is shaped not only by what happens in the classroom,
                but also by the relationships, encouragement and experiences
                that surround every learner.
              </h2>

              <div className="mt-10 h-[2px] w-16 bg-[#bd914b]" />

              <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#e2c99e]">
                Maharishi Global School
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* AUTHENTIC VOICES */}
      <section className="px-6 py-20 md:px-12 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a47b3e]">
                02 / Our Commitment
              </p>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
                {authenticity?.heading ||
                  "Authentic Voices, Shared With Respect"}
              </h2>

              <div className="mt-8 h-[2px] w-16 bg-[#bd914b]" />

              <p className="mt-8 text-base leading-8 text-[#756a62]">
                {authenticity?.paragraphs?.[0]}
              </p>

            </div>

            {/* Privacy and consent panel */}
            <div className="bg-[#faf6ed] p-8 md:p-12">

              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d8c39e] font-serif text-2xl text-[#a47b3e]">
                ✓
              </span>

              <h3 className="mt-8 font-serif text-3xl text-[#690606]">
                Every Voice Matters.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#81756c]">
                We are committed to sharing community experiences responsibly,
                with care for each contributor's privacy, consent and choice.
              </p>

              <div className="mt-9 space-y-5">

                {[
                  "Approved contributor details",
                  "Respect for individual privacy",
                  "Photographs shared with consent",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#730404] text-xs text-[#fffdf9]">
                      ✓
                    </span>

                    <p className="text-sm text-[#756a62]">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bg-[#faf6ed] px-6 py-20 text-center md:px-12 md:py-24">

        <div className="mx-auto max-w-4xl">

          <span className="font-serif text-5xl text-[#bd914b]">
            ✦
          </span>

          <h2 className="mt-7 font-serif text-4xl leading-tight text-[#690606] md:text-5xl">
            Every Story Has a Place at MGS.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#756a62]">
            Different experiences. Shared values. One learning community.
            Together, our voices reflect the spirit of Maharishi Global School.
          </p>

          <div className="mx-auto mt-10 h-[2px] w-16 bg-[#bd914b]" />

          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-[#a47b3e]">
            Voices · Experiences · Community
          </p>

        </div>

      </section>

    </main>
  );
}

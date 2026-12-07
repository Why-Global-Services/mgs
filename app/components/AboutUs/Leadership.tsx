
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
};

export default function Leadership({ sections }: Props) {
  const principal = sections[0];

  if (!principal) return null;

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#756a62]">
      {/* Principal Hero Section */}
      <section className="bg-[#faf6ed] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Principal Information */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a47b3e]">
              Leadership
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight text-[#690606] sm:text-5xl md:text-6xl">
              {principal.heading}
            </h1>

            <div className="mt-6 h-[3px] w-16 bg-[#bd914b]" />

            <p className="mt-6 text-base leading-8 text-[#756a62] sm:text-lg">
              {principal.paragraphs?.[0]}
            </p>

            <div className="mt-8 border-l-2 border-[#bd914b] py-1 pl-5">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#a47b3e]">
                Head of School
              </p>

              <p className="mt-2 text-xl font-semibold text-[#690606]">
                Ms. Anitha Shanu
              </p>
            </div>
          </div>

          {/* Principal Image */}
          {principal.image && (
            <div className="w-full">
              <img
                src={principal.image}
                alt={
                  principal.imageAlt ||
                  "Ms. Anitha Shanu, Head of School"
                }
                className="h-[350px] w-full rounded-md object-cover sm:h-[430px] lg:h-[750px]"
              />
            </div>
          )}

        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-white px-5 py-14 text-center sm:px-8 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-6 h-[3px] w-14 bg-[#bd914b]" />

          <h2 className="text-2xl font-semibold text-[#690606] md:text-3xl">
            Maharishi Global School
          </h2>
        </div>
      </section>
    </main>
  );
}

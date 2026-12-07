
import type { ContentSection } from "@/app/content/navigation";

type Props = {
  sections: ContentSection[];
  address: string;
  googleMapsUrl: string;
  googleMapsEmbed: string;
};

export default function LocationMap({
  sections,
  address,
  googleMapsUrl,
  googleMapsEmbed,
}: Props) {
  return (
    <main className="min-h-screen bg-white text-[#756a62]">

      {/* Hero Section */}
      <section className="bg-[#faf6ed] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a47b3e]">
              Find Our Campus
            </p>

            <h1 className="mt-4 text-4xl font-bold leading-tight text-[#690606] sm:text-5xl">
              Visit Maharishi Global School
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8">
              Discover our campus and experience a welcoming environment
              where students learn, explore and grow.
            </p>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block bg-[#730404] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8c1717]"
            >
              Get Directions ↗
            </a>
          </div>

          <div>
            <img
              src="/images/mgs-campus.jpg"
              alt="Maharishi Global School Campus"
              className="h-64 w-full object-cover sm:h-80 lg:h-[350px]"
            />
          </div>
        </div>
      </section>

      {/* Address and Map Section */}
      <section className="px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a47b3e]">
              Visit Our School
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-[#690606] md:text-3xl">
              Find Us on the Map
            </h2>
          </div>

          <div className="grid items-start gap-8 md:grid-cols-2">

            {/* Address */}
            <div>
              <h3 className="text-xl font-semibold text-[#690606]">
                Campus Address
              </h3>

              <p className="mt-4 text-base leading-8">
                {address}
              </p>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block border border-[#730404] px-5 py-3 text-sm font-semibold text-[#730404] transition-colors hover:bg-[#730404] hover:text-white"
              >
                Open Google Maps ↗
              </a>
            </div>

            {/* Google Map */}
            <div className="w-full">
              <iframe
                src={googleMapsEmbed}
                title="Maharishi Global School Location"
                width="100%"
                height="380"
                className="w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Additional Information */}
      {sections.length > 0 && (
        <section className="bg-[#faf6ed] px-5 py-12 sm:px-8 md:py-16">
          <div className="mx-auto max-w-7xl">

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a47b3e]">
              Discover MGS
            </p>

            <h2 className="mt-3 mb-8 text-2xl font-semibold text-[#690606] md:text-3xl">
              About Our Campus
            </h2>

            <div className="space-y-8">
              {sections.map((section, index) => (
                <article
                  key={`${section.heading ?? "location"}-${index}`}
                  className="border-b border-[#e8dfd1] pb-7 last:border-0"
                >
                  {section.heading && (
                    <h3 className="text-xl font-semibold text-[#690606]">
                      {section.heading}
                    </h3>
                  )}

                  {section.paragraphs?.map((paragraph, i) => (
                    <p
                      key={i}
                      className="mt-4 text-base leading-8"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7">
                      {section.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* Closing Section */}
      <section className="px-5 py-12 text-center sm:px-8 md:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-[#690606] md:text-3xl">
            We Welcome You to MGS
          </h2>

          <p className="mt-4 text-base leading-8">
            Plan your visit and explore the Maharishi Global School campus.
          </p>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block bg-[#730404] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8c1717]"
          >
            Plan Your Visit ↗
          </a>
        </div>
      </section>

    </main>
  );
}

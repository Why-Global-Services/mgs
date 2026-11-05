const arts = [
  {
    title: "Visual Arts",
    subtitle: "Imagine. Create. Discover.",
    description:
      "Explore creativity and self-expression through visual art and imagination.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
    number: "01",
  },
  {
    title: "Music",
    subtitle: "Feel the rhythm.",
    description:
      "Discover music as a joyful way to express ideas, feelings and creativity.",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",
    number: "02",
  },
  {
    title: "Dance",
    subtitle: "Express through movement.",
    description:
      "Celebrate movement, expression and the many ways creativity comes to life.",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=85",
    number: "03",
  },
  {
    title: "Drama",
    subtitle: "Step into a story.",
    description:
      "Discover expression, imagination and confidence through performance and storytelling.",
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=85",
    number: "04",
  },
];

export default function   TheArts() {
  return (
    <main className="overflow-hidden bg-[#faf8f3] text-[#292321]">
      {/* Hero Section */}
      <section className="relative px-5 py-14 sm:px-8 md:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <div className="relative z-10">
            <p className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#e5d6bb] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8b642f]">
              Creativity · Expression · Culture
            </p>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.06] tracking-tight text-[#730404] sm:text-6xl lg:text-7xl">
              The Arts
              <span className="mt-2 block font-serif font-normal italic text-[#b38a49]">
                Imagine. Create. Express.
              </span>
            </h1>

            <div className="my-7 h-1 w-20 rounded-full bg-[#b38a49]" />

            <p className="max-w-xl text-base leading-8 text-gray-700 sm:text-lg">
              We nurture creativity and self-expression through visual arts,
              music, dance, drama, and other artistic experiences. Children
              develop imagination, confidence, and an appreciation for diverse
              cultures and perspectives.
            </p>

            <a
              href="#explore-arts"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#730404] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#570303]"
            >
              Explore the Arts
              <span aria-hidden="true">↗</span>
            </a>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-[#66584e]">
              <span>Creativity</span>
              <span className="text-[#b38a49]">✦</span>
              <span>Confidence</span>
              <span className="text-[#b38a49]">✦</span>
              <span>Expression</span>
            </div>
          </div>

          {/* Artistic photo collage */}
          <div className="relative mx-auto w-full max-w-xl pb-8 pl-5 sm:pl-8">
            <div className="absolute -right-3 top-1 h-36 w-36 rounded-full bg-[#efe2c8] sm:-right-5 sm:h-48 sm:w-48" />

            <div
              role="img"
              aria-label="Artist working with colourful paints"
              className="relative h-[360px] overflow-hidden rounded-t-[48%] rounded-b-2xl border-[6px] border-white bg-cover bg-center shadow-xl sm:h-[450px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=90')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#2f140e]/50 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-6 text-white sm:bottom-9 sm:left-8">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f3d9a4]">
                  A space to
                </p>
                <p className="mt-2 font-serif text-3xl italic sm:text-4xl">
                  Be creative.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-2 right-0 w-36 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl sm:right-1 sm:w-48">
              <div
                role="img"
                aria-label="Live musical performance"
                className="h-28 bg-cover bg-center sm:h-36"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=85')",
                }}
              />
              <p className="px-3 py-2 text-center text-xs font-bold text-[#730404]">
                Express through art
              </p>
            </div>

            <div className="absolute left-0 top-24 -z-0 h-16 w-16 rounded-full border-2 border-[#b38a49] sm:left-1 sm:h-20 sm:w-20" />
          </div>
        </div>
      </section>

      {/* Introductory message */}
      <section className="border-y border-[#e9dfd2] bg-white px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-7 md:grid-cols-[auto_1fr] md:gap-12">
          <div className="font-serif text-7xl leading-none text-[#b38a49] md:text-8xl">
            “
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#946c34]">
              The Power of the Arts
            </p>
            <h2 className="max-w-3xl font-serif text-3xl leading-snug text-[#730404] sm:text-4xl md:text-5xl">
              Every child deserves a way to imagine, create and express.
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-gray-600">
              Artistic experiences help children build confidence, develop
              their imagination, and appreciate different cultures and
              perspectives.
            </p>
          </div>
        </div>
      </section>

      {/* Arts Categories */}
      <section
        id="explore-arts"
        className="px-5 py-16 sm:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#946c34]">
                Discover Different Expressions
              </p>
              <h2 className="font-serif text-4xl text-[#730404] sm:text-5xl">
                Explore the Arts
              </h2>
            </div>

            <p className="max-w-md leading-7 text-gray-600">
              From colour and sound to movement and storytelling, creativity
              takes many different forms.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {arts.map((art) => (
              <article
                key={art.number}
                className="group overflow-hidden rounded-2xl border border-[#e9dfd2] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-[#efe6d7]">
                  <div
                    role="img"
                    aria-label={art.title}
                    className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url("${art.image}")` }}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-2 text-xs font-bold tracking-widest text-[#730404]">
                    {art.number}
                  </span>
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#a17b3b]">
                    {art.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold text-[#730404]">
                    {art.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {art.description}
                  </p>
                  <div className="mt-5 h-1 w-10 rounded-full bg-[#b38a49] transition-all duration-300 group-hover:w-16" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="relative overflow-hidden bg-[#730404] px-5 py-16 text-center text-white sm:px-8 md:py-24">
        <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-10 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#f3d9a4]">
            Creativity Has No Limits
          </p>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            Celebrate every
            <span className="block italic text-[#f3d9a4]">
              unique expression.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/85">
            Through art, music, dance and drama, children discover new ways
            to express themselves and appreciate the world around them.
          </p>
        </div>
      </section>
    </main>
  );
}


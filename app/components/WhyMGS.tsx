import { homepageImages } from "../lib/images";

const reasons = [
  {
    title: "Learning with curiosity",
    description:
      "Inquiry and reflection invite students to ask questions, explore ideas, and make connections in their learning.",
    image: homepageImages.lifePractical,
  },
  {
    title: "Building academic foundations",
    description:
      "IB and Cambridge learning pathways support students as they develop knowledge, understanding, and study skills.",
    image: homepageImages.lifeLibrary,
  },
  {
    title: "Confidence and independent thinking",
    description:
      "Students are encouraged to share ideas, consider different perspectives, and take responsibility for their learning.",
    image: homepageImages.lifeLeadership,
  },
  {
    title: "Growth beyond academics",
    description:
      "Learning also makes room for creativity, wellbeing, collaboration, and personal development.",
    image: homepageImages.lifeMusic,
  },
  {
    title: "A supportive learning community",
    description:
      "An inclusive school environment helps learners feel welcomed, valued, and ready to participate.",
    image: homepageImages.community,
  },
  {
    title: "Space to discover interests",
    description:
      "Creative and practical experiences give students opportunities to explore interests and develop their abilities.",
    image: homepageImages.lifeDesign,
  },
];

export function WhyMGS() {
  return (
    <section
      id="why-mgs"
      className="scroll-mt-36 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9a1827] sm:text-xs">
            Learning and growing together
          </p>
          <h2 className="mt-3 font-serif text-[34px] font-bold leading-tight text-[#072338] sm:text-[42px] lg:text-[48px]">
            Why MGS 
          </h2>
          <div className="mx-auto my-5 h-[2px] w-14 bg-[#c59139]" />
          <p className="text-[15px] leading-[1.8] text-[#2d4756] sm:text-base">
            A thoughtful approach to learning supports students as they build
            knowledge, discover their strengths, and grow as individuals.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="overflow-hidden rounded-xl border border-[#e7e3dc] bg-white shadow-[0_8px_24px_rgba(7,35,56,0.06)]"
            >
              <img
                src={reason.image.src}
                alt={reason.image.alt}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="p-5 sm:p-6">
                <h3 className="font-serif text-xl font-bold text-[#072338]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#52616b] sm:text-[15px]">
                  {reason.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

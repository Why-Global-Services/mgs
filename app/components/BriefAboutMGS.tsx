import { homepageImages } from "../lib/images";

export function BriefAboutMGS() {
  return (
    <section
      id="brief-about-mgs"
      className="scroll-mt-36 bg-[#fffaf0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-12">
        <div className="overflow-hidden rounded-xl shadow-xl">
          <img
            src={homepageImages.discover.src}
            alt="Students walking together through a school campus"
            className="aspect-[4/3] w-full object-cover object-center"
            loading="lazy"
          />
        </div>

        <div className="max-w-[620px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9a1827] sm:text-xs">
            About Maharishi Global School
          </p>
          <h2 className="mt-3 font-serif text-[34px] font-bold leading-tight text-[#072338] sm:text-[42px] lg:text-[48px]">
            Brief About MGS
          </h2>
          <div className="my-5 h-[2px] w-14 bg-[#c59139]" />
          <div className="space-y-4 text-[15px] leading-[1.8] text-[#2d4756] sm:text-base">
            <p>
              Maharishi Global School offers learners IB and Cambridge pathways
              in a community shaped by curiosity, care, and a global outlook.
            </p>
            <p>
              Through inquiry, reflection, and meaningful connections,
              students are encouraged to ask questions, think critically, and
              take an active role in their learning.
            </p>
            <p>
              MGS aims to nurture each learner’s academic, personal, and social
              growth, helping students develop confidence, responsibility, and
              a lasting interest in learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

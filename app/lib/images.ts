
/**
 * Centralized Homepage Image Registry
 *
 * Replace images inside public/images/home/
 * Life at MGS includes all 16 brochure activities.
 */

export interface HomepageImageMetadata {
  src: string;
  alt: string;
  recommendedWidth: number;
  recommendedHeight: number;
  aspectRatio: string;
  section: string;
  notes: string;
}

export const homepageImages = {
  hero: {
    src: "/images/home/hero.jpg",
    alt: "Maharishi Global School PMR Campus - Full Width Hero",
    recommendedWidth: 1920,
    recommendedHeight: 922,
    aspectRatio: "1920:922 (wide)",
    section: "Hero / Top Section",
    notes: "School entrance arch on right, smiling students with books, Maharishi in sky",
  },

  discover: {
    src: "/images/home/discover.webp",
    alt: "Students running joyfully through campus colonnade",
    recommendedWidth: 1000,
    recommendedHeight: 1200,
    aspectRatio: "4:5 (portrait/editorial)",
    section: "Discover a World of Possibilities",
    notes: "Action shot of students in official MGS green uniforms",
  },

  community: {
    src: "/images/home/community.jpg",
    alt: "Young student engaged in reading in the school library",
    recommendedWidth: 1200,
    recommendedHeight: 800,
    aspectRatio: "3:2 (editorial landscape)",
    section: "A Community That Belongs",
    notes: "Warm, focused portrait of student with open book in library",
  },

  campusDark: {
    src: "/images/home/campus.jpg",
    alt: "Maharishi Global School Campus Architecture & Grounds",
    recommendedWidth: 1920,
    recommendedHeight: 600,
    aspectRatio: "16:5 (panoramic)",
    section: "Global / Holistic / Future-Ready / Lifelong Values",
    notes: "Modern school building facade with green trees against dusky sky",
  },

  // Existing Life at MGS images preserved
  lifeLibrary: {
    src: "/images/home/card-library.jpg",
    alt: "Students learning and reading in the MGS library",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    aspectRatio: "4:3 (landscape card)",
    section: "Life at MGS (Card 1)",
    notes: "Library research and reading scene",
  },

  lifePractical: {
    src: "/images/home/card-practical.jpg",
    alt: "Students collaborating in the MGS STEM lab",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    aspectRatio: "4:3 (landscape card)",
    section: "Life at MGS (Card 2)",
    notes: "Students designing, coding, and building in STEM lab",
  },

  lifeSports: {
    src: "/images/home/card-sports.jpg",
    alt: "MGS sports facilities and student athletes",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    aspectRatio: "4:3 (landscape card)",
    section: "Life at MGS (Card 3)",
    notes: "Sports activities",
  },

  lifeMusic: {
    src: "/images/home/card-music.jpg",
    alt: "Students performing music together at MGS",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    aspectRatio: "4:3 (landscape card)",
    section: "Life at MGS (Card 4)",
    notes: "Student music ensemble",
  },

  lifeDesign: {
    src: "/images/home/card-design.jpg",
    alt: "Students collaborating in an MGS design lab",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    aspectRatio: "4:3 (landscape card)",
    section: "Life at MGS (Card 5)",
    notes: "Collaborative design and innovation session",
  },

  lifeLeadership: {
    src: "/images/home/card-leadership.jpg",
    alt: "Students presenting and collaborating at MGS",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    aspectRatio: "4:3 (landscape card)",
    section: "Life at MGS (Card 6)",
    notes: "Student leadership and global learning discussion",
  },

  // All 16 Life at MGS brochure activities
  lifeActivities: [
    {
      title: "Learning Spaces",
      image: "/images/home/life/activity-01.jpg",
      alt: "MGS students learning in dynamic classrooms in green uniforms",
    },
    {
      title: "TechSpark Studio",
      image: "/images/home/life/activity-02.jpg",
      alt: "MGS students exploring technology in green uniforms",
    },
    {
      title: "Reading Realm",
      image: "/images/home/life/activity-03.jpg",
      alt: "MGS students reading in the library in green uniforms",
    },
    {
      title: "Story Nook",
      image: "/images/home/life/activity-04.jpg",
      alt: "MGS students enjoying storytelling in green uniforms",
    },
    {
      title: "Language Hub",
      image: "/images/home/life/activity-05.jpg",
      alt: "MGS students participating in language learning in green uniforms",
    },
    {
      title: "Reader's Stage",
      image: "/images/home/life/activity-06.jpg",
      alt: "MGS students performing on stage in green uniforms",
    },
    {
      title: "Maker's Den",
      image: "/images/home/life/activity-07.jpg",
      alt: "MGS students building creative projects in green uniforms",
    },
    {
      title: "Design Hive",
      image: "/images/home/life/activity-08.jpg",
      alt: "MGS students collaborating on design projects in green uniforms",
    },
    {
      title: "Innovation Forge",
      image: "/images/home/life/activity-09.jpg",
      alt: "MGS students exploring STEM and robotics in green uniforms",
    },
    {
      title: "Voices of Change",
      image: "/images/home/life/activity-10.jpg",
      alt: "MGS students presenting ideas in green uniforms",
    },
    {
      title: "Global Desk",
      image: "/images/home/life/activity-11.jpg",
      alt: "MGS students participating in global learning in green uniforms",
    },
    {
      title: "Startup Studio",
      image: "/images/home/life/activity-12.jpg",
      alt: "MGS students exploring entrepreneurship in green uniforms",
    },
    {
      title: "The Sketch Spot",
      image: "/images/home/life/activity-13.jpg",
      alt: "MGS students creating artwork in green uniforms",
    },
    {
      title: "Melody Makers",
      image: "/images/home/life/activity-14.jpg",
      alt: "MGS students performing music in green uniforms",
    },
    {
      title: "Choreography Zone",
      image: "/images/home/life/activity-15.jpg",
      alt: "MGS students participating in dance activities",
    },
    {
      title: "Champion's Court",
      image: "/images/home/life/activity-16.jpg",
      alt: "MGS students participating in sports activities",
    },
  ],

  admissionsBanner: {
    src: "/images/home/admissions.png",
    alt: "Maharishi Global School Modern Architecture",
    recommendedWidth: 1200,
    recommendedHeight: 411,
    aspectRatio: "1200:411 (horizontal banner)",
    section: "Begin Your Child's Journey / Admissions Banner",
    notes: "Lush green trees and modern academic building entrance",
  },

  logo: {
    src: "/images/home/logo.png",
    alt: "Maharishi Global School Tree Logo Emblem",
    recommendedWidth: 1024,
    recommendedHeight: 1024,
    aspectRatio: "1:1 (square transparent PNG)",
    section: "Navbar & Footer",
    notes: "Round tree logo with Knowledge is Structured in Consciousness motto",
  },
};

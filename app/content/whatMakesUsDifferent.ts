import { zipAsset } from "@/app/components/data";

export type FeatureCard = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type WhatMakesUsDifferentPage = {
  title: string;
  path: string;
  eyebrow: string;
  introduction: string;
  highlight: string;
  accent: string;
  heroImage: string;
  heroImageAlt: string;
  supportingImage: string;
  supportingImageAlt: string;
  cards: FeatureCard[];
  closing: string;
};

export const whatMakesUsDifferentPages: WhatMakesUsDifferentPage[] = [
  {
    title: "Technology",
    path: "/what-makes-us-different/technology",
    eyebrow: "Digital Literacy · Innovation · Discovery",
    introduction:
      "We integrate technology meaningfully into learning to encourage digital literacy, innovation, and problem-solving. Through interactive learning experiences, students develop the skills to navigate an increasingly digital world responsibly.",
    highlight: "Learning for a connected world",
    accent: "#176b87",
    heroImage: zipAsset("tech-park"),
    heroImageAlt: "Students exploring technology in a modern learning environment",
    supportingImage: zipAsset("stem-learning"),
    supportingImageAlt: "Students collaborating on a STEM learning activity",
    cards: [
      { title: "Digital Literacy", description: "Build the confidence to use digital tools thoughtfully and responsibly.", image: zipAsset("global-desk"), imageAlt: "Students learning with digital resources" },
      { title: "Interactive Learning", description: "Explore ideas through engaging, technology-supported experiences.", image: zipAsset("stem-learning"), imageAlt: "Interactive STEM learning activity" },
      { title: "Innovation", description: "Use curiosity and creative thinking to explore new possibilities.", image: zipAsset("tech-park"), imageAlt: "Modern technology learning space" },
      { title: "Problem-Solving", description: "Approach challenges with thoughtful investigation and practical solutions.", image: zipAsset("innovation-forge"), imageAlt: "Students developing a solution together" },
    ],
    closing: "Discover. Design. Make a difference.",
  },
  {
    title: "Sports",
    path: "/what-makes-us-different/sports",
    eyebrow: "Movement · Teamwork · Resilience",
    introduction:
      "At MGS, sports give students opportunities to build fitness, teamwork, resilience, and confidence. Through active participation and friendly competition, learners develop healthy habits and a lifelong appreciation for movement.",
    highlight: "Every step builds strength",
    accent: "#b65c21",
    heroImage: "/assets/mgs_life_sports_hd.jpg",
    heroImageAlt: "School sports and active student life",
    supportingImage: "/assets/webp/11-cricket-stadium.webp",
    supportingImageAlt: "Cricket ground ready for a school match",
    cards: [
      { title: "Teamwork", description: "Encourage communication, cooperation, and respect for teammates.", image: zipAsset("champion-court"), imageAlt: "Students taking part in a team sport" },
      { title: "Skill & Practice", description: "Develop coordination and confidence through regular movement and practice.", image: "/assets/webp/10-indoor-cricket.webp", imageAlt: "Indoor cricket activity" },
      { title: "Resilience", description: "Learn to meet challenges with perseverance and a positive attitude.", image: zipAsset("champion"), imageAlt: "A student celebrating a sporting achievement" },
      { title: "Healthy Habits", description: "Make physical activity and wellbeing part of everyday life.", image: "/assets/14_Outdoor_Play_.jpeg", imageAlt: "Outdoor play and physical activity at school" },
    ],
    closing: "Move together. Grow stronger.",
  },
  {
    title: "Maker Space",
    path: "/what-makes-us-different/maker-space",
    eyebrow: "Imagine · Experiment · Build",
    introduction:
      "Our Maker Space encourages students to imagine, design, build, experiment, and innovate. Through hands-on projects, robotics, creative construction, and problem-solving challenges, learners turn ideas into tangible outcomes.",
    highlight: "Big ideas take shape by making",
    accent: "#627844",
    heroImage: "/assets/feature-pages/maker-space-robotics.jpg",
    heroImageAlt: "Hands assembling a model robotics project",
    supportingImage: zipAsset("design-hive"),
    supportingImageAlt: "A collaborative student design project",
    cards: [
      { title: "Imagine & Design", description: "Turn a question or idea into a plan ready to explore.", image: zipAsset("design-hive"), imageAlt: "Students planning a creative design" },
      { title: "Build & Create", description: "Use hands-on materials to bring original ideas to life.", image: zipAsset("markers-den"), imageAlt: "Creative construction materials in a maker space" },
      { title: "Robotics & STEM", description: "Explore how technology, engineering, and creativity work together.", image: zipAsset("stem-learning"), imageAlt: "Students participating in a STEM project" },
      { title: "Test & Improve", description: "Experiment, learn from results, and refine each new solution.", image: zipAsset("innovation-forge"), imageAlt: "Students testing and improving a project" },
    ],
    closing: "Imagine it. Make it. Improve it.",
  },
  {
    title: "After School Activities",
    path: "/what-makes-us-different/after-school-activities",
    eyebrow: "Interests · Talents · New Experiences",
    introduction:
      "Our after-school activities provide opportunities for students to discover interests and develop new talents beyond regular lessons. From creative pursuits to sports and skill-based clubs, each experience encourages confidence, collaboration, and personal growth.",
    highlight: "More room to discover what you love",
    accent: "#80608f",
    heroImage: zipAsset("choroegraphy-zone"),
    heroImageAlt: "Students taking part in a creative after-school activity",
    supportingImage: zipAsset("champion-court"),
    supportingImageAlt: "Students enjoying an active school club",
    cards: [
      { title: "Creative Pursuits", description: "Explore self-expression through art, performance, and making.", image: zipAsset("sketch-spot"), imageAlt: "Student artwork in progress" },
      { title: "Sport & Movement", description: "Stay active while learning to play and grow together.", image: zipAsset("champion-court"), imageAlt: "Students enjoying a sports activity" },
      { title: "Skill-Based Clubs", description: "Try new interests and develop practical skills beyond lessons.", image: zipAsset("start-up"), imageAlt: "Students working together on a club project" },
      { title: "Confidence & Growth", description: "Celebrate progress, participation, and each learner’s individual strengths.", image: zipAsset("choroegraphy-zone"), imageAlt: "Students performing a group activity" },
    ],
    closing: "Find your interest. Grow your confidence.",
  },
  {
    title: "Extended Music Programme",
    path: "/what-makes-us-different/extended-music-programme",
    eyebrow: "Rhythm · Practice · Performance",
    introduction:
      "Our Extended Music Programme gives students opportunities to explore rhythm, melody, instruments, singing, and musical performance. Regular practice develops concentration, creativity, perseverance, and an appreciation for different musical traditions.",
    highlight: "A little practice can make a big sound",
    accent: "#586d95",
    heroImage: "/assets/webp/8-music.webp",
    heroImageAlt: "Students sharing a musical performance",
    supportingImage: zipAsset("melody-makers"),
    supportingImageAlt: "A student learning and creating music",
    cards: [
      { title: "Rhythm & Melody", description: "Listen closely and discover how musical patterns come together.", image: zipAsset("melody-makers"), imageAlt: "Students exploring musical rhythm" },
      { title: "Instruments", description: "Develop musical skills through exploration and regular practice.", image: "/assets/webp/8-music.webp", imageAlt: "Musical instruments used in a school programme" },
      { title: "Singing Together", description: "Find expression, confidence, and connection through singing.", image: zipAsset("reading-stage"), imageAlt: "Students performing together on stage" },
      { title: "Performance", description: "Share musical progress and celebrate the work behind each performance.", image: zipAsset("choroegraphy-zone"), imageAlt: "Students presenting a performance" },
    ],
    closing: "Listen closely. Find your rhythm.",
  },
  {
    title: "Social Emotional Learning",
    path: "/what-makes-us-different/social-emotional-learning",
    eyebrow: "Self-Awareness · Empathy · Connection",
    introduction:
      "We help students understand their emotions, develop empathy, build healthy relationships, and make responsible decisions. Through reflection, collaboration, and guided experiences, learners develop the emotional skills needed to thrive in school and beyond.",
    highlight: "Growing with understanding and care",
    accent: "#438277",
    heroImage: "/assets/feature-pages/social-emotional-learning.jpg",
    heroImageAlt: "A student offering support to a peer in the school library",
    supportingImage: zipAsset("girl-with-book"),
    supportingImageAlt: "A student reflecting during a learning activity",
    cards: [
      { title: "Self-Awareness", description: "Recognise feelings, strengths, and the ways we respond to experiences.", image: zipAsset("girl-with-book"), imageAlt: "A student focused on personal reflection" },
      { title: "Empathy", description: "Listen to others and appreciate different feelings and perspectives.", image: zipAsset("story-nook-2"), imageAlt: "Students sharing a collaborative learning experience" },
      { title: "Healthy Relationships", description: "Practise respectful communication, cooperation, and care.", image: zipAsset("story-nook-2"), imageAlt: "Students supporting one another in class" },
      { title: "Responsible Choices", description: "Reflect on decisions and consider how our actions affect others.", image: zipAsset("global-desk"), imageAlt: "Students discussing ideas together" },
    ],
    closing: "Understand yourself. Care for one another.",
  },
  {
    title: "Primary School Trips",
    path: "/what-makes-us-different/primary-school-trips",
    eyebrow: "Explore · Observe · Discover",
    introduction:
      "Primary school trips bring classroom learning to life through exploration and discovery. Visits to nature spaces, museums, cultural landmarks, and community settings encourage curiosity, observation, independence, and meaningful connections with the world.",
    highlight: "Learning continues beyond the classroom",
    accent: "#68834b",
    heroImage: "/assets/feature-pages/primary-school-trip.jpg",
    heroImageAlt: "Young students boarding a coach for an educational trip",
    supportingImage: zipAsset("story-nook-2"),
    supportingImageAlt: "Young learners discovering something new",
    cards: [
      { title: "Nature & Discovery", description: "Look closely at the natural world and ask new questions.", image: zipAsset("main-image"), imageAlt: "Students exploring the outdoors" },
      { title: "Museums & Culture", description: "Connect classroom ideas with objects, places, and stories.", image: zipAsset("global-desk"), imageAlt: "Students learning about the wider world" },
      { title: "Community Connections", description: "Notice the people, places, and services that shape our community.", image: zipAsset("story-nook-2"), imageAlt: "Students exploring ideas and learning together" },
      { title: "Growing Independence", description: "Practise observation, curiosity, and confidence in new settings.", image: zipAsset("story-nook-2"), imageAlt: "Young students exploring a learning experience" },
    ],
    closing: "Step outside. See learning differently.",
  },
  {
    title: "Secondary School Trips",
    path: "/what-makes-us-different/secondary-school-trips",
    eyebrow: "Fieldwork · Perspective · Real-World Learning",
    introduction:
      "Secondary school trips offer opportunities for deeper exploration, real-world learning, and personal development. Educational visits, field investigations, and cultural experiences encourage students to broaden their perspectives, strengthen teamwork, and connect academic concepts with practical situations.",
    highlight: "Bring ideas into the real world",
    accent: "#47768a",
    heroImage: zipAsset("stem-learning"),
    heroImageAlt: "Secondary students investigating ideas through practical learning",
    supportingImage: zipAsset("innovation-forge"),
    supportingImageAlt: "Students investigating and solving a real-world challenge",
    cards: [
      { title: "Field Investigations", description: "Observe, gather evidence, and explore questions in context.", image: zipAsset("main-image"), imageAlt: "Students undertaking an outdoor investigation" },
      { title: "Educational Visits", description: "Deepen subject learning through places and experiences beyond school.", image: zipAsset("global-desk"), imageAlt: "Students engaging with a new learning environment" },
      { title: "Cultural Perspectives", description: "Encounter different perspectives and broaden understanding.", image: zipAsset("story-nook-2"), imageAlt: "Students learning together across perspectives" },
      { title: "Teamwork & Growth", description: "Build independence and collaboration through shared experiences.", image: zipAsset("innovation-forge"), imageAlt: "Students collaborating on a practical challenge" },
    ],
    closing: "Explore with purpose. Return with new perspectives.",
  },
  {
    title: "Community Services",
    path: "/what-makes-us-different/community-services",
    eyebrow: "Compassion · Service · Positive Action",
    introduction:
      "We encourage students to become responsible citizens who recognise the importance of contributing to society. Through age-appropriate service initiatives, learners develop compassion, social awareness, leadership, and a commitment to making a positive difference.",
    highlight: "Small acts of care can make a difference",
    accent: "#a07835",
    heroImage: "/assets/feature-pages/community-service.jpg",
    heroImageAlt: "Students working together on a creative community service project",
    supportingImage: zipAsset("story-nook-2"),
    supportingImageAlt: "Students working together to support others",
    cards: [
      { title: "Compassion in Action", description: "Notice where care and support can make a meaningful difference.", image: zipAsset("story-nook-2"), imageAlt: "Students sharing a supportive activity" },
      { title: "Social Awareness", description: "Understand the needs and strengths of the communities around us.", image: zipAsset("story-nook-2"), imageAlt: "Students engaged in a shared learning experience" },
      { title: "Student Leadership", description: "Take initiative, work together, and contribute with purpose.", image: zipAsset("start-up"), imageAlt: "Students planning an initiative together" },
      { title: "Responsible Citizenship", description: "Put care, responsibility, and positive action into practice.", image: zipAsset("innovation-forge"), imageAlt: "Students collaborating on a community-minded idea" },
    ],
    closing: "Learn with compassion. Contribute with purpose.",
  },
  {
    title: "Sustainability at MGS",
    path: "/what-makes-us-different/sustainability",
    eyebrow: "Care for Our Planet · Act for the Future",
    introduction:
      "Sustainability is woven into our vision of responsible global citizenship. We encourage students to understand environmental challenges and take meaningful action through waste reduction, conservation, gardening, responsible resource use, and care for the planet.",
    highlight: "A more sustainable future starts with everyday choices",
    accent: "#4f7847",
    heroImage: "/assets/feature-pages/sustainability-garden.jpg",
    heroImageAlt: "Students exploring a green school garden",
    supportingImage: "/assets/feature-pages/environment-cleanup.jpg",
    supportingImageAlt: "Volunteers working together to care for a wooded environment",
    cards: [
      { title: "Reduce & Reuse", description: "Make thoughtful choices that help reduce waste and use resources well.", image: zipAsset("markers-den"), imageAlt: "Materials ready for creative reuse" },
      { title: "Conservation", description: "Understand why protecting natural resources matters.", image: "/assets/3_Modern_Campus.jpeg", imageAlt: "Green campus spaces to care for" },
      { title: "Gardening & Growth", description: "Connect with nature through planting, care, and observation.", image: "/assets/ref_community.jpg", imageAlt: "A community learning about the natural environment" },
      { title: "Care for the Planet", description: "Turn environmental awareness into meaningful everyday action.", image: zipAsset("story-nook-2"), imageAlt: "Students working together for a positive future" },
    ],
    closing: "Care for the planet. Shape a brighter future.",
  },
];

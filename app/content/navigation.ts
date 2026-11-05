
import { whatMakesUsDifferentPages } from "./whatMakesUsDifferent";

export type ContentSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  image?: string;
  imageAlt?: string;
};

export type NavigationPage = {
  title: string;
  path: string;
  legacyPaths?: string[];
  sections?: ContentSection[];
  children?: NavigationPage[];
};

export type NavigationItem = NavigationPage;

// Faithful transcription of the supplied website plan,
// with nested IB Curriculum pages.
export const navigation: NavigationItem[] = [
  {
    title: "Home",
    path: "/",
    children: [
      {
        title: "Brief about MGS",
        path: "/home/brief-about-mgs",
        legacyPaths: ["/mgs-at-a-glance"],
      },
      {
        title: "Location Map",
        path: "/home/location-map",
      },
      {
        title: "Why MGS",
        path: "/home/why-mgs",
      },
    ],
  },

  {
    title: "About us",
    path: "/about-us",
    children: [
      {
        title: "Evolving Campus",
        path: "/about-us/evolving-campus",
        legacyPaths: ["/logo-interpretation"],
      },
     
{
  title: "Vision & Mission",
  path: "/about-us/vision-mission",
  legacyPaths: ["/vision-mission"],
  sections: [
    {
      heading: "School’s Vision",
      paragraphs: [
        "MGS Vision Statement",
        "Nurture curious and ethically responsible lifelong learners who demonstrate intercultural understanding, principled leadership, and global responsibility by cultivating inner stability, clear thinking, and purposeful action, empowering them to contribute to a harmonious and sustainable world.",
      ],
      image:
        "https://images.pexels.com/photos/5621962/pexels-photo-5621962.jpeg",
      imageAlt: "A diverse group of students studying and learning together",
    },
    {
      heading: "MGS Mission Statement",
      bullets: [
        "Provide a safe, inclusive, and intellectually stimulating learning environment grounded in inquiry and reflection.",
        "Foster curiosity, international mindedness, and respect for diverse perspectives and cultures.",
        "Develop knowledgeable, principled, and reflective learners who think critically and act with integrity.",
        "Cultivate inner calm, focus, and self-awareness through regular reflection, leading to responsible contributions toward a peaceful and sustainable world.",
      ],
      image:
        "https://images.pexels.com/photos/9655045/pexels-photo-9655045.jpeg",
      imageAlt:
        "Students collaborating on a creative classroom activity together",
    },
  ],
},

      {
        title: "Leadership",
        path: "/about-us/leadership",
        legacyPaths: ["/board-of-governors", "/head-of-school"],
        sections: [
          {
            heading: "PMR, Chairman",
            paragraphs: [
              "Also the message (larger space for the Chairman’s message)",
            ],
          },
          {
            heading: "Ms. Anitha, Principal",
            paragraphs: [
              "Image and link to click at to read brief profile",
            ],
          },
          {
            heading: "Leadership",
            paragraphs: [
              "Dear Parents, Students, and Well-Wishers,",
              "It is with great pride and enthusiasm that I welcome you to our new International Baccalaureate (IB) School. As the Head of this institution, I am honored to be part of a learning community that is committed to nurturing young minds and shaping future global citizens.",
              "At our school, we believe that education goes beyond textbooks. Our approach is rooted in inquiry, creativity, and critical thinking, encouraging students to ask questions, explore ideas, and develop a lifelong love for learning. Through the IB philosophy, we aim to foster internationally minded learners who are compassionate, responsible, and open to diverse perspectives.",
              "We are dedicated to providing a safe, inclusive, and stimulating environment where every child feels valued and empowered. Our experienced educators work collaboratively to support each student’s academic, social, and emotional growth, ensuring a holistic development.",
              "As we begin this exciting journey, we look forward to building strong partnerships with parents and the wider community. Together, we will inspire our learners to achieve excellence and make meaningful contributions to the world.",
              "Let us work hand in hand to create a future filled with knowledge, integrity, and innovation.",
              "Warm regards,\nAnitha Shanu\nHead of School",
            ],
          },
          {
            heading: "Programme Coordinators",
            paragraphs: [
              "Cambridge Coordinator",
              "IB EYP Coordinator",
              "IB Specialist Coordinator",
              "IBCP Coordinator: Brief profile with a pic",
              "IBPYP Coordinator: Brief profile with a pic",
              "IBMYP Coordinator: Brief profile with a pic",
            ],
          },
        ],
      },
      {
        title: "Faculty",
        path: "/about-us/faculty",
      },
      {
        title: "Infrastructure",
        path: "/about-us/infrastructure",
        sections: [
          {
            heading: "Educational Framework",
            paragraphs: [
              "A structured learning framework that supports academic excellence, inquiry, and the holistic development of every student.",
            ],
          },
          {
            heading: "Learning Environment",
            paragraphs: [
              "A welcoming and inclusive campus environment that encourages curiosity, collaboration, creativity, and meaningful learning experiences.",
            ],
          },
          {
            heading: "Pedagogical Framework",
            paragraphs: [
              "Teaching approaches that promote critical thinking, problem-solving, independent learning, and active student participation.",
            ],
          },
          {
            heading: "Learning Resources",
            paragraphs: [
              "Learning resources that support exploration, research, classroom engagement, and the development of independent learning skills.",
            ],
          },
        ],
      },
      {
        title: "Awards & Honours",
        path: "/about-us/awards-honours",
      },
      {
        title: "Testimonials",
        path: "/about-us/testimonials",
      },
    ],
  },

  {
    title: "Programmes",
    path: "/programmes",
    children: [
      {
        title: "IB Curriculum",
        path: "/programmes/ib-curriculum",
        legacyPaths: ["/early-years-programme"],
        sections: [
          {
            heading: "International Baccalaureate at MGS",
            paragraphs: [
              "The International Baccalaureate (IB) offers a globally recognised educational framework that encourages students to become curious, knowledgeable, confident, and compassionate learners.",
              "At Maharishi Global School, the IB approach supports holistic development through inquiry, conceptual understanding, critical thinking, creativity, and international-mindedness.",
            ],
          },
          {
            heading: "IB Learning Approach",
            paragraphs: [
              "The IB learning approach encourages students to ask questions, explore ideas, make connections, and take responsibility for their learning.",
              "Students are encouraged to become independent thinkers, active participants, and lifelong learners.",
            ],
          },
        ],
        children: [
          {
            title: "The Primary Years Programme (PYP)",
            path: "/programmes/ib/pyp",
            legacyPaths: [
              "/programmes/primary-years-programme",
              "/primary-years-programme",
            ],
            sections: [
              {
                heading: "About the Primary Years Programme",
                paragraphs: [
                  "The Primary Years Programme (PYP) nurtures young learners through inquiry-based and transdisciplinary learning.",
                  "Students explore ideas, ask questions, and develop a strong foundation for lifelong learning.",
                ],
              },
              {
                heading: "Inquiry-based Learning",
                paragraphs: [
                  "Learning encourages students to investigate topics, share their thinking, and build understanding through exploration and meaningful experiences.",
                ],
              },
              {
                heading: "Developing Young Learners",
                paragraphs: [
                  "The programme supports students in developing curiosity, communication, collaboration, creativity, and confidence.",
                ],
              },
            ],
          },
          {
            title: "The Middle Years Programme (MYP)",
            path: "/programmes/ib/myp",
            legacyPaths: [
              "/programmes/middle-years-programme",
              "/middle-years-programme",
            ],
            sections: [
              {
                heading: "About the Middle Years Programme",
                paragraphs: [
                  "The Middle Years Programme (MYP) encourages students to make connections between classroom learning and the real world.",
                  "It supports learners as they develop knowledge, understanding, and the skills needed to become active and responsible participants in their communities.",
                ],
              },
              {
                heading: "Interdisciplinary Learning",
                paragraphs: [
                  "Students explore connections across subject areas and apply their learning to relevant situations and challenges.",
                ],
              },
              {
                heading: "Skills and Development",
                paragraphs: [
                  "The programme encourages research, communication, collaboration, critical thinking, and independent learning.",
                ],
              },
            ],
          },
          {
            title: "The Diploma Programme (DP)",
            path: "/programmes/ib/dp",
            legacyPaths: [
              "/programmes/diploma-programme",
              "/diploma-programme",
            ],
            sections: [
              {
                heading: "About the Diploma Programme",
                paragraphs: [
                  "The Diploma Programme (DP) provides an academically challenging learning experience that prepares students for higher education and future opportunities.",
                  "It encourages learners to develop a broad understanding of subjects while exploring areas of personal interest.",
                ],
              },
              {
                heading: "Academic Learning",
                paragraphs: [
                  "Students engage in subject-based learning, independent research, and reflective activities that support deeper understanding.",
                ],
              },
              {
                heading: "Preparing for the Future",
                paragraphs: [
                  "The programme helps students develop independent thinking, research skills, academic confidence, and international-mindedness.",
                ],
              },
            ],
          },
          {
            title: "The Career-related Programme (IBCP)",
            path: "/programmes/ib/ibcp",
            legacyPaths: [
              "/programmes/career-related-programme",
              "/career-related-programme",
            ],
            sections: [
              {
                heading: "About the Career-related Programme",
                paragraphs: [
                  "The Career-related Programme (IBCP) combines academic learning with career-related studies to prepare students for future pathways.",
                  "It provides opportunities for learners to connect classroom knowledge with practical and professional interests.",
                ],
              },
              {
                heading: "Career-related Learning",
                paragraphs: [
                  "Students engage with learning experiences that help them explore career interests and understand the skills needed in professional environments.",
                ],
              },
              {
                heading: "Skills for the Future",
                paragraphs: [
                  "The programme encourages practical skills, communication, reflection, professional awareness, and readiness for future education or employment pathways.",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Cambridge",
        path: "/programmes/cambridge",
        legacyPaths: ["/cambridge"],
      },
      {
        title: "CBSE",
        path: "/programmes/cbse",
        legacyPaths: ["/cbse"],
      },
      {
        title: "Student Support Services",
        path: "/programmes/student-support-services",
      },
      {
        title: "Library",
        path: "/programmes/library",
      },
    ],
  },

  {
    title: "Admissions",
    path: "/admissions",
    children: [
      {
        title: "Apply Now",
        path: "/admissions/apply-now",
      },
      {
        title: "Schedule a Tour",
        path: "/admissions/schedule-a-tour",
        legacyPaths: ["/book-campus-visit", "/schedule-a-call"],
      },
      {
        title: "Admissions Process",
        path: "/admissions/process",
        legacyPaths: [
          "/admissions/admissions-process",
          "/admission-process",
        ],
        sections: [
          {
            heading: "Begin Your Journey at MGS",
            paragraphs: [
              "We welcome families who are interested in becoming part of the Maharishi Global School learning community. Our admissions process is designed to help parents understand the school and identify the right learning pathway for their child.",
            ],
          },
          {
            heading: "Step 1 – Enquiry",
            paragraphs: [
              "Contact the admissions team to express your interest and receive information about programmes, eligibility, and the application process.",
            ],
          },
          {
            heading: "Step 2 – Campus Visit",
            paragraphs: [
              "Schedule a campus visit to explore the school environment, learning spaces, facilities, and educational approach.",
            ],
          },
          {
            heading: "Step 3 – Application Submission",
            paragraphs: [
              "Complete the application form and submit the required documents to the admissions team.",
            ],
          },
          {
            heading: "Step 4 – Interaction and Assessment",
            paragraphs: [
              "The school may arrange an interaction or age-appropriate assessment to understand the student's learning needs and readiness.",
            ],
          },
          {
            heading: "Step 5 – Admission Confirmation",
            paragraphs: [
              "Once the application is reviewed and approved, the admissions team will communicate the next steps for confirming admission.",
            ],
          },
          {
            heading: "Need Assistance?",
            paragraphs: [
              "For further information or assistance, please contact the MGS admissions team.",
            ],
          },
        ],
      },
      {
        title: "Fee Structure",
        path: "/admissions/fee-structure",
      },
      {
        title: "Scholarship",
        path: "/admissions/scholarship",
      },
      {
        title: "Transport Facility",
        path: "/admissions/transport",
        legacyPaths: ["/admissions/transport-facility"],
        sections: [
          {
            heading: "Safe and Convenient School Transport",
            paragraphs: [
              "Maharishi Global School aims to provide a convenient school transport facility to support students and families travelling to and from the campus.",
            ],
          },
          {
            heading: "Student Safety",
            paragraphs: [
              "Student safety is an important consideration in school transport arrangements. Families can contact the school to understand the available transport procedures and safety measures.",
            ],
          },
          {
            heading: "Routes and Pick-up Points",
            paragraphs: [
              "Transport availability, routes, and pick-up points can be confirmed with the school transport team based on the student's location.",
            ],
          },
          {
            heading: "Transport Enquiry",
            paragraphs: [
              "For details about transport availability, routes, timings, and fees, please contact the school admissions team.",
            ],
          },
        ],
      },
      {
        title: "Admissions FAQ",
        path: "/admissions/faq",
        legacyPaths: ["/admissions/admissions-faq"],
        sections: [
          {
            heading: "Frequently Asked Questions",
            paragraphs: [
              "Find answers to common questions about the MGS admissions process.",
            ],
          },
          {
            heading: "How can I enquire about admission?",
            paragraphs: [
              "You can contact the admissions team to receive information about available programmes and the application process.",
            ],
          },
          {
            heading: "Can I visit the school before applying?",
            paragraphs: [
              "Yes. Families can contact the school to schedule a campus visit and learn more about the facilities and learning environment.",
            ],
          },
          {
            heading: "What documents are required for admission?",
            paragraphs: [
              "The admissions team will share the required documents based on the student's grade and programme.",
            ],
          },
          {
            heading: "How do I know which programme is suitable for my child?",
            paragraphs: [
              "The admissions team can explain the available programmes and help families understand the appropriate learning pathway.",
            ],
          },
          {
            heading: "Is school transport available?",
            paragraphs: [
              "Transport availability depends on the student's location and the routes served by the school. Please contact the school for current details.",
            ],
          },
          {
            heading: "How can I get information about fees?",
            paragraphs: [
              "Please contact the admissions team for the latest fee structure and payment details.",
            ],
          },
          {
            heading: "Who can I contact for further assistance?",
            paragraphs: [
              "Contact the MGS admissions team for further information about applications, programmes, fees, and other admission-related queries.",
            ],
          },
        ],
      },
    ],
  },

  {
    title: "What makes us different?",
    path: "/what-makes-us-different",
    children: [
      {
        title: "The Arts",
        path: "/what-makes-us-different/the-arts",
      },
      ...whatMakesUsDifferentPages.map((page) => ({
        title: page.title,
        path: page.path,
        sections: [{ paragraphs: [page.introduction] }],
      })),
    ],
  },

  // University Career Counselling with six submenu pages
  {
    title: "University career counselling",
    path: "/university-career-counselling",
    children: [
      {
        title: "Counselling Overview",
        path: "/university-career-counselling/overview",
      },
      {
        title: "Meet the Counsellors",
        path: "/university-career-counselling/counsellors",
      },
      {
        title: "University Admissions Support",
        path: "/university-career-counselling/admissions-support",
      },
      {
        title: "Career Assessments",
        path: "/university-career-counselling/career-assessments",
      },
      {
        title: "Higher Education Pathways",
        path: "/university-career-counselling/pathways",
      },
      {
        title: "Alumni Network",
        path: "/university-career-counselling/alumni",
      },
    ],
  },

  {
    title: "Events & Gallery",
    path: "/events-gallery",
    legacyPaths: ["/events-and-gallery"],
    children: [
      {
        title: "Programme-wise",
        path: "/events-gallery/programme-wise",
        legacyPaths: ["/events-and-gallery/programme-wise"],
      },
    ],
  },

  {
    title: "Career",
    path: "/career",
    children: [
      {
        title: "Opportunities",
        path: "/career/opportunities",
      },
      {
        title: "Work life at MGS",
        path: "/career/work-life-at-mgs",
      },
    ],
  },
];

// Recursively collect all pages, including nested child pages.
export const contentPages: NavigationPage[] = [];

function collectPages(items: NavigationPage[]) {
  for (const item of items) {
    if (item.path !== "/") {
      contentPages.push(item);
    }

    if (item.children?.length) {
      collectPages(item.children);
    }
  }
}

collectPages(navigation);

export function getPage(path: string) {
  return contentPages.find(
    (page) =>
      page.path === path || page.legacyPaths?.includes(path)
  );
}

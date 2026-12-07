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
        sections: [
          {
            heading:
              "A Learning Community Where Curiosity, Confidence and Purpose Grow Together",
            paragraphs: [
              "Maharishi Global School (MGS) is a learning community committed to helping every learner discover their strengths, develop a global outlook and prepare meaningfully for the future. We believe education should go beyond the acquisition of knowledge to nurture curiosity, creativity, critical thinking, collaboration and a strong sense of responsibility.",
            ],
          },
          {
            heading: "A Balanced Approach to Learning",
            paragraphs: [
              "Through a balanced approach to academics, the arts, physical education, language development and wider learning experiences, MGS seeks to create an environment in which learners are encouraged to explore ideas, express themselves and apply their learning in real-life contexts.",
            ],
          },
          {
            heading: "Preparing Learners for the Future",
            paragraphs: [
              "Our educational pathways are designed to offer families meaningful choices. With a focus on internationally minded learning and strong academic foundations, we aim to support each learner in becoming confident, compassionate and capable of contributing positively to the world.",
            ],
          },
          {
            heading: "Discover More About MGS",
            paragraphs: [
              "Explore our educational programmes, discover what makes MGS distinctive and learn how our learning community can support your child's educational journey.",
            ],
            bullets: [
              "Explore Our Programmes",
              "Discover MGS",
              "Enquire About Admissions",
            ],
          },
        ],
      },

      {
        title: "Location Map",
        path: "/home/location-map",
        sections: [
          {
            heading: "Find your way to Maharishi Global School.",
            paragraphs: [
              "Maharishi Global School is located at the Maharishi global school @PMR campus, Aynampakkam, Aishwarya nagar, Chennai – 600 095. The campus location can be viewed through the interactive map below to help families plan their visit.",
              "We welcome prospective families to experience the campus, meet our team and learn more about the educational pathways available at MGS. Please contact the Admissions Team before your visit to arrange a suitable time.",
            ],
          },
        ],
      },

      {
        title: "Why MGS",
        path: "/home/why-mgs",
        sections: [
          {
            heading: "Two Pathways. A Brighter Tomorrow.",
            paragraphs: [
              "At MGS, we see every learner as an individual with unique interests, abilities and aspirations. Our approach brings together purposeful teaching, active participation and opportunities to learn through inquiry, practice, reflection and collaboration.",
              "Families can explore educational pathways that reflect different learning needs and future ambitions. Our aim is to provide clear academic direction while making space for creativity, physical wellbeing, communication, leadership and personal growth.",
              "We value a supportive partnership between learners, families and the school. Through meaningful relationships, thoughtful guidance and a culture of respect, we work towards creating a community in which every learner feels seen, supported and inspired to achieve.",
            ],
          },
        ],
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
        sections: [
          {
            heading: "A Campus That Grows With the Possibilities of Learning",
            paragraphs: [
              "The MGS campus is envisioned as an evolving learning environment—one that responds to the changing needs of learners, teaching practices and the wider world. Spaces across the campus are intended to encourage exploration, interaction, creativity, movement and reflection.",
            ],
          },
          {
            heading: "Spaces That Enrich the School Experience",
            paragraphs: [
              "From learning areas and specialist spaces to shared community environments, each part of the campus contributes to the wider school experience.",
            ],
          },
          {
            heading: "Growing With Our Learners",
            paragraphs: [
              "As the school grows, we continue to review how our spaces, resources and learning experiences can better support the academic, social, creative and physical development of learners.",
            ],
          },
          {
            heading: "Campus Developments",
            paragraphs: [
              "Campus development highlights, new facilities and future projects will be shared here as they are completed.",
            ],
          },
          {
            heading: "Explore Our Campus",
            paragraphs: [
              "Discover how our evolving campus supports meaningful learning and creates opportunities for every learner to explore, connect and grow.",
            ],
            bullets: ["Explore the Campus", "View Campus Developments"],
          },
        ],
      },

      {
        title: "Vision & Mission",
        path: "/about-us/vision-mission",
        legacyPaths: ["/vision-mission"],
        sections: [
          {
            heading: "Vision",
            paragraphs: [
              "To nurture confident, compassionate and curious learners who think independently, act responsibly and contribute positively to an interconnected world.",
            ],
          },
          {
            heading: "Mission",
            paragraphs: [
              "To provide a supportive and stimulating learning environment that encourages academic growth, inquiry, creativity, wellbeing and respect for diverse perspectives. We aim to empower learners with the knowledge, skills, values and confidence to pursue their aspirations and respond thoughtfully to the challenges of the future.",
            ],
          },
          {
            heading: "Our Vision and Mission in Action",
            paragraphs: [
              "Our vision and mission guide the decisions we make—from curriculum planning and classroom practice to learner support, community engagement and the development of our campus.",
            ],
          },
        ],
      },


{
  title: "Leadership",
  path: "/about-us/leadership",
  sections: [
    {
      heading: "Meet Our Principal – Ms. Anitha Shanu",
      image: "/images/anitha-shanu.jpeg",
      imageAlt: "Ms. Anitha Shanu, Head of School",
      paragraphs: [
        "Maharishi Global School @ PMR Campus is led by Ms. Anitha Shanu, an accomplished educational leader with 21 years of experience across IB, Cambridge and CBSE curricula. She has played a key role as a founding member in establishing and developing several IB schools across TamilNadu. Her expertise includes curriculum design, academic leadership, programme coordination and professional development. She is passionate about nurturing confident, creative, independent and internationally minded learners.",
      ],
    },
  ],
},



      {
        title: "Faculty",
        path: "/about-us/faculty",
        sections: [
          {
            heading:
              "Dedicated Professionals. Meaningful Learning Relationships.",
            paragraphs: [
              "Our faculty members play a central role in creating engaging, purposeful and supportive learning experiences. They bring subject knowledge, professional expertise and a commitment to helping learners make connections, ask questions, develop skills and take increasing ownership of their learning.",
            ],
          },
          {
            heading: "Teaching and Professional Growth",
            paragraphs: [
              "Teaching and learning at MGS are strengthened through collaboration, reflective practice and ongoing professional development. Teachers plan learning experiences that respond to learners' needs, encourage participation and provide opportunities for feedback, challenge and growth.",
            ],
          },
          {
            heading: "Meet Our Faculty",
            paragraphs: [
              "Meet our faculty and discover the people who contribute to the learning journey across our programmes and specialist areas.",
            ],
            bullets: ["Meet Our Faculty"],
          },
        ],
      },

      {
        title: "Infrastructure",
        path: "/about-us/infrastructure",
        sections: [
          {
            heading: "Purposeful Spaces That Support the Whole Learner.",
            paragraphs: [
              "Learning environments influence how learners think, interact, create and grow. MGS aims to provide well-planned spaces and resources that support classroom learning as well as the wider school experience.",
            ],
          },
          {
            heading: "Learning Spaces and Facilities",
            paragraphs: [
              "The campus infrastructure is developed to facilitate academic learning, reading and research, creative expression, physical education, collaboration and community interaction. Specialist facilities and shared spaces are intended to help learners explore interests, practise skills and apply knowledge in different settings.",
            ],
          },
          {
            heading: "Explore Our Facilities",
            paragraphs: [
              "Explore this section for verified information and photographs of our classrooms, learning resources, library, arts and activity spaces, sports facilities, laboratories and other campus amenities. Facility names and availability should be updated to reflect the current campus.",
            ],
            bullets: ["Explore Our Facilities"],
          },
        ],
      },

      {
        title: "Awards & Honours",
        path: "/about-us/awards-honours",
        sections: [
          {
            heading: "Celebrating Effort, Achievement and Contribution.",
            paragraphs: [
              "We believe achievement takes many forms. Academic progress, creativity, sporting participation, leadership, service, collaboration and personal growth all contribute to the development of a well-rounded learner.",
            ],
          },
          {
            heading: "Recognising Achievements",
            paragraphs: [
              "This section celebrates the achievements of our learners, faculty and school community. It will feature verified awards, recognitions, competition results, certifications and milestones, together with the year, awarding organisation and relevant details.",
            ],
          },
          {
            heading: "Every Achievement Matters",
            paragraphs: [
              "Every achievement represents dedication, perseverance and the support of a learning community working together.",
            ],
            bullets: ["View Our Achievements"],
          },
        ],
      },

      {
        title: "Testimonials",
        path: "/about-us/testimonials",
        sections: [
          {
            heading: "The MGS Experience, Shared by Our Community.",
            paragraphs: [
              "The experiences of learners, parents, alumni and faculty offer valuable insight into life at MGS. This section brings together their reflections on learning, relationships, opportunities and the school community.",
            ],
          },
          {
            heading: "Authentic Voices, Shared With Respect",
            paragraphs: [
              "Each testimonial will be published with the contributor's approved name, role or relationship to the school, and photograph where consent has been provided. We value authentic voices and share feedback with respect for the privacy and choice of every contributor.",
            ],
          },
        ],
      },
    ],
  },

  {
    title: "Programmes",
    path: "/programmes",
    children: [
      {
        title: "IB Curriculum",
        path: "/programmes/ib",
        legacyPaths: ["/early-years-programme"],

        sections: [
          {
            heading:
              "Inquiry-led Learning. International-mindedness. Meaningful Action.",
            paragraphs: [
              "The International Baccalaureate (IB) offers an educational approach that encourages learners to become curious, knowledgeable, thoughtful and open-minded. IB learning places importance on conceptual understanding, inquiry, reflection and the ability to connect classroom learning with the world beyond school.",
            ],
          },
          {
            heading: "Learning Through Inquiry",
            paragraphs: [
              "Through the IB framework, learners are encouraged to ask questions, investigate ideas, consider different perspectives and take informed action. The IB Learner Profile and Approaches to Learning (ATL) help make visible the dispositions and skills that support learning across subjects and stages of development.",
            ],
          },
          {
            heading: "Explore the IB Programmes",
            paragraphs: [
              "Explore the IB programmes below to understand their purpose, learning approach and suitability for different age groups. The programmes currently offered at MGS, their authorised status and grade ranges should be clearly confirmed on this page before publication.",
            ],
            bullets: ["Explore the IB Programmes", "Speak to Admissions"],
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
                heading:
                  "Building Strong Foundations Through Curiosity and Inquiry.",
                paragraphs: [
                  "The IB Primary Years Programme is designed for young learners and places the child at the centre of learning. It encourages learners to explore significant ideas through inquiry, develop conceptual understanding and make connections across subject areas and everyday experiences.",
                ],
              },
              {
                heading: "Learning Through Inquiry",
                paragraphs: [
                  "Learning in the PYP is guided by transdisciplinary themes and supported by concepts, approaches to learning and the IB Learner Profile. Learners are encouraged to ask questions, investigate, communicate their thinking, collaborate with others and reflect on how their understanding develops.",
                ],
              },
              {
                heading: "Developing the Whole Child",
                paragraphs: [
                  "At this stage, learning experiences can include discussion, play, exploration, reading, making, movement, creative expression and purposeful action. The goal is to nurture a positive relationship with learning while developing the knowledge, skills and dispositions that support future growth.",
                ],
                bullets: [
                  "Discover the PYP",
                  "Enquire About Age and Grade Eligibility",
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
                heading: "Connecting Learning to Life Beyond the Classroom.",
                paragraphs: [
                  "The IB Middle Years Programme supports learners as they move through an important stage of personal, social and academic development. It encourages them to make connections between what they learn in different subject groups and how knowledge can be applied in real-world contexts.",
                ],
              },
              {
                heading: "Interdisciplinary and Inquiry-based Learning",
                paragraphs: [
                  "Through conceptual understanding, inquiry, interdisciplinary learning and opportunities for service, learners develop critical and creative thinking, communication, collaboration, research and self-management skills. The programme also encourages reflection on identity, community and the responsibilities that come with being part of a wider world.",
                ],
              },
              {
                heading: "Preparing for Future Pathways",
                paragraphs: [
                  "The MYP supports learners in becoming increasingly independent, adaptable and thoughtful as they prepare for further study and future pathways.",
                ],
                bullets: ["Explore the MYP Learning Approach"],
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
                heading:
                  "Academic Depth. Independent Thinking. Global Opportunity.",
                paragraphs: [
                  "The IB Diploma Programme is a challenging pre-university pathway that encourages learners to develop breadth and depth in their academic learning. It supports the transition to higher education by strengthening subject knowledge, research, critical thinking, communication and independent learning.",
                ],
              },
              {
                heading: "The DP Core",
                paragraphs: [
                  "Alongside their chosen subjects, DP learners engage with the programme's core: Theory of Knowledge (TOK), the Extended Essay (EE) and Creativity, Activity, Service (CAS). Together, these elements encourage learners to examine how knowledge is developed, undertake sustained independent research and participate in meaningful experiences beyond the classroom.",
                ],
              },
              {
                heading: "Preparing for Higher Education and Beyond",
                paragraphs: [
                  "The DP is designed to help learners become reflective, balanced and academically prepared individuals. Subject combinations, eligibility, assessment arrangements and availability at MGS should be confirmed with the school.",
                ],
                bullets: [
                  "Explore DP Subject Options",
                  "Speak with the Academic Team",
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
                heading:
                  "Academic learning connected with career-related interests.",
                paragraphs: [
                  "The IB Career-related Programme combines selected academic learning with a career-related study and the development of transferable skills. It is intended for learners who wish to connect their education with a particular professional or vocational area while maintaining a broad and reflective approach to learning.",
                ],
              },
              {
                heading: "The IBCP Core",
                paragraphs: [
                  "The programme includes the IBCP core, which supports personal and professional development, reflective practice, language development and community engagement. It aims to help learners build confidence, adaptability and an understanding of the expectations of further study and the workplace.",
                ],
              },
              {
                heading: "Career-related Pathways",
                paragraphs: [
                  "Career-related study options, partner arrangements, entry requirements and programme availability vary by school. MGS should list only the pathways and partnerships that are formally confirmed.",
                ],
                bullets: ["Enquire about career-related pathways"],
              },
            ],
          },
        ],
      },

      {
        title: "Cambridge",
        path: "/programmes/cambridge",
        legacyPaths: ["/cambridge"],
        sections: [
          {
            heading:
              "A structured pathway that develops knowledge, skills and confidence.",
            paragraphs: [
              "Cambridge education is designed to encourage learners to become confident, responsible, reflective, innovative and engaged. Its curriculum framework supports subject knowledge alongside the development of skills such as analysis, problem-solving, communication and independent thinking.",
            ],
          },
          {
            heading: "A Clear Progression Through Learning",
            paragraphs: [
              "Cambridge programmes provide a clear progression through different stages of learning. Teaching and assessment are designed to help learners build understanding, apply what they know and prepare for the next stage of their education.",
            ],
          },
          {
            heading: "The Cambridge Pathway at MGS",
            paragraphs: [
              "At MGS, the Cambridge pathway is intended to support purposeful learning and future readiness. The school should identify the specific Cambridge stages, subjects, qualifications and examination arrangements currently available.",
            ],
            bullets: [
              "Explore the Cambridge pathway",
              "Ask about subject choices",
            ],
          },
        ],
      },

      {
        title: "CBSE",
        path: "/programmes/cbse",
        legacyPaths: ["/cbse"],
        sections: [
          {
            heading:
              "Strong academic foundations. Clear progression. Future readiness.",
            paragraphs: [
              "The Central Board of Secondary Education (CBSE) provides a structured curriculum with defined learning outcomes and progression across grade levels. It supports the development of subject knowledge, conceptual understanding and the application of learning through classroom activities and assessment.",
            ],
          },
          {
            heading: "A Balanced Approach to Learning",
            paragraphs: [
              "A balanced school experience also makes room for physical education, creative expression, communication, values and life skills. These experiences help learners connect academic learning with their interests, responsibilities and everyday lives.",
            ],
          },
          {
            heading: "The CBSE Pathway at MGS",
            paragraphs: [
              "Families considering the CBSE pathway can contact the school for details about the grades offered, subjects, language options, assessment practices, board affiliation and current academic requirements.",
            ],
            bullets: ["Enquire about the CBSE pathway"],
          },
        ],
      },

      {
        title: "Student Support Services",
        path: "/programmes/student-support-services",
        sections: [
          {
            heading:
              "Every learner deserves to feel understood, included and supported.",
            paragraphs: [
              "At MGS, learner wellbeing and access to meaningful learning are important parts of the school experience. We aim to create a respectful environment in which learners feel safe to ask for help, express concerns, build relationships and participate in school life.",
            ],
          },
          {
            heading: "Supporting Every Learner",
            paragraphs: [
              "Support may include academic guidance, pastoral care, counselling, learning support, wellbeing initiatives and collaboration with families. Where appropriate, the school works with parents and relevant professionals to understand individual needs and plan suitable strategies.",
            ],
          },
          {
            heading: "Working Together for Learner Wellbeing",
            paragraphs: [
              "Support arrangements are guided by the learner's context and the services available within the school. Families are encouraged to contact the relevant school team to discuss concerns confidentially and understand the support process.",
            ],
            bullets: ["Contact the Student Support Team"],
          },
        ],
      },

      {
        title: "Library",
        path: "/programmes/library",
        sections: [
          {
            heading: "A space to read, research, imagine and discover.",
            paragraphs: [
              "The library is an important part of the learning community. It supports reading for enjoyment, independent research, information literacy and the development of lifelong learning habits.",
            ],
          },
          {
            heading: "Encouraging a Love of Reading and Learning",
            paragraphs: [
              "Learners are encouraged to explore a range of age-appropriate fiction and non-fiction, use information thoughtfully, develop research skills and share ideas with others. The library can also support classroom inquiries, projects, reading initiatives and quiet independent study.",
            ],
          },
          {
            heading: "Explore Our Library Resources",
            paragraphs: [
              "Details about the library collection, digital resources, opening hours, borrowing procedures and reading programmes should be added here to reflect the current services available at MGS.",
            ],
            bullets: ["Explore library resources"],
          },
        ],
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
        sections: [
          {
            heading:
              "Take the first step towards a purposeful learning journey.",
            paragraphs: [
              "We are pleased that you are considering Maharishi Global School for your child. Our Admissions Team is available to help you understand the programmes, learning environment and application process, and to guide you through the next steps.",
            ],
          },
          {
            heading: "Enquiry and Application Process",
            paragraphs: [
              "Complete the enquiry or application form to share your details with the school. A member of the Admissions Team will contact you to discuss programme availability, age and grade eligibility, documentation and the next stage of the process.",
            ],
          },
          {
            heading: "Important Admission Information",
            paragraphs: [
              "Submitting an enquiry does not confirm admission. Applications are considered in line with the school's published admissions policy and availability.",
            ],
            bullets: ["Start an enquiry", "Submit an application"],
          },
        ],
      },

      {
        title: "Schedule a Tour",
        path: "/admissions/schedule-a-tour",
        legacyPaths: ["/book-campus-visit", "/schedule-a-call"],
        sections: [
          {
            heading: "Experience the MGS learning environment in person.",
            paragraphs: [
              "A campus visit is an opportunity to explore the learning environment, understand the school's approach and speak with members of our team. We encourage prospective families to visit MGS, ask questions and discover how the school community supports learners.",
            ],
          },
          {
            heading: "Plan Your Campus Visit",
            paragraphs: [
              "Please use the tour request form to share your preferred date, contact details and the age or grade level of your child. Our Admissions Team will get in touch to confirm an available appointment.",
            ],
          },
          {
            heading: "Campus Visit Confirmation",
            paragraphs: [
              "Campus visits are subject to confirmation and school schedules.",
            ],
            bullets: ["Book a campus tour"],
          },
        ],
      },

      {
        title: "Admissions Process",
        path: "/admissions/process",
        legacyPaths: ["/admissions/admissions-process", "/admission-process"],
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
        sections: [
          {
            heading:
              "Transparent information to help families plan with confidence.",
            paragraphs: [
              "Choosing a school is an important family decision. MGS aims to provide clear information about the fees and charges applicable to each programme and grade.",
            ],
          },
          {
            heading: "Understanding the Fee Structure",
            paragraphs: [
              "The official fee schedule should specify the academic year, grade or programme, admission or registration charges, tuition fees, other applicable charges, payment frequency, due dates and accepted payment methods. Any refundable deposits, optional services, taxes or late-payment conditions should be explained clearly where applicable.",
            ],
          },
          {
            heading: "Request the Current Fee Schedule",
            paragraphs: [
              "For the current fee structure, please contact the Admissions or Accounts Team or use the official fee document linked on this page. Fees are subject to the school's published terms and any formally communicated revisions.",
            ],
            bullets: ["Request the current fee schedule"],
          },
        ],
      },

      {
        title: "Scholarship",
        path: "/admissions/scholarship",
        sections: [
          {
            heading: "Encouraging potential, commitment and achievement.",
            paragraphs: [
              "MGS believes that talent, dedication and a commitment to learning deserve encouragement. Scholarship or financial assistance opportunities, where offered, are intended to support eligible learners in accordance with the school's approved policy.",
            ],
          },
          {
            heading: "Eligibility and Application Guidelines",
            paragraphs: [
              "Eligibility, selection criteria, award value, renewal conditions and application timelines may vary. Families should refer to the current scholarship guidelines or contact the Admissions Team for accurate information before applying.",
            ],
          },
          {
            heading: "Scholarship Awards and Confirmation",
            paragraphs: [
              "All scholarship awards are subject to the school's published criteria, available provisions and formal approval. No award should be assumed until it has been confirmed in writing.",
            ],
            bullets: ["Enquire about scholarship opportunities"],
          },
        ],
      },

      {
        title: "Transport Facility",
        path: "/admissions/transport",
        legacyPaths: ["/admissions/transport-facility"],
        sections: [
          {
            heading:
              "Supporting safe and organised journeys to and from school.",
            paragraphs: [
              "School transport is an important part of the daily experience for many families. MGS aims to coordinate transport arrangements with attention to safety, supervision, route planning and clear communication with parents.",
            ],
          },
          {
            heading: "Transport Routes, Safety and Procedures",
            paragraphs: [
              "Information on this page should include the routes and service areas currently covered, pick-up and drop-off procedures, timings, transport fees, safety expectations, staff supervision and the process for reporting a transport-related concern.",
            ],
          },
          {
            heading: "Transport Availability",
            paragraphs: [
              "Transport availability may depend on the route, seat capacity and operational arrangements. Families are requested to confirm current route coverage and service availability with the Transport Team before enrolment.",
            ],
            bullets: ["Check route availability"],
          },
        ],
      },

      {
        title: "Admissions FAQ",
        path: "/admissions/faq",
        legacyPaths: ["/admissions/admissions-faq"],
        sections: [
          {
            heading: "Answers to help you make an informed choice.",
            paragraphs: [
              "Which programmes are available on MGS?",
              "Please contact the Admissions Team for the current list of programmes, grade levels and available places.",
            ],
          },
          {
            heading: "How do I apply?",
            paragraphs: [
              "Begin by submitting an online enquiry or contacting the Admissions Team. The team will guide you through the application and documentation process.",
            ],
          },
          {
            heading: "Can we visit the campus before applying?",
            paragraphs: [
              "Yes. Families may request a campus tour, subject to appointment confirmation.",
            ],
          },
          {
            heading: "Which documents are required?",
            paragraphs: [
              "Requirements may include the application form, previous school records, identification and other documents specified by the school. The exact list will be shared during the application process.",
            ],
          },
          {
            heading: "Is an assessment or interaction required?",
            paragraphs: [
              "This depends on the programme, grade and admissions policy. The school will explain the applicable process.",
            ],
          },
          {
            heading: "How can I find out about fees and scholarships?",
            paragraphs: [
              "Contact the Admissions or Accounts Team for the current fee schedule and any approved scholarship information.",
            ],
          },
          {
            heading: "Is school transport available?",
            paragraphs: [
              "Transport availability depends on route coverage and capacity. Please check with the Transport Team.",
            ],
          },
          {
            heading: "Who can answer programme-specific questions?",
            paragraphs: [
              "The Admissions Team can connect families with the relevant academic or programme representative.",
            ],
            bullets: ["Contact Admissions for further assistance"],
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

  {
    title: "University & Career Counselling",
    path: "/university-career-counselling",
    sections: [
      {
        heading:
          "Helping learners make informed choices about what comes next.",
        paragraphs: [
          "Planning for life beyond school is a process of discovery, reflection and informed decision-making. MGS aims to support learners as they explore their interests, recognise their strengths and understand the range of academic and career pathways available to them.",
        ],
      },
      {
        heading: "Explore academic and career pathways",
        paragraphs: [
          "University and career guidance can help learners investigate courses, institutions, entry requirements, subject prerequisites, application timelines and emerging career areas. It also encourages them to reflect on personal goals, values and the kind of contribution they hope to make.",
        ],
      },
      {
        heading: "Guidance for learners and families",
        paragraphs: [
          "Guidance is intended to help learners and families navigate choices with greater clarity and confidence. The school should publish the specific counselling services, staff contacts, external partnerships and support available at each grade level.",
        ],
        bullets: ["Speak to the University & Career Guidance Team"],
      },
    ],
    children: [
      {
        title: "Career Exploration",
        path: "/university-career-counselling/career-exploration",
        sections: [
          {
            heading:
              "Discover interests. Understand possibilities. Explore the world of work.",
            paragraphs: [
              "Career exploration helps learners understand how their interests, abilities, values and aspirations may connect with different fields of work. Through structured reflection, research, conversations and exposure to different professions, learners can begin to identify areas they may wish to explore further.",
            ],
          },
          {
            heading: "Exploring academic and career opportunities",
            paragraphs: [
              "Activities may include career awareness sessions, interest and aptitude exploration, guest talks, workplace insights, projects and age-appropriate career research. These experiences are designed to broaden perspectives rather than limit learners to a single choice at an early stage.",
            ],
            bullets: ["Explore career guidance opportunities"],
          },
        ],
      },
      {
        title: "University & Course Guidance",
        path: "/university-career-counselling/university-course-guidance",
        sections: [
          {
            heading:
              "Understanding higher education options and academic pathways.",
            paragraphs: [
              "Choosing a university and course involves more than selecting a destination. Learners need to consider academic interests, subject prerequisites, programme structure, teaching approach, location, campus environment, costs and future opportunities.",
            ],
          },
          {
            heading: "Researching universities and courses",
            paragraphs: [
              "MGS aims to guide learners and families in researching higher education options and understanding the requirements of different institutions and countries. Information should be checked against official university and admissions sources, as entry criteria and deadlines can change.",
            ],
            bullets: ["Discuss university and course options"],
          },
        ],
      },
      {
        title: "Pathway Planning",
        path: "/university-career-counselling/pathway-planning",
        sections: [
          {
            heading: "A thoughtful plan for each learner's next step.",
            paragraphs: [
              "Pathway planning connects a learner's current programme and subject choices with future study or career interests. It encourages early awareness of entry requirements, prerequisite subjects, qualification pathways and important decision points.",
            ],
          },
          {
            heading: "Turning goals into practical next steps",
            paragraphs: [
              "Through individual or group guidance, learners can review their goals, identify questions, consider alternative routes and develop a practical timeline for researching and preparing for future opportunities.",
            ],
            bullets: ["Plan your next steps"],
          },
        ],
      },
      {
        title: "Application & Personal Statement Support",
        path: "/university-career-counselling/application-support",
        sections: [
          {
            heading:
              "Presenting each learner's strengths, experiences and aspirations.",
            paragraphs: [
              "University applications ask learners to communicate their academic interests, experiences, achievements and reasons for choosing a particular course or institution. MGS can provide guidance on understanding application requirements, organising supporting information and preparing thoughtful personal statements where this service is available.",
            ],
          },
          {
            heading: "Authentic and responsible applications",
            paragraphs: [
              "Learners are encouraged to present their experiences authentically and take responsibility for the accuracy and originality of their applications. Institution-specific instructions and deadlines must always be followed.",
            ],
            bullets: ["Enquire about application guidance"],
          },
        ],
      },
      {
        title: "Entrance Tests, Scholarships & Financial Planning",
        path: "/university-career-counselling/entrance-tests-scholarships",
        sections: [
          {
            heading: "Preparing for requirements with clarity and care.",
            paragraphs: [
              "Some higher education pathways may require entrance tests, interviews, portfolios, language proficiency evidence or additional assessments. Learners and families benefit from understanding these requirements early and planning preparation realistically.",
            ],
          },
          {
            heading: "Exploring tests and funding",
            paragraphs: [
              "Where guidance is available, MGS can help families identify official information about relevant tests, scholarship opportunities, financial aid and application timelines. Eligibility and award decisions are determined by the relevant institutions or scholarship providers.",
            ],
            bullets: ["Request guidance on requirements and funding"],
          },
        ],
      },
      {
        title: "Parent and Learner Guidance Sessions",
        path: "/university-career-counselling/guidance-sessions",
        sections: [
          {
            heading: "Making important decisions together.",
            paragraphs: [
              "Education and career decisions are most effective when learners and families have access to clear information and open conversations. Guidance sessions provide an opportunity to discuss interests, possible pathways, academic requirements, application planning and questions about future study.",
            ],
          },
          {
            heading: "Available sessions",
            paragraphs: [
              "Sessions may be organised individually or in groups, depending on the learner's stage and the school's counselling calendar. Families can contact the relevant team to understand the available support and appointment process.",
            ],
            bullets: ["Request a guidance session"],
          },
        ],
      },
    ],
  },

  {
    title: "Events & Gallery",
    path: "/events-gallery",
    legacyPaths: ["/events-and-gallery"],
    sections: [
      {
        heading:
          "Learning, participation and community moments worth celebrating.",
        paragraphs: [
          "School life extends beyond the classroom. Events, performances, exhibitions, celebrations, competitions, learning showcases and community initiatives create opportunities for learners to share their ideas, develop confidence and celebrate collective effort.",
        ],
      },
      {
        heading: "Explore the school year",
        paragraphs: [
          "The MGS Events & Gallery brings together photographs, videos and short highlights from across the school year. Content is organised programme-wise to help families explore age-appropriate learning experiences and understand how each stage of the school contributes to the wider community.",
        ],
        bullets: ["Explore programme-wise highlights"],
      },
      {
        heading: "Thoughtful and responsible sharing",
        paragraphs: [
          "Each gallery entry should include the event title, programme or grade, date, a concise description and approved photographs or videos. Images and recordings of learners must be published in accordance with the school's consent and safeguarding procedures.",
        ],
      },
    ],
    children: [
      {
        title: "Programme-wise",
        path: "/events-gallery/programme-wise",
        legacyPaths: ["/events-and-gallery/programme-wise"],
        sections: [
          {
            heading: "Explore learning and community moments across MGS.",
            paragraphs: [
              "Browse highlights from different stages of school life, including learning experiences, performances, exhibitions, sports and community events. Each published entry should include its event title, programme or grade, date and a concise description.",
            ],
          },
          {
            heading: "Early Years",
            paragraphs: [
              "Discover age-appropriate moments of exploration, play, creativity and learning from the Early Years.",
            ],
            image: "/assets/zip-webp/story-nook-2.webp",
            imageAlt: "Young learners exploring books and learning together",
          },
          {
            heading: "Primary Years",
            paragraphs: [
              "See highlights of inquiry, collaboration, creative work and celebrations from the Primary Years.",
            ],
            image: "/assets/zip-webp/language-hub.webp",
            imageAlt:
              "Learners taking part in a language and literacy activity",
          },
          {
            heading: "Middle Years",
            paragraphs: [
              "Explore student projects, performances and shared experiences from the Middle Years.",
            ],
            image: "/assets/zip-webp/group-of-student.webp",
            imageAlt: "Students learning and collaborating as a group",
          },
          {
            heading: "Senior School / Diploma Years",
            paragraphs: [
              "View moments that reflect academic learning, student initiative and the wider experiences of senior learners.",
            ],
            image: "/assets/zip-webp/thinkers-haven.webp",
            imageAlt: "Students engaged in focused study",
          },
          {
            heading: "Arts, Music & Dance",
            paragraphs: [
              "Celebrate creative expression through music, dance, performances and the visual arts.",
            ],
            image: "/assets/zip-webp/choroegraphy-zone.webp",
            imageAlt: "Students performing a choreographed dance",
          },
          {
            heading: "Physical Education & Sports",
            paragraphs: [
              "Find highlights from sports and physical education, recognising participation, teamwork and effort.",
            ],
            image: "/assets/zip-webp/champion-court.webp",
            imageAlt: "Students taking part in a sports activity",
          },
          {
            heading: "Learning Celebrations & Exhibitions",
            paragraphs: [
              "Explore showcases where learners share their ideas, projects and learning with the school community.",
            ],
            image: "/assets/zip-webp/design-hive.webp",
            imageAlt: "Learners presenting creative project work",
          },
          {
            heading: "Community Engagement & Special Events",
            paragraphs: [
              "See selected moments from community initiatives and special events that bring learners, families and the school community together.",
            ],
            image: "/assets/zip-webp/group-of-student.webp",
            imageAlt:
              "Students participating together in a school community event",
          },
          {
            heading: "Respectful use of photographs and videos",
            paragraphs: [
              "Gallery photographs and recordings of learners should be published only with the required approvals and in line with the school's consent and safeguarding procedures.",
            ],
          },
        ],
      },
    ],
  },

  {
    title: "Career",
    path: "/career",
    sections: [
      {
        heading:
          "Join a team committed to purposeful learning and continuous growth.",
        paragraphs: [
          "At MGS, we value people who are passionate about learning, committed to their professional practice and motivated to make a positive contribution to a diverse school community.",
        ],
      },
      {
        heading: "Explore opportunities at MGS",
        paragraphs: [
          "We welcome applications from individuals who bring relevant knowledge, skills, creativity, collaboration and a learner-centred approach to their work. Opportunities may arise across teaching, academic leadership, specialist programmes, administration and campus support.",
        ],
      },
      {
        heading: "Current vacancies",
        paragraphs: [
          "Current vacancies, role descriptions, qualifications, experience requirements, application instructions and closing dates will be listed here when positions are open. All applications are reviewed in accordance with the school's recruitment process and safeguarding expectations.",
        ],
        bullets: ["View current vacancies", "Submit your CV"],
      },
    ],
    children: [
      {
        title: "Opportunities",
        path: "/career/opportunities",
        sections: [
          {
            heading:
              "Join a team committed to purposeful learning and continuous growth.",
            paragraphs: [
              "At MGS, we value people who are passionate about learning, committed to their professional practice and motivated to make a positive contribution to a diverse school community.",
            ],
          },
          {
            heading: "Who we welcome",
            paragraphs: [
              "We welcome applications from individuals who bring relevant knowledge, skills, creativity, collaboration and a learner-centred approach to their work. Opportunities may arise across teaching, academic leadership, specialist programmes, administration and campus support.",
            ],
          },
          {
            heading: "Current vacancies",
            paragraphs: [
              "Current vacancies, role descriptions, qualifications, experience requirements, application instructions and closing dates will be listed here when positions are open. All applications are reviewed in accordance with the school's recruitment process and safeguarding expectations.",
            ],
            bullets: ["View current vacancies", "Submit your CV"],
          },
        ],
      },
      {
        title: "Work life at MGS",
        path: "/career/work-life-at-mgs",
        sections: [
          {
            heading:
              "A collaborative community where people learn, contribute and grow.",
            paragraphs: [
              "Working at MGS means being part of a school community that values collaboration, professional responsibility and the growth of every learner. Our work brings together classroom practice, specialist learning, pastoral support, operations and family partnerships.",
            ],
          },
          {
            heading: "Learning and growing together",
            paragraphs: [
              "We aim to foster a professional environment in which colleagues share ideas, reflect on practice, learn from one another and contribute to the ongoing development of the school. Professional learning, teamwork and a shared sense of purpose help strengthen the quality of the learner experience.",
            ],
          },
          {
            heading: "A glimpse into work life at MGS",
            paragraphs: [
              "This page offers a glimpse into the people, practices and moments that shape work life at MGS. Staff stories, professional learning highlights and approved photographs can help prospective colleagues understand the culture of the school.",
            ],
            bullets: ["Discover life at MGS", "Explore career opportunities"],
          },
        ],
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
    (page) => page.path === path || page.legacyPaths?.includes(path),
  );
}

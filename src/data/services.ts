import {
  ServiceItem,
  ProcessStep,
  FeatureBlock,
  AudienceItem,
  ValueItem,
} from "@/types";

export const services: ServiceItem[] = [
  {
    id: "international-partnerships",
    title: "International University Partnerships",
    shortDescription:
      "Identify suitable global institutions, facilitate institutional introductions, and support collaboration development.",
    fullDescription:
      "Build meaningful institutional relationships through structured partner identification, introductions and collaboration development.",
    image: "/images/service-partnerships.jpg",
    imageAlt: "International academic leaders in a formal partnership discussion",
    iconName: "Globe",
    activities: [
      "Overseas university identification",
      "Partner database development",
      "Institutional introductions",
      "International meeting coordination",
      "Collaboration framework support",
      "MoU coordination and follow-up",
      "Development of active collaborative initiatives",
    ],
    whatThisIncludes: [
      {
        title: "Partner Landscape Analysis",
        description:
          "Assessing international institutions that align academically, culturally, and strategically with your institution's specific disciplines and priorities.",
      },
      {
        title: "Targeted Institutional Introductions",
        description:
          "Initiating formal and structured dialogue directly between university leaders, deans, and international relations offices.",
      },
      {
        title: "Collaboration Framework & MoU Support",
        description:
          "Facilitating agreement terms that define tangible milestones and mutual commitments rather than passive, purely symbolic memorandums.",
      },
      {
        title: "Active Collaborative Initiative Development",
        description:
          "Providing sustained coordination to transition formal institutional agreements into concrete, ongoing academic projects and programmes.",
      },
    ],
  },
  {
    id: "student-faculty-mobility",
    title: "Student & Faculty Mobility",
    shortDescription:
      "Develop exchange programmes, coordinate summer schools and faculty visits, and support international academic opportunities.",
    fullDescription:
      "Create opportunities for international academic exposure through structured student and faculty mobility programmes.",
    image: "/images/service-mobility.jpg",
    imageAlt: "University students collaborating on an international campus",
    iconName: "Users",
    activities: [
      "Short-term international programmes",
      "Semester exchange opportunities",
      "International summer schools",
      "Faculty visits and academic exchanges",
      "International internships",
      "Joint academic projects and collaborative opportunities",
    ],
    whatThisIncludes: [
      {
        title: "Semester & Reciprocal Exchange Frameworks",
        description:
          "Structuring bilateral credit-transfer arrangements, curriculum mappings, and reciprocal fee frameworks for student exchanges.",
      },
      {
        title: "Short-Term Immersion & Summer Schools",
        description:
          "Developing tailored seasonal programmes, specialized academic cohorts, and immersive cross-cultural workshops.",
      },
      {
        title: "Faculty Visits & Academic Exchanges",
        description:
          "Facilitating reciprocal scholar visits, guest lectures, joint curriculum design sessions, and collaborative research scoping.",
      },
      {
        title: "Joint Academic Projects & Internships",
        description:
          "Connecting faculties and departments to coordinate international student projects, virtual exchange classrooms, and experiential learning.",
      },
    ],
  },
  {
    id: "internationalisation-advisory",
    title: "Internationalisation Advisory",
    shortDescription:
      "Create internationalisation strategies, identify target countries and partners, and build structured activity plans.",
    fullDescription:
      "Develop a clear, structured roadmap for strengthening your institution's international engagement.",
    image: "/images/service-advisory.jpg",
    imageAlt: "Executive university strategy session around a modern boardroom table",
    iconName: "Compass",
    activities: [
      "Institutional internationalisation planning",
      "Priority-country identification",
      "International partner mapping",
      "Partner database development",
      "Annual international activity calendars",
      "International engagement monitoring frameworks",
    ],
    whatThisIncludes: [
      {
        title: "Institutional Internationalisation Roadmaps",
        description:
          "Aligning institutional strengths, academic ambitions, and accreditation objectives into a cohesive, realistic global strategy.",
      },
      {
        title: "Priority Country & Institutional Mapping",
        description:
          "Identifying high-compatibility geographies and university cohorts specifically suited to your university's fields of excellence.",
      },
      {
        title: "Structured Partner Databases",
        description:
          "Developing bespoke institutional databases with clear categorization of partner strengths, academic fits, and collaboration history.",
      },
      {
        title: "Annual Activity Calendars & Measurement",
        description:
          "Establishing practical annual milestones, delegation schedules, and review metrics to maintain ongoing momentum and accountability.",
      },
    ],
  },
  {
    id: "delegation-programme-management",
    title: "International Delegation & Programme Management",
    shortDescription:
      "Coordinate institutional visits, organise meetings and workshops, and manage international programme logistics.",
    fullDescription:
      "Coordinate institutional engagement through carefully planned visits, meetings and collaborative programmes.",
    image: "/images/service-delegation.jpg",
    imageAlt: "Academic delegation attending an international university symposium",
    iconName: "Briefcase",
    activities: [
      "International university visits",
      "Delegation itinerary planning",
      "Institutional meeting coordination",
      "Academic workshops",
      "Visiting faculty programmes",
      "Student programme coordination",
      "Post-visit follow-up",
    ],
    whatThisIncludes: [
      {
        title: "Executive Delegation Itinerary Planning",
        description:
          "Designing purposeful, outcome-oriented visit itineraries for university leaders, deans, and senior faculty delegations.",
      },
      {
        title: "Institutional Meetings & Roundtables",
        description:
          "Handling meeting protocols, agenda structuring, and institutional presentation alignment between counterpart institutions.",
      },
      {
        title: "Visiting Scholar & Programme Logistics",
        description:
          "Providing end-to-end coordination support for hosting international visiting faculty, researchers, and student groups.",
      },
      {
        title: "Post-Visit Action Tracking & Continuity",
        description:
          "Ensuring action items, working committees, and collaborative proposals maintain structured momentum following formal delegation visits.",
      },
    ],
  },
];

export const homeApproachSteps: ProcessStep[] = [
  {
    step: "01",
    title: "DISCOVER",
    description:
      "Understand institutional priorities, academic interests and internationalisation objectives.",
    details:
      "We begin by understanding your university's academic disciplines, current international footprint, and institutional goals.",
  },
  {
    step: "02",
    title: "CONNECT",
    description:
      "Identify relevant institutions and facilitate meaningful introductions.",
    details:
      "We map suitable global universities, curate targeted institutional shortlists, and initiate structured leadership introductions.",
  },
  {
    step: "03",
    title: "COLLABORATE",
    description:
      "Support meetings, planning and the development of collaboration frameworks.",
    details:
      "We coordinate discussions, align academic objectives, and help establish actionable cooperation agreements and MoUs.",
  },
  {
    step: "04",
    title: "EXECUTE",
    description:
      "Coordinate programmes, institutional activities and follow-up.",
    details:
      "We ensure agreements translate into real-world student mobility, faculty exchanges, joint seminars, and sustained engagement.",
  },
];

export const servicesHowWeWorkSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Understand",
    description:
      "Understand the university's academic interests and internationalisation priorities.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Define relevant opportunities, target institutions and programme requirements.",
  },
  {
    step: "03",
    title: "Coordinate",
    description:
      "Facilitate introductions, meetings, planning and collaboration discussions.",
  },
  {
    step: "04",
    title: "Implement",
    description:
      "Support programme coordination, institutional activities and follow-up.",
  },
];

export const whyMirGlobalBlocks: FeatureBlock[] = [
  {
    number: "01",
    title: "Strategic Partner Identification",
    description:
      "Help universities identify relevant international institutions and opportunities.",
    iconName: "Search",
  },
  {
    number: "02",
    title: "Structured Planning",
    description:
      "Bring clarity and direction to internationalisation objectives and activities.",
    iconName: "FileSpreadsheet",
  },
  {
    number: "03",
    title: "Institutional Coordination",
    description:
      "Support communication, meetings and collaboration between institutions.",
    iconName: "Network",
  },
  {
    number: "04",
    title: "Programme Execution",
    description:
      "Help coordinate mobility programmes, delegations and collaborative activities.",
    iconName: "CheckCircle2",
  },
];

export const audiences: AudienceItem[] = [
  {
    title: "Indian Universities",
    description:
      "Higher education institutions seeking structured, sustainable international engagements and global partner integration.",
    iconName: "Building2",
  },
  {
    title: "International Relations Offices",
    description:
      "Institutional teams needing dedicated capacity, partner shortlists, and operational follow-through for global initiatives.",
    iconName: "Share2",
  },
  {
    title: "Academic Departments",
    description:
      "Faculties and departments looking to establish reciprocal student exchange, guest faculty visits, and joint academic projects.",
    iconName: "GraduationCap",
  },
  {
    title: "Institutional Leadership",
    description:
      "Chancellors, Vice-Chancellors, and Deans formulating institutional internationalisation vision and strategic MoUs.",
    iconName: "Award",
  },
  {
    title: "Overseas University Partners",
    description:
      "Global institutions seeking vetted, high-quality Indian university partners for student exchange and academic collaboration.",
    iconName: "Globe2",
  },
];

export const values: ValueItem[] = [
  {
    title: "Trust",
    description:
      "Building relationships through reliability and professional conduct.",
  },
  {
    title: "Collaboration",
    description:
      "Encouraging meaningful engagement between institutions.",
  },
  {
    title: "Transparency",
    description:
      "Maintaining clarity in communication, coordination and planning.",
  },
  {
    title: "Long-Term Perspective",
    description:
      "Supporting relationships that can develop into sustained academic engagement.",
  },
];


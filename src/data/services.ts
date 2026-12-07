import { ServiceItem, ProcessStep, AudienceItem, ValueItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "international-partnerships",
    number: "01",
    title: "International University Partnerships",
    shortTitle: "University Partnerships",
    summary:
      "Identify the right global institutions, build connections and develop meaningful academic collaborations.",
    highlights: [
      "Global partner identification",
      "Institutional introductions",
      "Collaboration and MoU development",
    ],
    activities: [
      "Overseas university identification",
      "Partner database development",
      "Institutional introductions",
      "International meeting coordination",
      "MoU coordination and follow-up",
      "Active collaborative initiatives",
    ],
    whatThisIncludes: [
      {
        title: "Partner landscape analysis",
        description: "Institutions that fit your disciplines, culture and strategic priorities.",
      },
      {
        title: "Targeted introductions",
        description: "Structured dialogue between leaders, deans and international offices.",
      },
      {
        title: "Collaboration frameworks & MoUs",
        description: "Agreements with real milestones and mutual commitments, not symbolic MoUs.",
      },
      {
        title: "Active initiatives",
        description: "Ongoing coordination that turns agreements into running academic projects.",
      },
    ],
    image: "/images/service-partnerships.jpg",
    imageAlt: "Academic representatives in discussion around a meeting table",
    imagePosition: "30% center",
  },
  {
    id: "student-faculty-mobility",
    number: "02",
    title: "Student & Faculty Mobility",
    shortTitle: "Student & Faculty Mobility",
    summary:
      "Create international academic exposure through structured exchange programmes for students and faculty.",
    highlights: [
      "Semester and short-term exchanges",
      "International summer schools",
      "Faculty visits and academic exchange",
    ],
    activities: [
      "Short-term international programmes",
      "Semester exchanges",
      "Summer schools",
      "Faculty visits",
      "International internships",
      "Joint academic projects",
    ],
    whatThisIncludes: [
      {
        title: "Semester & reciprocal exchanges",
        description: "Credit transfer, curriculum mapping and reciprocal fee frameworks.",
      },
      {
        title: "Short-term programmes & summer schools",
        description: "Seasonal programmes, academic cohorts and cross-cultural workshops.",
      },
      {
        title: "Faculty visits & academic exchange",
        description: "Scholar visits, guest lectures, joint curriculum design and research scoping.",
      },
      {
        title: "Joint projects & internships",
        description: "International student projects, virtual exchange and experiential learning.",
      },
    ],
    image: "/images/service-mobility.jpg",
    imageAlt: "University students working together in a campus library",
    imagePosition: "center",
  },
  {
    id: "internationalisation-advisory",
    number: "03",
    title: "Internationalisation Advisory",
    shortTitle: "Internationalisation Advisory",
    summary:
      "Develop a clear, structured roadmap for strengthening your institution's international engagement.",
    highlights: [
      "Internationalisation strategy",
      "Priority-country and partner mapping",
      "Annual activity planning",
    ],
    activities: [
      "Internationalisation planning",
      "Priority-country identification",
      "Partner mapping",
      "Partner database development",
      "Annual activity calendars",
      "Engagement monitoring frameworks",
    ],
    whatThisIncludes: [
      {
        title: "Internationalisation roadmaps",
        description: "Strengths, ambitions and accreditation goals aligned into a realistic strategy.",
      },
      {
        title: "Priority country & partner mapping",
        description: "Geographies and institutions suited to your fields of excellence.",
      },
      {
        title: "Structured partner databases",
        description: "Partners organised by strength, academic fit and collaboration history.",
      },
      {
        title: "Activity calendars & monitoring",
        description: "Annual milestones, delegation schedules and review measures.",
      },
    ],
    image: "/images/about-story.jpg",
    imageAlt: "Rows of books in a university library",
    imagePosition: "center",
  },
  {
    id: "delegation-programme-management",
    number: "04",
    title: "International Delegation & Programme Management",
    shortTitle: "Delegations & Programmes",
    summary:
      "Plan and coordinate purposeful institutional visits, meetings and collaborative programmes.",
    highlights: [
      "Delegation itinerary planning",
      "Institutional meetings and workshops",
      "Post-visit follow-up",
    ],
    activities: [
      "International university visits",
      "Itinerary planning",
      "Meeting coordination",
      "Academic workshops",
      "Visiting faculty programmes",
      "Student programme coordination",
      "Post-visit follow-up",
    ],
    whatThisIncludes: [
      {
        title: "Delegation itineraries",
        description: "Outcome-focused visits for university leaders, deans and senior faculty.",
      },
      {
        title: "Institutional meetings & roundtables",
        description: "Protocols, agendas and presentation alignment between institutions.",
      },
      {
        title: "Visiting scholar & programme logistics",
        description: "End-to-end support for visiting faculty, researchers and student groups.",
      },
      {
        title: "Post-visit continuity",
        description: "Action items and proposals that keep momentum after the visit.",
      },
    ],
    image: "/images/service-delegation.jpg",
    imageAlt: "University conference hall prepared for an academic symposium",
    imagePosition: "center",
  },
];

export const approachSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand your academic strengths, priorities and international goals.",
  },
  {
    step: "02",
    title: "Connect",
    description: "Shortlist suitable institutions and make structured introductions.",
  },
  {
    step: "03",
    title: "Collaborate",
    description: "Coordinate discussions and shape actionable agreements and MoUs.",
  },
  {
    step: "04",
    title: "Execute",
    description: "Run mobility, faculty and joint programmes, with sustained follow-up.",
  },
];

export const audiences: AudienceItem[] = [
  {
    title: "Indian universities",
    description: "Central, state, private and deemed universities building global engagement.",
  },
  {
    title: "International relations offices",
    description: "Teams that need partner shortlists, capacity and follow-through.",
  },
  {
    title: "Academic departments",
    description: "Faculties seeking exchanges, guest faculty and joint projects.",
  },
  {
    title: "Institutional leadership",
    description: "Vice-Chancellors and Deans shaping internationalisation strategy.",
  },
  {
    title: "Overseas universities",
    description: "Global institutions looking for credible Indian university partners.",
  },
];

export const values: ValueItem[] = [
  {
    title: "Trust",
    description: "Relationships built on reliability and professional conduct.",
  },
  {
    title: "Collaboration",
    description: "Meaningful engagement between institutions.",
  },
  {
    title: "Transparency",
    description: "Clarity in communication, coordination and planning.",
  },
  {
    title: "Long-term perspective",
    description: "Relationships that grow into sustained academic engagement.",
  },
];

import {
  EventParticipationItem,
  LeadershipItem,
  SportsAchievementItem,
} from "@/types";

export const technicalEvents: EventParticipationItem[] = [
  {
    id: "leap-24",
    title: "Leap'24 Ideathon",
    organizer: "IEEE Computer Society, SRMIST",
    year: "2024",
    status: "Participant",
    category: "Ideathon and Technical Innovation",
    description:
      "Participated in an ideation-focused technical event involving structured problem-solving, innovation, and collaborative thinking.",
  },
  {
    id: "ds-conclave-25",
    title: "Data Science Conclave '25 – Project Expo",
    organizer: "SRM Institute of Science and Technology",
    year: "2025",
    status: "Participant",
    category: "Data Science and Technical Project Exhibition",
    description:
      "Participated in an academic project exhibition focused on data science, applied technology, and technical innovation.",
  },
  {
    id: "project-expo-25",
    title: "Project Expo 2025 – Intra College Category",
    organizer: "SRM Institute of Science and Technology",
    year: "2025",
    status: "Participant",
    category: "Technical Project Exhibition",
    description:
      "Participated in an intra-college technical project exhibition showcasing academic and engineering work.",
  },
];

export const leadershipRoles: LeadershipItem[] = [
  {
    id: "movzzy",
    organization: "MOVZZY",
    role: "Co-Founder and Chief Marketing Officer",
    duration: "January 2026 – May 2026",
    description:
      "Co-founded MOVZZY, a startup initiative focused on reliability-first urban mobility solutions.",
    contributions: [
      "Participated in startup strategy and product development discussions.",
      "Conducted market research, customer discovery, and survey-based validation.",
      "Collaborated with cross-functional founding team members on go-to-market planning.",
      "Supported business development, pitch presentations, and startup positioning.",
    ],
  },
  {
    id: "dsa-srmist",
    organization: "Directorate of Student Affairs – SRMIST",
    role: "Sports Committee & Discipline Committee Member",
    description: "Worked as the Sports Committee Member and Discipline Committee Member in the Directorate of Student Affairs, SRMIST",
    contributions: [
      "Assisted in organizing and coordinating intercollegiate and intra-college sporting events, ensuring smooth execution.",
      "Managed participant registrations, event scheduling, sports logistics, and coordination with student volunteers.",
      "Maintained discipline and ensured adherence to university guidelines during campus events and student gatherings.",
      "Assisted in crowd management, conflict resolution, and maintaining a safe and organized environment during university events.",     
    ],
  },
  {
    id: "srm-alumni",
    organization: "SRM Alumni Affairs",
    role: "Events Committee Member",
    description: "Worked as the Events Committee Member in SRM Alumni Affairs", 
    contributions: [
      "Assisted in planning and organizing alumni meets, networking sessions, and university engagement events.",
      "Coordinated event logistics, registrations, scheduling, and venue arrangements.",
      "Facilitated communication between alumni, students, faculty members, and event organizers.",
      "Collaborated with cross-functional student committees to ensure smooth event execution and a positive attendee experience.",
    ],
  },
  {
    id: "saytrees",
    organization: "SayTrees NGO",
    role: "Volunteer",
    description: "Worked as a Volunteer at Saytrees NGO",
    contributions: [
      "Participated in environmental conservation and sustainability initiatives, including tree plantation drives.", 
      "Assisted in spreading awareness about environmental protection and sustainable living practices.",
      "Collaborated with volunteers to coordinate community engagement and environmental activities.",
      "Supported plantation maintenance and community-driven ecological restoration initiatives.",
    ],
  },
];

export const sportsAchievements: SportsAchievementItem[] = [
  {
    id: "carrom",
    sport: "Carrom",
    achievement: "Gold Medal",
  },
  {
    id: "football",
    sport: "Football",
    achievement: "Silver Medal",
  },
  {
    id: "athletics",
    sport: "Athletics",
    achievement: "400 Metre Relay Medal",
  },
];

export const personalInterests: string[] = [
  "Football",
  "Coding",
  "Reading",
  "Music",
  "Automobiles",
  "Emerging Technologies",
];

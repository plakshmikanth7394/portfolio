/**
 * Single source of truth for portfolio content.
 * Only verified facts live here. Leave a value as null / [] until the real detail is supplied —
 * the UI renders an honest "coming soon" state for anything missing.
 */

export type SkillLevel = "Basics" | "Working knowledge";

export interface Skill {
  name: string;
  level: SkillLevel;
  /** Neutral description of the technology itself, not a claim of ability. */
  about: string;
}

export interface Project {
  title: string;
  summary: string;
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface CodingProfile {
  platform: string;
  monogram: string;
  url: string | null;
}

export const profile = {
  firstName: "PULLAGURA",
  lastName: "LAKSHMIKANTH",
  fullName: "PULLAGURA LAKSHMIKANTH",
  role: "Computer Science & Engineering Student",
  location: "Madanapalle, Andhra Pradesh, India",
  intro:
    "I'm a B.Tech CSE student building strong foundations in programming, databases and the web — learning one concept at a time and turning curiosity into skill.",
};

export const about = {
  paragraphs: [
    "I'm a curious Computer Science & Engineering student who enjoys understanding how things work under the hood — from a few lines of code to the systems that run them.",
    "Right now my focus is on fundamentals: writing clean programs in Python and Java, working with data in MySQL, and learning how the web is built with HTML and CSS.",
  ],
};

export const education = {
  degree: "B.Tech — Computer Science & Engineering",
  institution: "Mother Theresa Institute of Engineering and Technology",
  location: "Madanapalle, Andhra Pradesh",
  startYear: 2025,
  endYear: 2029,
  status: "In progress · Expected graduation 2029",
};

export const skills: Skill[] = [
  { name: "Python", level: "Working knowledge", about: "General-purpose programming language" },
  { name: "MySQL", level: "Working knowledge", about: "Relational databases and SQL queries" },
  { name: "Java", level: "Basics", about: "Object-oriented programming language" },
  { name: "HTML", level: "Basics", about: "Markup for structuring web pages" },
  { name: "CSS", level: "Basics", about: "Styling and layout for the web" },
];

/** Add real projects here when they are ready. Leave empty to show the "coming soon" state. */
export const projects: Project[] = [];

export const interests = [
  {
    title: "Software Engineering",
    body: "Interested in how reliable software is designed, built, tested and maintained as a team effort.",
  },
  {
    title: "Cybersecurity",
    body: "Curious about how systems and data are protected, and why security matters in everything we build.",
  },
];

export const journey = [
  {
    marker: "2025",
    title: "Started B.Tech in CSE",
    body: "Began studying Computer Science & Engineering at Mother Theresa Institute of Engineering and Technology.",
  },
  {
    marker: "Now",
    title: "Programming foundations",
    body: "Building working knowledge of Python and learning the basics of Java and object-oriented thinking.",
  },
  {
    marker: "Now",
    title: "Data & the web",
    body: "Practising MySQL to understand how data is stored and queried, alongside HTML and CSS basics.",
  },
  {
    marker: "Next",
    title: "First projects",
    body: "Turning these foundations into small, real projects — they will appear in the Projects section here.",
  },
];

export const hackathons = {
  statement: "Participated in hackathons and coding competitions",
  body: "Taking part in hackathons and coding contests as a way to practise problem-solving, work under time limits and learn alongside other students.",
};

export const codingProfiles: CodingProfile[] = [
  { platform: "GitHub", monogram: "GH", url: "https://github.com/plakshmikanth7394" },
  { platform: "LeetCode", monogram: "LC", url: null },
  { platform: "HackerRank", monogram: "HR", url: null },
  { platform: "CodeChef", monogram: "CC", url: null },
];

/** Replace null with the real value once supplied; null renders a "to be added" placeholder. */
export const contact: {
  email: string | null;
  phone: { display: string; tel: string } | null;
  linkedin: string | null;
} = {
  email: "plakshmikanth7394@gmail.com",
  phone: { display: "+91 91219 79992", tel: "+919121979992" },
  linkedin: "https://www.linkedin.com/in/lakshmikanth-pullagura-a14057427",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "interests", label: "Interests" },
  { id: "journey", label: "Journey" },
  { id: "hackathons", label: "Hackathons" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
] as const;

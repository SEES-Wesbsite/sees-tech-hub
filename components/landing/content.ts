// Landing page content. Update the numbers here when a project reports new figures.

export const WHATSAPP_URL =
  "https://chat.whatsapp.com/JAIc2yFhyqAL30lD3bBXis?s=cl&p=a&mlu=0&ilr=0";

export type Metric = { value: string; label: string };

export type Project = {
  name: string;
  summary: string;
  metrics: Metric[];
  href: string;
  linkLabel: string;
  screenshot: { src: string; alt: string };
};

export const PROJECTS: Project[] = [
  {
    name: "SEES Games",
    summary:
      "Live scores, tables and fantasy football for the 2026 HOD games. Officials scored each match from their phones while the rest of the department followed along.",
    metrics: [
      { value: "~200", label: "students signed in" },
      { value: "35", label: "events covered" },
      { value: "12", label: "days live" },
    ],
    href: "https://games.seesunilag.com",
    linkLabel: "games.seesunilag.com",
    screenshot: {
      src: "/showcase/sees-games-screen.jpg",
      alt: "The SEES Games home page after the tournament, showing Year 4 as football champions",
    },
  },
  {
    name: "Testbench",
    summary:
      "Upload a past-question paper or lecture slides and get back a practice set. You check every extracted question before you practise, timed or untimed.",
    metrics: [
      { value: "5", label: "day build" },
      { value: "MCQ + theory", label: "question types" },
    ],
    href: "https://testbench.study",
    linkLabel: "testbench.study",
    screenshot: {
      src: "/showcase/testbench-screen.jpg",
      alt: "The Testbench home page, headed: That PQ pile on your phone isn't studying",
    },
  },
];

export const ALUMNI_COMPANIES = ["Google", "Meta", "Bloomberg", "Goldman Sachs", "Bank of Scotland"];

export type Way = { title: string; body: string; href: string; cta: string; external?: boolean };

export const WAYS_IN: Way[] = [
  {
    title: "Join the community",
    body: "Talks, sprints, hackathons and new builds are announced in the WhatsApp community first.",
    href: WHATSAPP_URL,
    cta: "Join on WhatsApp",
    external: true,
  },
  {
    title: "Volunteer on a build",
    body: "Squads are small, and newcomers pair with someone who has shipped before.",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    title: "Get a DataCamp scholarship",
    body: "Free DataCamp access for SEES students learning data and AI.",
    href: "/datacamp",
    cta: "Read about the scholarship",
  },
];

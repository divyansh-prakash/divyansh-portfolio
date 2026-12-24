// Work from my own experience. Product and client names are left out on purpose.
// Keep this in step with the resume: a project appears here only when I can explain all of it.
export interface Project {
  id: number;
  name: string;
  summary: string;
  role: string;
  date: string;
  tools: string[];
  problem: string;
  built: string[];
  hard: string[];
  outcome: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    name: "Campaign management platform",
    summary:
      "A large Angular application where teams register, set up and launch advertising campaigns.",
    role: "Lead frontend developer",
    date: "Aug 2024 – Jun 2026",
    tools: ["Angular 18", "TypeScript", "RxJS", "Reactive Forms", "REST APIs"],
    problem:
      "Setting up a campaign means filling in many connected screens. A budget or date changed in one place affects others, so mistakes are easy to make and costly to find later.",
    built: [
      "Batch, line item, ad group and creative screens that follow the order people work in.",
      "Budget mapping and margin checks that point out problems before anything is saved.",
      "Access control, so each user sees only what their role allows.",
      "Clear error handling for slow or failed requests.",
    ],
    hard: [
      "Keeping dozens of related form fields correct without one change setting off a chain of others.",
      "Changing a product in daily use without breaking the way people already worked.",
    ],
    outcome:
      "Almost two years of continuous delivery on one codebase, with new features added alongside regular fixes.",
  },
  {
    id: 2,
    name: "Campaign planning suite",
    summary:
      "An Angular 21 application that turns trending topics into ready-to-use video targeting plans.",
    role: "Frontend developer",
    date: "Dec 2025 – Oct 2026",
    tools: [
      "Angular 21",
      "NgRx Signal Store",
      "Signals",
      "TypeScript",
      "Chart.js",
    ],
    problem:
      "A video targeting plan takes several decisions in a row: which topics, which tactics, and how to show the result to others.",
    built: [
      "A home page of trending topics that leads straight into a new plan.",
      "Guided selection of targeting options, including custom ones.",
      "A review sheet with charts and downloads to share with others.",
      "A built-in chatbot.",
    ],
    hard: [
      "State was spread over forms and services, so bugs were hard to trace. I moved it into a Signal Store, with calculated values derived rather than copied.",
      "Letting people move back and forth through a long flow without losing their choices.",
    ],
    outcome:
      "One flow from idea to finished plan, with state that is easier to predict and trace.",
  },
  {
    id: 3,
    name: "Extension for a display and video ad platform",
    summary:
      "A React side panel that works inside a large advertising platform and applies targeting in bulk.",
    role: "Frontend developer",
    date: "Jun 2026 – Oct 2026",
    tools: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "Vite",
      "Chrome extension APIs",
    ],
    problem:
      "Applying deals to many ad groups one at a time is slow and repetitive, and it is easy to miss one.",
    built: [
      "Screens for choosing an advertiser, campaign and ad groups, with search and filters.",
      "Bulk mapping of deals to ad groups, with a review step before applying.",
      "A status for each ad group, so partial success is always visible.",
      "Copying ad groups with new names.",
    ],
    hard: [
      "The platform refused very large saves. I split them into chunks and tracked each one.",
      "Working inside a page I do not control, where data and layout can change at any time.",
    ],
    outcome:
      "One guided flow for many ad groups, with a clear result for every item.",
  },
  {
    id: 4,
    name: "Extensions for search and social ad platforms",
    summary:
      "The same idea taken to two more platforms, each with its own data and rules.",
    role: "Frontend developer",
    date: "Apr 2025 – Nov 2026",
    tools: ["React 19", "TypeScript", "Redux Toolkit", "Vite", "webpack"],
    problem:
      "Every advertising platform has its own screens and data, while the targeting to apply is much the same.",
    built: [
      "Account, campaign and ad group listings using live data.",
      "Mapping, edit and duplicate flows, with a user guide.",
      "Interest, hashtag and brand safety lists for the social platform.",
    ],
    hard: [
      "Each platform names and stores the same ideas differently, so shared parts had to stay small.",
      "Copying one ad group on the social platform takes six calls in a row, each of which can fail.",
    ],
    outcome:
      "A similar way of working on each platform, whatever sits underneath.",
  },
  {
    id: 5,
    name: "Video ad preview tool",
    summary:
      "Shows clients how their ad will look on a video page, and exports the preview as a video.",
    role: "Frontend developer",
    date: "Jun 2026 – Oct 2026",
    tools: ["React 19", "TypeScript", "Vite"],
    problem:
      "It is hard to judge an ad until you see it in place, before the campaign starts.",
    built: [
      "A realistic video page with the ad, side banner, tags and timer.",
      "Trimming and other settings that update the preview as you change them.",
      "Export of the finished preview as a video file.",
    ],
    hard: [
      "Keeping the ad timer right for ads of any length, after early versions stopped at fixed limits.",
    ],
    outcome:
      "A preview that can be adjusted, exported and shared with a client.",
  },
  {
    id: 6,
    name: "Enterprise and government dashboards",
    summary:
      "Angular applications for enterprise and government clients, from first build to version upgrades.",
    role: "Frontend developer, Unthinkable Solutions",
    date: "Jan 2021 – May 2024",
    tools: ["Angular", "TypeScript", "RxJS", "React", "REST APIs"],
    problem:
      "The work ranged from new dashboards to older applications that had to become faster and stay up to date.",
    built: [
      "Dashboards with filtering, search, pagination and charts.",
      "Shared components and modules used across projects.",
      "Client-side sign-in, with encryption for sensitive requests and stored data.",
      "Upgrades of older Angular applications to newer versions.",
    ],
    hard: [
      "Making pages faster without a rewrite, using lazy loading, smaller modules and simpler components.",
    ],
    outcome:
      "Page load performance improved by 30% on the applications we reworked.",
  },
];

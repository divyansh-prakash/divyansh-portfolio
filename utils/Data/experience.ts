// The first three jobs use the resume's wording. Keep the two in step.
// The internship is here on purpose: the resume leaves it out to save space.
// The strongest points come first: the page shows a few and folds the rest.
export const experiences = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Silverpush",
    duration: "May 2024 – Present",
    details: [
      "Lead frontend development across 2 parallel applications, owning architecture decisions and guiding a team of 5 engineers.",
      "Developed a large Angular 18 campaign management application for almost 2 years, from campaign, ad group and creative screens to budget mapping and access control.",
      "Built 3 Chrome extensions end to end for advertising platforms with React, TypeScript and Redux Toolkit, with bulk actions, per-item status and saving in chunks when a platform rejected large requests.",
      "Built a campaign planning application in Angular 21 with NgRx Signal Store, covering trending topics, guided targeting selection, charts and downloads.",
      "Moved state out of Reactive Forms and services into a Signal Store layer, making state changes easier to predict and trace.",
      "Reduced unnecessary rendering in React applications with React.memo and hooks-based patterns.",
      "Built a React 19 tool that shows clients how an ad will look on a video page and exports the preview as a video.",
      "Set frontend coding standards, lead code reviews, and wrote a review guide for Angular code.",
      "Work with backend engineers to design and integrate REST APIs for dashboards and multi-step workflows.",
    ],
  },
  {
    id: 2,
    title: "Associate Software Engineer",
    company: "Unthinkable Solutions",
    duration: "Jan 2023 – May 2024",
    details: [
      "Built and maintained Angular applications for enterprise and government clients.",
      "Improved page load performance by 30% with lazy loading, modular architecture and component refactoring.",
      "Built reusable components and shared modules, cutting repeated work across projects.",
      "Implemented client-side authentication, and encryption for sensitive API traffic and browser storage.",
      "Connected REST APIs to Angular and React interfaces for data-driven dashboards and workflows.",
    ],
  },
  {
    id: 3,
    title: "Junior Associate Software Engineer",
    company: "Unthinkable Solutions",
    duration: "Jan 2021 – Jan 2023",
    details: [
      "Built responsive Angular dashboards with filtering, search, pagination and data visualisation.",
      "Migrated legacy Angular applications to newer versions, improving performance and maintainability.",
    ],
  },
  {
    id: 4,
    title: "Frontend Development Intern",
    company: "Euinac Technologies",
    duration: "Jul 2020 – Oct 2020",
    details: [
      "Assisted in building and maintaining responsive web pages using HTML, CSS, JavaScript, and Bootstrap.",
      "Worked with senior developers to implement basic UI components and improve cross-browser compatibility.",
      "Integrated simple REST API responses into frontend views and supported debugging of web application issues.",
      "Participated in testing, bug fixing, and day-to-day development tasks to support ongoing web projects.",
    ],
  },
];

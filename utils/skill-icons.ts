import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiExpress,
  SiJsonwebtokens,
  SiFirebase,
  SiGit,
  SiFigma,
  SiBootstrap,
  SiMui,
  SiCanva,
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiFreelancer,
  SiAngular,
  SiReactivex,
  SiRedux,
  SiSass,
  SiVite,
  SiGooglechrome,
  SiSonarqube,
  SiClaude,
} from "react-icons/si";
import { TbApi, TbSparkles } from "react-icons/tb";
import { IconType } from "react-icons";

export const getSkillIcon = (skill: string): IconType => {
  const skillLower = skill.toLowerCase();

  switch (skillLower) {
    case "angular":
    case "angular signals":
    case "ngrx signal store":
    case "reactive forms":
    case "angular material":
      return SiAngular;
    case "rxjs":
      return SiReactivex;
    case "redux toolkit":
      return SiRedux;
    case "scss":
      return SiSass;
    case "vite":
      return SiVite;
    case "chrome extensions":
      return SiGooglechrome;
    case "sonarqube":
      return SiSonarqube;
    case "rest api integration":
    case "rest apis":
      return TbApi;
    case "ai-assisted development":
      return TbSparkles;
    case "claude code":
      return SiClaude;
    case "html":
      return SiHtml5;
    case "css":
      return SiCss3;
    case "javascript":
    case "javascript (es6+)":
      return SiJavascript;
    case "js":
      return SiJavascript;
    case "typescript":
      return SiTypescript;
    case "ts":
      return SiTypescript;
    case "react":
      return SiReact;
    case "next js":
    case "nextjs":
    case "next.js":
      return SiNextdotjs;
    case "tailwind":
    case "tailwindcss":
      return SiTailwindcss;
    case "node js":
    case "nodejs":
    case "node.js":
      return SiNodedotjs;
    case "mongodb":
      return SiMongodb;
    case "mysql":
      return SiMysql;
    case "express.js":
      return SiExpress;
    case "jwt":
      return SiJsonwebtokens;
    case "postgresql":
      return SiPostgresql;
    case "firebase":
      return SiFirebase;
    case "git":
      return SiGit;
    case "figma":
      return SiFigma;
    case "bootstrap":
      return SiBootstrap;
    case "materialui":
    case "mui":
      return SiMui;
    case "canva":
      return SiCanva;
    case "illustrator":
      return SiAdobeillustrator;
    case "photoshop":
      return SiAdobephotoshop;
    default:
      return SiFreelancer; // Fallback icon
  }
};

export const getSkillColor = (skill: string): string => {
  const skillLower = skill.toLowerCase();
  switch (skillLower) {
    case "html":
      return "#ef4444"; // Red-500
    case "css":
      return "#dc2626"; // Red-600
    case "javascript":
      return "#b91c1c"; // Red-700
    case "typescript":
      return "#ef4444"; // Red-500
    case "react":
      return "#dc2626"; // Red-600
    case "next js":
    case "nextjs":
    case "next.js":
      return "#ffffff"; // Keep white for contrast
    case "tailwind":
      return "#991b1b"; // Red-800
    case "node js":
    case "nodejs":
      return "#b91c1c"; // Red-700
    case "mongodb":
      return "#7f1d1d"; // Red-900
    case "mysql":
      return "#991b1b"; // Red-800
    case "firebase":
      return "#ef4444"; // Red-500
    case "git":
      return "#dc2626"; // Red-600
    case "figma":
      return "#b91c1c"; // Red-700
    case "bootstrap":
      return "#991b1b"; // Red-800
    case "materialui":
    case "mui":
      return "#ef4444"; // Red-500
    default:
      return "#ef4444"; // Default Red
  }
};

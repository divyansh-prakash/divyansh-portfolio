import type { Metadata } from "next";
import Projects from "@/app/components/projects";

export const metadata: Metadata = {
  title: "Selected work | Divyansh Prakash Sharma",
};

export default function ProjectsPage() {
  return <Projects />;
}

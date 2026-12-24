import { Project } from "@/../utils/Data/projects-data";
import { ArrowRight, Calendar } from "lucide-react";
import MissionArt from "@/themes/MissionArt";
import Link from "next/link";

const ProjectCard = ({ project }: { project: Project }) => (
  <Link
    href={`/projects/${project.id}`}
    title={`Read how ${project.name.toLowerCase()} was built`}
    className="panel issue group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-red-600/50"
  >
    <MissionArt id={project.id} />
    <p className="flex items-center gap-2 text-sm font-medium text-slate-400">
      <Calendar className="h-4 w-4 text-red-600" />
      {project.date}
    </p>
    <h3 className="text-xl font-bold leading-tight text-white">
      {project.name}
    </h3>
    <p className="leading-relaxed text-slate-400">{project.summary}</p>
    <ul className="mt-auto flex flex-wrap gap-2 pt-2">
      {project.tools.slice(0, 3).map((tool) => (
        <li
          key={tool}
          className="chip rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300"
        >
          {tool}
        </li>
      ))}
    </ul>
    <span className="flex items-center gap-2 text-sm font-semibold text-red-500">
      Read more
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </span>
  </Link>
);

export default ProjectCard;

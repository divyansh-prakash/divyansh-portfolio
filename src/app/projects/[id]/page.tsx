import { projectsData } from "@/../utils/Data/projects-data";
import { ArrowLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  projectsData.map((p) => ({ id: String(p.id) }));

const find = async (params: Props["params"]) => {
  const { id } = await params;
  return projectsData.find((p) => p.id === Number(id));
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  return {
    title: `${project?.name} | Divyansh Prakash Sharma`,
    description: project?.summary,
  };
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-red-600" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default async function ProjectDetails({ params }: Props) {
  const project = await find(params);
  if (!project) notFound();

  const sections = [
    { title: "The problem", body: <p>{project.problem}</p> },
    { title: "What I built", body: <List items={project.built} /> },
    { title: "What was hard", body: <List items={project.hard} /> },
    { title: "The result", body: <p>{project.outcome}</p> },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 lg:py-20">
      <Link
        href="/#projects"
        className="group mb-10 inline-flex items-center gap-2 font-medium text-slate-300 hover:text-red-500"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to selected work
      </Link>
      <p className="mb-4 text-slate-400">
        {project.role}, {project.date}
      </p>
      <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-5xl">
        {project.name}
      </h1>
      <p className="mb-8 text-xl leading-relaxed text-slate-300">
        {project.summary}
      </p>
      <ul className="mb-14 flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <li
            key={tool}
            className="chip rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-sm font-medium text-red-300"
          >
            {tool}
          </li>
        ))}
      </ul>
      <div className="space-y-12">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="mb-4 text-2xl font-bold text-white">{s.title}</h2>
            <div className="text-lg leading-relaxed text-slate-400">
              {s.body}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

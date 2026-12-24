import { experiences } from "@/../utils/Data/experience";
import { education } from "@/../utils/Data/PersonalData";
import Themed from "@/themes/Themed";
import { ChevronDown, ChevronRight, GraduationCap } from "lucide-react";

const Points = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-red-600" />
        <span className="leading-relaxed text-slate-400">{item}</span>
      </li>
    ))}
  </ul>
);

function Experience() {
  return (
    <section id="experience" className="relative py-10 lg:py-14">
      <div className="mb-8 flex justify-center lg:mb-10">
        <div className="flex items-center">
          <span className="ornament h-[2px] w-10 bg-gradient-to-r from-transparent to-red-600 sm:w-24" />
          <h2 className="section-title w-fit rounded-full border border-red-600/30 bg-ground p-3 px-8 text-2xl font-bold text-white shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <Themed
              base="Professional Journey"
              comic="The story so far"
              cinema="The saga"
            />
          </h2>
          <span className="ornament h-[2px] w-10 bg-gradient-to-l from-transparent to-red-600 sm:w-24" />
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4">
        {experiences.map((exp, index) => {
          const visible = exp.details.slice(0, index === 0 ? 3 : 2);
          const folded = exp.details.slice(visible.length);
          return (
            <article
              key={exp.id}
              className="panel grid gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:grid-cols-[17rem_1fr] md:gap-8"
            >
              <div>
                <h3 className="text-xl font-bold leading-tight text-white">
                  {exp.title}
                </h3>
                <p className="mt-1 font-semibold text-red-500">{exp.company}</p>
                <p className="caption mt-3 w-fit text-sm text-slate-400">
                  <span className="comic-only">
                    Chapter {experiences.length - index}:{" "}
                  </span>
                  <span className="cinema-only">
                    Part {experiences.length - index}:{" "}
                  </span>
                  {exp.duration}
                </p>
              </div>
              <div>
                <Points items={visible} />
                {folded.length > 0 && (
                  <details className="more mt-2">
                    <summary className="flex min-h-[44px] w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-red-500">
                      <ChevronDown className="h-4 w-4" />
                      <span className="when-closed">
                        Show {folded.length} more
                      </span>
                      <span className="when-open">Show less</span>
                    </summary>
                    <Points items={folded} />
                  </details>
                )}
              </div>
            </article>
          );
        })}

        <article className="panel flex flex-wrap items-center gap-x-8 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <GraduationCap className="h-7 w-7 text-red-600" aria-hidden />
          <div className="mr-auto">
            <h3 className="text-xl font-bold text-white">{education.degree}</h3>
            <p className="text-slate-400">
              {education.school}, {education.grade}
            </p>
          </div>
          <p className="caption text-sm text-slate-400">{education.duration}</p>
        </article>
      </div>
    </section>
  );
}

export default Experience;

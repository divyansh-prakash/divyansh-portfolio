import { skillGroups } from "@/../utils/Data/skills";
import { getSkillColor, getSkillIcon } from "@/../utils/skill-icons";
import Themed from "@/themes/Themed";

const SkillItem = ({ skill }: { skill: string }) => {
  const Icon = getSkillIcon(skill);
  return (
    <li className="skill flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm font-semibold sm:px-4 sm:py-2.5 sm:text-base text-white">
      <Icon
        className="h-5 w-5 shrink-0"
        style={{ color: getSkillColor(skill) }}
        aria-hidden
      />
      {skill}
    </li>
  );
};

function Skills() {
  return (
    <section id="skills" className="relative py-10 lg:py-14">
      <h2 className="mb-8 text-center text-4xl font-black tracking-tight text-white md:text-5xl">
        <Themed
          base={
            <>
              The{" "}
              <span className="bg-gradient-to-r from-red-500 to-red-800 bg-clip-text text-transparent">
                Tech Stack
              </span>
            </>
          }
          comic="Powers and gadgets"
        />
      </h2>

      <div className="mx-auto max-w-6xl space-y-6 px-4">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="grid gap-3 md:grid-cols-[9rem_1fr] md:gap-6"
          >
            <h3 className="text-lg font-bold text-white md:pt-2">
              {group.name}
              {group.note && (
                <span className="block text-sm font-medium text-slate-400">
                  {group.note}
                </span>
              )}
            </h3>
            <ul className="flex flex-wrap content-start gap-2 sm:gap-3">
              {group.skills.map((skill) => (
                <SkillItem key={skill} skill={skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

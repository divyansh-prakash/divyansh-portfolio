import { education } from "@/../utils/Data/PersonalData";
import { GraduationCap } from "lucide-react";

const Education = () => (
  <section id="education" className="relative py-6 lg:py-8">
    <div className="mx-auto max-w-6xl px-4">
      <div className="panel flex flex-wrap items-center gap-x-8 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <GraduationCap className="h-7 w-7 text-red-600" aria-hidden />
        <div className="mr-auto">
          <h2 className="text-xl font-bold text-white">{education.degree}</h2>
          <p className="text-slate-400">
            {education.school}, {education.grade}
          </p>
        </div>
        <p className="caption text-sm text-slate-400">{education.duration}</p>
      </div>
    </div>
  </section>
);

export default Education;

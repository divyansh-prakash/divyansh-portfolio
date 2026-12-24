import { education, personalData } from "@/../utils/Data/PersonalData";
import { experiences } from "@/../utils/Data/experience";
import Themed from "@/themes/Themed";

const facts = [
  { label: "Based in", value: personalData.address },
  { label: "Role", value: experiences[0].title },
  { label: "Company", value: experiences[0].company },
  { label: "Experience", value: "Almost 6 years" },
  { label: "Team", value: "Guides 5 engineers" },
  { label: "Education", value: education.degree },
];

const About = () => (
  <section id="about" className="relative py-10 lg:py-14">
    <h2 className="mx-auto mb-6 max-w-6xl px-4 text-4xl font-black text-white md:text-5xl">
      <Themed
        base={
          <>
            About{" "}
            <span className="bg-gradient-to-r from-red-500 to-red-800 bg-clip-text text-transparent">
              The Architect
            </span>
          </>
        }
        comic="Origin story"
        cinema="Personnel file"
      />
    </h2>
    <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[1.25fr_1fr]">
      <div className="panel flex items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 lg:p-8">
        <p className="text-lg leading-relaxed text-slate-300 lg:text-xl lg:leading-relaxed">
          {personalData.description}
        </p>
      </div>
      <div className="panel fact-file overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
        <h3>
          <Themed
            base="At a glance"
            comic="Character file"
            cinema="Known facts"
          />
        </h3>
        <dl>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;

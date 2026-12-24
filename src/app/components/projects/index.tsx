import { projectsData } from "@/../utils/Data/projects-data";
import Themed from "@/themes/Themed";
import ProjectCard from "./project-card";

const Projects = () => (
  <section
    id="projects"
    className="relative z-50 overflow-hidden py-16 lg:py-32"
  >
    <div className="mb-16 flex justify-center">
      <div className="flex items-center">
        <span className="ornament h-[2px] w-12 bg-gradient-to-r from-transparent to-red-600 sm:w-24" />
        <h2 className="section-title w-fit rounded-full border border-red-600/30 bg-ground p-3 px-8 text-2xl font-bold text-white shadow-[0_0_20px_rgba(220,38,38,0.2)]">
          <Themed base="Selected Work" comic="Selected missions" />
        </h2>
        <span className="ornament h-[2px] w-12 bg-gradient-to-l from-transparent to-red-600 sm:w-24" />
      </div>
    </div>
    <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3">
      {projectsData.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </section>
);

export default Projects;

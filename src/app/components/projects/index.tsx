import { projectsData } from "@/../utils/Data/projects-data";
import Themed from "@/themes/Themed";
import ProjectCard from "./project-card";

const Projects = () => (
  <section id="projects" className="relative py-10 lg:py-14">
    <div className="mb-8 flex lg:mb-10 justify-center">
      <div className="flex items-center">
        <span className="ornament h-[2px] w-12 bg-gradient-to-r from-transparent to-red-600 sm:w-24" />
        <h2 className="section-title w-fit rounded-full border border-red-600/30 bg-ground p-3 px-8 text-2xl font-bold text-white shadow-[0_0_20px_rgba(220,38,38,0.2)]">
          <Themed
            base="Selected Work"
            comic="Selected missions"
            cinema="Mission archive"
          />
        </h2>
        <span className="ornament h-[2px] w-12 bg-gradient-to-l from-transparent to-red-600 sm:w-24" />
      </div>
    </div>
    <div className="project-row mx-auto max-w-6xl gap-5 px-4">
      {projectsData.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </section>
);

export default Projects;

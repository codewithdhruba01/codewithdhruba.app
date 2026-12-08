import { Link } from 'react-router-dom';
import { SectionButton } from './ui/SectionButton';
import ScrollReveal from './ui/ScrollReveal';
import { projects } from '../constants/projects';

const Projects = () => {
  const featuredProjects = projects.slice(0, 2);

  return (
    <section id="projects" className="pt-1 pb-6 md:pb-8 bg-background">
      <div className="max-w-[690px] mx-auto w-full px-6">
        <ScrollReveal className="mb-4">
          <h4 className="text-2xl md:text-2xl font-extrabold text-foreground text-left font-hanken">
            Projects
          </h4>
        </ScrollReveal>

        <div className="flex flex-col gap-1">
          {featuredProjects.map((project, index) => (
            <ScrollReveal
              key={index}
              delay={index * 0.15}
              className="group"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="block outline-none p-4 -mx-4 rounded-2xl hover:bg-accent transition-colors duration-300"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1 md:gap-4 mb-2 md:mb-1">
                  <h3 className="text-xl font-semibold font-hanken text-foreground transition-colors duration-200">
                    {project.title.split(' - ')[0]}
                  </h3>
                  <span className="text-muted-foreground text-sm md:text-base font-hanken">
                    {project.date}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-base font-hanken">
                  {project.description}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <SectionButton to="/projects" text="Show all projects" icon={null} className="text-base sm:text-sm py-2 sm:py-1.5" />
        </div>
      </div>
    </section>
  );
};

export default Projects;

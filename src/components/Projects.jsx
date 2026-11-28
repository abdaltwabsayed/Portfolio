import { featuredProjects, miniProjects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Projects({ copy }) {
  return (
    <section className="work-section reveal" id="work">
      <div className="page-width">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={<>{copy.title} <span>{copy.titleAccent}</span></>}
          description={copy.intro}
        />
        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} copy={copy} featured={index === 0} />
          ))}
          {miniProjects.map((project) => (
            <ProjectCard key={project.id} project={project} copy={copy} />
          ))}
        </div>
        <a
          className="all-projects-link"
          href="https://github.com/abdaltwabsayed/?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{copy.allProjects}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

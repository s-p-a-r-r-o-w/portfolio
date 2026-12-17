import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { projects, type ProjectCategory, type ProjectItem } from '../data';
import BorderGlow from './BorderGlow';
import ProjectDrawer from './ProjectDrawer';

const CATEGORIES: ProjectCategory[] = ['All', 'Agentic AI & MCP', 'Full-Stack Products'];

interface ProjectsProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

export default function Projects({ activeCategory, onCategoryChange }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="section" id="projects">
      <h3 className="section-label">Featured Systems</h3>

      <div className="filter-bar" role="group" aria-label="Filter systems by category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            className={`filter-btn ${activeCategory === category ? 'filter-btn-active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <BorderGlow key={project.id} className="project-card-glow" borderRadius={0}>
            <button
              type="button"
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <span className="project-category-badge">{project.category}</span>
              <h4 className="project-title">{project.title}</h4>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="project-inspect">
                Inspect architecture <ArrowRight size={14} />
              </span>
            </button>
          </BorderGlow>
        ))}
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

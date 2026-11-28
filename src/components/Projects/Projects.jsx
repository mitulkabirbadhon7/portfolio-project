import { useState, useEffect } from 'react';
import { PROJECT_CATEGORIES, PROJECT_LIST } from '../../data';
import {
  ExternalLinkIcon,
  CodeRepoIcon,
  CloseIcon,
} from '../Icons/Icons';
import './Projects.css';

/**
 * Projects segment featuring category filtering, responsive project cards,
 * and an accessible detail modal for inspecting engineering highlights.
 */
export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECT_LIST
      : PROJECT_LIST.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">01 / Projects</span>
          <h2 className="section__title">Selected Engineering Work</h2>
          <p className="section__subtitle">
            A curated collection of web applications, developer tools, and UI
            systems built with clean architecture and zero bloat.
          </p>
        </header>

        <div
          className="projects__filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`projects__filter-btn ${
                  isSelected ? 'projects__filter-btn--active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="projects__grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__top">
                <span className="project-card__category">
                  {project.category}
                </span>
                <span className="project-card__year">{project.year}</span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>

              <ul className="project-card__tech" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <li key={tech} className="project-card__tech-tag">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-card__footer">
                <button
                  type="button"
                  className="project-card__detail-btn"
                  onClick={() => setActiveProject(project)}
                >
                  Engineering Highlights
                </button>

                <div className="project-card__links">
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__icon-link"
                      aria-label={`View source code for ${project.title}`}
                      title="Source Code"
                    >
                      <CodeRepoIcon />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__icon-link"
                      aria-label={`Open live demo for ${project.title}`}
                      title="Live Demo"
                    >
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="project-modal__backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal__header">
              <div>
                <span className="project-card__category">
                  {activeProject.category} &middot; {activeProject.year}
                </span>
                <h3 id="project-modal-title" className="project-modal__title">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <p className="project-modal__summary">{activeProject.summary}</p>

            <h4 className="project-modal__subheading">Key Contributions</h4>
            <ul className="project-modal__highlights">
              {activeProject.highlights.map((item) => (
                <li key={item} className="project-modal__highlight-item">
                  {item}
                </li>
              ))}
            </ul>

            <div className="project-modal__actions">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  <ExternalLinkIcon />
                  <span>Live Demo</span>
                </a>
              )}
              {activeProject.sourceUrl && (
                <a
                  href={activeProject.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary"
                >
                  <CodeRepoIcon />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

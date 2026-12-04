import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onOpenDemo: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenDemo }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="bg-secondary-bg/70 border-y border-outline-variant/60 py-section-sm lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
            Selected Work
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-main-text">
            Featured Projects
          </h2>
          <p className="font-body text-body-md text-secondary-text max-w-prose">
            End-to-end AI and full-stack applications designed to turn complex data into actionable
            intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {FEATURED_PROJECTS.map((project) => {
            const isPrimary = project.accent === 'primary';
            return (
              <article
                key={project.id}
                className={`rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant overflow-hidden shadow-xl flex flex-col h-full hover:-translate-y-1 transition-transform duration-200 ${
                  isPrimary ? 'hover:border-primary-accent/60' : 'hover:border-secondary-accent/60'
                }`}
              >
                <div className="relative overflow-hidden border-b border-outline-variant">
                  <ResilientImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    fallbackIcon={project.id === 'expense-ai' ? 'analytics' : 'map'}
                    className="w-full aspect-video object-cover"
                  />
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                  <header>
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h3 className="font-headline text-headline-md text-main-text">
                        {project.title}
                      </h3>
                      <span className="font-label text-label-md text-secondary-accent whitespace-nowrap shrink-0">
                        {project.category}
                      </span>
                    </div>
                  </header>

                  <p className="font-body text-body-md text-secondary-text text-pretty">
                    {project.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-body text-body-sm text-main-text">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-gutter-xs">
                        <span
                          className="material-symbols-outlined text-[16px] text-secondary-accent shrink-0"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-gutter-xs pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface whitespace-nowrap"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <footer className="mt-auto pt-gutter-md border-t border-outline-variant flex flex-wrap items-center gap-gutter-sm">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-outline bg-secondary-bg/60 text-main-text font-headline text-label-lg hover:border-primary-accent hover:text-primary-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        code
                      </span>
                      <span>GitHub</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenDemo(project)}
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-primary text-on-primary font-headline text-label-lg hover:bg-primary-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        open_in_new
                      </span>
                      <span>Live Demo</span>
                    </button>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

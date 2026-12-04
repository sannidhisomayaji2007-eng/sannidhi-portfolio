import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section-lg"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
          Technical Stack
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-main-text">
          Skills &amp; Core Competencies
        </h2>
        <p className="font-body text-body-md text-secondary-text max-w-prose">
          A balanced foundation across systems programming, full-stack web development, databases,
          and applied AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {SKILL_CATEGORIES.map((category) => {
          const isPrimary = category.accent === 'primary';
          const isSuggestion = category.variant === 'suggestion';

          return (
            <article
              key={category.id}
              className={`rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full hover:-translate-y-1 transition-transform duration-200 ${
                isPrimary ? 'hover:border-primary-accent/60' : 'hover:border-secondary-accent/60'
              }`}
            >
              <header className="flex items-center gap-gutter-sm">
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    isPrimary ? 'text-primary-accent' : 'text-secondary-accent'
                  }`}
                  aria-hidden="true"
                >
                  {category.icon}
                </span>
                <h3 className="font-headline text-headline-sm text-main-text">{category.title}</h3>
              </header>
              <div className="flex flex-wrap gap-gutter-sm">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full font-label text-label-md whitespace-nowrap ${
                      isSuggestion
                        ? 'bg-primary-container/50 border border-primary-accent/40 text-on-primary-container'
                        : 'bg-surface-container-high border border-outline-variant text-on-surface'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

import { CERTIFICATIONS } from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="bg-secondary-bg/70 border-y border-outline-variant/60 py-section-sm lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
            Milestones &amp; Recognition
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-main-text">
            Certifications &amp; Achievements
          </h2>
          <p className="font-body text-body-md text-secondary-text max-w-prose">
            Showcase of technical certifications, hackathons, workshops, and competitive coding
            milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {CERTIFICATIONS.map((item) => {
            const isPrimary = item.accent === 'primary';
            return (
              <article
                key={item.id}
                className={`rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full hover:-translate-y-1 transition-transform duration-200 ${
                  isPrimary ? 'hover:border-primary-accent/60' : 'hover:border-secondary-accent/60'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded flex items-center justify-center ${
                    isPrimary
                      ? 'bg-primary-container/60 text-on-primary-container'
                      : 'bg-secondary-container/60 text-on-secondary-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <span className="font-label text-label-md text-secondary-accent">
                  {item.category}
                </span>
                <h3 className="font-headline text-title-lg text-main-text">{item.title}</h3>
                <p className="font-body text-body-sm text-secondary-text text-pretty">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

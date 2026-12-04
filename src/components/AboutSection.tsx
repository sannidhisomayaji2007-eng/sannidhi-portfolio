import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-secondary-bg/70 border-y border-outline-variant/60 py-section-sm lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
              About Me
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-main-text text-balance">
              Engineering Practical AI &amp; Full-Stack Software
            </h2>
            <p className="font-body text-body-md text-secondary-text text-pretty">
              Originally from <strong className="text-main-text font-medium">Udupi, Karnataka</strong>
              , I am currently pursuing my Bachelor of Technology (B.Tech) at{' '}
              <strong className="text-main-text font-medium">REVA University, Bengaluru</strong>. My
              work sits at the intersection of modern web engineering and applied artificial
              intelligence.
            </p>
            <p className="font-body text-body-md text-secondary-text text-pretty">
              I enjoy translating complex data and real-world bottlenecks into clean, responsive
              interfaces and reliable backend systems. My career goal is to contribute as a Software
              Development Engineer building scalable, AI-assisted products that deliver measurable
              impact.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-gutter-md items-stretch">
            {ABOUT_HIGHLIGHTS.map((item) => {
              const isPrimary = item.accent === 'primary';
              return (
                <article
                  key={item.id}
                  className={`rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-lg shadow-lg flex items-start gap-gutter-md hover:-translate-y-1 transition-transform duration-200 ${
                    isPrimary ? 'hover:border-primary-accent/60' : 'hover:border-secondary-accent/60'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded flex items-center justify-center shrink-0 ${
                      isPrimary
                        ? 'bg-primary-container/60 text-on-primary-container'
                        : 'bg-secondary-container/60 text-on-secondary-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-title-lg text-main-text">{item.title}</h3>
                    <p className="font-body text-body-sm text-secondary-text mt-1 text-pretty">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

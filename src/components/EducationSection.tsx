export function EducationSection() {
  return (
    <section
      id="education"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section-lg"
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
          Academic Background
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-main-text">
          Education
        </h2>
      </div>

      <div className="relative pl-8 sm:pl-10 border-l-2 border-outline-variant flex flex-col gap-gutter-lg max-w-3xl">
        <div className="relative">
          <span
            className="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-secondary-accent ring-4 ring-primary-bg"
            aria-hidden="true"
          />
          <article className="rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-lg shadow-lg flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[22px] text-primary-accent"
                  aria-hidden="true"
                >
                  school
                </span>
                <h3 className="font-headline text-headline-sm text-main-text">REVA University</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary-container/60 border border-primary-accent/40 font-label text-label-md text-on-primary-container tabular-nums whitespace-nowrap">
                Expected Graduation: 2027
              </span>
            </div>
            <p className="font-headline text-title-lg text-secondary-accent">
              Bachelor of Technology (B.Tech)
            </p>
            <p className="font-body text-body-sm text-secondary-text flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                location_on
              </span>
              <span>Bengaluru, Karnataka</span>
            </p>
            <p className="font-body text-body-md text-secondary-text pt-1 text-pretty">
              Coursework focused on Data Structures &amp; Algorithms, Object-Oriented Programming,
              Database Management Systems, Artificial Intelligence, and Full-Stack Web Engineering.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

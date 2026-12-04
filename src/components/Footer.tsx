import { CONTACT_INFO, FOOTER_NAV_ITEMS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative z-10 bg-secondary-bg border-t border-outline-variant no-print">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <a href="#home" className="font-headline text-headline-sm text-main-text">
              Sannidhi Somayaji
            </a>
            <p className="font-body text-body-sm text-secondary-text">
              B.Tech Student • Software Developer • Udupi &amp; Bengaluru
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-gutter-md">
            {FOOTER_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-body text-body-sm text-secondary-text hover:text-main-text transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-card-bg text-secondary-text hover:text-main-text hover:border-secondary-accent transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-card-bg text-secondary-text hover:text-main-text hover:border-primary-accent transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email Sannidhi"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-card-bg text-secondary-text hover:text-main-text hover:border-secondary-accent transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                mail
              </span>
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-primary-accent/50 bg-primary-container/50 text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_upward
              </span>
            </a>
          </div>
        </div>

        <div className="mt-gutter-lg pt-gutter-md border-t border-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-label text-label-md text-secondary-text">
            © 2026 Sannidhi Somayaji. All rights reserved.
          </p>
          <p className="font-label text-label-md text-secondary-text">
            Crafted with precision • Dark Mode
          </p>
        </div>
      </div>
    </footer>
  );
}

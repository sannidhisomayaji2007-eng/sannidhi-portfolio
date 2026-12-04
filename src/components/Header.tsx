import { useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

interface HeaderProps {
  activeSection: string;
  onResumeClick: () => void;
}

export function Header({ activeSection, onResumeClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/80 bg-primary-bg/85 backdrop-blur-md no-print">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="font-headline text-headline-sm tracking-tight text-main-text flex items-center gap-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent rounded-sm"
        >
          <span>SANNIDHI</span>
          <span className="text-secondary-accent">.</span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-headline text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-secondary-accent'
                    : 'text-secondary-text hover:text-main-text'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onResumeClick}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary text-on-primary font-headline text-label-lg shadow-md shadow-primary/20 hover:bg-primary-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span>Resume</span>
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-card-bg/80 text-main-text hover:border-secondary-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-outline-variant bg-secondary-bg/95 backdrop-blur-md"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`px-3 py-2 rounded font-headline text-label-lg transition-colors ${
                    isActive
                      ? 'text-main-text bg-card-bg/70'
                      : 'text-secondary-text hover:bg-card-bg hover:text-main-text'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onResumeClick();
              }}
              className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-primary text-on-primary font-headline text-label-lg hover:bg-primary-accent cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span>Download Resume</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

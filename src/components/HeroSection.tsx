import { useEffect, useState } from 'react';
import { PROFILE_IMAGE_URL, TYPING_ROLES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onResumeClick: () => void;
}

export function HeroSection({ onResumeClick }: HeroSectionProps) {
  const [typedText, setTypedText] = useState(TYPING_ROLES[0]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedText(TYPING_ROLES[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = TYPING_ROLES[0].length;
    let isDeleting = true;
    let timerId: number;

    const tick = () => {
      const currentRole = TYPING_ROLES[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        setTypedText(currentRole.substring(0, charIndex));
        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % TYPING_ROLES.length;
          timerId = window.setTimeout(tick, 350);
          return;
        }
        timerId = window.setTimeout(tick, 45);
      } else {
        charIndex += 1;
        setTypedText(currentRole.substring(0, charIndex));
        if (charIndex >= currentRole.length) {
          isDeleting = true;
          timerId = window.setTimeout(tick, 1600);
          return;
        }
        timerId = window.setTimeout(tick, 80);
      }
    };

    timerId = window.setTimeout(tick, 1600);

    return () => {
      window.clearTimeout(timerId);
    };
  }, []);

  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-secondary-container/40 border border-secondary-accent/40 text-on-secondary-container font-label text-label-md">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                location_on
              </span>
              <span>Udupi • REVA University, Bengaluru</span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-main-text text-balance">
              Hi, I&apos;m Sannidhi Somayaji.
            </h1>
            <p className="font-headline text-headline-sm md:text-headline-md text-secondary-accent">
              Aspiring Software Developer | AI/ML Enthusiast
            </p>
            <div className="flex items-center gap-gutter-sm pt-1 min-h-[30px]">
              <span className="font-label text-label-md text-secondary-text">&gt;_</span>
              <span className="font-label text-body-md text-on-primary-container">
                {typedText}
              </span>
              <span
                className="typing-cursor inline-block w-2 h-5 bg-secondary-accent"
                aria-hidden="true"
              />
            </div>
          </div>

          <p className="font-body text-body-lg text-secondary-text max-w-prose text-pretty">
            I build intelligent applications and innovative software solutions that solve real-world
            problems.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary text-on-primary font-headline text-label-lg shadow-lg shadow-primary/25 hover:bg-primary-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Explore My Projects</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border border-outline bg-card-bg/60 backdrop-blur-md text-main-text font-headline text-label-lg hover:border-secondary-accent hover:text-secondary-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Right Column: Professional Profile Image */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm">
            <div
              className="absolute -inset-3 rounded-xl bg-gradient-to-tr from-primary-accent/30 via-secondary-accent/20 to-transparent blur-xl"
              aria-hidden="true"
            />
            <div className="relative rounded-xl bg-card-bg/80 backdrop-blur-md border border-outline-variant p-3 shadow-2xl">
              <ResilientImage
                src={PROFILE_IMAGE_URL}
                alt="Portrait of Sannidhi Somayaji, software developer and B.Tech student"
                fallbackTitle="Sannidhi Somayaji"
                fallbackIcon="person"
                className="w-full aspect-square object-cover rounded-lg"
              />
              <div className="mt-3 px-2 pb-1 flex items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-headline text-title-lg text-main-text">Sannidhi Somayaji</p>
                  <p className="font-label text-label-md text-secondary-text">
                    B.Tech CS • AI / Full Stack
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success/15 border border-success/40 font-label text-label-md text-success whitespace-nowrap shrink-0">
                  <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                  Open to Roles
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

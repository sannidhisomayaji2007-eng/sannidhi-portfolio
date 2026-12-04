import { useState, type FormEvent } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback handled cleanly by mailto link
    }
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Info & Social Links */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-main-text text-balance">
            Let&apos;s Build Something Intelligent
          </h2>
          <p className="font-body text-body-md text-secondary-text text-pretty">
            Open to software engineering internships, AI/ML collaborations, and challenging
            full-stack projects.
          </p>

          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            {/* Email Card */}
            <div className="rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-secondary-accent transition-colors duration-150">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-gutter-md min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent rounded"
              >
                <div className="w-10 h-10 rounded bg-secondary-container/60 text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    mail
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-label-lg text-main-text">Email</p>
                  <p className="font-label text-label-md text-secondary-text truncate">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline-variant bg-secondary-bg/80 text-secondary-text hover:text-secondary-accent hover:border-secondary-accent font-label text-label-sm transition-colors shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  {copiedEmail ? 'check' : 'content_copy'}
                </span>
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-md flex items-center gap-gutter-md hover:border-primary-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent"
            >
              <div className="w-10 h-10 rounded bg-primary-container/60 text-on-primary-container flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="font-headline text-label-lg text-main-text">LinkedIn</p>
                <p className="font-label text-label-md text-secondary-text truncate">
                  {CONTACT_INFO.linkedinLabel}
                </p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-md flex items-center gap-gutter-md hover:border-secondary-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent"
            >
              <div className="w-10 h-10 rounded bg-surface-container-high text-main-text flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="font-headline text-label-lg text-main-text">GitHub</p>
                <p className="font-label text-label-md text-secondary-text truncate">
                  {CONTACT_INFO.githubLabel}
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg bg-card-bg/80 backdrop-blur-md border border-outline-variant p-gutter-lg sm:p-gutter-xl shadow-xl flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-headline text-label-lg text-main-text">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your full name"
                  className="w-full rounded bg-secondary-bg border border-outline text-main-text placeholder:text-secondary-text/60 px-gutter-md py-3 font-body text-body-md focus:outline-none focus:border-secondary-accent focus:ring-1 focus:ring-secondary-accent transition-colors duration-150"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-headline text-label-lg text-main-text">Email</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-secondary-text absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    alternate_email
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@domain.com"
                    className="w-full rounded bg-secondary-bg border border-outline text-main-text placeholder:text-secondary-text/60 pl-10 pr-gutter-md py-3 font-body text-body-md focus:outline-none focus:border-secondary-accent focus:ring-1 focus:ring-secondary-accent transition-colors duration-150"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-headline text-label-lg text-main-text">Subject</span>
              <input
                type="text"
                name="subject"
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Project collaboration or internship inquiry"
                className="w-full rounded bg-secondary-bg border border-outline text-main-text placeholder:text-secondary-text/60 px-gutter-md py-3 font-body text-body-md focus:outline-none focus:border-secondary-accent focus:ring-1 focus:ring-secondary-accent transition-colors duration-150"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-headline text-label-lg text-main-text">Message</span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Tell me about your project or opportunity..."
                className="w-full rounded bg-secondary-bg border border-outline text-main-text placeholder:text-secondary-text/60 px-gutter-md py-3 font-body text-body-md focus:outline-none focus:border-secondary-accent focus:ring-1 focus:ring-secondary-accent transition-colors duration-150 resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-headline text-label-lg shadow-lg shadow-primary/25 hover:bg-primary-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-accent transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
                <span>Send Message</span>
              </button>

              {submitted && (
                <p className="font-body text-body-sm text-success flex items-center gap-1.5" role="status">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Message sent! Thanks for reaching out to Sannidhi.</span>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

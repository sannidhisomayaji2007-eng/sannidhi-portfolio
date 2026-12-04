import { useEffect } from 'react';
import { CERTIFICATIONS, CONTACT_INFO, FEATURED_PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadComplete: () => void;
}

export function ResumeModal({ open, onClose, onDownloadComplete }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadText = () => {
    const resumeText = [
      'SANNIDHI SOMAYAJI',
      'Aspiring Software Developer | AI/ML Enthusiast',
      'Udupi • REVA University, Bengaluru',
      `Email: ${CONTACT_INFO.email} | GitHub: ${CONTACT_INFO.githubLabel} | LinkedIn: ${CONTACT_INFO.linkedinLabel}`,
      '',
      'EDUCATION',
      'REVA University, Bengaluru, Karnataka',
      'Bachelor of Technology (B.Tech) — Expected Graduation: 2027',
      'Coursework: Data Structures & Algorithms, OOP, DBMS, Artificial Intelligence, Full-Stack Web Engineering',
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map((cat) => `${cat.title}: ${cat.items.join(', ')}`),
      '',
      'FEATURED PROJECTS',
      ...FEATURED_PROJECTS.map(
        (proj) =>
          `${proj.title} (${proj.stack.join(', ')})\n- ${proj.description}\n- Key Features: ${proj.features.join(', ')}`
      ),
      '',
      'CERTIFICATIONS & ACHIEVEMENTS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} (${c.category}): ${c.description}`),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sannidhi_Somayaji_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onDownloadComplete();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-primary-bg/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-card-bg border border-outline-variant shadow-2xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div>
            <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
              Curriculum Vitae
            </span>
            <h2 id="resume-modal-title" className="font-headline text-headline-md text-main-text mt-1">
              Sannidhi Somayaji
            </h2>
            <p className="font-body text-body-sm text-secondary-text">
              B.Tech CS • Udupi &amp; REVA University, Bengaluru
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary text-on-primary font-headline text-label-lg hover:bg-primary-accent transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Download Resume</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-outline bg-secondary-bg text-main-text font-headline text-label-lg hover:border-secondary-accent transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">print</span>
              <span>Print PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-secondary-bg text-secondary-text hover:text-main-text hover:border-secondary-accent transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md font-body text-body-sm text-secondary-text">
          <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md">
            <h3 className="font-headline text-title-md text-main-text mb-1">Summary</h3>
            <p>
              B.Tech student at REVA University, Bengaluru, focused on practical AI/ML pipelines and
              full-stack software engineering. Passionate about transforming complex data into
              dependable, human-centered web products.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md">
              <h3 className="font-headline text-title-md text-main-text mb-2">Education</h3>
              <p className="font-medium text-main-text">REVA University, Bengaluru</p>
              <p>Bachelor of Technology (B.Tech)</p>
              <p className="font-label text-label-sm text-secondary-accent mt-1">
                Expected Graduation: 2027
              </p>
            </div>

            <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md">
              <h3 className="font-headline text-title-md text-main-text mb-2">Core Stack</h3>
              <p>
                <strong className="text-main-text font-medium">Languages:</strong> C, Python,
                JavaScript
              </p>
              <p>
                <strong className="text-main-text font-medium">Web:</strong> React.js, Node.js,
                Express.js, HTML, CSS
              </p>
              <p>
                <strong className="text-main-text font-medium">Databases:</strong> MySQL, MongoDB
              </p>
            </div>
          </div>

          <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md">
            <h3 className="font-headline text-title-md text-main-text mb-2">Featured Projects</h3>
            <div className="flex flex-col gap-3">
              {FEATURED_PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="font-medium text-main-text">
                    {proj.title}{' '}
                    <span className="font-label text-label-sm text-secondary-accent">
                      ({proj.stack.join(' · ')})
                    </span>
                  </p>
                  <p className="mt-0.5">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

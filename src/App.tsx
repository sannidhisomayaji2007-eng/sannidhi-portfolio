import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { NAV_ITEMS, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeDemoProject, setActiveDemoProject] = useState<ProjectItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleOpenResume = () => {
    setResumeModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-primary-bg text-main-text">
      {/* Subtle Ambient Gradient Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden no-print" aria-hidden="true">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-primary-accent/10 blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-secondary-accent/10 blur-3xl" />
      </div>

      <Header activeSection={activeSection} onResumeClick={handleOpenResume} />

      <main className="relative z-10 flex-1">
        <HeroSection onResumeClick={handleOpenResume} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onOpenDemo={setActiveDemoProject} />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectDemoModal
        project={activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
      />

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onDownloadComplete={() =>
          showToast('Resume downloaded — Sannidhi_Somayaji_Resume.txt ready.')
        }
      />

      {toastMessage && (
        <div
          className="fixed bottom-6 right-6 z-50 rounded-lg bg-card-bg border border-secondary-accent/60 px-gutter-md py-3 shadow-2xl flex items-center gap-gutter-sm no-print"
          role="status"
        >
          <span className="material-symbols-outlined text-[20px] text-secondary-accent" aria-hidden="true">
            description
          </span>
          <span className="font-body text-body-sm text-main-text">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

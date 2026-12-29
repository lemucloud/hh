import { useCallback, useEffect, useState } from 'react';
import { AboutExperience } from './components/AboutExperience';
import { ContactFooter } from './components/ContactFooter';
import { EssayModal } from './components/EssayModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { WorksSection } from './components/WorksSection';
import { WritingSection } from './components/WritingSection';
import { PROJECTS, type EssayItem, type ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedEssay, setSelectedEssay] = useState<EssayItem | null>(null);

  const handleCloseModals = useCallback(() => {
    setSelectedProject(null);
    setSelectedEssay(null);
  }, []);

  const handlePrevProject = useCallback(() => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIdx]);
  }, [selectedProject]);

  const handleNextProject = useCallback(() => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  }, [selectedProject]);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const isModalOpen = Boolean(selectedProject || selectedEssay);
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseModals();
      } else if (selectedProject && event.key === 'ArrowLeft') {
        handlePrevProject();
      } else if (selectedProject && event.key === 'ArrowRight') {
        handleNextProject();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, selectedEssay, handleCloseModals, handlePrevProject, handleNextProject]);

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141413]">
      <Header onContactClick={scrollToContact} />

      <main>
        <Hero />
        <WorksSection onSelectProject={setSelectedProject} />
        <AboutExperience />
        <WritingSection onSelectEssay={setSelectedEssay} />
        <ContactFooter />
      </main>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseModals}
          onPrev={handlePrevProject}
          onNext={handleNextProject}
        />
      )}

      {selectedEssay && <EssayModal essay={selectedEssay} onClose={handleCloseModals} />}
    </div>
  );
}

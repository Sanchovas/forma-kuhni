import { useCallback, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Configurator from "./components/Configurator";
import Quiz from "./components/Quiz";
import Advantages from "./components/Advantages";
import Process from "./components/Process";
import PortfolioBanner from "./components/PortfolioBanner";
import Footer from "./components/Footer";
import LeadModal from "./components/LeadModal";
import ProjectModal from "./components/ProjectModal";

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [lead, setLead] = useState({ open: false, project: null, title: null, subtitle: null });

  const openMeasurer = useCallback(() => {
    setLead({ open: true, project: null, title: null, subtitle: null });
  }, []);

  const closeLead = useCallback(() => {
    setLead((prev) => ({ ...prev, open: false }));
  }, []);

  const openProject = useCallback((project) => {
    setActiveProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProject(null);
  }, []);

  /** «Хочу похожую кухню»: закрываем смету и открываем заявку с подставленным проектом. */
  const wantSimilar = useCallback((project) => {
    setActiveProject(null);
    setLead({
      open: true,
      project: { title: project.object, object: project.object },
      title: "Хочу похожую кухню",
      subtitle: `Подставили проект «${project.object}» — скажите пару слов, и дизайнер подготовит смету под ваши размеры.`,
    });
  }, []);

  return (
    <div className="min-h-dvh bg-cream">
      <Header onCallMeasurer={openMeasurer} />

      <main>
        <Hero />
        <Catalog onOpenProject={openProject} />
        <Configurator />
        <Quiz />
        <Advantages />
        <Process />
      </main>

      <PortfolioBanner />

      <Footer />

      <ProjectModal project={activeProject} open={Boolean(activeProject)} onClose={closeProject} onWant={wantSimilar} />

      <LeadModal
        open={lead.open}
        onClose={closeLead}
        title={lead.title}
        subtitle={lead.subtitle}
        presetProject={lead.project}
      />
    </div>
  );
}

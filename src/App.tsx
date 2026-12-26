import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { InsightsSection } from './components/InsightsSection';
import { ArchitectureShowcase } from './components/ArchitectureShowcase';
import { TechnologiesSection } from './components/TechnologiesSection';
import { MajorLearningsSection } from './components/MajorLearningsSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { DayArticleModal } from './components/DayArticleModal';

export default function App() {
  const [activeDay, setActiveDay] = useState<1 | 2 | 3 | 4 | null>(null);

  return (
    <div className="min-h-screen bg-[#16284C] text-[#2C2830]">
      <Navbar />
      <main>
        <Hero />
        <JourneySection onOpenDay={setActiveDay} />
        <ProjectsSection />
        <InsightsSection />
        <ArchitectureShowcase />
        <TechnologiesSection />
        <MajorLearningsSection />
        <AboutSection />
      </main>
      <Footer />
      <DayArticleModal
        day={activeDay}
        onClose={() => setActiveDay(null)}
        onSelectDay={setActiveDay}
      />
    </div>
  );
}

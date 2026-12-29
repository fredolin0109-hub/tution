import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import WhyChooseWin from './components/WhyChooseWin';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { NAV_LINKS } from './data/siteData';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const { activeId, setActiveId, isScrolled, showBackToTop } =
    useActiveSection(sectionIds);

  // Connects Course card enquiry buttons directly to the Contact form subject field
  const [selectedSubject, setSelectedSubject] = useState('');

  const handleSelectCourse = (subject) => {
    setSelectedSubject(subject);
    setActiveId('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#071B3A] text-white">
        <Navbar
          activeId={activeId}
          onNavigate={setActiveId}
          isScrolled={isScrolled}
        />

        <main>
          <Hero onEnquireClick={() => setActiveId('contact')} />
          <About />
          <Courses onSelectCourse={handleSelectCourse} />
          <WhyChooseWin />
          <Gallery />
          <Contact selectedSubject={selectedSubject} />
        </main>

        <Footer />

        <FloatingActions showBackToTop={showBackToTop} />
      </div>
    </MotionConfig>
  );
}

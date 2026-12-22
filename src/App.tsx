import { useCallback, useEffect, useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Websites } from './components/Websites';
import { Skills } from './components/Skills';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  // The address stays clean: the browser jumps to a section as it always does
  // (scrolling, keyboard focus), then the "#section" part is taken off again.
  useEffect(() => {
    const cleanAddress = () => {
      if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    };
    // An old link such as /#contact still opens at its section.
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    cleanAddress();
    addEventListener('hashchange', cleanAddress);
    return () => removeEventListener('hashchange', cleanAddress);
  }, []);

  return (
    <ThemeProvider defaultTheme="system">
      {/* inert keeps the keyboard inside the resume while it is open */}
      <div className="page" inert={resumeOpen}>
        <a href="#projects" className="skip-link">
          Skip to the work
        </a>
        <Navbar onOpenResume={openResume} />
        <main>
          <Hero onOpenResume={openResume} />
          <Projects />
          <Websites />
          <Skills />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
      <ResumeModal open={resumeOpen} onClose={closeResume} />
    </ThemeProvider>
  );
}

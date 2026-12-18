import { useEffect, useState } from 'react';
import { AppShell } from '@astryxdesign/core/AppShell';
import { Theme } from '@astryxdesign/core/theme';
import type { ProjectCategory } from './data';
import { terminalTheme } from './themes/terminal';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Capabilities from './components/Capabilities';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const THEME_MODE_STORAGE_KEY = 'portfolio-theme-mode';

function getInitialMode(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem(THEME_MODE_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'dark';
}

export default function App() {
  const [mode, setMode] = useState<'dark' | 'light'>(getInitialMode);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode]);

  return (
    <Theme theme={terminalTheme} mode={mode}>
      <AppShell
        height="auto"
        variant="wash"
        topNav={
          <Navbar
            mode={mode}
            onToggleMode={() => setMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          />
        }
      >
        <HeroSection />
        <Capabilities onSelectCategory={setActiveCategory} />
        <Projects
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <Experience />
        <Skills />
        <Certifications />
        <ContactSection />
        <Footer />
      </AppShell>
    </Theme>
  );
}

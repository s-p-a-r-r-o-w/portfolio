import { useEffect, useState } from 'react';
import { AppShell } from '@astryxdesign/core/AppShell';
import { VStack } from '@astryxdesign/core/VStack';
import { Theme } from '@astryxdesign/core/theme';
import type { ProjectCategory } from './data';
import { terminalTheme } from './themes/terminal';
import Navbar from './components/Navbar';
import PixelBlast from './components/PixelBlast';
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
        <PixelBlast
          className={
            mode === 'dark'
              ? 'fixed inset-0 pointer-events-none z-0 opacity-30'
              : 'fixed inset-0 pointer-events-none z-0 opacity-25'
          }
          variant="square"
          pixelSize={3}
          color={mode === 'dark' ? '#00FF88' : '#007A42'}
          accentColor={mode === 'dark' ? '#00FF88' : '#006B39'}
          lightMode={mode === 'light'}
          patternScale={2.2}
          patternDensity={0.75}
          softness={0.6}
          glow={0.18}
          twinkle={0.3}
          drift={0.15}
          speed={0.4}
          hoverEffect="reveal"
          enableRipples
          edgeFade={0.2}
          transparent
          intro={false}
        />
        <VStack className="relative z-0 block">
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
        </VStack>
      </AppShell>
    </Theme>
  );
}

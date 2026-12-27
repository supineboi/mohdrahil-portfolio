import { lazy, Suspense, useEffect, useState } from 'react';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import InitialLoader from './components/layout/InitialLoader';
import { hasStoredAppearancePreferences, useTheme } from './hooks/useTheme';

const ThreeEffects = lazy(() => import('./components/layout/ThreeEffects'));

export default function App() {
  const {
    themePreference,
    setThemePreference,
    palettePreference,
    setPalettePreference,
  } = useTheme();
  const [showLoaderCustomization] = useState(() => !hasStoredAppearancePreferences());
  const loadingDuration = 5;
  const [isLoading, setIsLoading] = useState(true);
  const [secondsRemaining, setSecondsRemaining] = useState(loadingDuration);
  const [isLoaderEngaged, setIsLoaderEngaged] = useState(false);

  useEffect(() => {
    if (showLoaderCustomization || isLoaderEngaged || !isLoading) return undefined;

    const timeout = window.setTimeout(() => setIsLoading(false), loadingDuration * 1_000);
    const countdown = window.setInterval(() => {
      setSecondsRemaining(current => Math.max(current - 1, 0));
    }, 1_000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(countdown);
    };
  }, [isLoaderEngaged, isLoading, loadingDuration, showLoaderCustomization]);

  useEffect(() => {
    if (!isLoading) return undefined;

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [isLoading]);

  return (
    <div className="portfolio-app">
      <Suspense fallback={null}>
        <ThreeEffects />
      </Suspense>
      {isLoading && (
        <InitialLoader
          secondsRemaining={secondsRemaining}
          loadingDuration={loadingDuration}
          isEngaged={isLoaderEngaged}
          showCustomization={showLoaderCustomization}
          onCustomize={() => setIsLoaderEngaged(true)}
          onEnter={() => setIsLoading(false)}
          themePreference={themePreference}
          onThemePreferenceChange={setThemePreference}
          palettePreference={palettePreference}
          onPalettePreferenceChange={setPalettePreference}
        />
      )}
      <Header
        themePreference={themePreference}
        onThemePreferenceChange={setThemePreference}
        palettePreference={palettePreference}
        onPalettePreferenceChange={setPalettePreference}
      />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

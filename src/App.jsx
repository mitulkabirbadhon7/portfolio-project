import { useState, useEffect } from 'react';
import { NAVIGATION_ITEMS, PROFILE_DATA } from './data';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Projects } from './components/Projects/Projects';
import { Education } from './components/Education/Education';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

const THEME_STORAGE_KEY = 'portfolio-theme';
const VALID_PATHS = new Set(NAVIGATION_ITEMS.map((item) => item.path));

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

function normalizePath(pathname) {
  return VALID_PATHS.has(pathname) ? pathname : '/';
}

/**
 * Root multi-page portfolio shell managing theme state,
 * clean History API routing (no `#` fragments), and page titles.
 */
export function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const activeItem = NAVIGATION_ITEMS.find((item) => item.path === currentPath);
    const pageLabel = activeItem ? activeItem.label : 'Home';
    document.title = `${PROFILE_DATA.fullName} | ${pageLabel}`;
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (event, path) => {
    if (event) {
      event.preventDefault();
    }

    const nextPath = normalizePath(path);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const handleSkipToMain = (event) => {
    event.preventDefault();
    const mainElement = document.getElementById('main-content');
    if (mainElement) {
      mainElement.focus();
    }
  };

  const renderActivePage = () => {
    switch (currentPath) {
      case '/projects':
        return <Projects />;
      case '/education':
        return <Education />;
      case '/contact':
        return <Contact />;
      case '/':
      default:
        return <Hero onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      <a href={currentPath} className="skip-link" onClick={handleSkipToMain}>
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" tabIndex={-1}>
        {renderActivePage()}
      </main>

      <Footer onNavigate={handleNavigate} />
    </>
  );
}

export default App;

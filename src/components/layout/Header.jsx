import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../../siteConfig';

const Sun = () => <svg viewBox="0 0 20 20" aria-hidden="true" fill="none"><circle cx="10" cy="10" r="3.3"/><path d="M10 1.6v2M10 16.4v2M1.6 10h2m12.8 0h2M4.05 4.05l1.4 1.4m9.1 9.1 1.4 1.4m0-11.9-1.4 1.4m-9.1 9.1-1.4 1.4"/></svg>;
const Moon = () => <svg viewBox="0 0 20 20" aria-hidden="true" fill="none"><path d="M16.7 12.4A7 7 0 0 1 7.6 3.3a7.2 7.2 0 1 0 9.1 9.1Z"/></svg>;

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const menuButtonRef = useRef(null);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('form-studio-theme') || 'light'; }
    catch { return 'light'; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('form-studio-theme', theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const sections = ['top', 'studio', 'work', 'services', 'process', 'contact'];
    const updateActiveSection = () => {
      const marker = window.scrollY + (document.querySelector('.site-header')?.offsetHeight || 0) + 40;
      let current = 'top';
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      });
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const handleNavigation = (href) => {
    if (menuOpen) {
      const target = document.getElementById(href.slice(1));
      window.requestAnimationFrame(() => target?.focus({ preventScroll: true }));
    }
    closeMenu();
  };
  const links = [['01', 'Home', '#top'], ['02', 'About', '#studio'], ['03', 'Work', '#work'], ['04', 'Services', '#services'], ['05', 'Process', '#process'], ['06', 'Contact', '#contact']];

  return (
    <header className="site-header flex items-center">
      <a className="brand" href="#top" onClick={closeMenu} aria-label={`${siteConfig.brand} home`}>
        <span className="brand-mark"><i></i><i></i><i></i><i></i></span>
        <span className="brand-name">{siteConfig.brand}<small>INDEPENDENT DIGITAL STUDIO</small></span>
      </a>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} id="main-navigation" aria-label="Main navigation">
        {links.map(([number, label, href]) => <a href={href} key={href} onClick={() => handleNavigation(href)} className={activeSection === href.slice(1) ? 'active' : ''} aria-current={activeSection === href.slice(1) ? 'location' : undefined}><span>{number}</span>{label}</a>)}
      </nav>
      <div className="header-tools">
        <div className="theme-switch" role="group" aria-label="Color theme">
          <button type="button" onClick={() => setTheme('light')} className={theme === 'light' ? 'active' : ''} aria-label="Use light theme" aria-pressed={theme === 'light'}><Sun /></button>
          <button type="button" onClick={() => setTheme('dark')} className={theme === 'dark' ? 'active' : ''} aria-label="Use dark theme" aria-pressed={theme === 'dark'}><Moon /></button>
        </div>
        <button ref={menuButtonRef} className={`menu-button ${menuOpen ? 'active' : ''}`} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'}><span></span><span></span></button>
      </div>
    </header>
  );
}

export default Header;

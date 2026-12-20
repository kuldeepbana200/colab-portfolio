import { useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Studio from './components/sections/Studio';
import Team from './components/sections/Team';
import Work from './components/sections/Work';
import Services from './components/sections/Services';
import Process from './components/sections/Process';
import Contact from './components/sections/Contact';

function App() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) { items.forEach((item) => item.classList.add('is-visible')); return undefined; }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <><a className="skip-link" href="#main">Skip to content</a>
  <Header />
  <main id="main">
    <Hero />
    <Studio />
    <Team />
    <Work />
    <Services />
    <Process />
    <Contact />
  </main>
  <Footer />
  </>;
}

export default App;
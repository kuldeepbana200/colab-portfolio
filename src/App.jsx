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
    const items = document.querySelectorAll('[data-reveal], [data-scroll-section]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target;
        element.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { rootMargin: '-40px 0px -40px 0px', threshold: 0.02 });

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

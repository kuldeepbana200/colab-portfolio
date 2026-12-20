import Arrow from '../common/Arrow';
import SectionLabel from '../common/SectionLabel';
import { services } from '../../data/services';

function Services() {
  return <section className="services-section page-wrap section-pad" id="services"><SectionLabel index="04" title="WHAT WE DO" note="THE RIGHT SCOPE. THE RIGHT TOOLS." /><div className="services-heading" data-reveal><h2>Made around<br /><em>your next move.</em></h2><p>We keep the offer focused. If a project needs a different approach, we will say so before the work begins.</p></div><div className="service-list">{services.map((service) => <article className="service-row" key={service.number}><span className="service-index">{service.number}</span><div className="service-title"><h3>{service.title}</h3><span>{service.lead}</span></div><div className="service-description"><p>{service.copy}</p><div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><span className="service-mark"><Arrow diagonal /></span></article>)}</div></section>;
}

export default Services;

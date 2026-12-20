import Arrow from '../common/Arrow';
import SectionLabel from '../common/SectionLabel';
import TypingHeading from '../common/TypingHeading';
import { services } from '../../data/services';

function Services() {
  return (
    <section className="services-section page-wrap section-pad" id="services" tabIndex="-1" data-scroll-section>
      <SectionLabel index="04" title="SERVICES" note="THE RIGHT SCOPE. THE RIGHT TOOLS." />
      <div className="services-heading">
        <TypingHeading className="heading-reveal" data-reveal="headline">Made around<br /><em>your next move.</em></TypingHeading>
        <p>From a clear first website to a useful product, we agree the right scope before development begins.</p>
      </div>
      <div className="service-list">
        {services.map((service) => (
          <article className="service-row" key={service.number}>
            <span className="service-index">{service.number}</span>
            <div className="service-title"><h3 data-reveal="fade">{service.title}</h3><span>{service.lead}</span></div>
            <div className="service-description">
              <p>{service.copy}</p>
              <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
            <span className="service-mark" aria-hidden="true"><Arrow diagonal /></span>
          </article>
        ))}
      </div>
      <div className="service-delivery" aria-label="Additional delivery support">
        <article><h3 data-reveal="fade">Domain &amp; hosting</h3><p>We can connect a domain and deploy to a suitable host, with accounts kept in your name.</p></article>
        <article><h3 data-reveal="fade">CMS integration</h3><p>Add a content system or admin area when your team needs to make routine updates.</p></article>
        <article><h3 data-reveal="fade">SEO foundations</h3><p>Technical and on-page setup for discoverability, without promises of specific rankings.</p></article>
        <article><h3 data-reveal="fade">Post-launch support</h3><p>Maintenance and follow-up improvements can be scoped as a separate engagement.</p></article>
      </div>
    </section>
  );
}

export default Services;

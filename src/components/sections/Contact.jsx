import { useState } from 'react';
import Arrow from '../common/Arrow';
import SectionLabel from '../common/SectionLabel';
import TypingHeading from '../common/TypingHeading';
import { siteConfig } from '../../siteConfig';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', projectType: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setStatus(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Enter your name.';
    if (!form.email.trim()) nextErrors.email = 'Enter your email address.';
    else if (form.email.length > 254 || !emailPattern.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (!form.message.trim()) nextErrors.message = 'Tell us a little about the project.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus(null);
      event.currentTarget.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey?.trim()) {
      setStatus({
        kind: 'error',
        message: 'Enquiry delivery is not configured yet. Nothing was sent. Please contact either founder on LinkedIn.',
      });
      return;
    }

    const botcheck = new FormData(event.currentTarget).has('botcheck');
    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'FORM / STUDIO — Project enquiry',
          name: form.name.trim(),
          email: form.email.trim(),
          projectType: form.projectType || 'Not specified',
          message: form.message.trim(),
          botcheck,
        }),
      });
      const payload = await response.json().catch(() => null);

      if (!response.ok || payload?.success !== true) {
        setStatus({
          kind: 'error',
          message: payload?.message
            || payload?.body?.message
            || 'We could not send your enquiry just now. Please try again.',
        });
        return;
      }

      setStatus({
        kind: 'success',
        message: payload.body?.message || 'Your enquiry has been sent.',
      });
      setForm({ name: '', email: '', projectType: '', message: '' });
    } catch {
      setStatus({
        kind: 'error',
        message: 'We could not reach the enquiry service. Please try again or contact us on LinkedIn.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact" tabIndex="-1" data-scroll-section>
      <div className="page-wrap contact-wrap">
        <SectionLabel index="06" title="CONTACT" note="TELL US WHAT YOU ARE THINKING ABOUT." />
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow"><span className="status-dot"></span> HAVE A PROJECT IN MIND?</p>
            <TypingHeading className="heading-reveal" data-reveal="headline">Let's make<br /><em>it happen.</em></TypingHeading>
            <p>Share a little about what you are building. We will take a look and get back to you to discuss the right next step.</p>
            <div className="contact-direct">
              <span>CONTACT THE FOUNDERS</span>
              {siteConfig.team.map((member) => <a href={member.linkedin} key={member.name} target="_blank" rel="noopener noreferrer">{member.name} on LinkedIn <Arrow diagonal /></a>)}
            </div>
          </div>
          <form className="contact-form" onSubmit={submit} noValidate>
            <input type="checkbox" name="botcheck" className="contact-honeypot" tabIndex="-1" aria-hidden="true" />
            <div className="form-field">
              <label htmlFor="contact-name">Your name <span className="required-note">Required</span></label>
              <input id="contact-name" name="name" value={form.name} onChange={update} placeholder="How should we address you?" autoComplete="name" maxLength="120" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} />
              {errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email address <span className="required-note">Required</span></label>
              <input id="contact-email" name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com" autoComplete="email" maxLength="254" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} />
              {errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="contact-project">Project type <span className="required-note">Optional</span></label>
              <select id="contact-project" name="projectType" value={form.projectType} onChange={update}>
                <option value="">Choose a project type</option>
                <option value="Business website">Business website</option>
                <option value="Landing page">Landing page</option>
                <option value="Website redesign">Website redesign</option>
                <option value="Web application">Web application</option>
                <option value="Product or MVP development">Product or MVP development</option>
                <option value="Something else">Something else</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">A little about the project <span className="required-note">Required</span></label>
              <textarea id="contact-message" name="message" value={form.message} onChange={update} rows="4" maxLength="4000" placeholder="The business, the goal, the challenge, the timeline..." required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
              {errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}
            </div>
            <button className="button button-inverse" type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Send enquiry'} <Arrow diagonal /></button>
            <p className={`form-status${status ? ` form-status--${status.kind}` : ''}`} role={status?.kind === 'error' ? 'alert' : status ? 'status' : undefined} aria-live={status?.kind === 'error' ? 'assertive' : status ? 'polite' : 'off'}>{status?.message || 'No pressure. A first conversation is just a first conversation.'}</p>
            <p className="form-privacy-note">Your enquiry details are processed by Web3Forms to deliver your message.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;

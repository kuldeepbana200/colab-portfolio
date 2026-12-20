import { useState } from 'react';
import Arrow from '../common/Arrow';
import SectionLabel from '../common/SectionLabel';
import { siteConfig } from '../../siteConfig';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: 'Business website', message: '' });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailConfigured = siteConfig.email && !siteConfig.email.includes('yourdomain');

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (!emailConfigured) {
      setStatus('Direct email is not configured yet. Please use one of our LinkedIn profiles to get in touch.');
      return;
    }
    setIsSubmitting(true);
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.project}\n\nAbout the project:\n${form.message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setIsSubmitting(false);
    setStatus('Your email app should open with the enquiry ready to review.');
  };

  return <section className="contact-section" id="contact"><div className="page-wrap contact-wrap"><SectionLabel index="06" title="START A CONVERSATION" note="TELL US WHAT YOU ARE THINKING ABOUT." /><div className="contact-grid"><div className="contact-copy" data-reveal><p className="eyebrow"><span className="status-dot"></span> HAVE A PROJECT IN MIND?</p><h2>Let's make<br /><em>it happen.</em></h2><p>Share a little about what you are building. We will take a look and get back to you to discuss the right next step.</p><div className="contact-direct"><span>CONTACT OPTIONS</span><p className="contact-email-placeholder">Direct email is currently being configured. LinkedIn links are available in the People section.</p></div></div><form className="contact-form" onSubmit={submit} noValidate={false}><label>Your name<input name="name" value={form.name} onChange={update} placeholder="How should we address you?" autoComplete="name" required /></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com" autoComplete="email" required /></label><label>What do you have in mind?<select name="project" value={form.project} onChange={update}><option>Business website</option><option>Landing page</option><option>Website redesign</option><option>Web application</option><option>Something else</option></select></label><label>A little about the project<textarea name="message" value={form.message} onChange={update} rows="4" placeholder="The business, the goal, the challenge, the timeline..." required /></label><button className="button button-inverse" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Preparing enquiry…' : 'Send project enquiry'} <Arrow diagonal /></button><p className="form-status" aria-live="polite">{status || 'No pressure. A first conversation is just a first conversation.'}</p></form></div></div></section>;
}

export default Contact;

import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { emailLink, portfolio, safeWebUrl, validateContact, type ContactValues } from '@/data/portfolio';
import { SectionHeading } from './shared/SectionHeading';

export function Contact() {
  const [values, setValues] = useState<ContactValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const contacts = [ { name: 'Email', Icon: Mail, url: emailLink(portfolio.contact.email), label: portfolio.contact.email }, { name: 'LinkedIn', Icon: Linkedin, url: safeWebUrl(portfolio.contact.linkedinUrl), label: 'Connect on LinkedIn' }, { name: 'GitHub', Icon: Github, url: safeWebUrl(portfolio.contact.githubUrl), label: 'Find me on GitHub' } ];
  async function submit(event: FormEvent) {
    event.preventDefault();
    setStatus('');
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) { form.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus(); return; }
    const endpoint = safeWebUrl(portfolio.contact.formEndpoint);
    if (!endpoint) { setStatus('Your message has not been sent. This form is not yet connected to an email service. Your message stays here until a form service is configured.'); return; }
    setBusy(true);
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      if (!response.ok) throw new Error('Delivery failed');
      setStatus('Your message was successfully submitted to the email service. Thank you for connecting!');
      setValues({ name: '', email: '', message: '' });
    } catch { setStatus('Your message could not be sent. Please try again later. Your message has been kept here.'); }
    finally { setBusy(false); }
  }
  return <section id="contact" className="section section-tinted"><div className="page-width contact-layout reveal"><div><SectionHeading eyebrow="Let’s connect" title="Good things begin with a hello.">{portfolio.contact.introduction}</SectionHeading><div className="contact-links">{contacts.map(({ name, Icon, url, label }) => { const content = <><span className="icon-tile"><Icon size={20} aria-hidden="true" /></span><span>{name}<small>{url ? label : 'Placeholder — link not provided yet'}</small></span>{url && <ArrowUpRight size={16} className="ml-auto" aria-hidden="true" />}</>; return url ? <a key={name} href={url} className="contact-link" {...(name !== 'Email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{content}</a> : <div key={name} className="contact-link" aria-disabled="true">{content}</div>; })}</div></div><form ref={form} className="contact-form" noValidate onSubmit={submit}>{(['name', 'email', 'message'] as const).map(key => <div key={key}><label htmlFor={`contact-${key}`}>{key === 'name' ? 'Your name' : key === 'email' ? 'Email address' : 'Your message'}</label>{key === 'message' ? <textarea id={`contact-${key}`} name={key} placeholder="A little hello, an idea, or an opportunity…" value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} required /> : <input id={`contact-${key}`} name={key} type={key === 'email' ? 'email' : 'text'} autoComplete={key} placeholder={key === 'name' ? 'Your name' : 'you@example.com'} value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} required />}{errors[key] && <p className="form-error" id={`${key}-error`}>{errors[key]}</p>}</div>)}<div><Button type="submit" className="portfolio-cta" disabled={busy}>{busy ? 'Submitting…' : 'Send Message'}<Send aria-hidden="true" /></Button><p className="form-note mt-3">{portfolio.contact.formEndpoint ? 'Your message will be submitted to the configured form service.' : 'Not connected to an email service yet. Messages will not be sent.'}</p></div>{status && <p role="status" className="form-status">{status}</p>}</form></div></section>;
}
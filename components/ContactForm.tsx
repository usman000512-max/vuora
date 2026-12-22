'use client';
import { useRef, useState } from 'react';
import { SITE } from '@/lib/site';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

export function ContactForm({ services }: { services: string[] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [draft, setDraft] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const check = (): Errors => {
    const d = new FormData(form.current!);
    const v = (k: string) => String(d.get(k) ?? '').trim();
    const e: Errors = {};
    if (!v('name')) e.name = 'Tell us your name so we know who to reply to.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) e.email = 'Enter an email address, like name@example.com.';
    if (v('message').length < 10) e.message = 'Tell us a little about your project, in a sentence or two.';
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (busy.current) return;
    setTried(true);
    const e = check();
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    busy.current = true;
    const data = new FormData(form.current!);
    const body = ['name', 'email', 'phone', 'service', 'message'].map((k) => `${k[0].toUpperCase() + k.slice(1)}: ${data.get(k) || '-'}`).join('\n');
    setDraft(`mailto:${SITE.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(body)}`);
    setStatus('sending');
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json, text/html' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      // A host without form handling just returns the setup file. That is not a delivery, so never say thank you for it.
      const handled = (res.headers.get('server') ?? '').toLowerCase().includes('netlify') || !(await res.text()).includes('vuora-form-setup');
      if (!handled) throw new Error('This host does not handle forms');
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
    busy.current = false;
    requestAnimationFrame(() => summary.current?.focus());
  };

  const recheck = () => tried && setErrors(check());
  const field = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });
  const list = Object.entries(errors) as [keyof Errors, string][];

  if (status === 'sent') {
    return (
      <div className="form form-done" ref={summary} tabIndex={-1} role="status">
        <h2>Thank you.</h2>
        <p>Your message has been sent. We read every enquiry and will reply to the email address you gave.</p>
        <p>Something to add? Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div>
    );
  }

  return (
    <form ref={form} className="form" name="project-enquiry" method="POST" action={SITE.formEndpoint} noValidate onSubmit={submit} onChange={recheck}>
      <input type="hidden" name="form-name" value="project-enquiry" />
      <p className="trap" aria-hidden="true"><label>Leave this empty <input name="company-website" tabIndex={-1} autoComplete="off" /></label></p>
      <div ref={summary} tabIndex={-1} className="form-note" role="alert">
        {list.length > 0 && (
          <div className="note-error">
            <strong>{list.length === 1 ? 'Check 1 field' : `Check ${list.length} fields`}</strong>
            <ul>{list.map(([k, m]) => <li key={k}><a href={`#${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(k)?.focus(); }}>{m}</a></li>)}</ul>
          </div>
        )}
        {status === 'failed' && list.length === 0 && (
          <div className="note-error">
            <strong>Your message was not sent.</strong>
            <p>Nothing you typed is lost. <a href={draft}>Open it as an email</a>, or call <a href={`tel:${SITE.phoneLink}`}>{SITE.phoneDisplay}</a>.</p>
          </div>
        )}
      </div>
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" maxLength={100} required {...field('name')} />{errors.name && <span id="name-error" className="err">{errors.name}</span>}</div>
      <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" maxLength={254} required {...field('email')} />{errors.email && <span id="email-error" className="err">{errors.email}</span>}</div>
      <div className="field"><label htmlFor="phone">Phone number (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} /></div>
      <div className="field"><label htmlFor="service">What do you need?</label><select id="service" name="service" defaultValue="Not sure yet"><option>Not sure yet</option>{services.map((s) => <option key={s}>{s}</option>)}</select></div>
      <div className="field"><label htmlFor="message">About your project</label><textarea id="message" name="message" rows={4} maxLength={4000} required {...field('message')} />{errors.message && <span id="message-error" className="err">{errors.message}</span>}</div>
      <button type="submit" className="btn btn-ink" aria-disabled={status === 'sending'}><span>{status === 'sending' ? 'Sending' : 'Let\u2019s Talk About Your Project'}</span></button>
      <p className="form-small">We use these details only to reply to you. See the <a href="/privacy-policy/" target="_blank" rel="noopener">Privacy Policy<span className="sr"> (opens in a new tab)</span></a>.</p>
    </form>
  );
}

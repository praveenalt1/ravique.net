import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { Button } from '../components/ui/Button';
import { Container, Panel } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { OFFICES, SITE } from '../data/content';

type Fields = {
  name: string;
  email: string;
  company: string;
  role: string;
  subject: string;
  message: string;
};
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'not-connected' | 'failed';

const empty: Fields = { name: '', email: '', company: '', role: '', subject: '', message: '' };
const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid business email address.';
  if (!v.company.trim()) e.company = 'Enter your company name.';
  if (!v.subject.trim()) e.subject = 'Enter a subject.';
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.';
  return e;
}

function Field({
  id,
  label,
  error,
  required,
  children
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-white/85">
        {label}
        {required && <span className="text-orange-300"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-orange-300">
          {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const set = (k: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const props = (k: keyof Fields) => ({
    id: k,
    name: k,
    value: values[k],
    onChange: set(k),
    className: 'field',
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${k}-error` : undefined
  });

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (!ENDPOINT) {
      setStatus('not-connected');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values)
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setValues(empty);
    } catch {
      setStatus('failed');
    }
  }

  return (
    <Panel id="contact" variant="warm" label="Contact" className="mt-5 md:mt-6">
      <Container className="py-20 lg:py-28">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s Discuss Your AI Infrastructure Requirements"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8" aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Full name" required error={errors.name}>
                  <input {...props('name')} type="text" autoComplete="name" placeholder="Your full name" />
                </Field>
                <Field id="email" label="Business email" required error={errors.email}>
                  <input {...props('email')} type="email" autoComplete="email" placeholder="name@company.com" />
                </Field>
                <Field id="company" label="Company name" required error={errors.company}>
                  <input {...props('company')} type="text" autoComplete="organization" placeholder="Company" />
                </Field>
                <Field id="role" label="Job role" error={errors.role}>
                  <input {...props('role')} type="text" autoComplete="organization-title" placeholder="Your role" />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="subject" label="Subject" required error={errors.subject}>
                    <input {...props('subject')} type="text" placeholder="What would you like to discuss?" />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id="message" label="Message" required error={errors.message}>
                    <textarea {...props('message')} rows={5} placeholder="Tell us about your AI infrastructure requirements" />
                  </Field>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button type="submit" arrow disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </Button>
                <p role="status" aria-live="polite" className="text-sm">
                  {status === 'sent' && <span className="text-emerald-300">Message sent. We will be in touch.</span>}
                  {status === 'failed' && (
                    <span className="text-rose-300">The message could not be sent. Try again or call one of our offices.</span>
                  )}
                  {status === 'not-connected' && (
                    <span className="text-amber-200">
                      This form is not connected to a delivery service yet, so nothing was sent. Please call one of our offices.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </Reveal>

          <div className="space-y-5">
            {OFFICES.map((o, i) => {
              const query = encodeURIComponent(o.address);
              const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
              const mapsEmbedUrl = `https://maps.google.com/maps?q=${query}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

              return (
                <Reveal key={o.region} delay={0.08 * (i + 1)}>
                  <article className="glass overflow-hidden rounded-3xl">
                    <div className="relative h-48 w-full overflow-hidden border-b border-white/10 bg-[#140c09] sm:h-52">
                      <iframe
                        src={mapsEmbedUrl}
                        title={`${o.region} — ${o.address}`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                      <a
                        href={mapsSearchUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${o.region} in Google Maps`}
                        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0E0A08]/85 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md transition hover:border-orange-400/60 hover:bg-[#0E0A08] hover:text-orange-300"
                      >
                        <MapPin className="h-3.5 w-3.5 text-orange-400" />
                        <span>Open in Maps</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold">{o.region}</h3>
                      <p className="mt-1 text-sm font-medium text-white/85">{o.entity}</p>
                      <address className="mt-3 flex items-start gap-2 text-sm not-italic leading-relaxed text-mist">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                        <span>{o.address}</span>
                      </address>
                      <a
                        href={o.phoneHref}
                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-orange-300"
                      >
                        <Phone className="h-4 w-4 text-orange-400" aria-hidden="true" />
                        {o.phone}
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
            <p className="px-2 text-sm text-mist">
              Website:{' '}
              <a href={SITE.url} className="text-white underline-offset-4 hover:underline">
                ravique.net
              </a>
            </p>
          </div>
        </div>
      </Container>
    </Panel>
  );
}

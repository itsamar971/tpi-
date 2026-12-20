import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BRAND, OFFICES, SERVICES, type Office } from '@/data/site';
import { CONTACT_FACTS, ENQUIRY_INCLUDES, NEXT_STEPS } from '@/data/content';
import { PageHero } from '@/components/layout/PageHero';
import { TLink } from '@/components/layout/PageTransition';
import { Section, SectionHeader } from '@/components/layout/Section';
import { Arrow, Button } from '@/components/ui/Button';
import { IsoBadge } from '@/components/ui/Brand';
import { Iso } from '@/components/iso';
import { dispatchTruck } from '@/components/iso/IsoArt';
import { useToast } from '@/components/ui/Toast';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';
import { emailConfigured, sendEnquiry } from '@/lib/email';

type Fields = { name: string; company: string; email: string; phone: string; service: string; location: string; message: string };
const EMPTY: Fields = { name: '', company: '', email: '', phone: '', service: '', location: '', message: '' };

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!f.service) e.service = 'Please choose a service.';
  if (f.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

function Field({ id, label, error, required, children, className }: { id: string; label: string; error?: string; required?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[14px] font-semibold text-navy-900">
        {label}
        {required && (
          <span className="text-[#B3261E]" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-[13px] font-medium text-[#B3261E]">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const [params] = useSearchParams();
  const pre = params.get('service') ?? '';
  const [f, setF] = useState<Fields>({ ...EMPTY, service: SERVICES.some((s) => s.slug === pre) ? pre : '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sending, setSending] = useState(false);
  const toast = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const a = (k: keyof Fields) => ({
    id: `f-${k}`,
    name: k,
    value: f[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `f-${k}-err` : undefined,
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    // Honeypot: people never see this field, bots fill it. Pretend success and send nothing.
    if ((formRef.current?.elements.namedItem('website') as HTMLInputElement | null)?.value) {
      setF(EMPTY);
      return;
    }
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#f-${first}`)?.focus();
      return;
    }
    setSending(true);
    if (!emailConfigured) {
      // Demo mode until the EmailJS keys are set: nothing leaves the browser.
      window.setTimeout(() => {
        setSending(false);
        setF(EMPTY);
        dispatchTruck();
        toast({ title: 'Request received', text: `This is a demo form, so nothing was sent. In production we'd reply from vinspeq@gmail.com.` });
      }, 700);
      return;
    }
    try {
      await sendEnquiry({
        name: f.name.trim(),
        company: f.company.trim() || '-',
        email: f.email.trim(),
        phone: f.phone.trim() || '-',
        service: SERVICES.find((s) => s.slug === f.service)?.title ?? f.service,
        location: f.location.trim() || '-',
        message: f.message.trim(),
        page: window.location.href,
        sent_at: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
      });
      setF(EMPTY);
      dispatchTruck();
      toast({ title: 'Request sent', text: `Thank you. We'll reply to ${f.email.trim()} from vinspeq@gmail.com.` });
    } catch {
      // Keep what they typed so nothing is lost; give them a direct route.
      toast({ title: 'Your request was not sent', text: `Please try again in a moment, or email us at ${BRAND.email}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Request an inspection">
      <Field id="f-name" label="Name" required error={errors.name}>
        <input {...a('name')} className="field" autoComplete="name" required />
      </Field>
      <Field id="f-company" label="Company" error={errors.company}>
        <input {...a('company')} className="field" autoComplete="organization" />
      </Field>
      <Field id="f-email" label="Email" required error={errors.email}>
        <input {...a('email')} type="email" className="field" autoComplete="email" required />
      </Field>
      <Field id="f-phone" label="Phone" error={errors.phone}>
        <input {...a('phone')} type="tel" className="field" autoComplete="tel" />
      </Field>
      <Field id="f-service" label="Service" required error={errors.service}>
        <select
          {...a('service')}
          className="field appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5L6 8l3.5-3.5' fill='none' stroke='%230A1F44' stroke-width='1.6'/%3E%3C/svg%3E")` }}
          required
        >
          <option value="">Select a service…</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </Field>
      <Field id="f-location" label="Inspection location" error={errors.location}>
        <input {...a('location')} className="field" placeholder="City, country / vendor works" />
      </Field>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-website">Leave this field empty</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field id="f-message" label="Message" required error={errors.message} className="sm:col-span-2">
        <textarea {...a('message')} rows={5} className="field resize-y" placeholder="Equipment, quantity, applicable codes, expected inspection date…" required />
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-[13px] text-muted">
          <span className="text-[#B3261E]">*</span> Required fields.{!emailConfigured && ' Demo form: no data is sent.'}
          <span className="mt-1 block">
            We use these details only to answer your enquiry. See our{' '}
            <TLink to="/privacy" className="text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-ink">privacy notice</TLink>.
          </span>
        </p>
        <Button type="submit" variant="navy" size="lg" disabled={sending}>
          {sending ? 'Sending…' : 'Send request'} <Arrow className="text-gold" />
        </Button>
      </div>
    </form>
  );
}

function MapFrame({ office }: { office: Office }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-steel-300">
      {show ? (
        <iframe
          title={`Map: VINSPEQ ${office.city} office`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-[13px] font-medium text-navy-900">Loading map…</div>
      )}
    </div>
  );
}

function FormSection() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const card = ref.current!.querySelector('[data-formcard]')!;
    const aside = ref.current!.querySelectorAll('[data-aside]');
    if (reduced) return void fadeOnly([card, ...aside], ref.current!);
    gsap
      .timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
      .from(card, { opacity: 0, y: 40, duration: 0.8 })
      .from(card.querySelectorAll('.field, button[type=submit]'), { opacity: 0, y: 14, duration: 0.45, stagger: 0.04 }, 0.25)
      .from(aside, { opacity: 0, x: desktop ? 40 : 0, y: desktop ? 0 : 20, duration: 0.7, stagger: 0.1 }, 0.2);
  });
  return (
    <Section ref={ref} variant="light" aria-labelledby="form-title">
      <div className="shell grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
        <div data-formcard="" className="rounded-[20px] border border-steel-300 bg-white p-6 shadow-soft sm:p-10">
          <SectionHeader id="form-title" eyebrow="Request inspection" title="Tell us what needs inspecting" intro="Share the scope and we’ll come back with inspector availability and a quotation." />
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
        <aside className="space-y-4" aria-label="Contact details">
          <div data-aside="" className="relative overflow-hidden rounded-brand bg-navy-900 p-7 text-white">
            <div className="bp-grid" aria-hidden="true" />
            <p className="eyebrow relative">Direct contact</p>
            <dl className="relative mt-5 space-y-4 text-[15px]">
              <div>
                <dt className="text-[12px] text-white/55">Email</dt>
                <dd>
                  <a href={`mailto:${BRAND.email}`} className="font-semibold hover:text-gold">
                    {BRAND.email}
                  </a>
                </dd>
              </div>
              {BRAND.phoneHref && (
                <div>
                  <dt className="text-[13px] text-white/55">Phone</dt>
                  <dd className="font-semibold">
                    <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
          {OFFICES.map((o) => (
            <address key={o.id} data-aside="" className="rounded-brand bg-steel-100 p-6 not-italic">
              <p className="font-display text-[13px] font-semibold text-royal">{o.country}</p>
              <p className="mt-1 font-display text-lg font-semibold text-navy-900">{o.city}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </p>
            </address>
          ))}
          <div data-aside="" className="py-4">
            <Iso name="truck" className="h-auto w-full" />
          </div>
          <div data-aside="">
            <IsoBadge tone="light" />
          </div>
        </aside>
      </div>
    </Section>
  );
}

function Offices() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const cards = ref.current!.querySelectorAll('[data-oc]');
    if (reduced) return void fadeOnly(cards, ref.current!);
    gsap.fromTo(cards, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, stagger: 0.15, ease: 'power4.inOut', scrollTrigger: { trigger: cards[0], start: 'top 85%', once: true } });
  });
  return (
    <Section ref={ref} variant="light" divider="rule" aria-labelledby="offices-title">
      <div className="shell">
        <SectionHeader id="offices-title" eyebrow="Our offices" title="Find us" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {OFFICES.map((o) => (
            <article key={o.id} data-oc="" className={cn('rounded-[20px] bg-white p-5 shadow-soft')}>
              <MapFrame office={o} />
              <div className="flex flex-wrap items-end justify-between gap-3 px-2 pb-1 pt-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy-900">{o.label}</h3>
                  <p className="mt-1 text-[14px] text-muted">{o.lines.join(', ')}</p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-display text-[13px] font-semibold text-royal"
                >
                  Directions <Arrow />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** What to put in an enquiry, and what happens after it is sent. */
function NextSteps() {
  return (
    <Section variant="steel" divider="rule" aria-labelledby="next-title">
      <div className="shell grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeader id="next-title" eyebrow="Your enquiry" title="What to include" intro="The more of this we have, the more exact the quotation." />
          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {ENQUIRY_INCLUDES.map((e) => (
              <li key={e} className="flex items-start gap-4 py-4 text-[16px] text-ink">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden="true" />
                {e}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-h3 font-semibold text-navy-900 lg:mt-[52px]">What happens next</h2>
          {CONTACT_FACTS.replyTime && <p className="mt-3 text-[16px] text-muted">We reply within {CONTACT_FACTS.replyTime}.</p>}
          <ol className="mt-8 space-y-6">
            {NEXT_STEPS.map((n, i) => (
              <li key={n.title} className="flex gap-5 border-t border-ink/15 pt-5">
                <span className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-navy-900">{n.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{n.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Request an inspection"
        intro="Tell us the vendor, the location and the scope. Our coordinators in Hyderabad and Melbourne will confirm availability."
        iso="truck"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact us' }]}
      />
      <FormSection />
      <NextSteps />
      <Offices />
    </>
  );
}

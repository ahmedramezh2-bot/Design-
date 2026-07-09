'use client';

import { useState } from 'react';
import { SITE } from '@/lib/data';
import RevealText from '../ui/RevealText';
import Button from '../ui/Button';

function Field({
  label,
  name,
  type = 'text',
  textarea = false,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
}) {
  const fieldClasses =
    'peer w-full border-b border-white/15 bg-transparent pb-3 pt-4 text-bone outline-none transition-colors placeholder:text-transparent focus:border-bone';
  return (
    <label className="group relative block">
      {textarea ? (
        <textarea name={name} required rows={3} placeholder={label} className={`${fieldClasses} resize-none`} />
      ) : (
        <input name={name} type={type} required placeholder={label} className={fieldClasses} />
      )}
      {/* Label floats up on focus OR when the field has content (placeholder-shown trick) */}
      <span className="pointer-events-none absolute left-0 top-4 text-sm text-silver transition-all duration-300 ease-expo peer-focus:top-[-0.6rem] peer-focus:text-[0.68rem] peer-focus:tracking-wide2 peer-focus:text-bone peer-[:not(:placeholder-shown)]:top-[-0.6rem] peer-[:not(:placeholder-shown)]:text-[0.68rem] peer-[:not(:placeholder-shown)]:tracking-wide2">
        {label}
      </span>
      <span className="absolute bottom-0 left-0 h-px w-0 bg-bone transition-all duration-500 ease-expo group-focus-within:w-full" />
    </label>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section relative overflow-hidden">
      {/* radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(237,237,237,0.09), transparent 60%)' }}
        aria-hidden
      />
      <div className="shell relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-white/20" />
            <span className="eyebrow">Let’s Build</span>
            <span className="h-px w-10 bg-white/20" />
          </div>
          <RevealText
            as="h2"
            className="font-display text-display-md font-light text-bone"
          >
            Let’s create something remarkable.
          </RevealText>
          <p className="mx-auto mt-6 max-w-xl text-mist">
            Tell us about the brand you’re building. We reply to every serious enquiry within one
            business day.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-14 lg:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <div className="glass rounded-card p-8 md:p-10">
            {sent ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 text-2xl text-bone">
                  ✓
                </span>
                <h3 className="mt-6 font-display text-2xl font-light text-bone">Message received.</h3>
                <p className="mt-2 max-w-xs text-sm text-silver">
                  Thank you. We’ll be in touch shortly — usually much sooner than you’d expect.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-9">
                <div className="grid gap-9 sm:grid-cols-2">
                  <Field label="Your name" name="name" />
                  <Field label="Email address" name="email" type="email" />
                </div>
                <Field label="Company / brand" name="company" />
                <Field label="Tell us about the project" name="message" textarea />
                <div className="pt-2">
                  <Button cursor="Send" className="w-full sm:w-auto">
                    Send message
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Direct channels */}
          <div className="flex flex-col justify-between gap-10">
            <div className="space-y-8">
              <div>
                <span className="eyebrow">Email</span>
                <a
                  href={`mailto:${SITE.email}`}
                  data-cursor="true"
                  className="mt-2 block font-display text-2xl font-light text-bone transition-colors hover:text-pure"
                >
                  {SITE.email}
                </a>
              </div>
              <div>
                <span className="eyebrow">WhatsApp</span>
                <a
                  href={SITE.whatsappHref}
                  data-cursor="true"
                  className="mt-2 block font-display text-2xl font-light text-bone transition-colors hover:text-pure"
                >
                  {SITE.whatsapp}
                </a>
              </div>
              <div>
                <span className="eyebrow">Studio</span>
                <p className="mt-2 font-display text-2xl font-light text-bone">{SITE.location}</p>
              </div>
            </div>

            <div className="glass flex items-center justify-between rounded-soft p-6">
              <div>
                <p className="text-sm text-bone">Prefer to talk it through?</p>
                <p className="text-xs text-smoke">Book a 20-minute discovery call.</p>
              </div>
              <Button href={SITE.whatsappHref} variant="ghost" cursor="Call">
                Book
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

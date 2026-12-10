'use client';

import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { LinkedInIcon } from '@/components/ui/icons';
import { PROFILE } from '@/lib/constants';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzbnkyej';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        const msg =
          data?.errors?.map((err: { message?: string }) => err.message).join(', ') ||
          'Something went wrong. Please email directly.';
        setErrorMessage(msg);
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error. Please try again or email directly.');
      setStatus('error');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="max-w-2xl border-b border-(--border)/80 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
          Contact
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
          Let's build something reliable.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-(--text-secondary)">
          Open to Full-Stack Software Engineer roles, internships, and high-ownership engineering
          teams. Send a message directly here — I usually respond within 24 hours.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-(--accent-border) bg-(--accent-soft) px-3 py-1 font-mono text-[11px] font-medium text-(--accent)">
          <MapPin className="h-3.5 w-3.5" />
          <span>{PROFILE.location} · Open to Remote & Relocation</span>
        </div>
      </div>

      {/* 2-Column Split: Left Contact Channels | Right Direct Formspree Form */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          {/* Email Card */}
          <div
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-xl transition hover:border-(--accent-border)"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--accent-border) bg-(--accent-soft) text-(--accent)">
                <Mail className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold text-(--text-primary)">Direct Email</h2>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-0.5 block break-all font-mono text-xs text-(--accent) hover:underline"
                >
                  {PROFILE.email}
                </a>
                <p className="mt-1 text-xs text-(--text-secondary)">
                  Primary inbox for hiring & project inquiries
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-(--border)/70 pt-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-(--text-primary) px-3 py-1.5 text-xs font-medium text-(--bg) transition hover:opacity-90"
              >
                Open Mail App
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-(--border) bg-(--bg) px-3 py-1.5 font-mono text-xs text-(--text-secondary) transition hover:border-(--accent-border) hover:text-(--text-primary)"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-(--accent)" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#0A66C2]/60"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--border) bg-(--bg) text-[#0A66C2]">
                <LinkedInIcon size={17} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-(--text-primary)">LinkedIn</h2>
                <p className="font-mono text-xs text-(--text-secondary)">
                  linkedin.com/in/bppatkar
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-(--text-secondary) transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0A66C2]" />
          </a>

          {/* GitHub Card */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-(--accent-border)"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--border) bg-(--bg) text-(--text-primary)">
                <SiGithub size={17} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-(--text-primary)">GitHub</h2>
                <p className="font-mono text-xs text-(--text-secondary)">
                  github.com/Bppatkar
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-(--text-secondary) transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--accent)" />
          </a>
        </div>

        {/* Right: Direct Email Form (Formspree) */}
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="rounded-2xl border border-(--border) bg-(--surface) p-6 backdrop-blur-xl sm:p-7 lg:col-span-7"
        >
          <div className="mb-6 flex items-center justify-between border-b border-(--border)/80 pb-4">
            <div className="flex items-center gap-2.5">
              <Send className="h-4 w-4 text-(--accent)" />
              <h2 className="text-base font-semibold text-(--text-primary)">
                Send a Direct Message
              </h2>
            </div>
            <span className="font-mono text-[10px] text-(--text-secondary)">
              replies within 24h
            </span>
          </div>

          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-(--accent-border) bg-(--accent-soft) text-(--accent)">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-(--text-primary)">
                Message Delivered
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-(--text-secondary)">
                Thanks for reaching out. Your message is in my inbox — I'll get back to you
                shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 cursor-pointer rounded-xl border border-(--border) bg-(--bg) px-4 py-2 font-mono text-xs font-medium text-(--text-primary) transition hover:border-(--accent-border)"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-(--text-secondary)"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-secondary)/60 focus:border-(--accent) focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-(--text-secondary)"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-secondary)/60 focus:border-(--accent) focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mobile"
                  className="mb-1.5 block font-mono text-[11px] font-medium text-(--text-secondary)"
                >
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  placeholder="+91 ..."
                  className="w-full rounded-xl border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-secondary)/60 focus:border-(--accent) focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono text-[11px] font-medium text-(--text-secondary)"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share role details, project scope, or timeline..."
                  className="w-full resize-none rounded-xl border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-secondary)/60 focus:border-(--accent) focus:outline-none"
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-500">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--accent) px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </button>

              <p className="text-center font-mono text-[10px] text-(--text-secondary)">
                Delivered directly to {PROFILE.email} via Formspree
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
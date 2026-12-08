import { PROFILE } from '@/lib/constants';

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-semibold mb-4">Get in touch</h1>
      <p className="text-(--text-primary) leading-relaxed mb-8">
        Do you have an exciting project? Let&apos;s talk!
      </p>
      <div className="space-y-2 text-(--text-primary)">
        <p>
          You can reach me anytime at{' '}
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-(--accent) underline"
          >
            {PROFILE.email}
          </a>
        </p>
        <p>
          Or connect with me on{' '}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--accent) underline"
          >
            LinkedIn
          </a>
        </p>
        <p className="text-(--text-secondary) text-sm mt-4">
          I usually respond within a day.
        </p>
      </div>
    </div>
  );
}

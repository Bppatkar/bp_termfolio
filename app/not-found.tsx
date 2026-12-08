import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-2xl font-semibold mb-4">Page Not Found</h1>
      <p className="text-(--text-secondary) mb-8">
        Sorry, the page you are looking for doesn&apos;t exist :(
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-4 py-2 bg-(--text-primary) text-(--bg) rounded text-sm font-medium"
      >
        Back to home
      </Link>
    </div>
  );
}

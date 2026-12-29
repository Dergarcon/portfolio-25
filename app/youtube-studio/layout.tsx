import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    default: 'YouTube Studio Upload Tools',
    template: '%s — YouTube Studio Upload Tools',
  },
  description:
    'A private set of tools used by Nick Marek to upload, schedule and verify videos on his own YouTube channels via the YouTube Data API v3.',
};

export default function YouTubeStudioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link
            href="/youtube-studio"
            className="font-semibold tracking-tight hover:underline"
          >
            YouTube Studio Upload Tools
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="/youtube-studio"
              className="text-neutral-600 hover:underline dark:text-neutral-400"
            >
              Overview
            </Link>
            <Link
              href="/youtube-studio/privacy"
              className="text-neutral-600 hover:underline dark:text-neutral-400"
            >
              Privacy policy
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>

      <footer className="border-t border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-3xl px-6 py-6 text-sm text-neutral-600 dark:text-neutral-400">
          <p>
            Nick Marek —{' '}
            <a
              href="mailto:nick.roman.marek@gmail.com"
              className="underline hover:no-underline"
            >
              nick.roman.marek@gmail.com
            </a>
          </p>
          <p className="mt-1">
            <Link href="/" className="underline hover:no-underline">
              nickmarek.dev
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

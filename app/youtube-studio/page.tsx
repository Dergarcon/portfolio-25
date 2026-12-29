import Link from 'next/link';

export default function YouTubeStudioHome() {
  return (
    <article>
      <h1 className="text-3xl font-semibold tracking-tight">
        YouTube Studio Upload Tools
      </h1>
      <p className="mt-4 text-lg text-neutral-700 dark:text-neutral-300">
        A private set of command-line and web tools that upload, schedule and
        verify videos on YouTube channels owned by Nick Marek.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">What it does</h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          The tools take a finished video file, its thumbnail and its
          description, and publish it to a YouTube channel on a schedule.
          Specifically, they use the{' '}
          <a
            href="https://developers.google.com/youtube/v3"
            className="underline hover:no-underline"
          >
            YouTube Data API v3
          </a>{' '}
          to:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700 dark:text-neutral-300">
          <li>Upload video files to the owner&apos;s own YouTube channels</li>
          <li>Upload custom thumbnails</li>
          <li>Schedule videos for publication</li>
          <li>Verify upload status and the publication schedule</li>
          <li>Update metadata on the owner&apos;s own channels</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Who uses it</h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          Only its owner. The tools are not distributed, have no sign-up, and
          are not operated on behalf of anyone else. There are no user accounts
          and nothing on this site asks you to log in.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          What data it touches
        </h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          Only data belonging to the owner&apos;s own YouTube channels. No data
          from other YouTube users, channels or videos is accessed, collected or
          processed, and nothing is shared with any third party. The full
          detail, including what is stored locally and how to revoke access, is
          in the privacy policy.
        </p>
        <p className="mt-4">
          <Link
            href="/youtube-studio/privacy"
            className="font-medium underline hover:no-underline"
          >
            Read the privacy policy
          </Link>
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          Nick Marek —{' '}
          <a
            href="mailto:nick.roman.marek@gmail.com"
            className="underline hover:no-underline"
          >
            nick.roman.marek@gmail.com
          </a>
        </p>
      </section>
    </article>
  );
}

// CANONICAL SOURCE OF THIS TEXT: cmd/studio/privacy.go in Dergarcon/contentGenerator
// (the constant privacyPolicyHTML). This page is a verbatim public mirror of it.
//
// If the policy text changes, change it THERE FIRST and then mirror it here. This
// page is the copy Google and the public actually read, so a drift between the two
// is a drift between the published policy and the stated one.
//
// A third copy exists at docs/YOUTUBE_API_PRIVACY_POLICY.md in that same repo and is
// marked a draft. It is not authoritative.

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How the video upload tools operated by Nick Marek handle data in connection with YouTube API Services.',
};

export default function YouTubeStudioPrivacy() {
  return (
    <article>
      <h1 className="border-b border-neutral-200 pb-3 text-3xl font-semibold tracking-tight dark:border-neutral-800">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
        Last updated: May 30, 2026
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          This privacy policy describes how the video upload tools operated by
          Nick Marek (&quot;the Tools&quot;) handle data in connection with
          YouTube API Services. The Tools manage two YouTube channels:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700 dark:text-neutral-300">
          <li>
            <strong>Built From Nothing</strong> — English-language educational
            documentaries
          </li>
          <li>
            <strong>Licht der Erkenntnis</strong> — German-language educational
            documentaries
          </li>
        </ul>
        <p className="mt-4 text-neutral-700 dark:text-neutral-300">
          The Tools are private command-line and web applications used solely by
          their owner. They are not distributed to or used by any third parties.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          YouTube API Services Usage
        </h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          The Tools use the{' '}
          <a
            href="https://developers.google.com/youtube/v3"
            className="underline hover:no-underline"
          >
            YouTube Data API v3
          </a>{' '}
          to:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700 dark:text-neutral-300">
          <li>Upload video files to the owner&apos;s YouTube channels</li>
          <li>Upload custom thumbnails</li>
          <li>Schedule videos for publication</li>
          <li>Verify upload status</li>
          <li>Check the publication schedule</li>
          <li>Update channel metadata</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          Data Collection and Storage
        </h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          <strong>Data accessed:</strong> The Tools only access data from the
          owner&apos;s own YouTube channels. No data from other YouTube users,
          channels, or videos is accessed, collected, or processed.
        </p>
        <p className="mt-4 text-neutral-700 dark:text-neutral-300">
          <strong>Data stored locally:</strong> After each upload, the Tools
          save the YouTube video ID, video URL, title, upload timestamp, and
          privacy status to a local JSON file for tracking purposes.
        </p>
        <p className="mt-4 text-neutral-700 dark:text-neutral-300">
          <strong>No data is transmitted to third parties.</strong> The Tools
          communicate only with YouTube API Services and store data only on the
          owner&apos;s local machine.
        </p>
        <p className="mt-4 text-neutral-700 dark:text-neutral-300">
          <strong>No cookies, analytics, or tracking.</strong> The Tools do not
          use cookies, analytics, or any form of user tracking beyond the
          owner&apos;s own YouTube channel data.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Data Retention</h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          Upload tracking data (video IDs and URLs) is retained on the
          owner&apos;s local machine indefinitely. OAuth tokens are stored
          locally and refreshed as needed.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Data Sharing</h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          No data collected through YouTube API Services is shared with any
          third party.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          Google API Services User Data Policy
        </h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          The Tools&apos; use and transfer of information received from Google
          APIs adheres to the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className="underline hover:no-underline"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          Revoking Access
        </h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          Access to YouTube API Services can be revoked at any time through{' '}
          <a
            href="https://myaccount.google.com/permissions"
            className="underline hover:no-underline"
          >
            Google Account Permissions
          </a>
          .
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

# Video editor portfolio

A minimal, responsive portfolio built with Next.js, React, and TypeScript. Ready to import into Vercel with no API keys or environment variables.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Add your name, videos, and descriptions

Everything you need to edit is in **`src/content/portfolio.ts`**:

- `portfolio.name`: your name in the header, footer, and browser title.
- `portfolio.about`: your home page biography.
- `portfolio.role`: your role above the home page heading.
- `portfolio.email`: optional contact email; leave blank to hide the link.
- `categories`: the YouTube, Esports, and Motion graphics collections.

Add a video object to the relevant collection's `videos` array:

```ts
{
  url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
  description: "A short description of this edit and my role in the project.",
}
```

Copy an object to add another project. Delete an object to remove it. The order in the file is the display order. Standard YouTube links, youtu.be links, Shorts, live links, embed links, and bare video IDs are supported.

Collections start with empty `videos: []` arrays. Only your configured videos are displayed. Empty collections show no cards or extra messages.

## How the video galleries work

- Titles are fetched server-side through YouTube oEmbed, with a one-hour cache. Thumbnails load from YouTube automatically.
- Descriptions appear on hover or keyboard focus. They remain visible on touch screens and small layouts.
- Clicking a real video opens an accessible dialog with YouTube's privacy-enhanced player. Nothing autoplays. Close with Escape, the close button, or a click outside the dialog.
- Videos with blank or invalid URLs, unavailable metadata, or missing YouTube titles are omitted. Cards are also hidden if their thumbnail fails to load. Metadata is checked again during the next page revalidation.
- Changing content means editing the file and redeploying; there is no public admin dashboard or database.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab, or Bitbucket repository, including `package-lock.json`.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected **Next.js** preset and default settings. The build command is `npm run build`; no output-directory override or environment variables are needed.
4. Click **Deploy**. Future pushes to the connected production branch update the site.

Alternatively, from this directory, run `npx vercel` and follow its prompts. Use `npx vercel --prod` for a production deployment after linking the project.

Official deployment reference: [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Verify

```sh
npm run test
npm run typecheck
npm run build
npm start
```

Tests cover YouTube URL formats, metadata fetching, custom descriptions, invalid links, and graceful network failures. They use synthetic IDs and mocked responses, without accessing external videos.

## Structure

```text
src/content/portfolio.ts         Your profile and video collections
src/app/page.tsx                 About home page
src/app/[category]/page.tsx      The three gallery pages
src/app/globals.css              Responsive styles
src/components/video-gallery.tsx Video cards and player dialog
src/lib/youtube.ts               Automatic title lookup
tests/youtube.test.ts            Metadata and URL tests
```

Fonts are self-hosted through npm packages. The site uses no third-party font request, analytics, or autoplaying media. YouTube is contacted for configured video metadata, thumbnails, and a player only when opened.

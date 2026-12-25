# Hong Khai Nguyen — personal site

Next.js (App Router), no UI libraries. Two pages:

- `/` — name, short bio, links, work, projects and the newest journal months, in one column.
  The portrait is drawn as small squares.
- `/journal` — one sentence for every month, with a photo if there is one.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm test         # date labels and journal grouping
```

## Edit things

| What | Where |
| --- | --- |
| Bio, work and projects timeline, links | `src/data/site.ts` (bio sentence is in `src/app/page.tsx`) |
| Journal | `src/data/journal.ts`, photos in `public/photos/` |
| Colours (light and dark) | top of `src/app/globals.css` |
| Resume | `public/hong-khai-nguyen-resume.pdf` |
| Portrait | `public/portrait-cutout.png` (a PNG with a transparent background) |

### Adding a month to the journal

Add a line to `entries` in `src/data/journal.ts`:

```ts
{ month: "2027-01", note: "What happened, or what you learned." },
```

For a photo, save a JPG (about 2000px on the long side) as `public/photos/2027-01.jpg` and add
`photo: { src: "/photos/2027-01.jpg", alt: "What the photo shows", place: "San Jose" }` to that line.
Gaps are fine: a month without an entry is a small dot in its year's row of twelve.

### Adding to Work or Projects

Add an entry in `src/data/site.ts`, newest first. `when` is `{ from: "2026-09" }` for something still
going on, `{ from: "2025-01", to: "2025-05" }` for something finished, or `"live"` for a project
people use today. `note` is one line about what you did, and `stack` lists a project's tools.
A project's `reason` (why you built it) is a list of short paragraphs, shown in a card behind its
"Why I built it" button.

### Drafts

`draft: true` on a work or journal entry shows it with `npm run dev` but not on the live site. The
text is still readable by anyone who can see this repo on GitHub.

## Deploy

Push to GitHub, import the repo on [Vercel](https://vercel.com/new), then add your domain under
Project → Settings → Domains. Social previews pick up the production domain automatically.

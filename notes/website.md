# Website: current state

Last updated 2026-12-01. Live at https://ai4forest-summer-school-2027.github.io/ (first full deploy: commit `fc027c8`, 2026-12-01). Decisions and their reasons are in [decisions.md](decisions.md).

## Pages

| Page | URL | What's on it |
|---|---|---|
| Home | `/` | Photo banner with "Apply now" (links to `/apply/`, not the form); facts strip (When / Where / Apply by 17 January 2027, 23:59 CET); About; six topics; speaker preview; "Join us in Paris" box |
| Program | `/program/` | "The detailed schedule will be published soon." Timetable Mon 10 – Fri 14 May with one "temp blocker" 09:00–17:00 per day; topics |
| Speakers | `/speakers/` | Philippe Ciais, Fabian Gieseke (with photos), two "To be announced" cards |
| Apply | `/apply/` | Deadline, button to the application form, who can apply, fee, after you apply |
| Practical info | `/practical/` | Venue (TBA), getting there, hotels (TBA), FAQ, contact (TBA) |
| Legal notice & privacy | `/legal/` | Impressum (University of Münster + Fabian Gieseke) and a draft privacy notice; linked from the footer only |
| 404 | `/404.html` | "Page not found" with links to all pages |

Links shared on social media/chat show `public/og-image.jpg` (banner photo + title + dates + deadline).

## Placeholders still live

- **Application form link:** `applicationFormUrl` in `src/data/site.ts` is `https://www.google.com`. Jan chose to deploy with it anyway.
- **Contact email:** `contactEmail` in `src/data/site.ts` is `null`, so the footer and Practical info say "coming soon".
- **Schedule:** "temp blocker" blocks in `src/data/schedule.ts`.
- **Venue and hotels:** "to be announced" text in `src/pages/practical.astro`.
- **Banner photo credit:** `heroPhoto` in `src/data/site.ts` is empty, so no credit line shows on the banner (only "Header photo from Unsplash" in the footer). The photographer is unknown: the photo was downloaded by its image id `photo-1542273917363-3b1817f69a2d` and web searches didn't find the author. Once filled in, the banner shows "Picture from {author} on Unsplash" linked to the photo page, and the footer line can go.

## To do before the site is "finished"

- Real Google Form link and contact email.
- Data protection office (datenschutz@uni-muenster.de) to check the privacy text on `/legal/` (legal basis, how long application data is kept).
- Fabian Gieseke to agree to being named on `/legal/` with phone and email.
- Speaker photos: permission from both speakers, ideally larger/current photos (see [speakers.md](speakers.md)). Affiliations to confirm.
- Text Claude wrote that Jan hasn't reviewed yet: About text, topic descriptions, "Getting there", hotels note, Speakers page subtitle, footer line "A joint teaching activity of AI4Forest…".
- If the title, dates or deadline change: regenerate `public/og-image.jpg` (see CLAUDE.md).

## Ideas not done yet (proposal)

- **After the deadline:** switch the Apply button to "Applications closed" (manually, or by date at build time).
- **Hotels:** list recommendations with distance/transport to the venue and price range once the venue is known.
- **Organizers / partners:** logos of the institutions involved (UCPH, Münster, …)?

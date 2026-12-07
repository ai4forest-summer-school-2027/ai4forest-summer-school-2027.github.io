# Website: current state

Last updated 2026-12-07. Live at https://ai4forest-summer-school-2027.github.io/ (first full deploy: commit `fc027c8`, 2026-12-01). Decisions and their reasons are in [decisions.md](decisions.md).

## Pages

| Page | URL | What's on it |
|---|---|---|
| Home | `/` | Photo banner with "Apply now" (links to `/apply/`, not the form); facts strip (When / Where / Apply by 17 January 2027, 23:59 CET); About; six topics; speaker preview; partner institutions (logos of ENS, LSCE, TUM, Münster, ZIB, each linked); "Join us in Paris" box. "AI4Forest" in the About text and the footer links to ai4forest.eu |
| Program | `/program/` | Heading "Tentative schedule", then "This schedule is tentative: times, sessions and speakers may still change." Full-width timetable Mon 10 – Fri 14 May (09:00–17:30, breaks shown lighter, social blocks dark, "Theme: …" under Tuesday, Wednesday and Thursday) with an "Evening" row below; topics |
| Speakers | `/speakers/` | No names yet: "The list of invited speakers will be announced soon." and four "To be announced" cards (same on the home page preview) |
| Apply | `/apply/` | Deadline, button to the application form, who can apply (incl. "every participant brings a poster", which can be simple: a draft or an old poster is fine, the point is getting to know each other's work), fee, after you apply |
| Practical info | `/practical/` | Venue (TBA), getting there, hotels (TBA), FAQ, contact (TBA) |
| Legal notice & privacy | `/legal/` | Impressum (University of Münster + Fabian Gieseke) and a draft privacy notice; linked from the footer only |
| 404 | `/404.html` | "Page not found" with links to all pages |

Links shared on social media/chat show `public/og-image.jpg` (banner photo + title + dates + deadline).

## Placeholders still live

- **Contact email:** `contactEmail` in `src/data/site.ts` is `null`, so the footer and Practical info say "coming soon".
- **Schedule:** the week structure is real (see [program.md](program.md)), but the exact times are a proposal and all talks say "To be announced" (no speaker named, since 2026-12-02). The page marks it as tentative.
- **Venue and hotels:** "to be announced" text in `src/pages/practical.astro`.
- **Banner photo credit:** `heroPhoto` in `src/data/site.ts` is empty, so no credit line shows on the banner (only "Header photo from Unsplash" in the footer). The photographer is unknown: the photo was downloaded by its image id `photo-1542273917363-3b1817f69a2d` and web searches didn't find the author. Once filled in, the banner shows "Picture from {author} on Unsplash" linked to the photo page, and the footer line can go.

## To do before the site is "finished"

- Contact email.
- Data protection office (datenschutz@uni-muenster.de) to check the privacy text on `/legal/` (legal basis, how long application data is kept).
- Fabian Gieseke to agree to being named on `/legal/` with phone and email.
- Speakers: put Ciais and Gieseke back once they are announced (photos are still in `src/assets/speakers/`). Speaker photos: permission from both speakers, ideally larger/current photos (see [speakers.md](speakers.md)). Affiliations to confirm.
- Text Claude wrote that Jan hasn't reviewed yet: About text, topic descriptions, "Getting there", hotels note, Speakers page subtitle, footer line "A joint teaching activity of AI4Forest…".
- Permission to use the partner logos (copied from ai4forest.eu); check with each institute's logo rules if needed.
- If the title, dates or deadline change: regenerate `public/og-image.jpg` (see CLAUDE.md).

## Ideas not done yet (proposal)

- **After the deadline:** switch the Apply button to "Applications closed" (manually, or by date at build time).
- **Hotels:** list recommendations with distance/transport to the venue and price range once the venue is known.
- **Funders:** logos of ANR, BMFTR, DLR, VDI/VDE-IT (as on ai4forest.eu)?

# Decision log

## 2026-11-25

- **Hosting:** GitHub Pages at https://ai4forest-summer-school-2027.github.io/, deployed by Astro's official workflow (`.github/workflows/deploy.yml`) on every push to `main`. The Pages source is set to "GitHub Actions". The first deploy worked.
- **No `base` path in the Astro config,** because the repo is named `<org>.github.io`.
- **Stack:** Astro + Tailwind (from the starter), npm.
- **Planning first:** no website pages yet. We are collecting notes and brainstorming in `notes/` first.
- **Application:** a large "Apply" button that links to the Google Form, with no embed. Embedded forms work poorly on phones.
- **Deadline:** 17 January 2027, 23:59 Paris time (CET).
- **Accommodation and travel:** participants book their own hotel and train or plane. The fee covers the rooms and lunch; other meals are still to be decided. The site will list hotel recommendations.
- **Content focus:** everything is about trees and forests, following the AI4Forest proposal (see project.md). The summer school is the proposal's "joint teaching activity" for the French–German collaboration.

## 2026-12-01

- **Pages:** five separate pages instead of one long page: Home, Program, Speakers, Apply, Practical info. The Apply button on the home page links to the Apply page; only the Apply page links to the Google Form.
- **Design:** "A1 · Real forest photo", a recoloured take on MLSS 2027 Okinawa. A full-width misty forest photo (Unsplash) under a flat dark-green tint, Space Grotesk headings, IBM Plex Sans body text, square corners, and sections divided by a thick rule (no rounded cards, gradients or dot patterns). Jan explicitly did not want it to look like a generic AI-made website.
- **Fonts** are self-hosted through Astro's fonts API, so visitors never contact Google.
- **Placeholders for now:** the Google Form link is https://www.google.com; the schedule is one "temp blocker" from 09:00 to 17:00 on each day, Mon 10 to Fri 14 May; speakers show "To be announced" cards.
- **Fonts (replaces Space Grotesk + IBM Plex Sans above):** Archivo Expanded for headings, menu and buttons; Manrope for body text. Archivo is a local variable font file (`src/assets/fonts/`, weight and width axes); Manrope comes through Fontsource. Both are served from the site itself. Rejected: Instrument Serif with italics (looked like a "Claude website"), Fraunces, Bricolage Grotesque, Schibsted Grotesk, Zilla Slab.
- **Apply page content (from Jan):** who can apply (PhD students and postdocs in forests and remote sensing; basic coding, basic forest knowledge, motivation, fluent English), fee roughly €300–400 covering participation, coffee breaks, lunch and social activities (no profit), and an answer to all applicants by 29 January 2027.
- **Legal notice & privacy page** (`/legal/`, linked in the footer): the University of Münster as the institution (details from its Impressum), Prof. Dr. Fabian Gieseke as responsible for the content (§ 18 (2) MStV). The privacy part is a draft that the Münster data protection office still needs to check (legal basis, how long application data is kept).
- **Home page facts strip:** only When / Where / Apply by ("17 January 2027, 23:59 CET"). No "Monday to Friday", no "Venue to be announced", no fee block.
- **Wording:** no bold in the About text. The Program page says only "The detailed schedule will be published soon." (no time-zone sentence).
- **Speakers:** Philippe Ciais and Fabian Gieseke added, with photos downloaded from their institutional pages (sources in speakers.md). Permission still to ask.
- **Share preview image and 404 page** added. The share image is a static render of the banner (`public/og-image.jpg`, made from `scripts/og-image.html`).
- **Deployed** on 2026-12-01 (commit `fc027c8`), with the application form link (google.com) and the contact email still as placeholders. Jan chose this explicitly.
- Note: the 2026-11-25 entry "the fee covers the rooms and lunch" is superseded by the Apply page content above.
- **Schedule (from Jan):** Monday arrival, welcome coffee and one-slide introductions; Tuesday opening talk by Philippe Ciais, invited talk, afternoon on large-scale forest mapping, poster session in the evening; Wednesday talk by Fabian Gieseke, invited talk, afternoon on deep learning and foundation models, restaurant dinner; Thursday morning on high-resolution / single-tree mapping, afternoon trip to Mistral, evening at Mistral or in the city; Friday invited talk and panel on the future of the field, then departure. Exact times are a proposal (see program.md). The Program page now says "A preliminary schedule: times, invited speakers and details may still change." and the timetable uses the full page width with evening events in a row below.
- **Mistral not named on the site** until the visit is confirmed: Thursday afternoon shows "Social event", the evening "Explore the city, or drinks at a bar".
- **Theme days highlighted:** Tue large-scale forest mapping, Wed deep learning and foundation models, Thu high-resolution remote sensing. Each theme is named under the day in the timetable, and its block is one bright-green block (`kind: 'theme'`) with the coffee break drawn inside it.
- **Whole theme days:** Tuesday and Wednesday belong entirely to their theme, so all their talks are drawn in the theme green (Thursday: the morning). "Opening talk" removed from Philippe's slot.
- **Theme colours dropped again:** all talks and blocks use the same mint as the other blocks. The theme only shows as "Theme: …" under the day name (Tue, Wed, Thu).
- **Application form (2026-12-01):** very minimal. Name, email, institution (no country), research topic in 2–3 sentences, "Why do you want to attend?", checkbox to bring a poster, checkbox to pay the fee. Every participant must bring a poster to the Tuesday poster session.
- **Application form link:** https://forms.gle/mhH25w1giBDNwyV17 (real Google Form, replaces the google.com placeholder).
- **Poster on the Apply page:** "Who can apply" now says every participant brings a poster and presents it on Tuesday evening.

## 2026-12-02

- **No speaker names on the site for now (from Jan):** Philippe Ciais and Fabian Gieseke removed from the Speakers page, the home page preview and the timetable. All talks say "To be announced"; Tuesday's first talk is "Opening talk", Wednesday's "Invited talk". Their photos stay in `src/assets/speakers/` for later.
- **Schedule marked as tentative:** the Program page heading is "Tentative schedule", with "This schedule is tentative: times, sessions and speakers may still change."
- **Friday:** the panel note is now just "The future of the field" (no "Then departure").
- **Posters can be simple (from Jan):** the Apply page now says "It can be simple: a draft or a poster you have shown before is fine. The point is that everyone gets to know what the others are working on." The Tuesday poster session in the timetable has the note "Everyone shows a simple poster of their work".

## 2026-12-07

- **AI4Forest linked (from Jan):** "AI4Forest" in the About text and the footer line links to https://ai4forest.eu/ (`site.projectUrl`). The banner title and the menu name stay unlinked.
- **Partner logos (from Jan):** new "Partner institutions" section on the home page, after Speakers, with the five research institutes from ai4forest.eu: ENS, LSCE, TUM, University of Münster, ZIB. Logos copied from ai4forest.eu into `src/assets/partners/` (the Münster one trimmed of white space), each linking to the institute's website. List in `partners` in `src/data/site.ts`. The funders shown on ai4forest.eu (ANR, BMFTR, DLR, VDI/VDE-IT) are not included.

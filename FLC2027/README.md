# FLC 2027 · Filtrona Leadership Conference app

Mobile web app for the Filtrona Leadership Conference 2027, *100 Years of Innovation. One Future to Build.*, Surabaya, Indonesia, 25–28 January 2027.
Static HTML/CSS/JS: no build step, no frameworks, no server. Hosts on GitHub Pages.

## Publish on GitHub Pages

Each conference has its own folder named after its year: this one is `FLC2027`, next year's will be `FLC2028`. The folder name is the address, so never rename it once the link is shared; update the files inside it instead. Past years stay online at their own links.

1. In the repository `Macchiato-Fiona/Filtrona`, branch `webapps`, the app lives in `FLC2027/`.
2. The app is live at `https://macchiato-fiona.github.io/Filtrona/FLC2027/` (or `https://<your-domain>/FLC2027/`). The address is case-sensitive.
3. On a phone, "Add to Home Screen" installs it like an app, with offline access.

Optional: an `index.html` at the root of the branch sends anyone who opens `https://<your-domain>/` to the current year's folder. Change the year in it when the next conference goes live.

### Custom domain

A custom domain covers the whole site, so adding next year's folder needs no DNS change. Set the domain in **Settings → Pages → Custom domain**, add the DNS record GitHub shows you, and tick **Enforce HTTPS** once it is available. Keep the domain itself renewed with your registrar.

### Starting next year's app

1. Copy this folder to `FLC2028`.
2. In `data/content.js` set `event.id` to `"2028"` and replace the content. In `sw.js` set `PREFIX` to `'flc2028-'`. These keep each year's saved data and offline copy on phones separate.
3. Clear `data/live.json` (no notices, no agenda edits) and the attendee list, and point the root `index.html` at the new folder.

## Preview on a laptop

`preview.html` shows the app inside a phone frame, with controls to switch device (iPhone 17 Pro Max, iPhone 16 Pro Max, iPhone 7 Plus, Galaxy A35, Galaxy A34, and Pixel 8 as a spare Android check), jump to any screen, sign in as a sample attendee, a guest or the admin, and set the preview clock (countdown, Day 1 CEO opening, the site visit, the gala, after the event).

- **On the live site:** open `https://macchiato-fiona.github.io/Filtrona/FLC2027/preview.html` (or `/preview.html` under your domain).
- **While editing files on your laptop:** the page must be served, not double-clicked. Either:
  - VS Code: install the **Live Server** extension, right-click `preview.html` → **Open with Live Server**; or
  - Terminal in this folder: `python -m http.server 8000`, then open `http://localhost:8000/preview.html`.

  With "Refresh automatically when I save a file" ticked, the phone reloads a second after you save `data/content.js`, `css/app.css` or any other app file.

The preview page isn't linked from the app and isn't cached for offline use.

## Getting in (no accounts)

Attendees type their name (“First name Last name”) and tap **Continue**. There are no passwords. The name is used to greet them (“Welcome, Manfei”) and to keep their **My agenda** on their phone. **Continue as guest** skips the name.

The only account is the admin. Typing `ADMIN` as the name makes a password field appear; the password is `FILTRONA.` (the final dot is optional). Change it in `config/users.js`:

```js
{ name: "ADMIN", password: "FILTRONA.", greeting: "Admin", initials: "A", role: "admin" }
```

The site is static, so this file is public. The admin password only hides the Admin screen from casual users; what actually protects publishing is the GitHub token (see below), which lives only on the admin's phone.

## Admin page (no coding needed)

Sign in as **Admin**. The Admin page has four tabs.

- **Notices** — write a message, choose Update / Important / Urgent, choose how long it shows, optionally link a session, then tap **Send to everyone**. It appears as a banner at the top of every screen on every open phone.
- **Agenda** — tap a session to change time, length, room, title or presenters, or mark it cancelled; or add a new session. Changes stay as a draft until you tap **Publish**. Attendees see an "Updated · was 10:10" tag on changed sessions.
- **Attendees** — copy the columns *Name, Job title, Company, Region* from Excel and paste them in. Preview, then **Replace list** or **Add to list**. You can also remove people from the current list.
- **Setup** — connect GitHub once (below), plus copy/download backups of the data files.

### Connect GitHub once (5 minutes)

1. On github.com: profile picture → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Name it "FLC admin" and set it to expire after the conference.
3. **Repository access → Only select repositories** → choose this app's repository.
4. **Repository permissions → Contents → Read and write**.
5. Generate, copy, and paste it into **Admin → Setup → Access token**, then tap **Save and test**.

The token is stored only on that phone. Don't put it in any file. If the phone is lost, delete the token on GitHub.

Without a token, admin changes stay on that phone only, which is useful for rehearsing.

### How fast updates arrive

- Publishing writes `data/live.json` or `data/attendees.json` in the repository. GitHub Pages updates in about a minute.
- Open phones check every 60 seconds (`pollSeconds` in `config/users.js`), so most people see a notice within about 2 minutes.
- Notices show at the top of the app for anyone who has it open. The app sends no phone alerts, so keep urgent messages on your usual chat group as well.

## Edit content

All conference content lives in `data/content.js`: event details, CEO welcome, Surabaya information and weather, the hotel, evening venues, the four-day agenda, speakers and emergency numbers. Agenda times are Surabaya time (WIB, UTC+7), 24-hour `"HH:MM"`, with durations in minutes. A session can carry `desc` (what it is for), `format`, and `tbc: true` (shows a "To be confirmed" tag).

- **Speaker photos:** the PMI speaker shows initials until a photo is added in `assets/img/` and set as their `photo`.
- **Images:** photos are `assets/img/ph-*.jpg` (from the booklet); the centenary logo is `assets/img/logo-100*.webp` and the app icons are in `assets/icons/`. To swap a photo, replace the file or change its path in `content.js`.

## Rehearse the live view

The home screen shows a countdown before the event, **Happening now / Next** during it, and a thank-you after. To preview the live state, set in `config/users.js`:

```js
previewNow: "2027-01-26T09:20:00+07:00"
```

Set it back to `null` before going live.

## After editing files by hand

Open `sw.js` and bump the number in `VERSION` (e.g. `PREFIX + 'v4'`) so phones that already opened the app fetch the new files. Changes made from the Admin page don't need this.

## Maps and connectivity

- Map buttons open Apple Maps and Google Maps.
- Fonts are self-hosted, so the app looks the same offline. Ask attendees to open the link once before travelling; the app is then cached for offline use. Notices need a connection to arrive.

## Content notes (welcome booklet rev. 14 December)

- Content follows the welcome booklet (rev. 14 Dec 2026): CEO welcome, Indonesia and the cigarette market, Explore Surabaya, both hotels, the off-site dinner, the Puratherm factory visit, external speakers, agenda, dress code and useful numbers. Photos come from the booklet.
- The attendee list comes from the LC 2027 internal name list (16 Dec). "Tamiur Baig" is shown as Taimur Baig and "Philipp Nicola Alexander Edwin" as Philip Hertz, as in the booklet. A `greet` value sets the name used in "Welcome, …" where the family name comes first. Pasting a new list in Admin replaces the file, so add `greet` values again afterwards if needed.
- Where the booklet repeats the agenda draft's slips, the app uses the corrected version: the second coach boarding on Day 2 runs 16:15–16:30, and Day 3 is Thursday 28 January.
- Still to be confirmed: the PMI speaker's name, Philip Hertz's biography, which Jennifer presents, Irene's surname, meeting room names at The Westin, and the gala venue and theme.

## Structure

```
index.html              app shell
css/app.css             design system and all styles
js/app.js               screens, routing, sign-in, notices, live status
js/admin.js             Admin page (notices, agenda edits, attendees, GitHub publishing)
data/content.js         conference content (agenda, venues, city, speakers)
data/live.json          notices and agenda edits (written by Admin)
data/attendees.json     attendee list (written by Admin)
config/users.js         accounts and settings
assets/img/             conference banner, illustrations, watermarks, speaker photos, Filtrona logo
assets/fonts/           Barlow and Barlow Condensed (self-hosted)
assets/icons/           home-screen icons
manifest.webmanifest    install metadata
sw.js                   offline cache
```

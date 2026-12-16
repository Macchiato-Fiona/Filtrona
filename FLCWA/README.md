# FLC 2027 · Filtrona Leadership Conference app

Mobile web app for the Filtrona Leadership Conference 2027, *100 Years of Innovation. One Future to Build.*, Surabaya, Indonesia, 26–28 January 2027 (arrivals Monday 25 January).
Static HTML/CSS/JS: no build step, no frameworks, no server. Hosts on GitHub Pages.

## Publish on GitHub Pages (stable address)

The app folder is called `FLCWA`, with no date or version in the name, so its address never changes between updates. Always update the files **inside** this folder; don't rename it or upload a second copy next to it.

1. In the repository `Macchiato-Fiona/Filtrona`, branch `webapps`, upload **everything in this folder** into `FLCWA/`, keeping the folder structure.
2. The app is live at `https://macchiato-fiona.github.io/Filtrona/FLCWA/`. Put that link (or your custom-domain link, below) in the QR code.
3. On a phone, "Add to Home Screen" installs it like an app, with offline access.

### Custom domain

GitHub Pages attaches a custom domain to the whole site (the branch), not to one folder:

- Domain on the site, app stays in its folder: the address becomes `https://<your-domain>/FLCWA/`.
- If the app should open at `https://<your-domain>/` itself, put the contents of this folder at the root of the branch instead of in `FLCWA/`. Admin publishing detects the folder automatically either way.

Set the domain in **Settings → Pages → Custom domain**, add the DNS record GitHub shows you, and tick **Enforce HTTPS** once it is available. If you use OneSignal, change its Site URL to the new domain too.

## Preview on a laptop

`preview.html` shows the app inside a phone frame, with controls to switch device (iPhone 17 Pro Max, iPhone 16 Pro Max, iPhone 7 Plus, Galaxy A35, Galaxy A34, and Pixel 8 as a spare Android check), jump to any screen, sign in as a sample attendee, a guest or the admin, and set the preview clock (countdown, Day 1 CEO opening, the site visit, the gala, after the event).

- **On the live site:** open `https://macchiato-fiona.github.io/Filtrona/FLCWA/preview.html` (or `/preview.html` under your domain).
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

- **Notices** — write a message, choose Update / Important / Urgent, choose how long it shows, optionally link a session, then tap **Send to everyone**. It appears as a banner at the top of every screen on every open phone, and as a phone alert for people who tapped "Alert me".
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
- Phone alerts work while the app is open or in the background. Nothing can reach a phone where the app is fully closed, so keep urgent messages on your usual chat group as well.

## Lock-screen alerts (OneSignal, optional)

Without OneSignal, phone alerts only appear while the app is open. With it, a push you send from the OneSignal dashboard reaches the lock screen even when the app is closed.

1. Create a free account at onesignal.com and a new app (platform: **Web**, integration: **Custom Code**).
2. Site Name `FLC 2027`; Site URL `https://macchiato-fiona.github.io` (the origin only, no folder); Auto Resubscribe on; Default Icon: upload `assets/icons/icon-512.png`.
3. Copy the **App ID** (Settings → Keys & IDs) into `config/users.js`: `onesignal: { appId: "…" }`, and upload that file.
4. Keep the file `push/onesignal/OneSignalSDKWorker.js` in the app folder. It must stay at that address.
5. Attendees turn on **Phone alerts** in the app (bell icon or avatar menu). iPhone users must first add the app to the Home Screen (Safari → Share → Add to Home Screen) and open it from there (iOS 16.4 or later).
6. To send: OneSignal dashboard → **Messages → New Push** → audience **Subscribed Users** → write the message → Send. Also post it from Admin → Notices so it shows in the app's banner.

Ask attendees to turn alerts on before they travel. Leave `appId` empty to switch OneSignal off.

## Edit content

All conference content lives in `data/content.js`: event details, CEO welcome, Surabaya information and weather, the hotel, evening venues, the four-day agenda, speakers and emergency numbers. Agenda times are Surabaya time (WIB, UTC+7), 24-hour `"HH:MM"`, with durations in minutes. A session can carry `desc` (what it is for), `format`, and `tbc: true` (shows a "To be confirmed" tag).

- **CEO welcome:** `welcome.paragraphs` is empty, so the app shows "Robert Pye's welcome message is coming soon" with his sessions. Paste the 2027 letter in as paragraphs (and a short `pullquote`) when it's ready.
- **Speaker photos:** Philip Hertz and Ivan show initials until you add `assets/img/sp-philip.jpg` / `sp-ivan.jpg` and set their `photo`.
- **Images:** the conference banner is `assets/img/lc-banner.jpg`. City and venue pictures are drawn illustrations (`scene-*.svg`); to use real photos, add the files and change the `image` / `cover` paths in `content.js`.

## Rehearse the live view

The home screen shows a countdown before the event, **Happening now / Next** during it, and a thank-you after. To preview the live state, set in `config/users.js`:

```js
previewNow: "2027-01-26T09:20:00+07:00"
```

Set it back to `null` before going live.

## After editing files by hand

Open `sw.js` and bump `VERSION` (e.g. `flc-sby-2027-v2`) so phones that already opened the app fetch the new files. Changes made from the Admin page don't need this.

## Maps and connectivity

- Map buttons open Apple Maps and Google Maps.
- Fonts are self-hosted, so the app looks the same offline. Ask attendees to open the link once before travelling; the app is then cached for offline use. Notices need a connection to arrive.

## Content notes (agenda draft of 29 October)

- The agenda draft labels the AMERS/EMEA session and its Q&A (11:40, 12:10) as "Day 2" and "Day 3"; by time and order they are Day 1, and the app shows them on Day 1.
- Internal planning notes in the draft (back-up plan for the Puratherm line, the possible surprise items at the gala, speaker framing notes) are left out of the app.
- Owners marked [TBC] are shown with a "To be confirmed" tag. Meeting room names inside The Westin, the Puratherm address, the gala venue and the optional Day 3 afternoon / Day 4 add-on are still to be confirmed.
- The starter attendee list holds the presenters named in the draft (mostly first names). Replace it from Admin → Attendees.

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

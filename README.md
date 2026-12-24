# Minimal LinkedIn

<p align="center">
  <img width="80px" alt="Minimal LinkedIn icon" src="public/icons/icon128.png" />
</p>

<p align="center">
  A calm, minimal LinkedIn — the LinkedIn version of Minimal Theme for Twitter / X.
</p>

LinkedIn is built to keep you scrolling: a noisy feed, promoted posts, suggested people, news, puzzles, ads, and Premium upsells on every page. Minimal LinkedIn removes all of that and leaves only what you came for — your feed, your network, jobs, messages and notifications.

## Features

- **Icon sidebar** — a slim 72px rail with LinkedIn's own icons: Home, My Network, Jobs, Messaging, Notifications, Manage-my-network shortcuts (Connections, Following & followers, Groups, Events, Pages, Newsletters, Saved items), and your avatar pinned at the bottom. Hover for the name. Badges work like LinkedIn: red dot on Home, real number on Notifications.
- **No news rail, no puzzles** — LinkedIn News, Today's puzzles, footer clutter and the Premium blurred-profiles card are gone.
- **Clean feed** — promoted/sponsored and suggested posts (Followed by…, X commented/liked this) never appear. The Recommended-for-you card is hidden too.
- **No Premium pestering** — Premium / For Business upsells in the header are gone.
- **Same glass header everywhere** — transparent with a soft blur, search stays put as a white pill, content scrolls underneath. Inside groups, the on-scroll sticky group toolbar is gone.
- **Messaging untouched** — LinkedIn's own messaging popup works exactly as designed; the full Messages page works normally.
- **Live settings** — click the toolbar icon to toggle each feature. Changes apply instantly.

## Installation

1. Download this repository (or the latest zip) and unzip it.
2. Open Chrome — chrome://extensions/ (Brave: brave://extensions/).
3. Turn on Developer mode.
4. Click Load unpacked and select the dist folder.
5. Open or refresh LinkedIn.

## How it works

LinkedIn renames its CSS classes constantly, so this extension never selects by class. It uses only stable hooks — semantic tags, aria-labels, roles, ids and hrefs. The sidebar is built once and its clicks delegate to LinkedIn's own buttons, so navigation stays in-app with no reloads (Groups full-loads, exactly like LinkedIn itself).

Settings are stored locally in your browser. No server, no analytics, no tracking, no network calls.

## Privacy

Runs entirely in your browser. No data collected, no network requests, no tracking. Only host permission is linkedin.com.

## Credits

Inspired by Minimal Theme for Twitter / X by Typefully, and by LinkOff. Not affiliated with LinkedIn Corporation, X Corp., or Typefully. LinkedIn is a trademark of LinkedIn Corporation.

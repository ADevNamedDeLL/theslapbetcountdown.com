![The Slapbet Countdown — Website](site.png)

# The Slapbet Countdown

Archived reconstruction of The Slapbet Countdown captured on May 26, 2012.

**Click <a href="https://adevnameddell.github.io/theslapbetcountdown.com/" target="_blank" rel="noopener noreferrer">here</a> to see the site online**

The aim is to retain the original presentation, content, imagery, navigation, and overall layout while keeping recovered assets available locally where possible.

## Project files

- `index.html` — locally runnable countdown page.
- `slap.png`, `slapbet.png`, `OneMore.png` — original page artwork and target-day image.
- `num/` — original digit and colon graphics used by the countdown.
- `css/countdown.css` — page styling.
- `css/countdown.js` — annual Thanksgiving countdown logic.
- `preservation/original-extraction/` — retained extracted HTML, original scripts and stylesheets, supporting assets, and Wayback metadata.

## Changes

The original black full-screen presentation, Slapbet logo, background artwork, and image-based countdown digits have been retained.

The archived page used a fixed target date and redirected to `alarm.html` after the countdown expired. The reconstructed countdown now loops annually to the fourth Thursday of November (US Thanksgiving). It displays the original `OneMore.png` artwork throughout Thanksgiving Day, then automatically begins counting down to the following year's Thanksgiving.

The countdown uses the visitor's local device time. No new replacement artwork was introduced.

A small preservation disclaimer appears at the bottom of the page.

## Or Run locally

Open `index.html` in a browser, or run a local server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Preservation notice

This is an unofficial archival and educational reconstruction. It is not affiliated with, endorsed by, or connected to the original website's creators or any referenced organizations. Names, text, images, and other original materials remain the property of their respective owners.

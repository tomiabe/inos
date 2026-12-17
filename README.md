# Inos Display

Source for the Inos Display typeface specimen website.

Inos Display is a proprietary typeface that brings serif and sans serif forms together. Its name comes from inosculation, the natural joining of two trees. It began as a visual identity exploration for Susinsight and grew into a shared typographic language for Susbridge, Susinsight, Susdata and Knowledge Lab.

The site is one page, built with plain HTML, CSS and JavaScript. It has no build step and no runtime dependencies.

## What is here

- `index.html` contains the whole page: hero, type tester, family specimens, letterform plates, story, character set, licensing enquiry and footer.
- `assets/styles.css` holds the design tokens, font faces and layout.
- `assets/script.js` drives the tester (size, weight, upright or italic, live text) and the licensing draft.
- `assets/favicon.svg` and `assets/og.jpg` are the site icon and share image.
- `fonts/` holds the WOFF2 files the page serves.

## Run locally

Open `index.html` through a local server so the font files load:

```sh
python3 -m http.server 4173
```

Then visit http://localhost:4173.

## Fonts and licensing

Inos Display is proprietary. The WOFF2 files in `fonts/` are build 0.911 of the face and are bundled only so this site can render the typeface in a browser. They are not licensed for reuse, redistribution, or use in any other project. The original TTF masters and editable sources are not published. See `fonts/LICENSE-InosDisplay.txt`.

Supporting fonts and icons:

- Switzer Variable, the UI and body face, by Indian Type Foundry via Fontshare under the ITF Free Font License. See `fonts/LICENSE-Switzer.txt`.
- IBM Plex Mono, used for labels and captions, under the SIL Open Font License 1.1. See `fonts/OFL-IBMPlexMono.txt`.
- Phosphor Icons, used for the plant, arrow and reset glyphs, under the MIT License.

The site code itself is under the MIT License. See `LICENSE`.

## Making changes

- Colours, spacing, type scale and font families live in the `:root` token block at the top of `assets/styles.css`. The values match the Doop canvas the design was built on.
- The tester starts at 88 px on desktop, 56 px on tablet and 38 px on mobile. These defaults are set with the `--sample-size` custom property near the bottom of the stylesheet.
- The licensing form prepares a copyable draft locally and does not send anything. Connect it to a form endpoint or mail service once a licensing address is ready.
- The canonical URL and `og:image` point at https://tomiabe.github.io/inos/. Update them if the site moves to another address.

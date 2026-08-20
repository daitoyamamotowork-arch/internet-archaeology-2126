# INTERNET ARCHAEOLOGY 2126

**NHA SITE-11 · RECOVERED NETWORK STRATA**

A public-access terminal in the year 2126, standing at the top of a 118-metre
borehole cut through seventy-five years of dead internet. Deeper is older.

No build step. No dependencies. No network calls. No storage.
Three static folders and an `index.html`.

---

## Running it

Any static server will do. Two that need nothing installed:

```bash
node .claude/serve.js
```

```bash
python -m http.server 5111
```

Then open `http://localhost:5111`.

It also runs straight from disk — double-click `index.html`. The only thing a
server buys you is a tidier URL; the site itself never talks to anything.

## Deploying

Upload the folder as-is to Netlify / Vercel / GitHub Pages / any bucket.
There is no build command and no output directory. `index.html` is the entry.

The two webfonts (IBM Plex Mono, Newsreader) load from Google Fonts and
degrade to system mono / system serif if they are unavailable.

## Structure

```
index.html          shell, cold-start sequence, instrument frame
css/core.css        palette, atmosphere layers, HUD, boot
css/shaft.css       the borehole and its strata
css/chambers.css    2126 / 2061 / 2048 / 2026 rooms
css/blog.css        2097, which shares nothing with the others on purpose
js/state.js         the session record the archive keeps on the visitor
js/glyph.js         text as a damaged material — decode / corrode / type
js/field.js         canvas: the shaft receding to a vanishing point
js/audio.js         synthesised room tone, silent until asked
js/content.js       stratigraphic column, boot log, idle lines
js/shaft.js         descent, depth readout, parallax, the recall
js/s2126.js         ARCHIVE CORE
js/s2097.js         THE LAST HUMAN BLOG
js/s2061.js         HUMANS ONLY
js/s2048.js         THE LAST SEARCH ENGINE
js/s2026.js         EARLY AI AGE
js/deep.js          below the cored section
js/secrets.js       undocumented responses
js/main.js          cold start, the contact plate, doors between rooms
```

## Accessibility & performance

- `prefers-reduced-motion` is honoured: the canvas slows and thins, text
  decodes instantly instead of animating, scroll behaviour goes auto.
- Canvas is 2D, DPR-capped at 1.75, ~150 particles max, single pass.
- Responsive to 375px. Every room is reachable by touch.
- Sound is off until the visitor turns it on. Nothing autoplays.

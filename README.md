# INTERNET ARCHAEOLOGY 2126

**NHA SITE-11 · RECOVERED NETWORK STRATA**

> A public-access terminal in the year 2126, standing at the top of a 118-metre borehole cut through seventy-five years of dead internet.  
> **Deeper is older.**

**[▶ ENTER THE ARCHIVE](https://daitoyamamotowork-arch.github.io/internet-archaeology-2126/)**

![INTERNET ARCHAEOLOGY 2126](assets/preview.png)

---

## Overview

**INTERNET ARCHAEOLOGY 2126** is an experimental interactive web experience set one hundred years in the future.

In 2126, fragments of the old internet have been recovered as archaeological material.

Search engines.
Social networks.
Personal blogs.
AI-era web culture.

They no longer exist as services.

They exist as **strata**.

The visitor operates a public-access research terminal positioned above a 118-metre borehole and descends through recovered layers of network history.

Scrolling is excavation.

Interfaces are artifacts.

Reading changes what is being observed.

And the archive may not be as passive as it first appears.

---

## The Strata

The borehole contains several major recovered network layers.

### 2026 — EARLY AI AGE

Fragments recovered from the early generative-AI internet.

Familiar interfaces are displayed beside archaeological interpretations written almost a century later.

What was ordinary to its original users has become difficult for future researchers to understand.

---

### 2048 — THE LAST SEARCH ENGINE

A recovered instance of one of the final search engines.

It still accepts queries.

Its index does not appear to be healthy.

The more it is used, the less certain it becomes whether the visitor is searching the archive—

or the archive is searching the visitor.

---

### 2061 — HUMANS ONLY

A preserved gateway to a network that claimed to allow human users only.

Its authentication system does not care primarily about *what* you type.

It watches how you hesitate.

How often you stop.

How often you delete.

How long it takes you to answer.

---

### 2097 — THE LAST HUMAN BLOG

A personal website believed to have been written by one of the final human-authored voices on the public network.

Unlike the rest of the archive, this layer abandons the institutional interface almost entirely.

It is quiet.

It is readable.

And reading it affects the exhibit.

---

### 2126 — ARCHIVE CORE

The infrastructure currently preserving the recovered material.

At first, it appears to be the safest layer in the system.

That assumption may require revision.

---

### BELOW THE CORED SECTION

The official excavation terminates at **118 metres**.

Further excavation is not documented.

---

## Interaction

INTERNET ARCHAEOLOGY 2126 was designed around the idea that interaction should belong to the fiction rather than sit on top of it.

The site therefore avoids conventional page navigation wherever possible.

The visitor interacts through:

* scrolling as physical descent
* pointer movement
* long presses
* text input
* reading progress
* hesitation
* deletion behaviour
* restoration controls
* environmental changes
* hidden responses

Several behaviours and responses are intentionally undocumented.

Exploration is part of the work.

---

## Running Locally

No build step is required.

No package manager is required.

No JavaScript framework is required.

Serve the project directory with any static HTTP server.

For example, with Python:

```bash
python -m http.server 5111
```

Then open:

```text
http://localhost:5111
```

The site can also be opened directly by double-clicking `index.html`.

A local server simply provides cleaner browser behaviour and URLs.

---

## Deploying

The project is a static site.

Upload the repository contents directly to:

* GitHub Pages
* Netlify
* Vercel
* Cloudflare Pages
* any static object host
* any conventional web server

There is:

```text
no build command
no generated output directory
no server-side runtime
```

`index.html` is the entry point.

The live version is currently hosted with **GitHub Pages**.

**[Open the live site →](https://daitoyamamotowork-arch.github.io/internet-archaeology-2126/)**

---

## Technology

The site deliberately avoids a frontend framework.

The project uses:

* **HTML**
* **CSS**
* **vanilla JavaScript**
* **Canvas 2D**
* **Web Audio API**
* **IntersectionObserver**
* **requestAnimationFrame**
* **CSS custom properties**

There are no JavaScript runtime dependencies and no compilation step.

The decision to avoid React, Three.js, GSAP, or another framework was intentional:

> if a technology did not materially improve the experience, it was not added.

---

## Typography

The primary typefaces are:

* **IBM Plex Mono**
* **Newsreader**

They are loaded through Google Fonts when a network connection is available.

If the font request fails or the site is opened offline, the interface falls back to system monospace and serif fonts.

---

## Project Structure

```text
index.html
│
├── css/
│   ├── core.css
│   │   palette, atmosphere layers, HUD, boot sequence
│   │
│   ├── shaft.css
│   │   borehole geometry, strata and descent
│   │
│   ├── chambers.css
│   │   2126 / 2061 / 2048 / 2026 environments
│   │
│   └── blog.css
│       2097 — intentionally shares almost nothing
│       with the other chambers
│
└── js/
    ├── state.js
    │   session record maintained during the visit
    │
    ├── glyph.js
    │   text treated as damaged material:
    │   decode / corrode / type
    │
    ├── field.js
    │   Canvas 2D shaft and depth field
    │
    ├── audio.js
    │   synthesised room tone
    │
    ├── content.js
    │   stratigraphic data, boot logs and idle text
    │
    ├── shaft.js
    │   descent, parallax, depth calculation and recall
    │
    ├── s2126.js
    │   ARCHIVE CORE
    │
    ├── s2097.js
    │   THE LAST HUMAN BLOG
    │
    ├── s2061.js
    │   HUMANS ONLY
    │
    ├── s2048.js
    │   THE LAST SEARCH ENGINE
    │
    ├── s2026.js
    │   EARLY AI AGE
    │
    ├── deep.js
    │   below the cored section
    │
    ├── secrets.js
    │   undocumented responses
    │
    └── main.js
        cold start, contact plate and transitions
```

---

## Accessibility

The experience contains motion and visual distortion, but includes several accessibility considerations.

### Reduced motion

`prefers-reduced-motion` is respected.

When enabled:

* Canvas movement is reduced
* particle density is reduced
* animated text decoding becomes immediate
* smooth scrolling is disabled
* unnecessary motion is removed

### Touch

Every primary chamber is reachable using touch input.

The interface has been tested down to approximately **375px viewport width** without horizontal overflow.

### Audio

Sound is **off by default**.

The site never autoplays audio.

Audio begins only after explicit visitor interaction.

The complete experience remains usable without sound.

---

## Performance

The visual system was intentionally kept lightweight.

The Canvas implementation:

* uses Canvas 2D rather than WebGL
* caps device pixel ratio at approximately `1.75`
* maintains roughly 150 particles or fewer
* performs a single primary render pass

The site contains no frontend framework bundle and requires no application runtime after loading.

---

## Privacy

The archive does not transmit visitor input to a server.

There are:

* no analytics
* no tracking pixels
* no advertising systems
* no external APIs
* no accounts
* no backend database
* no persistent visitor storage

Interactive state exists only inside the running page session.

Google Fonts is the only optional external resource request.

---

## About the Experiment

This project was also created as an experiment in **AI-led art direction**.

The initial brief defined:

* the fictional premise
* the historical layers
* several required forms of interaction
* performance and accessibility constraints
* design clichés that should be avoided

However, the following were deliberately left largely to **Claude Code**:

* visual direction
* colour system
* typography
* layout
* interaction design
* motion language
* technical architecture
* atmosphere
* environmental storytelling
* many of the hidden behaviours

The goal was not simply:

> Can an AI generate a website?

The experiment was closer to:

> **How far can an AI be trusted to act as a frontend engineer, interaction designer and art director at the same time?**

The design was intentionally not specified pixel-by-pixel.

Claude was instructed to avoid conventional AI-generated landing-page patterns and to make its own aesthetic decisions.

---

## Design Constraints

Several common patterns were explicitly discouraged during development:

* conventional SaaS hero sections
* feature-card grids
* standard top navigation
* excessive rounded cards
* generic purple/blue AI gradients
* decorative animation without narrative purpose
* unnecessary framework usage
* template-like futuristic interfaces

The central design question throughout development was:

> **Does this feel like a website about a digital excavation, or does it feel like the excavation itself?**

---

## Design Philosophy

The project follows a few simple principles.

**Interface is artifact.**

A control should feel like something that exists inside the fictional world.

**Interaction should reveal character.**

Typing, scrolling and waiting should communicate something about the system performing the observation.

**Technology is subordinate to experience.**

A framework, animation library or 3D engine should only exist if it makes the experience better.

**The visitor should not understand everything immediately.**

Ambiguity is part of the interface.

**Deeper is older.**

Everything else follows from that.

---

## Status

**Public release — experimental**

The experience is functional on desktop and mobile browsers, but further excavation remains possible.

Areas that may evolve in future versions include:

* more tactile excavation mechanics in the 2026 layer
* richer depth-dependent spatial audio
* expanded search-engine responses
* optional recognition of returning visitors
* additional recovered strata
* further undocumented material below the official borehole limit

---

## Enter

The National Hypertext Archive accepts no responsibility for recovered material encountered beyond the authorised cored section.

**VISITOR ACCESS: PUBLIC**

**BOREHOLE: NHA SITE-11**

**AUTHORIZED DEPTH: 118.0m**

**[▶ BEGIN DESCENT](https://daitoyamamotowork-arch.github.io/internet-archaeology-2126/)**

---

*INTERNET ARCHAEOLOGY 2126*
*Recovered Network Strata · NHA SITE-11*

**DEEPER IS OLDER.**

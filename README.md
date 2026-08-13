# Prince Kumar — portfolio

One page, one sheet. No build step, no dependencies, no framework. Open `index.html` and it runs.

```
index.html
assets/css/app.css
assets/js/app.js              ← two lines; the page works without it
assets/Prince_Kumar_CV.pdf    ← the Résumé link points here
```

## Before sending the link

**Fill in the project URLs.** Every project currently points at `github.com/prince0886`. Search
`index.html` for `TODO Prince` — there are two spots: the four rows under *Selected work* (Code
and Live) and the six chips under *Also built*.

That's the only thing that has to change. Everything else is real.

## Deploying

Any static host. Drag the folder onto Netlify, or:

```bash
npx vercel --prod
```

For GitHub Pages, push the folder and enable Pages on the branch root.

## Notes for whoever edits this next

- **Colour, type and spacing live in `:root`** at the top of `app.css`. There is exactly one
  accent (`--flame`) and it appears in about eight places on the whole page — that restraint is
  what makes it land. Adding a ninth weakens the other eight.
- **`--ink-3` is the floor.** Micro-labels sit on both `--paper` and `--field` (the row-hover
  tint), so that token is tuned to clear 4.5:1 against the *darker* of the two. All 27 text roles
  were measured; don't lighten it.
- **Length is a feature.** The first version of this site ran to thirteen screens and read like a
  brochure. If something new gets added here, something should probably come out.
- **Numbers live inside sentences**, not in a statistics wall — `500+ people`, `1.4s off page
  load`, `10+ REST APIs`. Every one traces to the CV; if the CV changes, change it here too.
- **Motion is one entrance and some hover states.** `app.js` adds a single class so the animation
  only runs when JavaScript does. With it off, the page is fully painted — check any change
  against that.

`PRODUCT.md` covers the brief and what was deliberately cut. `DESIGN.md` covers the palette,
type and the reasoning behind the layout.

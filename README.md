# eonurk.com

Personal site of Emin Onur Karakaslar, styled after DuoBook (Quicksand font, warm orange gradient, rounded cards, a bookshelf).

Plain HTML/CSS/JS. No build step and no dependencies.

```
index.html          the whole page
assets/style.css    styles
assets/main.js      paper list (shelf and pop-ups), header search, news rows, typed subtitle
assets/img/         avatar, figures and photos from the old site
```

## Run locally

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Then open http://127.0.0.1:8080.

## Common edits

- **Add a paper:** add an entry to `PAPERS` at the top of the papers block in `assets/main.js` (newest first). It appears on the shelf and in the search. `j` picks the cover design from `JOURNALS`; add a new journal there if needed. `fig` is an optional image shown only in the pop-up. Link straight to a paper with `#paper=<id>`.
- **Writing:** each post is a static page at its old WordPress address, e.g. `2024/10/05/am-i-really-the-bottleneck/index.html`, with its images in `assets/img/writing/`. To add a post, copy a post folder to a new dated path, replace the title, date and the text inside `<div class="article prose">`, then add it to `writing/index.html` and to the Writing list in `index.html`.
- **Add news:** copy an `<li>` at the top of `#timeline`. The `<summary>` holds the date, title, one-line teaser and thumbnail; the full text goes in `.nbody` and opens on click. Add `data-older hidden` to put an item behind "Show older news" (keep about five visible).
- **Colors:** change the variables at the top of `style.css`.

## Deploying

The current eonurk.com runs on WordPress.com. Any static host works for this site (GitHub Pages, Netlify, Cloudflare Pages): upload the folder and point the domain's DNS at it.

The blog posts now live in this site at their old addresses, so existing links keep working after the switch. Pages are linked with root paths (`/assets/...`), so serve the site from the domain root, not a subfolder.

# Portfolio — Fangning Bai

Live site: **https://baifn-sketch.github.io/**

This repository is the site. `index.html` at the root is served directly by GitHub Pages,
so any push to `main` updates the same URL within a minute.

## Structure

```
index.html              single-page site
assets/css/style.css    all styling
assets/js/main.js       reveal-on-scroll + small interactions
assets/img/*.webp       images cropped from the project decks
```

## Videos

Each project opens with a film block. The still is loaded from `assets/img/film-*.webp`
and the YouTube player is only injected on click, so the page stays light.

| Project | Video |
| --- | --- |
| The Bystander | placeholder, see the `TODO` comment in `index.html` |
| Get Out of My Way | BB4wNYR8SOc |
| Super Frog | g471Yqoze3U |
| Between Us | 13yznHlG-uE |

To add The Bystander's film, replace the whole `<figure class="film film--pending">` block with:

```html
<figure class="film reveal">
  <button class="film-frame" type="button" data-video="VIDEO_ID" aria-label="Play the trailer">
    <img src="assets/img/film-bystander.webp" alt="" loading="lazy">
    <span class="film-play" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg>
    </span>
  </button>
  <figcaption class="film-cap"><span>Trailer</span><span class="mono dim">YouTube</span></figcaption>
</figure>
```

## Updating

Edit locally, then:

```bash
git add -A
git commit -m "update copy"
git push
```

GitHub Pages rebuilds automatically. No build step, no dependencies.

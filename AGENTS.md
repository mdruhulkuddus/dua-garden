# Dua Garden

Dua Garden is a Bengali dua library built with static HTML, CSS, and vanilla JavaScript modules. It has no build step or package dependencies.

## Run and verify

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. Serve the files over HTTP so the browser can load the modules and library JSON.

Use the [browser checks in skills.md](skills.md#browser-checks) for changes to navigation, filtering, card rendering, mobile controls, or load recovery.

## Work in this repository

- `index.html` contains the page markup and dua card template. `style.css` handles layout, typography, and responsive styling. `js/app.js` handles rendering and interaction, and `js/data-service.js` loads the library.
- Edit `data/library.json` to add or change library content. Follow the examples in [CONTRIBUTING.md](CONTRIBUTING.md). Keep IDs and topic slugs unique, use existing source and topic IDs when linking records, and preserve topic slugs used in shared URLs.
- Store each dua once and list all applicable topics in `topicIds`. Put textual citations in `references` and optional media or reading buttons in `links`. Check Arabic wording, Bengali meaning, and attribution against the cited sources when changing content.
- Preserve Bengali interface copy and Arabic reading direction. Keep `lang="ar"` and `dir="rtl"` on Arabic dua text.

# Dua Garden site overview

Dua Garden is a Bengali library for browsing Islamic supplications by topic and source. Each card presents the original Arabic, the Bengali meaning, and the textual references. A single dua can appear under several topics. The site runs on a static HTTP server using HTML, CSS, and vanilla JavaScript.

## Run locally

From the project folder, start the server and open [http://127.0.0.1:8000](http://127.0.0.1:8000).

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

The browser loads the library over HTTP. A basic static host can serve the same project files without a build step.

## Project files

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html) | Bengali page markup, navigation controls, status messages, and the dua card template |
| [style.css](style.css) | Colors, landscape banner, fonts, Arabic sizing, and responsive layouts |
| [js/app.js](js/app.js) | Topic navigation, filters, counts, card rendering, and reading controls |
| [js/data-service.js](js/data-service.js) | Fetches and checks the three collections returned by the library |
| [data/library.json](data/library.json) | The source of truth for topics, source categories, duas, citations, and optional links |
| [fonts/](fonts/) | Local Noto Sans Bengali and Noto Naskh Arabic fonts and their license information |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Copyable JSON examples for adding topics, duas, and links |

## Reading and navigation

- The site opens on **বিবাহ ও পরিবার**. Each topic has its own URL fragment, such as `#children`, which can be shared or opened directly.
- Desktop readers use the left sidebar. On narrow screens, **বিষয় বাছুন** opens the topic menu, which closes when a topic is selected. Escape also closes an open menu.
- Selecting a topic updates the banner title and description, highlights the active topic, and displays the matching cards and count. Selecting a related topic on a card uses the same navigation as the sidebar.
- Source filters apply inside the selected topic. Changing topics resets the filter to **সব উৎস**. The result count uses Bengali digits and matches the visible cards. An empty combination shows **এই বিষয়ে এই উৎসের কোনো দোয়া এখনো যোগ করা হয়নি।**
- **আরবি বড় করুন** toggles the size of the Arabic text. The page uses `lang="bn"`, and Arabic passages use `lang="ar"` and `dir="rtl"`. The sage background, dark green header, and hills-and-sun banner frame off-white cards with a plain reading surface.
- During a request, the site shows **দোয়াগুলো লোড হচ্ছে…**. If the library cannot load, **আবার চেষ্টা করুন** retries the request. Once the data is available, browsing and filtering reuse it in memory.

## Current library

There are 12 unique duas. Topic totals overlap because a dua can belong to more than one topic. For example, `quran-25-74` appears in **বিবাহ ও পরিবার** and **সন্তান-সন্ততি**, and its card shows both topic links in each collection.

| Topic | ID and URL fragment value | Duas |
| --- | --- | ---: |
| বিবাহ ও পরিবার | `marriage-family` | 4 |
| সন্তান-সন্ততি | `children` | 3 |
| রিজিক ও কৃতজ্ঞতা | `provision-gratitude` | 3 |
| সুস্থতা ও আরোগ্য | `health-healing` | 2 |
| জ্ঞান ও হিদায়াত | `knowledge-guidance` | 2 |
| তাওবা ও ক্ষমা | `repentance-forgiveness` | 2 |

| Source filter | Data ID | Unique duas |
| --- | --- | ---: |
| কুরআন | `quran` | 8 |
| হাদিস | `hadith` | 2 |
| সাহাবিদের দোয়া | `companions` | 2 |
| পরবর্তী সালাফের দোয়া | `later-salaf` | 0 |

**সব উৎস** is the built-in filter that shows every source category within the current topic.

## Data format

| Collection | Fields and relationships |
| --- | --- |
| `topics` | `id`, `slug`, `nameBn`, `descriptionBn`. Keep IDs and slugs unique. The `slug` determines the URL fragment. |
| `sourceTypes` | `id`, `labelBn`. The label appears on cards and in the source filters. |
| `duas` | `id`, `titleBn`, `arabic`, `meaningBn`, `contextBn`, `sourceTypeId`, `topicIds`, `references`, and optional `links`. The context can be left empty. |

Store each dua once under a stable `id`. Set `sourceTypeId` to an existing source ID and list every relevant topic ID in `topicIds`. Match the source category to the attribution. For example, a companion's own supplication can use `companions` and cite the book that recorded it in `references`. Check the Arabic wording, Bengali meaning, and attribution against the cited sources when adding a dua.

### Citations and optional links

Cards show the source category, Bengali title and context, Arabic text, and **বাংলা অর্থ**. The **সূত্র** paragraph comes next, above **সংশ্লিষ্ট বিষয়** and the optional buttons.

- Each item in `references` contains a Bengali `labelBn` and may contain a `url`. The card lists every citation in the same paragraph, separated by commas. A citation with a URL opens in a new tab. A citation without one appears as plain text.
- Each item in `links` contains a `type` and `url`, plus an optional `titleBn` for a more descriptive accessible label. The types `video`, `audio`, and `text` appear as **ভিডিও**, **অডিও**, and **লেখা**. A card shows up to three buttons at its lower right where space permits. They open as ordinary links with the full URL, including any timestamp.
- Existing entries with a `videos` array render as video buttons when `links` is absent. Use `links` for new entries.

Add or change content in the library JSON, then refresh the browser. The application builds the navigation, filters, counts, and cards from the data. If the site later uses a backend, `loadLibrary()` in the data service is the entry point to update. The returned JSON can keep the same three collections.

## Browser checks

1. Open the home page and find the Al-Furqan 25:74 card under **বিবাহ ও পরিবার**. Select **সন্তান-সন্ততি** on the card. Confirm that the banner, sidebar selection, and count update, and that the card appears once with both topic links.
2. Apply a source filter, then change topics and confirm that the filter resets to **সব উৎস**. Use **পরবর্তী সালাফের দোয়া** to check the empty state in the current library.
3. Check that a card with several citations displays them in one comma-separated paragraph, with clickable labels for entries with URLs. Confirm that the Al-Furqan **ভিডিও** button preserves its timestamp.
4. At a narrow viewport width, open the topic menu, select a topic, and toggle **আরবি বড় করুন**. Check that the Arabic and card links wrap within the page.
5. Simulate a failed request for `data/library.json` in browser developer tools. Restore access and click **আবার চেষ্টা করুন** to check recovery.

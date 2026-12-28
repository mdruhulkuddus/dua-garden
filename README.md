# Dua Garden

Dua Garden একটি বাংলা দোয়া সংগ্রহ। এখানে **১০টি বিষয়ে ২৭টি দোয়া** আছে। প্রতিটি দোয়ার আরবি পাঠ ও বাংলা অর্থ পড়তে পারবেন।

ওয়েবে দোয়া পড়ুন [**mdruhulkuddus.github.io/dua-garden/**](https://mdruhulkuddus.github.io/dua-garden/)

## দোয়ার বিষয়সমূহ

- বিবাহ ও পরিবার
- সন্তান-সন্ততি
- রিজিক ও কৃতজ্ঞতা
- সুস্থতা ও আরোগ্য
- জ্ঞান ও হিদায়াত
- তাওবা ও ক্ষমা
- সালাতের পরের দোয়া ও আমল
- সকাল ও সন্ধার দোয়া
- বিশেষ দোয়া
- মুনাজাতে বিশেষ দোয়া

## Run locally

Dua Garden is a Bengali dua library built with HTML, CSS, and JavaScript. Its topics, sources, and duas are stored in [data/library.json](data/library.json).

From the project folder, start the static server and open [http://127.0.0.1:8000](http://127.0.0.1:8000).

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

## Add a PDF

Copy the file into `assets/pdf/`. Add a list item under `pdf-links` in `index.html` with a unique `#pdf/` fragment and a `data-pdf` path pointing to the file.

```html
<li><a href="#pdf/example" data-pdf="assets/pdf/example.pdf">পিডিএফের নাম</a></li>
```

The link text appears in the sidebar and above the embedded PDF. Leave the link text empty to use the filename.

## Add a topic

Append an object to the existing `topics` array. Give the topic a unique `id` and `slug`. The slug is used in the topic URL. The Bengali name appears in the navigation and banner, and the description appears below the banner title.

```json
{
  "id": "parents",
  "slug": "parents",
  "nameBn": "মা-বাবা",
  "descriptionBn": "মা-বাবার জন্য রহমত ও ক্ষমা চাওয়ার দোয়া।"
}
```

## Add a dua

Append an object to the existing `duas` array. Use a unique `id` and list the IDs of every relevant topic in `topicIds`. This example appears in both the new **মা-বাবা** topic and the existing **তাওবা ও ক্ষমা** topic. [Surah Ibrahim 14:41](https://quran.com/14/41)

To add a **ভিডিও** button, put a comma after the closing `]` of `references`, then add `links` inside the same dua object. Replace `PASTE_YOUR_VIDEO_URL_HERE` with the full video URL.

```json
{
  "id": "quran-14-41",
  "titleBn": "নিজের, মা-বাবার ও মুমিনদের জন্য ক্ষমার দোয়া",
  "arabic": "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
  "meaningBn": "হে আমাদের রব, যেদিন হিসাব হবে, সেদিন আমাকে, আমার মা-বাবাকে ও মুমিনদের ক্ষমা করুন।",
  "contextBn": "ইবরাহিম (আ.) এই দোয়া করেছিলেন।",
  "sourceTypeId": "quran",
  "topicIds": ["parents", "repentance-forgiveness"],
  "references": [
    {
      "labelBn": "সূরা ইবরাহিম ১৪:৪১",
      "url": "https://quran.com/14/41"
    }
  ],
  "links": [
    {
      "type": "video",
      "url": "PASTE_YOUR_VIDEO_URL_HERE"
    }
  ]
}
```

Choose `sourceTypeId` from `quran`, `hadith`, `companions`, or `later-salaf`. Use `references` for the original textual sources. Add a Bengali `labelBn` to every citation and include `url` when you have a link. The card lists citations in one comma-separated paragraph under **সূত্র**. Citations with a URL are clickable, and citations without one appear as plain text.

The `links` field is optional. Each card can show up to three buttons. Use `video`, `audio`, or `text` for the `type`, and keep any timestamp in the URL. You can also provide a descriptive Bengali `titleBn`. For a dua without buttons, omit `links` and the comma after `references`.

Put a comma between entries in each array. Save `data/library.json` and refresh the site to see your changes.

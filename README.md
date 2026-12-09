# Dua Garden

Dua Garden is a Bengali dua library built with HTML, CSS, and JavaScript. Its topics, sources, and duas are stored in [data/library.json](data/library.json).

## Run locally

From the project folder, start the static server and open [http://127.0.0.1:8000](http://127.0.0.1:8000).

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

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
  ]
}
```

Choose `sourceTypeId` from `quran`, `hadith`, `companions`, or `later-salaf`. Use `references` for the original textual sources. Add a Bengali `labelBn` to every citation and include `url` when you have a link. The card lists citations in one comma-separated paragraph under **সূত্র**. Citations with a URL are clickable, and citations without one appear as plain text.

For optional buttons, add a `links` array inside the dua object alongside `references`. Each card can show up to three links. Use `video`, `audio`, or `text` for the `type`, and paste the full `url`, including any timestamp. You can also provide a descriptive `titleBn`. This example comes from the existing `quran-25-74` entry.

```json
{
  "links": [
    {
      "type": "video",
      "titleBn": "সূরা আল-ফুরকান ২৫:৭৪-এর তিলাওয়াত",
      "url": "https://www.youtube.com/watch?v=lLajZXOprrA&t=1s"
    }
  ]
}
```

Put a comma between entries in each array. Save `data/library.json` and refresh the site to see your changes.

# القارئ برواية ورش التفاعلي — Warsh Tajweed Reader

A web-based Quran reader with color-coded Tajweed rules, specifically built for **Warsh recitation** (رواية ورش عن نافع). The app highlights each Tajweed rule in a distinct color so learners can see the rules as they read and listen.

## Features

### Tajweed Color Coding
The engine automatically detects and highlights Tajweed rules in the Quranic text:

| Color | Rule | Arabic |
|-------|------|--------|
| 🟢 Green | Ghunnah | غنة |
| 🔵 Blue | Qalqalah | قلقلة |
| 🔵 Dark Blue (bold) | Heavy Letters / Ra Heavy | تفخيم / ر تفخيم |
| 🔵 Cyan | Ra Light | ر ترقيق |
| 🔴 Red | Madd | مد |
| 🟠 Orange (bold) | Madd Ja'iz (2, 4 or 6 counts): badal, and before the last letter when stopping | مد جائز |
| ⚪ Gray | Silent Letters | ساكن |
| 🟡 Amber (bold) | Special (Warsh-specific) | خاص |

### Audio Playback
- 10 Warsh reciters (see [Reciters](#reciters))
- Two listening modes:
  - **Ayah by ayah** (آية آية) — plays a separate file for each ayah
  - **Continuous** (متواصل) — plays the reciter's original full-surah recording, with no added gaps
- The reciter menu shows only the reciters available in the chosen mode
- Automatic next surah (السورة التالية تلقائيًا), skipping any surah the reciter has not recorded
- Play/Pause/Resume controls
- Loop with configurable repeat count
- Stop at the last ayah shown: in continuous mode with 5, 10 or a custom number of ayat, playback stops at the end of the group instead of turning the page. Needs ayah timings
- Auto-highlights the current ayah and turns the page to follow it
- Tap an ayah's number during continuous playback to jump to it
- **Saved audio** (الصوت المحفوظ) — keeps recitations in a folder you choose and plays them without internet (see [Saved Audio](#saved-audio))
- Fullscreen mode during playback (hides navigation, shows only player controls)

### English and Transliteration
- **Tap a word** — shows its English meaning; works with English mode off
- With the Arabic interface, the card also gives the word's own definition in Arabic when one of the word-meaning books has it, and the word's type and root. The English interface shows English only
- Words that Warsh reads differently from Hafs are marked in the card (see [Word Meanings](#word-meanings))
- English translation (Saheeh International) under each ayah
- English is matched to the Warsh ayah numbering, not shown by Hafs ayah number (see [Ayah Numbering](#ayah-numbering))
- Latin transliteration
- English interface: labels, surah and reciter names, and a left-to-right layout. The Quran text stays right to left. The choice is remembered

### Screens
- **Home** (الرئيسية): language button, continue where you stopped, and an ayah of the day that can be bookmarked, shared or opened in its surah
- **Surahs** (السور): last read, quick links, and lists by **surah, page (604), juz (30) and hizb (60, with quarters)**
- Choosing a hizb, a quarter, a juz or a page shows **only its ayat**, one surah at a time, with buttons for the next part and for the full surah. Playback stops at the end of the part. See `part()` and `scope` in `index.html`
- **Bookmarks** (العلامات) and **More** (المزيد): every panel and setting
- The reader opens from any of these. The phone's back button returns to the previous screen
- A small player stays visible when a recitation is playing and the reader is closed

Pages, juz and hizb follow the Madinah Mushaf in the Warsh reading. The positions are stored in `PAGES` and `QUARTERS` in `index.html`, using the ayah numbers of the files in `data/`.

### Navigation
- All 114 surahs with Arabic names
- View all ayahs or paginate by 5, 10, or a custom number
- Previous/Next surah buttons
- Quick search across the entire Quran

### User Features
- Bookmarks (saved in localStorage)
- Dark mode, with lighter shades of the Tajweed colors so they stay readable
- Adjustable text size, line height, word spacing, and content width
- Ayah layout: continuous like a mushaf, or each ayah on its own line
- Tajweed legend panel explaining each color rule
- Contact us panel
- About panel with the credits for all recitations, translations and definitions

### Developer Mode
A built-in Dev Mode for customizing the Tajweed engine:

- **Conditions tab** — edit which letters trigger each rule, toggle individual detection patterns on/off
- **Overrides tab** — click any letter in the text to assign it a custom color
- **Colors tab** — change the color of any Tajweed rule, add custom rules
- **GitHub tab** — save your configuration directly to a GitHub repository as `tajweed-config.json`
- Export configuration as JSON

## Reciters

| Reciter | Ayah by ayah | Continuous |
|---------|:---:|:---:|
| Ibrahim Al-Dosari | ✓ | ✓ |
| Yassin Al-Jazaery | ✓ | ✓ |
| Abdul Basit Abdul Samad | ✓ | ✓ |
| Mahmoud Khalil Al-Husary | | ✓ |
| Omar Al-Qazabri | | ✓ |
| Hisham Al-Harraz * | | ✓ |
| Laayoun El Kouchi | | ✓ |
| Mohammad Saayed | | ✓ |
| Abdelmoujib Benkirane | | ✓ |
| Mustapha Gharbi | | ✓ |

All have the complete 114 surahs, except * Hisham Al-Harraz, who has 113: Al-Ahzab (33) is not available.

To add a full-surah reciter, add an entry to `CONTINUOUS_SOURCES` in `index.html` and a matching `<option>` in the reciter menu:

```js
'mp3quran/80': { base: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/', read: 80 }
```

- `base` — folder holding `001.mp3` to `114.mp3`
- `read` — MP3Quran recitation id, used to load the ayah timings for highlighting
- `missing` — optional list of surah numbers the reciter does not have, e.g. `[33]`

## File Structure

```
├── index.html              # Main app (UI + all JS logic)
├── engine.js               # Tajweed detection engine
├── tajweed-config.json     # Saved color/rule configuration
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker for offline support
└── data/
    ├── 1.json              # Al-Fatiha verse data
    ├── 2.json              # Al-Baqarah verse data
    └── ...                 # One JSON file per surah (1–114)
```

## Setup

1. Clone the repository
2. Serve it with any static file server (or open via GitHub Pages)

```bash
# Example with Python
python3 -m http.server 8000

# Example with Node
npx serve .
```

3. Open in a browser

No build step required. The app runs entirely in the browser.

## Surah Data Format

Each file in `data/` is a JSON object:

```json
{
  "id": 106,
  "name_ar": "قُرَيش",
  "name_en": "Quraish",
  "verses": [
    "لِّإِيلَٰفِ قُرَيْشٍ",
    "اِيلَٰفِهِمْ رِحْلَةَ اَ۬لشِّتَآءِ وَالصَّيْفِۖ",
    "..."
  ]
}
```

`verses` holds one string per ayah, in the Warsh (Madani) count.

## Ayah Numbering

Warsh follows the Madani ayah count, while most translations follow the Hafs (Kufan) count. For example, Quraysh has 5 ayat in Warsh and 4 in Hafs.

- `matchAyat()` in `index.html` compares the Warsh and Hafs texts word by word to find which English belongs to each ayah. The displayed Quran text is never changed.
- When one translation covers two ayat, both show it with a note.
- If a surah cannot be matched safely, no English is shown for it.
- Ayah highlighting in continuous mode is used only when the timings match the number of ayat in the surah file.

**Al-Baqarah** is stored with 286 entries: أَلَٓمِّٓ is entry 1 on its own, to follow the ayah-by-ayah audio. In the Madani count it is one ayah with the next (285 in all). Abdul Basit's files and the full-surah timings use 285, so for them entries 1 and 2 are highlighted together.

**Al-Fatihah** is stored with 8 entries: the basmala is entry 1, to follow the ayah-by-ayah audio. The reciters' files split this surah differently, which `ayahAudio()` handles.

## Word Meanings

The word meanings come from a word list for the Hafs reading, so each Warsh word is matched to its Hafs partner first.

- `WARSH_DIFF` in `index.html` lists the words that Warsh reads differently, such as مَلِكِ (Hafs: مَٰلِكِ). For these, the card adds "(based on Hafs reading)" under the meaning
- The list was made by comparing the two texts with code and has not been reviewed by a scholar
- Pronunciation rules, such as يُومِنُونَ for يُؤْمِنُونَ, are not marked because the word is the same
- Entries are `surah:ayah.word`, counted as stored in `data/`. If you add or remove a word in an ayah, update its entries

**Arabic definitions** are loaded from the QuranEnc.com API (`arabic_seraj`) when a word is tapped. `findPhrase()` links each entry to its word or phrase in the ayah; an entry that cannot be matched safely is not shown. QuranEnc's terms: do not change the text, and credit the source and version. The credit is in the app's About panel, which loads the current version number, and in [Sources and Credits](#sources-and-credits).

Two more books come from the [Quranpedia.net API](https://quranpedia.net/api-docs): *Kalimat al-Quran* (Makhluf) and *at-Tibyan* (Ibn al-Haim). `wordMeaning()` shows one definition: an entry for the word alone comes first, then a short phrase that contains it. If the ayah has none, it looks in the first ayahs that use the same root, accepts only the same word with the same vowels, and names the ayah the explanation comes from. The word's type and root come from the same API (Quranic Arabic Corpus, GNU GPL). Books' texts are shown as published. Particles and some common words have no definition in these books, so only their type is shown.

## Configuration

The app loads configuration from two sources (in order):

1. `tajweed-config.json` — served alongside the app (takes priority)
2. `localStorage` — browser-local settings

Configuration includes rule colors, bold settings, detection patterns, letter overrides, condition letters, and letter sets.

To save your configuration to GitHub from the app, open Dev Mode → 🎨 panel → GitHub tab, enter your token and repo details, and click Save.

> **Note:** the token is stored unencrypted in this browser's `localStorage`. Use a fine-grained token limited to this repository, and do not save it on a shared device.

## Engine Overview

`engine.js` handles all Tajweed detection. Key concepts:

- **Rules** — each Tajweed category (Ghunnah, Qalqalah, Madd, etc.) with a color and detection patterns
- **Conditions** — which letters and triggers activate each rule
- **Sets** — letter groups used in detection (Idgham letters, Ikhfa letters, Lam Shamsiyya letters, Hamza forms)
- **Shades** — `readableShade()` picks a lighter or darker shade of a color that is too faint on the page background. Saved colors are not changed
- **Overrides** — per-letter color overrides at specific surah/verse/position

The `detect(text)` function scans the text and returns an array of annotations `{s, e, cls}` marking start, end, and rule class. The `renderVerse()` function applies these as inline styles.

## Warsh-Specific Notes

This app includes support for Warsh-specific markers and rules:

- Explicit Ghunnah/Ikhfa markers (U+065E `ٞ` and U+065F `ٗ`)
- Madd sign detection (U+0653 `ٓ`)
- Madd ja'iz: the long vowel or leen letter just before the last letter of an ayah, which may be read as 2, 4 or 6 counts when stopping; and madd badal (ءَامَنُواْ), including words where Warsh drops the hamza (اَ۬لَاخِرَةِ). The words Warsh reads with 2 counts only, such as إِسْرَآءِيلَ and قُرْءَان, are left out. It is applied last and never replaces another rule's color
- Superscript Waw/Ya Madd handling via customized Madd letters field
- Warsh dot marker (U+06EC)

## Saved Audio

Menu → **Saved audio** → **Choose a folder**. The folder can be one that a cloud app (pCloud, kDrive...) syncs on the device. Choose the same folder on each device to share the files.

- Files are ordinary mp3s: `{reciter}/surah/001.mp3`, `{reciter}/ayah/001001.mp3`, and ayah timings in `{reciter}/timings/001.json`
- The player looks in the folder first, and uses the internet only when a file is missing. With "Save what I listen to automatically" on, missing files are then saved
- "Save this surah" and "Save all surahs" download ahead of time. Files already there are skipped
- For offline use, the cloud app must keep the folder's files on the device, not only list them
- The browser may ask for permission again after a restart
- Choosing a folder needs a browser with `showDirectoryPicker()` (Chrome and Edge on computers; Chrome on recent Android). Other browsers keep the files inside the app when they support it. "Clear cache" deletes those, but never files in a chosen folder

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge). Works on mobile with responsive controls.

The Quran text, colors and font work offline after the first visit. Audio works offline once saved. English and Arabic meanings work offline only for what was already opened.

## Sources and Credits

| Content | Source |
|---------|--------|
| Ayah-by-ayah audio | [EveryAyah](https://everyayah.com) |
| Full-surah audio and ayah timings | [MP3Quran API](https://mp3quran.net/ar/api) |
| English translation (Saheeh International) | [Al Quran Cloud](https://alquran.cloud/api) |
| Word meanings | [Quran.com API](https://api-docs.quran.com) |
| Arabic definitions: *As-Siraj fi Bayan Gharib al-Quran* (السراج في بيان غريب القرآن) by Muhammad al-Khudayri, version 1.0.1 | [QuranEnc.com](https://quranenc.com/ar/browse/arabic_seraj) |
| Arabic definitions: *Kalimat al-Quran* (كلمات القرآن) by Hasanayn Muhammad Makhluf, and *at-Tibyan fi Tafsir Gharib al-Quran* (التبيان في تفسير غريب القرآن) by Ibn al-Haim | [Quranpedia.net](https://quranpedia.net) |
| Page, juz and hizb positions: Madinah Mushaf in the Warsh reading, King Fahd Glorious Quran Printing Complex ([data files](https://github.com/thetruetruth/quran-data-kfgqpc)); hizb quarters from [Quranpedia.net](https://quranpedia.net) | [qurancomplex.gov.sa](https://qurancomplex.gov.sa) |
| Word types and roots: Quranic Arabic Corpus, by Dr. Kais Dukes (GNU GPL) | [corpus.quran.com](https://corpus.quran.com) |

## Contact

Dr. Hala EL Ouarrak (د. هالة الوراق): [h.elouarrak@hlearn.ca](mailto:h.elouarrak@hlearn.ca)

## License

This project is for educational use in teaching Tajweed rules for Warsh recitation.

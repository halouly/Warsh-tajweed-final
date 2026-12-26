# القارئ برواية ورش التفاعلي — Warsh Tajweed Reader

A web-based Quran reader with color-coded Tajweed rule# القارئ برواية ورش التفاعلي — Warsh Tajweed Reader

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
| ⚪ Gray | Silent Letters | ساكن |
| 🟠 Orange (bold) | Special (Warsh-specific) | خاص |

### Audio Playback
- 10 Warsh reciters (see [Reciters](#reciters))
- Two listening modes:
  - **Ayah by ayah** (آية آية) — plays a separate file for each ayah
  - **Continuous** (متواصل) — plays the reciter's original full-surah recording, with no added gaps
- The reciter menu shows only the reciters available in the chosen mode
- Automatic next surah (السورة التالية تلقائيًا), skipping any surah the reciter has not recorded
- Play/Pause/Resume controls
- Loop with configurable repeat count
- Auto-highlights the current ayah and turns the page to follow it
- Tap an ayah during continuous playback to jump to it
- Fullscreen mode during playback (hides navigation, shows only player controls)

### English and Transliteration
- English translation (Saheeh International) and word-by-word meanings
- English is matched to the Warsh ayah numbering, not shown by Hafs ayah number (see [Ayah Numbering](#ayah-numbering))
- Latin transliteration
- English labels for the main controls

### Navigation
- All 114 surahs with Arabic names
- View all ayahs or paginate by 5, 10, or a custom number
- Previous/Next surah buttons
- Quick search across the entire Quran

### User Features
- Bookmarks (saved in localStorage)
- Dark mode
- Adjustable text size, line height, word spacing, and content width
- Tajweed legend panel explaining each color rule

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

**Al-Fatihah** is stored with 8 entries: the basmala is entry 1, to follow the ayah-by-ayah audio. The reciters' files split this surah differently, which `ayahAudio()` handles.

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
- **Overrides** — per-letter color overrides at specific surah/verse/position

The `detect(text)` function scans the text and returns an array of annotations `{s, e, cls}` marking start, end, and rule class. The `renderVerse()` function applies these as inline styles.

## Warsh-Specific Notes

This app includes support for Warsh-specific markers and rules:

- Explicit Ghunnah/Ikhfa markers (U+065E `ٞ` and U+065F `ٗ`)
- Madd sign detection (U+0653 `ٓ`)
- Superscript Waw/Ya Madd handling via customized Madd letters field
- Warsh dot marker (U+06EC)

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge). Works on mobile with responsive controls.

Audio, English and ayah timings are loaded from the internet and need a connection.

## Sources and Credits

| Content | Source |
|---------|--------|
| Ayah-by-ayah audio | [EveryAyah](https://everyayah.com) |
| Full-surah audio and ayah timings | [MP3Quran API](https://mp3quran.net/ar/api) |
| English translation (Saheeh International) | [Al Quran Cloud](https://alquran.cloud/api) |
| Word-by-word meanings | [Quran.com API](https://api-docs.quran.com) |

## License

This project is for educational use in teaching Tajweed rules for Warsh recitation.s, specifically built for **Warsh recitation** (رواية ورش عن نافع). The app highlights each Tajweed rule in a distinct color so learners can see the rules as they read and listen.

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
| ⚪ Gray | Silent Letters | ساكن |
| 🟠 Orange (bold) | Special (Warsh-specific) | خاص |

### Audio Playback
- 10 Warsh reciters, each with all 114 surahs (see [Reciters](#reciters))
- Two listening modes:
  - **Ayah by ayah** (آية آية) — plays a separate file for each ayah
  - **Continuous** (متواصل) — plays the reciter's original full-surah recording, with no added gaps
- The reciter menu shows only the reciters available in the chosen mode
- Automatic next surah (السورة التالية تلقائيًا)
- Play/Pause/Resume controls
- Loop with configurable repeat count
- Auto-highlights the current ayah and turns the page to follow it
- Tap an ayah during continuous playback to jump to it
- Fullscreen mode during playback (hides navigation, shows only player controls)

### English and Transliteration
- English translation (Saheeh International) and word-by-word meanings
- English is matched to the Warsh ayah numbering, not shown by Hafs ayah number (see [Ayah Numbering](#ayah-numbering))
- Latin transliteration
- English labels for the main controls

### Navigation
- All 114 surahs with Arabic names
- View all ayahs or paginate by 5, 10, or a custom number
- Previous/Next surah buttons
- Quick search across the entire Quran

### User Features
- Bookmarks (saved in localStorage)
- Dark mode
- Adjustable text size, line height, word spacing, and content width
- Tajweed legend panel explaining each color rule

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
| Laayoun El Kouchi | | ✓ |
| Rachid Belalia | | ✓ |
| Mohammad Saayed | | ✓ |
| Abdelmoujib Benkirane | | ✓ |
| Mustapha Gharbi | | ✓ |

To add a full-surah reciter, add an entry to `CONTINUOUS_SOURCES` in `index.html` and a matching `<option>` in the reciter menu:

```js
'mp3quran/80': { base: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/', read: 80 }
```

- `base` — folder holding `001.mp3` to `114.mp3`
- `read` — MP3Quran recitation id, used to load the ayah timings for highlighting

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

**Al-Fatihah** is stored with 8 entries: the basmala is entry 1, to follow the ayah-by-ayah audio. The reciters' files split this surah differently, which `ayahAudio()` handles.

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
- **Overrides** — per-letter color overrides at specific surah/verse/position

The `detect(text)` function scans the text and returns an array of annotations `{s, e, cls}` marking start, end, and rule class. The `renderVerse()` function applies these as inline styles.

## Warsh-Specific Notes

This app includes support for Warsh-specific markers and rules:

- Explicit Ghunnah/Ikhfa markers (U+065E `ٞ` and U+065F `ٗ`)
- Madd sign detection (U+0653 `ٓ`)
- Superscript Waw/Ya Madd handling via customized Madd letters field
- Warsh dot marker (U+06EC)

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge). Works on mobile with responsive controls.

Audio, English and ayah timings are loaded from the internet and need a connection.

## Sources and Credits

| Content | Source |
|---------|--------|
| Ayah-by-ayah audio | [EveryAyah](https://everyayah.com) |
| Full-surah audio and ayah timings | [MP3Quran API](https://mp3quran.net/ar/api) |
| English translation (Saheeh International) | [Al Quran Cloud](https://alquran.cloud/api) |
| Word-by-word meanings | [Quran.com API](https://api-docs.quran.com) |

## License

This project is for educational use in teaching Tajweed rules for Warsh recitation.

# Fiqh Compendium

The four Sunni schools of law side by side, in Arabic and English, arranged in the traditional chapters. Every opinion links to the page of the book it comes from.

| School | Books |
|---|---|
| Hanafi | Bada'i al-Sana'i; Radd al-Muhtar |
| Maliki | Mawahib al-Jalil; Hashiyat al-Dusuqi |
| Shafi'i | Al-Umm; Al-Majmu' Sharh al-Muhadhdhab |
| Hanbali | Al-Mughni; Al-Insaf |

The short summaries and the choice of evidence (daleel) were made by an AI from the cited pages. They are study notes, not fatwas, and need checking by a qualified teacher.

- `data.json`: the chapters, issues, opinions and references
- `daleel.json`: the evidence for each opinion, with the page that carries it
- `near.json`: branch issues that follow each cited passage in the books
- `lib/`: the full text of the eight books, page by page
- `index.html`, `style.css`, `app.js`: the website

Extra evidence and hadith numbers were looked up in al-Maktabah al-Shamilah (shamela.ws).

Texts: al-Maktabah al-Shamilah through the [OpenITI corpus](https://github.com/OpenITI), CC BY-NC-SA 4.0 (non-commercial).

## Lane's Lexicon and offline use
Press and hold any Arabic word to read it in Edward Lane's Arabic-English Lexicon (`lex.js`, data in `lex/`). A program matched the words to their roots, so some open the wrong entry. Names and small grammar words get a short note written by the AI, not by Lane. Lane's text: the GPL-licensed Mujamalat dictionary data. Matching used the GPL Buckwalter morphological lexicon.

`offline.js`, `sw.js`, `manifest.webmanifest` and `offline-files.json` let the site be installed and used without the internet.

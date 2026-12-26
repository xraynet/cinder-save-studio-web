# Cinder Save Studio 2.0 · Web

[中文](README.md) | [English](README.en.md)

[![Use online](https://img.shields.io/badge/GitHub%20Pages-Use%20online-ffb17c?logo=github)](https://xraynet.github.io/cinder-save-studio-web/)
[![Unlock mode](https://img.shields.io/badge/%3Funlock-Unlock%20mode-ff805f)](https://xraynet.github.io/cinder-save-studio-web/?unlock)
[![GitHub stars](https://img.shields.io/github/stars/xraynet/cinder-save-studio-web?style=social)](https://github.com/xraynet/cinder-save-studio-web/stargazers)
[![Visits](https://count.getloli.com/get/@xraynet-cinder-save-studio?theme=rule34)](https://xraynet.github.io/cinder-save-studio-web/)

- **Use online (Chinese UI)**: <https://xraynet.github.io/cinder-save-studio-web/>
- **English UI**: <https://xraynet.github.io/cinder-save-studio-web/?lang=en>
- **Unlock mode**: <https://xraynet.github.io/cinder-save-studio-web/?unlock>
- **Repository**: <https://github.com/xraynet/cinder-save-studio-web>
- **Original APK backup**: [Cinder-Save-Studio-2.0.apk](apk/Cinder-Save-Studio-2.0.apk) (backup of the original Android app; all rights belong to its original author)
- **Name Characters & Titles reference sheet backup**: [Project Cinder 1.01 名字字符与称号对照表.xlsx](<reference/Project Cinder 1.01 名字字符与称号对照表.xlsx>)
- **Multi-platform implementation & support (PC / Android / iOS)**: [PLATFORMS.md](PLATFORMS.md) (English section inside)

A tool to inspect, repair, edit, and save copies of [Project Cinder](https://niceapi.net/) saves.

**Supported inputs**: this editor supports **Cinder-exported saves** (the Cinder game's original export is usually named `Cinder-Save-*.bin`, e.g. `Cinder-Save-3.bin`; `.cindergarage` / `.cinderrescue` / local `.cgp` garages are also supported; exported and imported through the game under "Resources → Save Management", with save validation, so modified copies may not work — verify in-game) and **plaintext garages from RE3DX+, NX3DX+, and Super3DX+** (`garage` / `garage1` / `.txt` / `.garage`, including extensionless files; workflow: extract the unencrypted garage source file from the game save directory → edit and save a copy with this editor → replace the garage source file in the save directory; plaintext garages use lenient text mode without Cinder validation, preserve unknown lines, and keep outputting plaintext — usability depends on in-game testing).

This web save editor is based on the original Android APK **Cinder-Save-Studio-2.0**: the UI, wording, and all validation/repair logic match the original. **Zero dependencies, no build step, no backend** — it can be hosted directly on GitHub Pages. The original APK backup is available at [`apk/Cinder-Save-Studio-2.0.apk`](apk/Cinder-Save-Studio-2.0.apk).

All parsing, editing, and writing happen locally in your browser; your save is never uploaded anywhere. The page makes no network requests (CSP blocks `connect-src`), with the only exceptions being the visit-counter image on the start page (`count.getloli.com`, explicitly allowed in `img-src`) and the GitHub repository / Star links you click manually.

## Web version vs. original APK

This web save editor is based on the original Android APK **Cinder-Save-Studio-2.0** (backup: [`apk/Cinder-Save-Studio-2.0.apk`](apk/Cinder-Save-Studio-2.0.apk)); its core parsing, validation, repair, and editing logic matches the original.

Compared with the original APK, the web version adds:

- **Pure static web app**: no installation, zero dependencies, no build step, no backend; all parsing and writing happen locally in the browser. It can be hosted directly on GitHub Pages and used in desktop or mobile browsers.
- **Chinese/English UI**: a header language toggle, plus `?lang=en` / `?lang=zh` URL parameters.
- **Unlock mode**: append `?unlock` to the URL, or tap the car illustration 10 times quickly on the start page / vehicle overview. Once unlocked, power and handling can each be set freely from 0 to 24 and read-only race records become editable (Cinder saves have integrity checks, so edits may not import through the game — test it yourself; plaintext garages are replaced back over the garage source file in the save directory, and usability depends on in-game testing).
- **Title picker and filter**: 5,200 built-in titles (IDs 0–5199, from the *Project Cinder 1.01 Name Characters & Titles Reference Sheet*) with search by Chinese display name / original Japanese name / ID, filtering, show more, reset, and manual input.
- **Card-name editing (256-character table)**: Vehicle overview → Advanced → **Card name**. Data comes from the sheet's "Name Characters" table (0–255); 5 slots are padded with `-1` automatically. Type letters / digits / full-width characters / kana directly (auto-converted to codes, with half-width normalization and dakuten composition such as `カ゛` → ガ, `ｶﾞ` → ガ, `R` → Ｒ), or pick from all 256 characters grouped into Katakana / Hiragana / Letters / Digits / Symbols / Other. Tap a slot to replace it, preview the live `name` codes, and see clear errors blocking unsupported characters or more than 5 characters. The review page lists name and `name` code differences.
- **Full save-text manual editing mode**: edit the whole garage text directly and review line-by-line differences (line-level diff) before applying.
- **Plaintext garage source-file editing**: supports **plaintext garages from RE3DX+, NX3DX+, and Super3DX+** (`.txt` / `.garage` / extensionless `garage` / `garage1`, UTF-8 garage text). The workflow differs from Cinder saves: extract the unencrypted `garage` / `garage1` source file from the game save directory (this is not a game "Export Save" operation), edit it with this editor and save a new file, then replace the garage source file in the save directory with the output (rename it back if the game requires a fixed filename, e.g. `garage1`). Plaintext garages use a **lenient text mode**: Cinder save validation is not applied (no model table, extra-record, or checksum validation); safe fields are edited in place while all other lines are preserved, including mileage / race records / title / name and power-handling tuning (parsed from `tune` / `sttune`); **backup / save output remains plaintext and uses "original filename-timestamp" naming** (not converted to a `.cindergarage` bundle; Cinder-format naming stays `Cinder-Original` / `Cinder-Recovered` unchanged). Usability depends on in-game testing.
- **Header and start-page extras**: GitHub repository icon and Star button, visit counter, and the credits & disclaimer sheet.

## Credits & Attribution

| Project | Author | Notes |
| --- | --- | --- |
| Original project [**RE3DX+**](https://github.com/Allannn-sudo) (taken down) | [**高桥凉介のFC**](https://space.bilibili.com/1195339737)/[**Allannn-sudo**](https://github.com/Allannn-sudo) | WMMT3DX+ port project, no longer available |
| Current branch [**Project Cinder**](https://niceapi.net/) (WMMT3DX+ Recomp Mobile Port Project) | [**ARX**](https://github.com/ARX233) | One of the successor maintenance branches of RE3DX+; includes the Cinder game and its save editor |
| [**Cinder Save Studio 2.0 · Web**](https://xraynet.github.io/cinder-save-studio-web/) (Save Editor Web) | [**Sonic**](https://space.bilibili.com/3645643)/[**xraynet**](https://github.com/xraynet) | The web save editor implementation in this repository |

- [**Project Cinder**](https://niceapi.net/) is a WMMT3DX+ Recomp Mobile Port Project made by [**ARX**](https://github.com/ARX233). The original project [**RE3DX+**](https://github.com/Allannn-sudo) has been taken down; [**Cinder**](https://niceapi.net/) is one of the successor maintenance branches of [**RE3DX+**](https://github.com/Allannn-sudo).
- The original [**RE3DX+**](https://github.com/Allannn-sudo) project author is [**高桥凉介のFC**](https://space.bilibili.com/1195339737)/[**Allannn-sudo**](https://github.com/Allannn-sudo).
- The [**Cinder**](https://niceapi.net/) game and its save editor are made by [**ARX**](https://github.com/ARX233); the [**Save Editor Web**](https://github.com/xraynet/cinder-save-studio-web) version in this repository is implemented by [**Sonic**](https://space.bilibili.com/3645643)/[**xraynet**](https://github.com/xraynet).

## Recommended RE3DX+ forks

This project's save format and validation follow RE3DX+ / Project Cinder; the editor supports **Cinder-exported saves** (game export/import with validation; modified copies may not work) as well as **plaintext garages from RE3DX+, NX3DX+, and Super3DX+** (extract the garage source file from the save directory, edit and save, then replace that source file — no Cinder validation; see "Plaintext garage text"). For other RE3DX+-based forks, test compatibility yourself.

- A recommended RE3DX+ open-source fork: **[Super3DXPlus](https://github.com/smolderyguest/Super3DXPlus)** by **[smolderyguest](https://github.com/smolderyguest)** — repository: <https://github.com/smolderyguest/Super3DXPlus>.
- Recommended fork: **[NX3DX+](https://nova-net.work/)** by **a_lexis** and **[Nxy](https://github.com/Tira-tw)**.

## Disclaimer (Bandai Namco)

This is an unofficial fan project. It is **not affiliated with, authorized by, or endorsed by Bandai Namco Entertainment Inc.** or its affiliates. Wangan Midnight (湾岸ミッドナイト), WMMT, and related names, trademarks, game content, and characters belong to Bandai Namco and their respective owners. This project contains no game binaries, ROMs, or commercial assets; it is provided for study, research, and save-file maintenance only. Do not use it commercially, and please support the official game. If any rights holder believes this content is inappropriate, please contact us for removal.

## Using it online

Open <https://xraynet.github.io/cinder-save-studio-web/> directly. For Unlock mode, open <https://xraynet.github.io/cinder-save-studio-web/?unlock>, or tap the car illustration 10 times quickly on the start page / vehicle overview to toggle it (see "Unlock mode" below).

The page supports Chinese and English: click the language button in the header (it shows "中" in English mode and "EN" in Chinese mode) to switch; the choice is remembered. You can also append `?lang=en` or `?lang=zh` to the URL.

The header has a GitHub repository icon and a Star button. The bottom of the start page shows a visit counter (`count.getloli.com`, `rule34` theme, sharing the counter ID `xraynet-cinder-save-studio` with the badge at the top of this README). The start page also has a "Credits & disclaimer" button showing attribution and disclaimers at any time.

## Deploying to GitHub Pages

1. Create a repository (public or private; Pages availability depends on your plan) and push all files in this directory to the `main` branch:

   ```
   index.html
   studio.css
   studio.js
   i18n.js
   bridge.js
   cinder.js
   titles.js
   namechars.js
   skyline.svg
   favicon.svg
   .nojekyll
   .github/workflows/pages.yml
   apk/Cinder-Save-Studio-2.0.apk
   README.md / README.en.md / PLATFORMS.md (optional)
   ```

   > `git push` is the easiest way. If you upload via the web UI, make sure the hidden files `.nojekyll` and `.github/workflows/pages.yml` are included too (the web UI may skip dotfiles; the site still works without them, but the automatic workflow will not run).

2. Open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Pushing to `main` triggers `.github/workflows/pages.yml`, which uploads and deploys the whole site. You can also run *Deploy to GitHub Pages* manually from the **Actions** tab.
4. After deployment, open `https://<your-username>.github.io/<repo-name>/`.

> Prefer no Actions? Set Source to **Deploy from a branch** and choose the `main` branch root; `.nojekyll` stops Jekyll from processing these files.

## File layout

| File | Purpose |
| --- | --- |
| `index.html` | Page shell, CSP (only additionally allows `count.getloli.com` for the counter image), loads the six scripts in order |
| `studio.css` | Original APK stylesheet + web additions for GitHub / Star / language switch / counter / credits sheet / title picker / card-name editor / full-text editor and diff styles |
| `studio.js` | Original APK front-end script (plus the Unlock mode toggle: `?unlock` URL parameter / 10 quick taps on the car, unlocked tuning controls and VS-record editing, header GitHub / Star links, language button, start-page visit counter, credits & disclaimer sheet, title picker and filter, card-name editor, full save-text input mode) |
| `titles.js` | Title database (5,200 entries covering IDs 0–5199; sourced from the *Project Cinder 1.01 Name Characters & Titles Reference Sheet*, with Simplified Chinese display names and original Japanese text); pure local static data used by the title picker's filter |
| `namechars.js` | Name character table (256 characters, IDs 0–255; sourced from the *Project Cinder 1.01 Name Characters & Titles Reference Sheet* "Name Characters" sheet, including categories and half-width aliases) for card-name conversion and the character picker |
| `i18n.js` | Chinese/English dictionary and DOM translation for the web version: header language switch, `?lang=en/zh`, English translations for UI text and engine messages |
| `bridge.js` | Reimplementation of the Android `RescueActivity` UI protocol and state machine, connecting file I/O to the browser; includes card-name editing, full-text apply and line-by-line review diff |
| `cinder.js` | Save engine: bundle/single-file/plaintext garage parsing and encoding, Cinder game format validation and auto repair, lenient plaintext garage model, editing/tuning and card-name editing, full-text rebuild, review and save-copy verification |
| `apk/Cinder-Save-Studio-2.0.apk` | Backup of the original Android Cinder-Save-Studio-2.0 APK (all rights belong to its original author) |
| `reference/Project Cinder 1.01 名字字符与称号对照表.xlsx` | Backup of the original *Project Cinder 1.01 Name Characters & Titles Reference Sheet* (data source for `titles.js` / `namechars.js`) |
| `skyline.svg` / `favicon.svg` | Car illustration / site icon |
| `.nojekyll` | Disables Jekyll processing |
| `.github/workflows/pages.yml` | GitHub Pages deployment workflow |
| `README.md` / `README.en.md` | Chinese / English documentation |
| `PLATFORMS.md` | Multi-platform implementation on PC / Android / iOS, file API routing, compatibility boundaries, and verification status (Chinese & English) |

## How to use

1. **Cinder saves**: in the game launcher, open "Resources → Save Management" and export the slot you want to edit. The Cinder game's original export is usually named **`Cinder-Save-*.bin`** (e.g. `Cinder-Save-3.bin`, which this editor can open directly); if normal export fails, use the in-game repair feature or "read-only rescue export" on the original device to get `.cinderrescue`. **Plaintext garages**: extract the existing `garage` / `garage1` source file directly from the game save directory (not via game export, and not a `.cindergarage` bundle). Neither the desktop picker nor the fallback `input[type=file]` filters by extension, so extensionless files are shown too — unrelated files are rejected after opening.
2. Open this page and click the folder icon at the top right or **Choose save file** at the bottom. The page lists vehicles, mileage status, repairable items, or issues. A plaintext garage uses lenient text mode and contains only the garage text — no timing, card choices, story evidence, or ghost history. Cinder save validation is not applied, and saving still outputs plaintext named "original filename-timestamp" (not a `.cindergarage` bundle).
3. You can:
   - **Edit** vehicle mileage, VS race count, and completed story chapters manually; tapping **Title** opens a picker where you can filter the 5,200 included titles by Chinese display name / original Japanese name / ID, pick one (current title highlighted, restore-original available), or switch to **Enter ID manually** for any ID within 0–32,766;
   - **Performance tune** within the 34-point total budget and 24-point per-side cap, redistributing power and handling;
   - **Card name** (under "Advanced" on the vehicle overview) opens a name editor: type directly (characters are converted through the 256-character table into `name` codes, with letters / digits / full-width characters / kana and dakuten composition supported) or pick characters from the category-based picker; 5 slots are padded with `-1`, and you can select a slot to replace, backspace, clear, restore the original, and preview live `name` codes;
   - **Full save text** (under "Advanced" on the vehicle overview) opens a single-line input box mode for editing the entire garage text (UTF-8) directly, including manual edits to any field (such as the raw `name` codes) — see below;
   - When mileage is out of range, click **Fix invalid values** and enter valid values field by field.
4. Click **Review and save copy** to see the pending changes. For Cinder saves, click **Back up original first** to keep a copy of the original file, then **Save importable copy**, click **Save copy** in the confirmation dialog, and choose a new empty file name. Plaintext garages are not encrypted bundles: the review page directly offers **Save plaintext copy**, so no backup step is required (the original file is never modified).
5. Once read-back verification passes on desktop (or the download has been triggered in fallback mode), you are done. **Cinder saves**: import the new copy into an empty slot via the game's "Import Save" (Cinder saves have integrity checks, so modified copies may not import successfully — verify in-game). **Plaintext garages**: replace the garage source file in the game save directory with the file you just saved (rename it back if necessary, e.g. `garage1`), then launch the game and verify the vehicles and progress; usability depends on in-game testing.

> **File naming**: the Cinder game's original exported save is usually named `Cinder-Save-*.bin` (e.g. `Cinder-Save-3.bin`). When this editor saves, the original backup is named `Cinder-Original-<timestamp>.cindergarage` and the importable copy is named `Cinder-Recovered-<timestamp>.cindergarage` (rescue copies keep the `.cinderrescue` extension); choose the latter when importing into the game.

## Unlock mode (`unlock`)

> **Important**: **Cinder saves** have their own integrity checks. Edits made in Unlock mode to Cinder saves (especially tuning values outside the original ranges, rewritten `tune`/`sttune` rows, edited read-only records, etc.) **may not import successfully through the game** — whether the game accepts the copy is for you to **test yourself**. **Plaintext garages** (RE3DX+ / NX3DX+ / Super3DX+) are not part of the Cinder save export/import flow: extract the garage source file from the save directory, edit and save a new copy, then **replace the garage source file**; no Cinder bundle validation is applied, and usability depends on in-game testing. Any import failure, rollback, or other consequence is at your own risk; this documentation and tool make no further guarantees.

By default, the original (strict) limits apply. There are three ways to toggle Unlock mode:

- Append `?unlock` to the URL (`?unlock=1` works too; `?unlock=0` explicitly turns it off);
- Tap the car illustration **10 times within 1.5 seconds** on the start page or vehicle overview (at most 0.9 s between taps) to toggle it: while locked, each tap shows a "🔒（x/10）" progress badge (the count resets after a 1.5 s pause), and reaching 10 shows a toast "Unlocked" / "Standard limits restored";
- Tap 10 more times to turn it off again.

What Unlock mode opens up:

| Item | Original (default) | Unlock mode |
| --- | --- | --- |
| Power / handling points | Each 0–24, total ≤ 34, and must equal the car's original total (a fully tuned car always has `power + handling = 34`, power ≥ 10) | Power and handling are each freely 0–24: **24+24 (maxed)** or **0+0 (zeroed)**; the tune sliders go 0–24 independently |
| VS stars | Read-only | Editable (0–999,999) under "Other values → VS records" |
| Win streak | Read-only | Editable (0–32,766) |
| VS wins | Read-only | Editable (0–2,147,483,647) |
| Mileage / races / chapters / title | Editable, caps unchanged | Caps unchanged (16,777,215 / 999,999 / 5,009 / 32,766) |
| Full save text | Editable; text must pass the game's standard format check | Text outside the original format can be written under the Unlock-mode structural check (bundle / extra-record ownership validation still applies) |

Implementation notes:

- **When a fully tuned car (`tune 1 power` row) is set to a combination a `tune` row cannot express** (e.g. 24+24, 0+0, power below 10): if the original save already has an `sttune` row (almost every car in real saves does), the `tune` row is removed and `sttune power handling <original 3rd param>` is rewritten; if there is no `sttune` row, the `tune` row is rewritten as `sttune power handling 0 <car name>`. Combinations a `tune` row can still express (e.g. 24+10) keep the original `tune 1 24` form.
- **Validation differences**: Unlock mode still validates bundle structure, FNV checksum, timing records, card choices, extra-record ownership (ghost history / story evidence / reward confirmations / vehicle volume), and read-back consistency. However, values outside the original ranges (`sttune` total over 34, `tune` power below 10, etc.) **no longer pass the game's standard format validation via `librescue.so`**, and the review page explicitly says "Out-of-range values were kept under Unlock mode; this copy does not pass the game's standard format check. Verify before importing." If you only change records within the table above, the copy still fully passes the game's standard format check.
- **24/24 test note**: **Changing a Cinder save to 24/24 fails the game's validation when imported through "Import Save"**; the Super3DX+ and NX3DX+ plaintext garage samples were tested and can be changed to 24/24 (written as `sttune 24 24 0` with the original `tune` line removed); after saving, replace the garage source file — usability depends on in-game testing.
- Turning Unlock mode off discards unsaved record edits (records return to read-only). If power/handling currently exceed the original limits, "Review and save copy" is blocked by the original rule with "Power, handling, or total points do not meet this vehicle's tune limits." — open the tune page to reset or redistribute.
- The toggle is not written into the save file and is not persisted across reloads (re-enable it via `?unlock` or by tapping the car).

## Full save-text input mode

- Entry: "Advanced → Full save text → Edit manually" on the vehicle overview page (available in both standard and Unlock mode).
- The input box loads the entire garage text (UTF-8, one record per line, e.g. `name 135 146 145 -1 -1`, `own …`, `ctitle …` from a real save). The header line shows the line count, character count and "Modified / Unchanged" state; "Apply text" is disabled while unchanged or empty, and the "Reset" button restores the text as it was when the page opened.
- After **Apply text**, the review page lists the line-by-line "Text changes" against the original save (red `-` old line, green `+` new line), then writes and reads back the new file: Cinder saves use "Back up original first → Save importable copy", while plaintext garages skip backup and go straight to **Save plaintext copy**; all other sections (timing, card choices, extra records) stay intact and the bundle checksum is recalculated. In plaintext garage mode the same full-text editor is available, but the output stays plaintext and no Cinder validation is applied.
- In standard mode the text must still pass the game's standard format check; in Unlock mode text outside the original format is allowed (e.g. out-of-range win streak / wins) and the review page shows the Unlock-mode structural check notice.
- **Cinder saves** have integrity checks, so manual text edits may not import successfully through the game; **plaintext garages** should be saved and replaced back over the garage source file in the save directory, and usability depends on in-game testing. Always keep the original save and its backup.

## Plaintext garage text (RE3DX+ / Super3DX+ / NX3DX+)

> **How to use (replace the source file)**: plaintext garages work differently from Cinder saves. Extract the unencrypted `garage` / `garage1` source file from the game save directory (no game "Export Save" needed), edit it with this editor and save a plaintext copy, then **replace the garage source file in the save directory** with the output (delete or rename the original as needed and rename the copy back to the original name, e.g. `garage1`). This does not use the in-game "Import Save" and does not run Cinder bundle validation; usability depends on in-game testing.

- Supported input: `.txt`, `.garage`, or extensionless pure-text files such as `garage` / `garage1` (UTF-8). The format is detected from the first known command (`gearbox`, `option`, `name`, `own`, `tune`, `sttune`, `cstar`, `cstory`, `ctitle`, `cname`, `cused`, `ckey`, `cbonus`, `ccheck`, `cdress`, `cplays`, etc.).
- **Lenient text mode (no Cinder validation)**: the vehicle model table is not validated (so Super3DX+ story-opponent cars such as `Devil Z` load fine), nor are duplicate/extra records or the FNV/bundle checksum. Only the safely understood `name`, `own`, `cstar`, `cstory`, and `ctitle` lines are parsed and edited; every other line (including `cname` / `cused` / `ckey` / `cbonus` / `ccheck` / `cdress` / `cplays` and story-opponent `tune 0 24 …` / `sttune …` lines) is preserved line for line.
- Editable fields: mileage, VS race count, completed story chapters, title, card name, performance tuning (power / handling), and the full save text. In Unlock mode, read-only race records (VS stars, win streak, VS wins) can also be edited and written back to `cstar` / `ctitle`. Performance tuning reads the car's `tune 1 p` (handling = 34 − power) or `sttune p h`: standard mode keeps the 34-point total budget and 0–24 per side, while Unlock mode allows each side 0–24 freely (24+24 or 0+0). Standard combinations rewrite the `tune 1 p` line; combinations that `tune 1 p` cannot express (such as 24+24, 0+0, or power < 10) write `sttune p h 0` and remove the old `tune` line (or rewrite an existing `sttune` line in place). Cars without `tune` / `sttune` records do not show the tuning entry — edit the lines via **Full save text** instead.
- **No backup needed — save directly**: a plaintext garage is already unencrypted text, so the review page offers **Save plaintext copy** directly instead of requiring **Back up original first**. Saving writes a new file and never touches the original; copy the original file yourself if you still want a backup.
- **Output remains plaintext**: backup and save keep the original text format and are named **"original filename-timestamp"** (preserving the original extension; e.g. `garage1-1798347000000`, `garage.txt` → `garage-1798347000000.txt`; Cinder format keeps `Cinder-Original-<timestamp>` / `Cinder-Recovered-<timestamp>` unchanged). Output keeps the original BOM, line endings, and every other line; files are not converted into `.cindergarage` bundles, and the page does not claim Cinder game-format validation passed.
- Verified against the Super3DX+ `garage1` sample: it opens with 2 owned cars (`Devil Z`, `NISSAN SKYLINE GT－R [BNR32]`, both `tune 1 17` = 17/17), supports performance tuning, and after editing mileage / races / story / title / name the exported plaintext keeps the same line count and all unknown lines. Also verified against the NX3DX+ `garage1` sample: one owned car (`NISSAN SKYLINE GT－R [BNR32]`, 983.401 km, `tune 1 17`, `ctitle 1025 5 0`) — mileage / races / story / title / name / tuning are editable while `style`, `gta6story`, `tutseen`, `cmaxi`, `cten`, `cmade`, `cid`, `crace`, `dresspt`, `dressx`, and all story-opponent `tune` / `sttune` lines are preserved, with plaintext output. Other forks or custom garage formats: test them yourself.
- A plaintext garage contains only the garage text — no timing, card choices, story evidence, or ghost history. It is not part of the Cinder save export/import flow and has no Cinder bundle validation. **After editing and saving, replace the garage source file in the save directory; usability depends on in-game testing** — keep a backup of the original garage source file and test it in-game yourself. The Super3DX+ and NX3DX+ samples can be changed to 24/24 in testing, whereas a Cinder save changed to 24/24 fails game validation on import.
- **Editing test scope**: only some fields and samples have been tested so far; for more changes, learn the garage text format and edit manually via **Full save text**, then test it yourself.

## Browser support and two file modes

> For the full PC / Android / iOS implementation, support matrix, and test status, see [**PLATFORMS.md**](PLATFORMS.md) (English section inside).

- **Desktop Chrome / Edge, Android Chrome 132+ / WebView 132+, and other browsers with File System Access API**: read and write the file you choose directly, closest to the Android behavior — the save target must be an empty file, the new copy is read back and compared byte-for-byte, and the original/backup are re-read before backup and save.
- **Other browsers (Safari, Firefox, older Android browsers, etc.)**: automatically fall back to a system file picker for reading plus browser download for writing. In this mode the original and backup cannot be read back from disk, so verification uses the byte snapshot loaded initially; downloaded file names look like `Cinder-Original-<timestamp>.cindergarage` / `Cinder-Recovered-<timestamp>.cindergarage` (or "original filename-timestamp" preserving the extension for plaintext garages) — make sure each download is a new file.
- **Fallbacks and recovery**: if the browser exposes File System Access API but the picker call fails (e.g. an in-app WebView blocks permissions), or a handle read/write fails later (e.g. an Android document provider denies access, the source file moves, or the target write fails), the page automatically re-picks via `input[type=file]` or switches to browser download and tells you so. Fallback backup/done pages clearly state "download started, not verified by read-back" and provide **Download backup again / Download copy again** buttons (on iOS and Android this prefers the system share sheet so you can save to Files or Downloads). Reading a file over 3 MiB, cancelling, or a picker timeout all release the UI state without a refresh; native error names and messages are preserved in "Copy diagnostic summary".

You can also open `index.html` directly via `file://` (still zero dependencies and zero network requests), but the File System Access API is unavailable under `file://` and the download fallback is used.

## Behavior notes (matching the original)

- UI text, error messages, repair rules, value bounds (mileage 0–16,777,215 km, races ≤ 999,999, chapters ≤ 5,009, title ≤ 32,766, tuning 24/24/34, etc.), and read-only protection (VS stars, win streak, VS wins, vehicle list) are ported one by one from the original APK's Java code and `librescue.so` validators, and cross-checked against offline corpora.
- The English UI is an added translation in the web version (`i18n.js`); it does not change any save format, validation rule, or the default Chinese text. Text without a translation falls back to the original Chinese.
- Cinder-format repair output is a portable bundle, just like the original; a garage-only `.cgp` prompts you to prefer a full backup; plaintext garage mode performs lenient text edits and keeps output plaintext without Cinder validation.
- Among known original quirks, **the only intentional fix**: the original Android APK compares mileage as strings during final verification (written as integer meters `2500000`, read back as `BigDecimal` `2500.000`, which never match), so any manual mileage edit fails with "Vehicle data does not match the preview; stopped." The web version compares mileage numerically, so edited mileage saves normally; all other checks (car list, read-only records, tuning, races/chapters/title) match the original item by item. If you prefer the original behavior, revert the mileage branch of `carMatches` in `cinder.js` to `arraysEqual(car.now, other.before)`.

## Local preview

Serve this directory with any static server, for example:

```bash
python -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000/` (`localhost` is a secure context, so the File System Access API works).

## Notice

This project is for save repair, study, and research only. It is an unofficial fan project and is not affiliated with Bandai Namco Entertainment Inc. or the original game publishers; rights to Project Cinder, RE3DX+, and related game content belong to their respective owners (see "Credits & Attribution" and "Disclaimer" above). Saved copies are not encrypted — keep them safe and always retain the original save and backup.

**Cinder saves** have integrity checks: Cinder saves exported/imported through the game (including edits made in Unlock mode) may not work after import — test them yourself. **Plaintext garages** are not part of the Cinder export/import flow: extract the garage source file from the save directory, edit and save, then replace the garage source file; usability depends on in-game testing. The tool and this documentation make no further guarantees and accept no liability.
# CodeForces Themer

> **From Developer, To Developer❤️**  
> A lightweight, zero-tracking Chrome extension bringing 5 ergonomic themes — Light, Dark, Pink, Color Blind, and Custom — to Codeforces.

<p align="left">
  <img src="https://img.shields.io/badge/Manifest-V3-2563eb?style=for-the-badge" alt="Manifest V3" height="28">
  <img src="https://img.shields.io/badge/Version-1.1.0-1a1a1a?style=for-the-badge" alt="Version 1.1.0" height="28">
  <img src="https://img.shields.io/badge/Permissions-Storage%20Only-16a34a?style=for-the-badge" alt="Permissions: Storage Only" height="28">
  <img src="https://img.shields.io/badge/Tracking-Zero-0f766e?style=for-the-badge" alt="Tracking: Zero" height="28">
</p>

---

## Why This Matters

Competitive programmers spend **hours** on Codeforces, yet it still has **no native dark mode** or accessibility palette. Generic dark-mode extensions break what matters most — unreadable `#E0E0E0` test cases, washed-out rating/verdict colors, broken submit forms, and unnecessary permissions.

**CodeForces Themer** is built solely for `codeforces.com` — clean, local-only, and zero bloat.

---

## The Science Behind Eye Comfort

> *Visual ergonomics tool — designed to reduce eye strain, not a medical device.*

- **Reduces Eye Fatigue:** Matching screen brightness closer to dim rooms limits constant pupil strain and eases **Digital Eye Strain** during late-night contests.
- **Stops Halation:** Harsh `#ffffff` on `#000000` (21:1) causes text to glow and blur during long reading. Pairing soft **`#e5e5e5`** on neutral **`#1a1a1a`** keeps text sharp without glare.
- **Color-Blind Safe Distinction:** Replaces hard-to-distinguish red/green/yellow/purple cues with a proven blue/orange/purple/teal/vermilion palette so verdicts and warnings stay unmistakable.
- **Verified WCAG AAA Contrast:** Every core Dark mode surface clears `≥ 7:1` contrast (with Custom mode auto-guarding at `≥ 4.5:1`):

| Dark Mode Pair | Contrast | Rating |
| :--- | :---: | :---: |
| `#e5e5e5` on `#1a1a1a` (Page & Submit UI) | **13.82:1** | AAA |
| `#e5e5e5` on `#272727` (Alternating Table Rows) | **11.86:1** | AAA |
| `#e5e5e5` on `#141414` (Code & Editors) | **14.62:1** | AAA |
| `#e5e5e5` on `#333333` (Active Tab Pill) | **10.03:1** | AAA |
| `#e5e5e5` on `#404040` (Even Test-Case Rows) | **8.23:1** | AAA |

---

## Features

- **5 Theme Modes** — **Light**, **Dark**, **Pink** (`#f237e9` with a clean white code editor and 3-second center-outward blossom wave), **Color Blind** (dark mode with safe verdict/status remapping), and **Custom** (live pickers with automatic contrast fallback).
- **Color-Blind Palette Mapping** — Automatically converts Red `#FF0000` → Blue `#0072B2`, Green `#008000` → Orange `#E69F00`, Yellow `#FFFF00` → Purple `#882255`, Light Blue `#56B4E9` → Teal `#009E73`, and Purple `#800080` → Vermilion `#D55E00` (restoring originals when switching away).
- **Zero-Glare Test Cases** — Replaces blinding `#E0E0E0` alternating stripes with calm `#404040`, making multi-test-case inputs effortless to trace.
- **Uniform Top Bar & Submit Page** — Keeps navigation tabs and submit forms consistently `#1a1a1a` in Dark mode so nothing distracts your focus mid-contest.
- **Dark Active Tab Pill** — Tames Codeforces' bright white sliding `backLava` tab highlight into a sleek dark pill (`#333333`).
- **Adaptive Header Logo** — Swaps in a transparent `#e5e5e5` *"CodeForces Sponsored by Telegram"* logo on dark themes (Dark, Color Blind, Pink, and dark Custom), restoring the original in Light mode.
- **Editor & Semantic Color Safety** — Themes CodeMirror 5, Ace, Monaco, and textareas while preserving rating, verdict, and syntax colors (and keeping the Ace editor crisp white in Pink mode).
- **Smart Popup & Smooth Transitions** — Compact 5-mode sliding-pill popup that calmly prompts you to open Codeforces on other tabs, paired with GPU-smooth theme animations honoring `prefers-reduced-motion`.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Alt + Shift + D` | Toggle **Dark** / **Light** mode |
| `Alt + Shift + 1` | **Pink** mode |
| `Alt + Shift + 2` | **Color Blind** mode |
| `Alt + Shift + 3` | **Custom** mode |
| `Alt + Shift + R` | Reset to default Codeforces theme |

---

## How the Repo Works

```mermaid
%%{init: {
  "themeVariables": { "fontSize": "18px" },
  "flowchart": {
    "nodeSpacing": 60,
    "rankSpacing": 80,
    "padding": 20,
    "useMaxWidth": false
  }
}}%%
flowchart LR
  U["User"] --> P["popup/ (5-Mode UI + Shortcuts)"]
  P --> S[("chrome.storage.local")]
  S -- "onChanged" --> C["content/theme.js"]
  M["manifest.json"] -. "config" .-> P
  M -. "document_start" .-> C
  A["assets/ (Icons + Dark Logo)"] --> P
  A -- "web_accessible" --> C
  C --> CF["codeforces.com"]
```
---

```mermaid
%%{init: {
  "themeVariables": { "fontSize": "17px" },
  "sequence": {
    "actorMargin": 80,
    "boxMargin": 15,
    "messageMargin": 45,
    "width": 170,
    "height": 65,
    "useMaxWidth": false
  }
}}%%
sequenceDiagram
  participant User
  participant Popup
  participant Storage as "storage.local"
  participant Script as "theme.js"
  participant Page as "Codeforces"
  User->>Popup: Pick mode or press shortcut
  Popup->>Popup: Slide active pill & pulse
  Popup->>Storage: Save preference
  Storage-->>Script: Trigger onChanged
  Script->>Page: Animate reveal + apply CSS, colors & logo
```

---

## Project Structure

```text
CodeForces-Themer/
├── manifest.json            # Manifest V3 config (v1.1.0), permissions & assets
├── content/theme.js         # 5-mode CSS, color-blind map, logo swap, wave & shortcuts
├── popup/                   # popup.html, popup.css, popup.js
├── assets/                  # cf-logo-dark.png + icon16/32/48/128.png
├── LICENSE
└── README.md
```

---

## Installation

1. Clone this repo (or extract `CodeForces-Themer.zip`).
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open [codeforces.com](https://codeforces.com/) and click the **CodeForces Themer** icon.

*(Official Chrome Web Store release planned.)*

---

## Privacy & Permissions

Only `storage` and access to `codeforces.com` — **no accounts, no ads, no analytics, no remote requests.**

---

## Author & License

Made by **Akash Pawar** — *From Developer, To Developer❤️*  
[GitHub](https://github.com/AkashPawar-09/CodeForces-Themer) · [LinkedIn](https://www.linkedin.com/in/akashpawar-09-/) · [Feedback Form](https://docs.google.com/forms/d/e/1FAIpQLSemKEYzoRuDM2QThTQNBw88dVzfEY1RgAdma_9eoLpHWxYHlQ/viewform?usp=publish-editor) · See [LICENSE](LICENSE).

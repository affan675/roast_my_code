# ⚖️ Roast My Code — The Digital Courtroom for Guilty Code

> *Where your code stands trial, and only the harshest judge presides.*

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-brightgreen)](https://github.com/affan675/roast_my_code/releases)
[![Vanilla JS](https://img.shields.io/badge/vanilla-100%25-f7df1e)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![No Dependencies](https://img.shields.io/badge/dependencies-0-success)](https://github.com/affan675/roast_my_code)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)
[![Stars](https://img.shields.io/github/stars/affan675/roast_my_code?style=social)](https://github.com/affan675/roast_my_code/stargazers)
[![Forks](https://img.shields.io/github/forks/affan675/roast_my_code?style=social)](https://github.com/affan675/roast_my_code/network/members)
[![Issues](https://img.shields.io/github/issues/affan675/roast_my_code)](https://github.com/affan675/roast_my_code/issues)
[![Last Commit](https://img.shields.io/github/last-commit/affan675/roast_my_code)](https://github.com/affan675/roast_my_code/commits/main)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Usage](#-usage)
- [Testing](#-testing)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Code Style](#-code-style)
- [Documentation](#-documentation)
- [Changelog](#-changelog)
- [FAQ](#-faq)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)
- [Author](#-author)
- [Acknowledgements](#-acknowledgements)
- [Support](#-support)
- [Project Statistics](#-project-statistics)

---

## 🚀 Overview

**Roast My Code** is a brutally honest, fully client‑side web application that puts your code on trial.  
Paste any snippet (JavaScript, CSS, HTML, or a crime‑scene of all three), and a merciless AI judge analyzes it with static regex patterns, delivers a savage roast, optionally executes the code live to catch runtime errors, and even reads the insult aloud — all while tracking your shame with achievements.

**Why?**  
- Because developers need a laugh (and a nudge to write better code).  
- To turn static analysis into entertainment.  
- To demonstrate the power of vanilla JavaScript without a single external dependency.

**Target users:**  
- Developers who enjoy self‑deprecating humor.  
- Coding bootcamp students learning good practices.  
- Anyone who wants to see their code roasted in a safe, sandboxed environment.

**Key value proposition:**  
- Zero setup, zero dependencies, zero servers — just open `index.html` and start roasting.  
- Over 50 achievements to unlock.  
- Works offline (except speech synthesis voices).  
- Fully responsive and accessible.

---

## ✨ Features

### Core
- **Static Code Analysis** – Regex patterns detect 10+ common sins (console.log, var, eval, ==, magic numbers, etc.)
- **Savage Roast Generator** – Combines generic developer insults with pattern‑specific burns, severity‑adjustable from “Mild Tease” to “Career Ending”
- **Live Execution** – Sandboxed iframe runs pasted JavaScript and catches runtime errors as “Exhibit A”
- **Text‑to‑Speech** – The judge reads the verdict aloud (Web Speech API, deep male voice)
- **Shareable Roast Card** – Generate a styled card with the roast & code snippet, copy to clipboard as formatted text
- **History Timeline** – Last 10 roasts saved in localStorage, with a “Comeback” feature comparing current code with previous
- **Achievement System** – 50+ unique badges tracking everything from “First Roast” to “Career Ender”

### Advanced
- **Severity Dial** – Adjust insult harshness; each level changes the insult pool and unlocks related achievements.
- **Typewriter Effect** – Insults appear letter‑by‑letter for dramatic impact.
- **Confidence Bar** – Fake “Confidence Level” that drops from 100% to a random low number after each roast.
- **Hall of Shame** – Quick‑access footer showing the 3 most recent roasts.

### Future‑Ready
- The codebase is modular and ready for addition of more language‑specific patterns, community‑contributed insults, and optional backends for global leaderboards.

---

## 🎥 Demo

### Live Demo
**Try it now** (GitHub Pages)  

### Video Demo
*Coming soon – a walkthrough of all features.*  
[!Roast My Code Demo](https://youtube.com/placeholder)

---

## 🧰 Tech Stack

| Category     | Technology                                                                 |
|--------------|-----------------------------------------------------------------------------|
| **Frontend** | 100% Vanilla JavaScript, HTML5, CSS3 (Custom Properties, Grid, Flexbox)    |
| **APIs**     | Web Speech API (TTS), Clipboard API, `window.postMessage` for iframe sandboxing |
| **Storage**  | `localStorage` for history, achievements, user stats                       |
| **Tools**    | None – no bundlers, no package managers, no external libraries             |

---

## 🏗 Architecture

### High‑level overview
The app follows a simple modular structure with a single entry point (`index.html`) that loads all scripts. Each feature is encapsulated in an IIFE or plain object, exposing methods globally. The main controller (`app.js`) ties everything together, responding to user interactions and orchestrating the flow.

### Folder structure
```
roast-my-code/
├── public/
│   ├── index.html               # Main courtroom (split‑screen layout)
│   ├── achievements.html        # Achievement gallery
│   ├── css/
│   │   └── styles.css           # All styles (dark theme, animations)
│   ├── js/
│   │   ├── core/
│   │   │   ├── app.js           # Main controller
│   │   │   ├── analyzer.js      # Static regex analysis
│   │   │   └── roastGenerator.js # Insult combination engine
│   │   ├── features/
│   │   │   ├── tts.js           # Text‑to‑speech (Web Speech API)
│   │   │   ├── executor.js      # Live execution in sandboxed iframe
│   │   │   ├── cardGenerator.js # Shareable card generation
│   │   │   ├── history.js       # localStorage history management
│   │   │   ├── achievements.js  # Achievement tracker
│   │   │   └── achievementsData.js # 52 achievement definitions
│   │   ├── utils/
│   │   │   ├── helpers.js       # Generic utilities (truncate, copy, random)
│   │   │   └── patterns.js      # Regex patterns for code sins
│   │   └── config.js            # Global constants and settings
├── tests/                       # (optional) unit tests
├── README.md                    # You are here
└── LICENSE                      # MIT License
```

### Component breakdown
- **`analyzer.js`** – Takes raw code, runs each regex pattern from `patterns.js`, returns a report of matches.
- **`roastGenerator.js`** – Combines generic insults (severity‑based pools) with pattern‑specific burns.
- **`tts.js`** – Wraps `SpeechSynthesisUtterance`, selects a deep voice and speaks the roast.
- **`executor.js`** – Injects code into a sandboxed iframe (`sandbox="allow-scripts"`), captures `window.onerror` and `try/catch` results, returns error messages.
- **`history.js`** – Manages an array of roast objects in `localStorage`; includes a comparison function for the "Comeback" feature.
- **`achievements.js`** – Checks all 52 achievements against user stats, unlocks new ones, and triggers toast notifications.
- **`cardGenerator.js`** – Builds a styled HTML card and a plain‑text version for clipboard copying.

---

## ⚙️ Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- No server, no Node.js, no build tools required

### Clone the repository
```bash
git clone https://github.com/affan675/roast_my_code.git
cd roast_my_code
```

### Running locally
Simply open `public/index.html` in your browser.  
Alternatively, serve via any static server to avoid `file://` restrictions on the sandboxed iframe (live execution works perfectly on `http://`).

```bash
# Using Python 3
python -m http.server 8000
# Then visit http://localhost:8000/public/index.html
```

No environment variables, no database, no API keys needed.

---

## 🧑‍💻 Usage

1. **Paste your code** in the left panel (monospace editor).
2. **(Optional)** Adjust severity slider, toggle TTS or Live Execution.
3. **Hit the gavel** 🔨.
4. Watch the verdict appear with flame animations, confidence bar, and optional spoken roast.
5. **Copy** the roast or **generate a shareable card**.
6. Your roast is saved to the **Hall of Shame**; click any to revisit.
7. Visit the **Achievements page** (click the badge) to see your progress.

### Typical use cases
- Code review icebreaker – share a roast of a bad piece of code instead of a dry comment.
- Teaching tool – show students common anti‑patterns in a humorous way.
- Personal morale boost – laugh at your own mistakes before fixing them.

---

## 🧪 Testing

Currently, the project uses **manual testing** during development.  
The modular design makes it easy to add unit tests with any framework. For example:

```bash
# (future) Run unit tests
npm test
```

Contributors are encouraged to add tests for regex patterns, achievement conditions, and utility functions.

---

## 🗺️ Roadmap

### v1.0.0 (Current)
- All core features described above.
- 52 achievements.

### v1.1.0 (Upcoming)
- **Community insult packs** – allow users to contribute and vote on insults.
- **More patterns** – Python, TypeScript, React hooks misuse, etc.
- **Export history** as JSON/CSV.

### Long‑term vision
- **Backend integration** – global leaderboard of the most roasted developers.
- **Browser extension** – roast code directly on GitHub or Stack Overflow.
- **Multi‑language support** – judge in Spanish, French, German, etc.

---

## 🤝 Contributing

Contributions are welcome! Whether you want to add new patterns, achievements, or improve the UI.

1. **Fork** the repository.
2. **Create a branch**: `feature/amazing-feature` or `fix/bug-name`.
3. **Commit** using conventional commits: `feat: add Python sin patterns`, `fix: resolve typewriter timing`.
4. **Push** and open a **Pull Request**.
5. Ensure your code is clean, commented, and works in major browsers.

Please read CONTRIBUTING.md for detailed guidelines.

---

## 📐 Code Style

- **Formatting**: Consistent indentation (2 spaces), no trailing whitespace.
- **Naming**: camelCase for variables/functions, PascalCase for constructors, UPPER_SNAKE for constants.
- **Best practices**:
  - Use `const` and `let`, never `var` (ironic, we know).
  - Avoid global scope pollution; features are encapsulated in IIFEs or plain objects.
  - Comment complex regex patterns.
  - ARIA attributes where appropriate.

---

## 📚 Documentation

- **User docs**: This README serves as the primary user guide.
- **Developer docs**: Inline code comments and function headers explain each module.
- **Achievements list**: Full list in `achievementsData.js` with descriptions and unlock conditions.

---

## 📝 Changelog

See the Releases page for version history.

### v1.0.0 (Initial release)
- Static analysis (10+ patterns)
- Roast generator with severity levels
- Live execution sandbox
- Text‑to‑speech verdicts
- Shareable roast cards
- History timeline with comeback feature
- 52 achievements
- Fully responsive dark theme

---

## ❓ FAQ

**Q: Does it work offline?**  
A: Yes, all files are local. Text‑to‑speech may require an internet connection to download voices on first use.

**Q: Can I add my own insults?**  
A: Absolutely! Edit `roastGenerator.js` and add to the generic insult arrays. For pattern‑specific insults, modify `patterns.js`.

**Q: Is the code actually sent anywhere?**  
A: No, everything runs in your browser. No server, no tracking, no analytics.

**Q: What if live execution gets stuck in an infinite loop?**  
A: A 5‑second timeout kills the sandboxed iframe, and an error message is shown.

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| **Gavel button not responding** | Check browser console for errors. Ensure all scripts are loaded; opening via `file://` may cause issues with the sandboxed iframe. Use a local server. |
| **TTS doesn't speak** | Some browsers require user interaction before speech; click the page first. Also, not all browsers support the Web Speech API. |
| **Live execution shows "file:// not allowed"** | This is a security restriction. Run the app from an `http://` server (e.g., `python -m http.server`). |
| **Achievements not unlocking** | They are tracked in `localStorage`. Clearing your browser data resets progress. |

---

## 📄 License

Distributed under the **MIT License**. See LICENSE for more information.

---

## 👤 Author

**Affan Adil**  
- GitHub: @affan675  
- WakaTime: @affan675  
- CodePen: @affan675  
- Portfolio: affan675.github.io  
- Email: affanadil119@gmail.com

---

## 🙏 Acknowledgements

- Inspired by the countless code reviews that could have been roasts.
- Emoji icons from twemoji (used in achievement badges).
- This project stands on the shoulders of no frameworks — just pure vanilla JavaScript, as nature intended.

---

## 🆘 Support

- **Report a bug**: Open an issue
- **Request a feature**: Feature Request
- **Discussions**: GitHub Discussions
- **Direct contact**: affanadil119@gmail.com

---

## 📊 Project Statistics

[!GitHub release (latest by date)](https://github.com/affan675/roast_my_code/releases)
!GitHub all releases downloads
!GitHub contributors
!GitHub stars
!GitHub forks

---

<div align="center">
  <p>Maintained with ❤️ by <a href="https://github.com/affan675">Affan Adil</a></p>
  <p>
    <sub>⚖️ Open source – because even bad code deserves a fair trial.</sub>
  </p>
  <p>
    <a href="https://github.com/affan675/roast_my_code/stargazers">⭐ Star us on GitHub</a> •
    <a href="https://github.com/affan675/roast_my_code/fork">🔱 Fork the project</a>
  </p>
</div>
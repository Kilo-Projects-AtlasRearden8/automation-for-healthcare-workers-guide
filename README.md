# Automating Shift Paperwork for Nurses & Aides

A beginner-friendly manual for de-identified shift note drafting, end-of-shift summaries, and schedule messages — built for staff nurses, LPNs, and nursing assistants who currently write everything by hand after their shifts.

Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. Education only — not medical advice.

---

## Who this is for

You're a nurse, LPN, or nursing aide, and after every shift you still have paperwork to finish: progress notes, a summary for the charge nurse, maybe a text to your unit coordinator about the schedule. Today you write it all by hand, often on your own time, and it eats into the rest you deserve after a long shift.

This guide is for anyone who isn't technical and has never used AI tools. If you can download an app from an app store, you can follow these steps. No credit card, no paid subscription, no prior experience needed.

---

## What this is

This manual walks you through setting up free, private tools on your own phone or home computer so you can draft de-identified shift notes, write report summaries, and send schedule messages faster — without typing everything from scratch after every shift.

**Privacy rule: no patient names.** Never type a patient's real name, date of birth, room number, or any detail that could identify a real patient into any notes app or AI tool.

Everything here is education only. It does not replace your employer's documentation, privacy, or scheduling policies. When in doubt, follow your facility's rules.

---

## Where AI fits in

Asdale Dynamics, LLC is founded by Dylan Asdale, a registered nurse turned AI author. His book *The Massive AI Manual* and his hub site at dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

This guide follows that same spirit. It isn't about replacing your clinical judgment with AI. It's about giving you practical, privacy-first tools — many of them local and offline — so you can spend less time on paperwork and more time resting. The same local-first, privacy-first thinking applies whether you're using a simple notes app or exploring local AI later on.

---

## What's inside

| Folder | Contents |
|--------|----------|
| `docs/` | Beginner manual in Markdown: setup, note drafting, summaries & schedules, printable templates |
| `site/` | Static HTML version of the same manual (works offline in any browser) |
| `tests/` | Automated offline tests (run with `node --test`) |
| `LICENSE` | MIT License |
| `idea.md` | Step-0 idea record with verdict |

---

## Usage

Open the manual offline in any web browser — nothing to install, no server, no internet needed:

```bash
# From this folder, open the HTML site
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or read the Markdown docs directly:

```bash
# List the docs
ls docs/

# Read a doc
cat docs/setup.md
```

### Try the workflow

1. Open `site/index.html` in your browser.
2. Follow the **Setup** page to install a free notes app (Obsidian on computer, Standard Notes on phone).
3. Copy a template from **Printable Templates** into your new note.
4. Practice with the worked examples on **Note Drafting** and **Summaries & Schedules**.
5. Keep the **Printable Templates** page open (or print it) for use after shifts.

### No install needed

The `site/` folder is plain HTML. Copy it to a phone, tablet, or break-room computer and open it in any browser. No build step, no account, no internet connection required.

---

## Automated tests

Run the offline test suite:

```bash
node --test tests/
```

Expected output: all tests pass, no failures. Tests verify that docs exist, the word count exceeds 3000 words, internal links resolve, the README has a Usage section, and the LICENSE contains the exact copyright line.

---

## Credit

This guide is published by **Asdale Dynamics, LLC** (Dylan Asdale, founder — Indiana, formed October 2026). Beginner-friendly AI education, plain English, step by step.

Style: clear, warm, polished, tested, local-first. No secrets, API keys, or personal data in any file.

---

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

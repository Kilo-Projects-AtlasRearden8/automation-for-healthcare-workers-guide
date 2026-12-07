# Automating Shift Paperwork for Nurses & Aides

A beginner manual for de-identified note drafting, end-of-shift summaries, and schedule messages — built for staff nurses, LPNs, and nursing assistants who currently write everything by hand after their shifts.

Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. Education only — not medical advice.

---

## What this is

This manual shows healthcare workers how to set up free, private tools on their own phone or home computer so they can draft de-identified shift notes, write report summaries, and send schedule messages faster — without typing everything from scratch after every shift.

**Privacy rule: no patient names.** Never type a patient's real name, date of birth, room number, or any detail that could identify a real patient into any notes app or AI tool.

Everything here is education only. It does not replace your employer's documentation, privacy, or scheduling policies.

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

Open the manual offline in any web browser:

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

The `site/` folder is plain HTML. No build step, no server, no internet connection required after you copy the folder to your device.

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

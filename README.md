# 🎨 Color Recognition Game

A simple, fun browser-based game that tests how well you can identify colors. No installs, no dependencies — just open and play.

---

## 🕹️ How to Play

1. A colored box appears on the screen.
2. Choose the correct color name from the four buttons: **Red**, **Blue**, **Green**, or **Yellow**.
3. Instant feedback tells you if you were right or wrong.
4. After **10 rounds**, you get a final score with a message based on how well you did.
5. The game resets automatically so you can try again.

### Scoring

| Score | Message |
|-------|---------|
| 0–4   | You might want to check your vision 😅 |
| 5–7   | Not bad, keep practicing! |
| 8–9   | Great job! |
| 10    | Perfect! 🎉 |

---

## 🚀 Getting Started

No build step required. Just open `index.html` in any modern browser:

```
# Option 1: double-click index.html in your file explorer

# Option 2: serve it locally (e.g. with VS Code Live Server, Python, etc.)
python -m http.server 8080
# then visit http://localhost:8080
```

---

## 🗂️ Project Structure

```
Color-Management/
├── index.html          # Game UI — layout, buttons, score display, footer
├── styles.css          # Responsive styles using CSS Grid, clamp(), and transitions
├── app.js              # Game logic — color selection, answer checking, scoring
├── update-footer.ps1   # PowerShell script that stamps the footer with the current date/time
└── git_hooks/
    └── pre-commit      # Git hook that runs the footer script before every commit
```

---

## 🧠 How It Works — Technical Overview

### Game Logic (`app.js`)

- **Color pool**: four hex values — `#FF0000` (Red), `#0000FF` (Blue), `#00FF00` (Green), `#FFFF00` (Yellow).
- On each turn, a random index is picked and applied as the background color of the color box.
- Each answer button holds a `data-value` attribute (0–3) matching the color array index. When clicked, the value is compared against the current index to determine correctness.
- After 10 questions, an `alert` displays the final score message and the game resets.

### Responsive Styling (`styles.css`)

- Layout uses **Flexbox** and **CSS Grid** (2-column answer grid).
- Font sizes and button padding use **`clamp()`** so the UI scales smoothly from mobile to desktop.
- The color box uses **`aspect-ratio: 3 / 2`** to maintain its shape at any width.
- Hover and active states on buttons use **`transform: scale()`** for tactile feedback.
- Feedback icons (`✓` / `✗`) are shown/hidden with JavaScript and auto-hide after 800 ms.

### Automated Footer (`update-footer.ps1` + `git_hooks/pre-commit`)

Every time a commit is made, the pre-commit hook:
1. Runs `update-footer.ps1` (PowerShell), which finds the `<span id="InsertDateHere">` element in `index.html` and replaces its content with the current date and time.
2. Stages the updated `index.html` automatically with `git add`.

This keeps the footer in the live page always in sync with the latest commit timestamp.

---

## ⚙️ Installing the Git Hook

The hook lives in `git_hooks/` rather than `.git/hooks/` so it can be version-controlled. To activate it locally, run:

```bash
# From the repository root
cp git_hooks/pre-commit .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

> **Note:** The hook requires **PowerShell** (available on Windows by default, and installable on macOS/Linux via [PowerShell Core](https://github.com/PowerShell/PowerShell)).

---

## 🛠️ Built With

| Technology | Role |
|------------|------|
| HTML5      | Structure and semantics |
| CSS3       | Layout, responsiveness, animations |
| Vanilla JavaScript | Game logic, DOM manipulation |
| PowerShell | Automated footer timestamp update |
| Git Hooks  | Pre-commit automation |

---

## 👤 Author

**Stefan Stafie** — [GitHub](https://github.com/StefanStafie/Color-Management)

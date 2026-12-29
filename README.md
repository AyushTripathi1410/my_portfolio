# Ayush Tripathi: portfolio

My personal portfolio website. It is plain HTML, CSS and JavaScript, with no framework, build step or packages to install.

## Run it

Open `index.html` in a browser. Or start a small local server from this folder:

```bash
python3 -m http.server 8000
```

Then go to <http://localhost:8000>.

## What's interactive

| Part | What it does | File |
|---|---|---|
| Opening board | Visitors place walls, and a breadth-first search finds the shortest path | `js/board.js` |
| Candidate Data Transformer | Groups 8 records into people with name similarity and Union-Find | `js/merge-demo.js` |
| VulnScanner AI | Runs simple checks on made-up website replies | `js/scanner-demo.js` |
| Car Rental Platform | Shows how two approvals for one car are kept apart | `js/booking-demo.js` |
| Skills | Shows where each skill was used | `js/skills.js` |
| Tabs | Used in the projects and the work section | `js/tabs.js` |
| Copy buttons and menu | Copies contact details and highlights the current section | `js/page.js` |

All demo data is made up. Nothing a visitor types or clicks leaves the page.

## Folder structure

```text
index.html        Page content
css/style.css     Colours, layout and type
js/               One file for each interactive part
  utils.js        Shared helpers, loaded first
images/           Screenshots of the real apps, with sample data
```

## Change something

- **Text:** edit `index.html`.
- **Colours:** edit the variables in the first `:root` block of `css/style.css`.
- **Skills:** edit the list at the top of `js/skills.js`.
- **Screenshots:** replace the files in `images/` and keep the same names.

The fonts, Gabarito and Geist, load from Google Fonts. Without internet access, the page uses the system font.

## Accessibility

Tabs, buttons and sliders work with the keyboard. Animations are turned off for visitors who ask for reduced motion.

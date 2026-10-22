# ESSEC Digital Lab

**Learn by Building. Master by Doing.**

An interactive learning site for the ESSEC *Digital Platforms* course: one tab per guest speaker session, each with a short game to consolidate what was taught.

## Session 01 · From Idea to Launch (LaunchLab, 9 October)

The learner plays the founder of **NoteSwap**, a website where students share revision notes, and takes it from idea to live product:

| Mission | Tool | Activity | Milestone |
|---|---|---|---|
| 01 | Claude Design | Pick the ingredients of a strong prompt | Product Designed |
| 02 | Claude Code | Choose the right file: HTML, CSS or JavaScript | Prototype Built |
| 03 | GitHub | Put the clone → commit → push → pull request → merge workflow in order | Team Collaboration Ready |
| 04 | Vercel | Deployment simulator: GitHub → Vercel → live site | Website Live |
| 05 | Supabase | Product decisions on accounts, tokens and databases | User Accounts Enabled |

Every tap gets instant feedback, each mission ends with its key takeaway, and the best score (out of 26) is saved in the browser.

## How it was built

1. **Claude Design**: visual design and clickable prototype.
2. **Claude Code**: turned into this static site (`index.html`, `styles.css`, `script.js`).
3. **GitHub**: this repository.
4. **Vercel**: imported from this repository; every push redeploys the live site.

## Adding a session

Add the session's content and missions in `script.js`, a render function for its page, and a link in the navigation in `index.html`.

## Run locally

Open `index.html` in a browser. No build step, no dependencies.

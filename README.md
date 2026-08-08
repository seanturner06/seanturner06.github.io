# Sean Turner — Portfolio

A portfolio site with personality. Leads with the work — selected projects and
experience — then shows the human behind the code: favorite movies, TV shows,
food, and hobbies. White / black / green, Space Grotesk + Space Mono.
Single page, fully responsive, no build step.

## ✏️ Editing your content

**Everything you'd change lives in one file: [`data.js`](data.js).**

- `name`, `highlight`, `role`, `location`, `headline`, `tags` — the hero (`highlight` is the word that gets the green marker; `headline` is the big value-prop line)
- `intro[]` — your intro (one string per paragraph)
- `resumeUrl` — drop a PDF in this folder and point here to show a Résumé button
- `projects[]` — `{ name, blurb, tech, link, demo, featured }` (`featured: true` sorts to the top)
- `experience[]` — `{ role, company, period, summary, highlights }` (most recent first)
- `movies[]` — `{ title, year, note }`
- `shows[]` — `{ title, note }`
- `food[]` — `{ name, note }`  (rendered as a menu)
- `hobbies[]` — `{ name, note }`
- `email`, `links` — contact + social (leave any link `""` to hide it; `letterboxd` is optional)

Save and refresh. That's it. Counts and numbers update automatically.

## 🧭 Page order

Hero → **Selected work** → **Experience** → Beyond code (Movies · Shows · Food · Hobbies) → Contact.

## 🎨 The look

- **White / black / green** — one accent color, used with intent
- **Space Grotesk** for type, **Space Mono** for labels
- Chunky black borders, hard green hover shadows, an inverted black "menu" for food
- Add or remove items in any list and the counts/numbers update automatically

## ▶️ Running locally

Open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## 🌐 Deploying

Zero-config static site — works anywhere.

**GitHub Pages**
```bash
git init && git add . && git commit -m "Launch personal site"
git branch -M main
git remote add origin https://github.com/YOURNAME/YOURREPO.git
git push -u origin main
# Repo Settings → Pages → deploy from main / root
```

**Netlify / Vercel** — drag the folder in, or connect the repo. No build command; publish directory is the project root.

## Files

| File | Purpose |
|------|---------|
| `data.js` | **Your content — edit this.** |
| `index.html` | Page structure |
| `styles.css` | Styling |
| `main.js` | Renders content + interactivity |

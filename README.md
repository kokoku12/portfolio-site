# Rich Neil Zuniga — personal site

A calm, beige, easy-to-read personal website for my **blog**, **portfolio**, and **writing**.
Plain HTML/CSS/JS — no build step, no frameworks. It runs anywhere that can serve static files.

---

## 🚀 Preview it locally (do this first)

The blog loads `.md` files with JavaScript, and browsers block that when you open the file
directly (`file://`). So run a tiny local server instead. Pick whichever you have:

**Python** (already on most machines):
```bash
cd portfolio-site
python -m http.server 8000
```
Then open <http://localhost:8000>

**Node** (if you have it):
```bash
npx serve portfolio-site
```

**VS Code:** install the “Live Server” extension, right-click `index.html` → *Open with Live Server*.

> The rest of the pages (Home, Portfolio, Writing, About) work even by double-clicking —
> only the blog needs the local server.

---

## ✍️ Add a new blog post (2 steps)

1. **Create** `posts/my-post-name.md` and write in Markdown.
2. **Register** it by adding an entry to the **top** of the list in `posts/posts.json`:

```json
{
  "slug": "my-post-name",
  "title": "My Post Title",
  "date": "2026-07-01",
  "excerpt": "One sentence shown on the blog list.",
  "tags": ["tag1", "tag2"]
}
```

- `slug` **must match** the filename without `.md`.
- Newest `date` automatically shows first (format: `YYYY-MM-DD`).
- Done — refresh the page.

### Markdown quick reference
```
# Heading        ## Subheading
**bold**   *italic*   [link](https://…)
> quote
- bullet list
1. numbered list
![image alt text](assets/photo.jpg)
```

---

## 🎨 Make it yours

| What | Where |
|------|-------|
| Your name / brand | search & replace “Rich Neil Zuniga” in the `.html` files |
| Tagline | search “thoughts, work & words” |
| Colors / theme | `css/styles.css` → the `:root { … }` block at the top |
| Social links | edit the `href="…"` on the `.social` links in `index.html` & `about.html` |
| About text | `about.html` |
| Portfolio projects | `portfolio.html` — copy a `.card` block per project |
| Writing pieces | `writing.html` |
| Photos / images | drop files in `assets/`, reference as `assets/yourfile.jpg` |

The site auto-switches to a **dark version** of the palette if the visitor's device is in dark mode.

---

## 🌐 Deploy for free (pick one — the files are identical for all)

### GitHub Pages
1. Create a repo, push this folder's contents.
2. Repo **Settings → Pages → Build from a branch → `main` / root**.
3. Live at `https://<username>.github.io/<repo>/` in ~1 min.
   (The included `.nojekyll` file makes sure everything serves correctly.)

### Netlify
1. Go to <https://app.netlify.com/drop> and **drag the `portfolio-site` folder in**. Done.
2. Or connect the GitHub repo for auto-deploys. No build command; publish directory = root.

### Vercel
1. <https://vercel.com> → **Add New → Project** → import the repo.
2. Framework preset: **Other**. No build command. Deploy.

All three support a **custom domain** later (e.g. `richneilzuniga.com`) in their dashboard.

---

## 📁 Structure
```
portfolio-site/
├── index.html      Home (hero, latest posts, links)
├── blog.html       Blog list (auto-built from posts.json)
├── post.html       Renders a single post  (post.html?slug=…)
├── portfolio.html  Projects
├── writing.html    Creative writing
├── about.html      About + contact + socials
├── css/styles.css  The whole theme
├── js/main.js      Nav, scroll animations
├── js/blog.js      Markdown blog engine
├── posts/          Your .md posts + posts.json index
└── assets/         Images
```

Enjoy your quiet corner of the internet. 🤎

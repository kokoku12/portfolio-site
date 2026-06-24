/* Blog engine — no build step required.
   - Reads posts/posts.json (your list of posts)
   - blog.html  : renders the grid of post cards
   - post.html  : loads posts/<slug>.md and renders it with marked + DOMPurify
   - index.html : (optional) renders the latest few posts where #latest-posts exists
*/
(function () {
  "use strict";

  const INDEX_URL = "posts/posts.json";

  function fmtDate(iso) {
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }

  function postCard(p) {
    const tags = (p.tags || []).map((t) => `<span class="tag">${t}</span>`).join("");
    return `
      <a class="card reveal" href="post.html?slug=${encodeURIComponent(p.slug)}">
        <span class="card__meta">${fmtDate(p.date)}</span>
        <h3>${p.title}</h3>
        <p class="card__excerpt">${p.excerpt || ""}</p>
        ${tags ? `<div class="tags">${tags}</div>` : ""}
        <span class="card__more">Read</span>
      </a>`;
  }

  function revealNew(scope) {
    if (!("IntersectionObserver" in window)) {
      scope.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    scope.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  async function loadIndex() {
    const res = await fetch(INDEX_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error("Could not load posts.json");
    const posts = await res.json();
    // newest first
    return posts.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  }

  /* ---- blog.html : full list ---- */
  async function renderList(el) {
    try {
      const posts = await loadIndex();
      if (!posts.length) {
        el.innerHTML = `<p class="state muted">No posts yet — check back soon.</p>`;
        return;
      }
      el.innerHTML = `<div class="grid grid--3">${posts.map(postCard).join("")}</div>`;
      revealNew(el);
    } catch (err) {
      el.innerHTML = `<p class="state muted">Couldn't load posts. If you opened the file directly,
        run a local server (see README) — browsers block file access otherwise.</p>`;
      console.error(err);
    }
  }

  /* ---- index.html : latest N ---- */
  async function renderLatest(el) {
    const n = parseInt(el.dataset.count || "3", 10);
    try {
      const posts = (await loadIndex()).slice(0, n);
      if (!posts.length) { el.innerHTML = `<p class="muted">Posts coming soon.</p>`; return; }
      el.innerHTML = `<div class="grid grid--3">${posts.map(postCard).join("")}</div>`;
      revealNew(el);
    } catch (err) {
      el.innerHTML = `<p class="muted">Posts coming soon.</p>`;
      console.error(err);
    }
  }

  /* ---- post.html : single article ---- */
  async function renderPost(el) {
    const slug = new URLSearchParams(location.search).get("slug");
    if (!slug) { el.innerHTML = `<p class="state muted">No post specified.</p>`; return; }

    try {
      const posts = await loadIndex();
      const meta = posts.find((p) => p.slug === slug);
      const res = await fetch(`posts/${slug}.md`, { cache: "no-cache" });
      if (!res.ok) throw new Error("missing markdown");
      const md = await res.text();

      const words = md.trim().split(/\s+/).filter(Boolean).length;
      const mins = Math.max(1, Math.round(words / 200));
      const readtime = `<span class="readtime">${mins} min read</span>`;

      const html = DOMPurify.sanitize(marked.parse(md));
      const title = meta ? meta.title : slug;
      const tags = meta && meta.tags ? meta.tags.map((t) => `<span class="tag">${t}</span>`).join("") : "";

      document.title = `${title} · Rich Neil Zuniga`;
      el.innerHTML = `
        <article class="article">
          <a class="backlink" href="blog.html">All posts</a>
          <header class="article__header">
            <h1>${title}</h1>
            <div class="article__meta">${meta ? fmtDate(meta.date) : ""}${readtime}</div>
            ${tags ? `<div class="tags" style="margin-top:.8rem">${tags}</div>` : ""}
          </header>
          <div class="article__body">${html}</div>
          <hr style="margin-top:3rem">
          <a class="backlink" href="blog.html">All posts</a>
        </article>`;
    } catch (err) {
      el.innerHTML = `<p class="state muted">Post not found, or it couldn't load.
        <br><a href="blog.html">Back to the blog</a></p>`;
      console.error(err);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const list = document.getElementById("post-list");
    const latest = document.getElementById("latest-posts");
    const single = document.getElementById("post");
    if (list) renderList(list);
    if (latest) renderLatest(latest);
    if (single) renderPost(single);
  });
})();

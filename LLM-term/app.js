(function () {
  "use strict";

  const CATS = window.CATEGORIES || [];
  const TERMS = window.TERMS || [];
  const REFS = window.REFS || {};
  const catMap = Object.fromEntries(CATS.map((c) => [c.key, c]));

  const state = { query: "", cat: "all", year: "all", view: "card" };

  const el = {
    search: document.getElementById("search"),
    clearSearch: document.getElementById("clear-search"),
    catNav: document.getElementById("cat-nav"),
    yearNav: document.getElementById("year-nav"),
    stats: document.getElementById("stats"),
    container: document.getElementById("terms-container"),
    empty: document.getElementById("empty"),
    resultInfo: document.getElementById("result-info"),
    totalCount: document.getElementById("total-count"),
    themeToggle: document.getElementById("theme-toggle"),
    viewCard: document.getElementById("view-card"),
    viewList: document.getElementById("view-list"),
  };

  // ---------- init nav ----------
  function catCount(key) {
    return TERMS.filter((t) => t.cat === key).length;
  }

  function buildCatNav() {
    const all = document.createElement("button");
    all.className = "cat-item active";
    all.dataset.cat = "all";
    all.innerHTML = `<span>🗂️</span><span>全部</span><span class="count">${TERMS.length}</span>`;
    el.catNav.appendChild(all);
    CATS.forEach((c) => {
      const b = document.createElement("button");
      b.className = "cat-item";
      b.dataset.cat = c.key;
      b.innerHTML = `<span>${c.icon}</span><span>${c.name}</span><span class="count">${catCount(c.key)}</span>`;
      el.catNav.appendChild(b);
    });
    el.catNav.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-item");
      if (!btn) return;
      state.cat = btn.dataset.cat;
      document.querySelectorAll(".cat-item").forEach((n) => n.classList.toggle("active", n === btn));
      render();
    });
  }

  function buildYearNav() {
    const years = [...new Set(TERMS.map((t) => t.year))].sort();
    const mk = (val, label) => {
      const c = document.createElement("button");
      c.className = "year-chip" + (val === "all" ? " active" : "");
      c.dataset.year = val;
      c.textContent = label;
      return c;
    };
    el.yearNav.appendChild(mk("all", "全部"));
    years.forEach((y) => el.yearNav.appendChild(mk(String(y), String(y))));
    el.yearNav.addEventListener("click", (e) => {
      const btn = e.target.closest(".year-chip");
      if (!btn) return;
      state.year = btn.dataset.year;
      document.querySelectorAll(".year-chip").forEach((n) => n.classList.toggle("active", n === btn));
      render();
    });
  }

  // ---------- filtering ----------
  function matches(t) {
    if (state.cat !== "all" && t.cat !== state.cat) return false;
    if (state.year !== "all" && String(t.year) !== state.year) return false;
    if (state.query) {
      const q = state.query.toLowerCase();
      const hay = (t.term + " " + t.en + " " + t.desc).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function highlight(text) {
    if (!state.query) return escapeHtml(text);
    const q = state.query;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return escapeHtml(text);
    return (
      escapeHtml(text.slice(0, idx)) +
      "<mark>" +
      escapeHtml(text.slice(idx, idx + q.length)) +
      "</mark>" +
      escapeHtml(text.slice(idx + q.length))
    );
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  // ---------- render ----------
  function refsHtml(t) {
    const refs = REFS[t.term];
    if (!refs || !refs.length) return "";
    const links = refs
      .map((r) => `<a class="term-ref" href="${r.u}" target="_blank" rel="noopener">🔗 ${escapeHtml(r.t)}</a>`)
      .join("");
    return `<div class="term-refs">${links}</div>`;
  }

  function cardHtml(t) {
    return `<article class="term-card">
      <div class="term-head">
        <span class="term-name">${highlight(t.term)}</span>
        <span class="term-en">${highlight(t.en)}</span>
        <span class="term-year">${t.year}</span>
      </div>
      <p class="term-desc">${highlight(t.desc)}</p>
      ${refsHtml(t)}
    </article>`;
  }

  function render() {
    const list = TERMS.filter(matches);
    el.container.className = "terms-container " + (state.view === "card" ? "card-view" : "list-view");

    if (list.length === 0) {
      el.container.innerHTML = "";
      el.empty.classList.remove("hidden");
    } else {
      el.empty.classList.add("hidden");
      // group by category when browsing "all", otherwise flat
      if (state.cat === "all" && !state.query && state.year === "all") {
        el.container.className = "terms-container";
        el.container.innerHTML = CATS.map((c) => {
          const items = list.filter((t) => t.cat === c.key);
          if (!items.length) return "";
          const inner = items.map(cardHtml).join("");
          return `<section class="cat-group">
            <h3 class="cat-group-title">${c.icon} ${c.name} <span class="g-count">${items.length} 个</span></h3>
            <div class="terms-container card-view">${inner}</div>
          </section>`;
        }).join("");
      } else {
        el.container.innerHTML = list.map(cardHtml).join("");
      }
    }

    const parts = [];
    parts.push(`共 <b>${list.length}</b> 个名词`);
    if (state.cat !== "all") parts.push(catMap[state.cat] ? catMap[state.cat].name : "");
    if (state.year !== "all") parts.push(state.year + " 年");
    if (state.query) parts.push(`匹配 “${escapeHtml(state.query)}”`);
    el.resultInfo.innerHTML = parts.filter(Boolean).join(" · ");
  }

  // ---------- events ----------
  let debounce;
  el.search.addEventListener("input", (e) => {
    clearTimeout(debounce);
    const v = e.target.value;
    el.clearSearch.classList.toggle("show", v.length > 0);
    debounce = setTimeout(() => {
      state.query = v.trim();
      render();
    }, 120);
  });
  el.clearSearch.addEventListener("click", () => {
    el.search.value = "";
    state.query = "";
    el.clearSearch.classList.remove("show");
    el.search.focus();
    render();
  });

  el.viewCard.addEventListener("click", () => setView("card"));
  el.viewList.addEventListener("click", () => setView("list"));
  function setView(v) {
    state.view = v;
    el.viewCard.classList.toggle("active", v === "card");
    el.viewList.classList.toggle("active", v === "list");
    render();
  }

  // theme
  const savedTheme = localStorage.getItem("llmwiki-theme");
  if (savedTheme === "dark") setTheme("dark");
  el.themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    setTheme(cur === "dark" ? "light" : "dark");
  });
  function setTheme(mode) {
    if (mode === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      el.themeToggle.textContent = "☀️";
    } else {
      document.documentElement.removeAttribute("data-theme");
      el.themeToggle.textContent = "🌙";
    }
    localStorage.setItem("llmwiki-theme", mode);
  }

  // keyboard: "/" focuses search
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== el.search) {
      e.preventDefault();
      el.search.focus();
    }
  });

  // ---------- boot ----------
  buildCatNav();
  buildYearNav();
  el.totalCount.textContent = TERMS.length;
  el.stats.innerHTML = `📊 ${TERMS.length} 个名词 · ${CATS.length} 个分类<br/>⏳ 覆盖 2022–2026<br/>⌨️ 按 <b>/</b> 快速搜索`;
  render();
})();

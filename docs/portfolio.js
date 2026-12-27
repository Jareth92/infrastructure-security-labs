"use strict";
(() => {
  const labs = Array.isArray(window.LAB_CATALOG) ? window.LAB_CATALOG : [];
  const base = "https://github.com/Jareth92/infrastructure-security-labs/";
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const link = (cls, text, href) => {
    const node = el("a", cls, text);
    node.href = href;
    return node;
  };
  const branchLink = (kind, path) => {
    if (!path || !/^[a-zA-Z0-9_.\-/]+$/.test(path) || path.includes("..")) return base;
    return base + kind + "/main/" + path;
  };
  const grid = $("lab-grid");
  const filters = $("filters");
  const modal = $("lab-dialog");
  const content = $("dialog-content");
  const filterButtons = new Map();
  let active = "All";
  let lastFocused = null;
  const catalog = labs.slice().sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));

  function makeCard(lab) {
    const article = el("article", "lab-card");
    article.dataset.id = lab.id;
    const body = el("div", "card-content");
    const header = el("div", "card-heading");
    header.append(el("span", "lab-id", "LAB-" + lab.id));
    const status = el("span", "lab-status", lab.status);
    status.dataset.status = lab.status;
    header.append(status);
    body.append(header, el("h3", "", lab.title), el("p", "card-desc", lab.description));
    const tags = el("div", "tags");
    tags.setAttribute("aria-label", "Technologies");
    lab.tools.forEach((tool) => tags.append(el("span", "tag", tool)));
    body.append(tags);
    const stats = el("div", "card-stats");
    lab.metrics.forEach((metric) => {
      const block = el("div", "card-stat");
      block.append(el("strong", "", metric.value), el("span", "", metric.label));
      stats.append(block);
    });
    body.append(stats);
    const foot = el("div", "card-footer");
    const btn = el("button", "detail-button", "View lab details →");
    btn.type = "button";
    btn.setAttribute("aria-label", "View details for " + lab.title);
    btn.addEventListener("click", () => openDetails(lab, btn));
    foot.append(btn, link("text-link", "GitHub ↗", branchLink("tree", lab.repoPath)));
    article.append(body, foot);
    return article;
  }

  function openDetails(lab, trigger) {
    if (typeof modal.showModal !== "function") {
      window.location.assign(branchLink("tree", lab.repoPath));
      return;
    }
    lastFocused = trigger;
    content.replaceChildren();
    content.append(el("div", "lab-id", "LAB-" + lab.id + " · " + lab.status));
    const title = el("h2", "", lab.title);
    title.id = "dialog-title";
    content.append(title, el("p", "", lab.description));
    content.append(el("h3", "", "Architecture"), el("p", "", lab.architecture));
    const list = (heading, items) => {
      content.append(el("h3", "", heading));
      const ul = el("ul");
      items.forEach((item) => ul.append(el("li", "", item)));
      content.append(ul);
    };
    list("Observed outcomes", lab.findings);
    list("Limitations", lab.limitations);
    const links = el("div", "detail-links");
    links.append(link("button primary", "Full case study ↗", branchLink("tree", lab.repoPath)));
    if (lab.resultsPath) links.append(link("button secondary", "Results data ↗", branchLink("blob", lab.resultsPath)));
    if (lab.activityPath) links.append(link("button secondary", "Activity log ↗", branchLink("blob", lab.activityPath)));
    content.append(links);
    modal.showModal();
    $("close-dialog").focus();
  }

  function showFilter(category) {
    active = category;
    const shown = catalog.filter((lab) => active === "All" || lab.categories.includes(active));
    grid.replaceChildren(...shown.map(makeCard));
    filterButtons.forEach((button, name) => button.setAttribute("aria-pressed", String(name === active)));
    $("results-summary").textContent = "Showing " + shown.length + " of " + catalog.length + " labs.";
    if (!shown.length) grid.append(el("p", "noscript-note", "No labs in this category yet."));
  }

  const categories = ["All", ...new Set(catalog.flatMap((lab) => lab.categories))];
  categories.forEach((category) => {
    const btn = el("button", "filter", category);
    btn.type = "button";
    btn.dataset.category = category;
    btn.setAttribute("aria-pressed", String(category === active));
    btn.addEventListener("click", () => showFilter(category));
    filters.append(btn);
    filterButtons.set(category, btn);
  });
  $("lab-count").textContent = String(catalog.length);
  $("year").textContent = String(new Date().getFullYear());
  $("close-dialog").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => { if (event.target === modal) modal.close(); });
  modal.addEventListener("close", () => { if (lastFocused) lastFocused.focus(); lastFocused = null; });
  showFilter("All");
})();

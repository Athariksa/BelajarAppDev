// glossary.js -- searchable glossary grid with a "mark as known" toggle per term,
// used both as a study tool and as the source of truth for the dashboard's
// "glossary terms learned" stat.

let _glossarySearch = "";
let _glossaryCategory = "all";

function renderGlossaryCard(entry) {
  const known = isGlossaryKnown(entry.id);
  return `
    <article class="card glossary-card ${known ? "glossary-card-known" : ""}">
      <div class="glossary-card-top">
        <span class="chip muted-chip">${entry.category}</span>
        ${known ? '<span class="status-badge status-completed">Known</span>' : ""}
      </div>
      <h3>${entry.term}</h3>
      <p>${entry.definition}</p>
      <div class="analogy-box small-box">
        <div class="box-label">💡 Analogy</div>
        <p>${entry.analogy}</p>
      </div>
      <p class="glossary-example"><em>Example:</em> ${entry.example}</p>
      <button type="button" class="btn ${known ? "btn-secondary" : "btn-success"} btn-small" data-toggle-known="${entry.id}">
        ${known ? "Unmark as known" : "Mark as known"}
      </button>
    </article>`;
}

function renderGlossaryFilters() {
  const categories = [...new Set(GLOSSARY_DATA.map((g) => g.category))];
  const allBtn = `<button type="button" class="filter-chip ${_glossaryCategory === "all" ? "active" : ""}" data-glossary-filter="all">All categories</button>`;
  const catBtns = categories
    .map(
      (c) =>
        `<button type="button" class="filter-chip ${_glossaryCategory === c ? "active" : ""}" data-glossary-filter="${c}">${c}</button>`
    )
    .join("");
  return `<div class="filter-row">${allBtn}${catBtns}</div>`;
}

function renderGlossaryPage() {
  const container = document.getElementById("glossary-content");
  if (!container) return;

  const knownCount = Object.keys(getProgress().knownGlossary).length;

  container.innerHTML = `
    <div class="page-intro">
      <h2>Glossary</h2>
      <p>${GLOSSARY_DATA.length} beginner app-dev terms, plain-English definitions, with analogies and example sentences. ${knownCount} marked as known so far.</p>
      <input type="search" class="search-input" id="glossary-search-input" placeholder="Search the glossary (e.g. 'token', 'database', 'props')..." value="${_glossarySearch}" />
    </div>
    ${renderGlossaryFilters()}
    <div class="glossary-grid" id="glossary-grid"></div>
  `;

  document.getElementById("glossary-search-input").addEventListener("input", (e) => {
    _glossarySearch = e.target.value;
    renderGlossaryGrid();
  });
  container.querySelectorAll("[data-glossary-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      _glossaryCategory = btn.getAttribute("data-glossary-filter");
      renderGlossaryPage();
    });
  });

  renderGlossaryGrid();
}

function renderGlossaryGrid() {
  const grid = document.getElementById("glossary-grid");
  if (!grid) return;
  const query = _glossarySearch.trim().toLowerCase();

  const filtered = GLOSSARY_DATA.filter((entry) => {
    const matchesCategory = _glossaryCategory === "all" || entry.category === _glossaryCategory;
    const matchesQuery =
      !query || entry.term.toLowerCase().includes(query) || entry.definition.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = filtered.length
    ? filtered.map(renderGlossaryCard).join("")
    : `<p class="empty-state">No terms match "${escapeHtml(query)}" yet. Try a different word, or check the AI Prompt Library to ask "Explain a concept simply."</p>`;

  grid.querySelectorAll("[data-toggle-known]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleGlossaryKnown(btn.getAttribute("data-toggle-known"));
      renderGlossaryPage();
    });
  });
}

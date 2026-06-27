// terms.js -- wraps known glossary terms inside any text with a styled, tooltip-bearing
// <span class="term"> so beginners can hover (or tap) any jargon word and see a quick
// reminder of what it means, without leaving the page.

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Build once, sorted longest-term-first so "Environment Variable" matches before "Environment".
let _sortedGlossaryCache = null;
function getSortedGlossary() {
  if (!_sortedGlossaryCache) {
    _sortedGlossaryCache = [...GLOSSARY_DATA].sort((a, b) => b.term.length - a.term.length);
  }
  return _sortedGlossaryCache;
}

// Takes plain text, returns an HTML string with glossary terms wrapped in <span class="term">.
function highlightTerms(text) {
  if (!text) return "";
  let safe = escapeHtml(text);
  const used = new Set(); // avoid re-wrapping a term inside a term we already wrapped

  getSortedGlossary().forEach((entry) => {
    const termKey = entry.term.toLowerCase();
    if (used.has(termKey)) return;
    const pattern = new RegExp(`\\b(${escapeRegExp(entry.term)})\\b`, "i");
    if (pattern.test(safe)) {
      safe = safe.replace(
        pattern,
        `<span class="term" data-term-id="${entry.id}" title="${escapeHtml(entry.definition)}">$1</span>`
      );
      used.add(termKey);
    }
  });

  return safe;
}

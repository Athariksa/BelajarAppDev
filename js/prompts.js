// prompts.js -- AI Prompt Library: copyable prompt cards grouped by category,
// each with a one-click "Copy prompt" button (CopyPromptBox component).

function renderPromptCard(p) {
  // Use a unique id per textarea so the copy button can find it without globals.
  return `
    <article class="card prompt-card">
      <div class="chip muted-chip">${p.category}</div>
      <h3>${p.title}</h3>
      <p class="prompt-when"><strong>When to use it:</strong> ${p.whenToUse}</p>
      <div class="copy-prompt-box">
        <pre class="prompt-text" id="prompt-text-${p.id}">${escapeHtml(p.prompt)}</pre>
        <button type="button" class="btn btn-primary btn-small copy-btn" data-copy-target="prompt-text-${p.id}">📋 Copy prompt</button>
      </div>
    </article>`;
}

function renderPromptsPage() {
  const container = document.getElementById("prompts-content");
  if (!container) return;

  const categories = [...new Set(PROMPTS_DATA.map((p) => p.category))];

  container.innerHTML = `
    <div class="page-intro">
      <h2>AI Prompt Library</h2>
      <p>Copy-paste prompts for Claude Code (or any AI assistant). Fill in the [BRACKETS] with your own details before sending.</p>
    </div>
    ${categories
      .map(
        (cat) => `
      <h3 class="prompt-category-heading">${cat}</h3>
      <div class="prompt-grid">
        ${PROMPTS_DATA.filter((p) => p.category === cat).map(renderPromptCard).join("")}
      </div>`
      )
      .join("")}
  `;

  container.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => copyPromptToClipboard(btn));
  });
}

function copyPromptToClipboard(btn) {
  const targetId = btn.getAttribute("data-copy-target");
  const text = document.getElementById(targetId).textContent;
  const originalLabel = btn.textContent;

  const onCopied = () => {
    btn.textContent = "✅ Copied!";
    setTimeout(() => (btn.textContent = originalLabel), 1500);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onCopied).catch(() => fallbackCopy(text, onCopied));
  } else {
    fallbackCopy(text, onCopied);
  }
}

function fallbackCopy(text, onDone) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } catch (e) {
    console.warn("Copy failed", e);
  }
  document.body.removeChild(textarea);
  onDone();
}

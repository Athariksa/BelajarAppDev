// projects.js -- Practice Projects page: one detailed card per project with goal,
// what you'll learn, required features, step-by-step tasks, stretch features, and a
// ready-to-copy "ask Claude Code" starter prompt.

function renderProjectCard(project) {
  const completed = isProjectCompleted(project.id);
  return `
    <article class="card project-card" id="project-${project.id}">
      <div class="lesson-card-top">
        <span class="chip ${difficultyClass(project.difficulty)}">${project.difficulty}</span>
        ${statusBadge(completed ? "completed" : "not-started")}
      </div>
      <h3>${project.title}</h3>
      <p class="lesson-card-meta-line">⏱ ${project.estimatedTime} &middot; Roadmap Level ${project.level}</p>
      <p>${project.goal}</p>

      <h4>What you'll learn</h4>
      <ul>${project.whatYouWillLearn.map((i) => `<li>${i}</li>`).join("")}</ul>

      <h4>Required features</h4>
      <ul>${project.requiredFeatures.map((i) => `<li>${i}</li>`).join("")}</ul>

      <h4>Step-by-step tasks</h4>
      <ol>${project.steps.map((i) => `<li>${i}</li>`).join("")}</ol>

      <div class="practice-task-box">
        <div class="box-label">🌟 Stretch features (optional)</div>
        <ul>${project.stretchFeatures.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>

      <div class="copy-prompt-box">
        <div class="box-label">🤖 What to ask Claude Code</div>
        <pre class="prompt-text" id="project-prompt-${project.id}">${escapeHtml(project.askClaudeCode)}</pre>
        <button type="button" class="btn btn-primary btn-small copy-btn" data-copy-target="project-prompt-${project.id}">📋 Copy prompt</button>
      </div>

      <button type="button" class="btn ${completed ? "btn-secondary" : "btn-success"}" data-toggle-project="${project.id}">
        ${completed ? "Mark as not completed" : "Mark project as completed"}
      </button>
    </article>`;
}

function renderProjectsPage() {
  const container = document.getElementById("projects-content");
  if (!container) return;

  container.innerHTML = `
    <div class="page-intro">
      <h2>Practice Projects</h2>
      <p>Theory fades, hands-on practice sticks. Build these roughly in order -- each one reuses skills from the last.</p>
    </div>
    <div class="project-list">
      ${PROJECTS_DATA.map(renderProjectCard).join("")}
    </div>
  `;

  container.querySelectorAll(".copy-btn").forEach((btn) => btn.addEventListener("click", () => copyPromptToClipboard(btn)));
  container.querySelectorAll("[data-toggle-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleProjectCompleted(btn.getAttribute("data-toggle-project"));
      renderProjectsPage();
    });
  });
}

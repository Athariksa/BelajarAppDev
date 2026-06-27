// roadmap.js -- renders the Learning Roadmap page: one RoadmapStep card per level,
// each showing its topics, its lessons (with status), its projects (if any), and a
// progress bar. Also renders the compact roadmap preview used on the Home page.

function getStageLessons(stage) {
  return LESSONS_DATA.filter((l) => l.level === stage.level);
}

function getStageProjects(stage) {
  if (!stage.projectIds) return [];
  return PROJECTS_DATA.filter((p) => stage.projectIds.includes(p.id));
}

function getStageProgressFraction(stage) {
  const progress = getProgress();
  const lessons = getStageLessons(stage);
  const projects = getStageProjects(stage);
  const totalItems = lessons.length + projects.length;
  if (totalItems === 0) return { done: 0, total: 0 };
  const doneLessons = lessons.filter((l) => progress.lessonStatus[l.id] === "completed").length;
  const doneProjects = projects.filter((p) => progress.completedProjects[p.id]).length;
  return { done: doneLessons + doneProjects, total: totalItems };
}

function statusBadge(status) {
  if (status === "completed") return '<span class="status-badge status-completed">Completed</span>';
  if (status === "in-progress") return '<span class="status-badge status-in-progress">In progress</span>';
  return '<span class="status-badge status-not-started">Not started</span>';
}

function renderProgressBar(done, total, label) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return `
    <div class="progress-bar-wrap" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
      <span class="progress-bar-label">${label || `${done} / ${total} (${pct}%)`}</span>
    </div>`;
}

function renderRoadmapStepCard(stage) {
  const lessons = getStageLessons(stage);
  const projects = getStageProjects(stage);
  const { done, total } = getStageProgressFraction(stage);

  const lessonItems = lessons
    .map((l) => {
      const status = getLessonStatus(l.id);
      return `
        <li class="roadmap-item" data-kind="lesson">
          <button type="button" class="roadmap-item-link" data-open-lesson="${l.id}">
            <span class="roadmap-item-title">${l.title}</span>
            ${statusBadge(status)}
          </button>
        </li>`;
    })
    .join("");

  const projectItems = projects
    .map((p) => {
      const completed = isProjectCompleted(p.id);
      return `
        <li class="roadmap-item" data-kind="project">
          <button type="button" class="roadmap-item-link" data-open-project="${p.id}">
            <span class="roadmap-item-title">🛠 ${p.title}</span>
            ${statusBadge(completed ? "completed" : "not-started")}
          </button>
        </li>`;
    })
    .join("");

  const topicsChips = stage.topics.map((t) => `<span class="chip">${t}</span>`).join("");

  return `
    <article class="card roadmap-step" id="roadmap-${stage.id}">
      <div class="roadmap-step-head">
        <span class="level-pill">Level ${stage.level}</span>
        <h3>${stage.title}</h3>
      </div>
      <p class="roadmap-tagline">${stage.tagline}</p>
      <p class="roadmap-description">${stage.description}</p>
      ${renderProgressBar(done, total)}
      <div class="chip-row">${topicsChips}</div>
      ${lessons.length || projects.length ? `<ul class="roadmap-item-list">${lessonItems}${projectItems}</ul>` : `<p class="muted-note">Topics for this level are woven into earlier and later lessons.</p>`}
    </article>`;
}

function renderRoadmapPage() {
  const container = document.getElementById("roadmap-content");
  if (!container) return;

  const allLessonCount = LESSONS_DATA.length;
  const completedLessonCount = getCompletedLessonCount();

  container.innerHTML = `
    <div class="page-intro">
      <h2>Your Learning Roadmap</h2>
      <p>Eight levels, zero to published. Work top to bottom -- each level builds on the last.</p>
      ${renderProgressBar(completedLessonCount, allLessonCount, `${completedLessonCount} / ${allLessonCount} lessons completed overall`)}
    </div>
    <div class="roadmap-list">
      ${ROADMAP_DATA.map(renderRoadmapStepCard).join("")}
    </div>
  `;

  attachRoadmapClickHandlers(container);
}

function attachRoadmapClickHandlers(container) {
  container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => openLessonDetail(btn.getAttribute("data-open-lesson")));
  });
  container.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateTo("projects");
      setTimeout(() => {
        const el = document.getElementById(`project-${btn.getAttribute("data-open-project")}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    });
  });
}

// Compact roadmap preview shown on the Home page.
function renderHomeRoadmapPreview() {
  const container = document.getElementById("home-roadmap-preview");
  if (!container) return;
  container.innerHTML = ROADMAP_DATA.map((stage) => {
    const { done, total } = getStageProgressFraction(stage);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return `
      <button type="button" class="home-level-chip" data-goto-level="${stage.level}">
        <span class="level-pill small">L${stage.level}</span>
        <span class="home-level-chip-title">${stage.title}</span>
        <span class="home-level-chip-pct">${pct}%</span>
      </button>`;
  }).join("");

  container.querySelectorAll("[data-goto-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateTo("roadmap");
      setTimeout(() => {
        const stage = ROADMAP_DATA.find((s) => String(s.level) === btn.getAttribute("data-goto-level"));
        const el = stage && document.getElementById(`roadmap-${stage.id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    });
  });
}

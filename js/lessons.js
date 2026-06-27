// lessons.js -- renders the Lessons page (filterable cards) and the Lesson Detail page
// (full explanation, analogy, diagram, key terms, memory trick, example, mistakes,
// practice task, and an interactive mini quiz).

let _currentLessonId = null;
let _currentLessonFilter = "all";

function difficultyClass(difficulty) {
  const map = { Beginner: "diff-beginner", Easy: "diff-easy", Medium: "diff-medium", Capstone: "diff-capstone" };
  return map[difficulty] || "diff-beginner";
}

function renderLessonCard(lesson) {
  const status = getLessonStatus(lesson.id);
  return `
    <article class="card lesson-card" data-status="${status}">
      <div class="lesson-card-top">
        <span class="level-pill small">Level ${lesson.level}</span>
        ${statusBadge(status)}
      </div>
      <h3>${lesson.title}</h3>
      <p class="lesson-card-summary">${lesson.summary}</p>
      <div class="lesson-card-meta">
        <span class="chip ${difficultyClass(lesson.difficulty)}">${lesson.difficulty}</span>
        <span class="chip muted-chip">⏱ ${lesson.estimatedTime}</span>
      </div>
      <div class="chip-row">
        ${lesson.keyConcepts.slice(0, 3).map((k) => `<span class="chip key-concept-chip">${k}</span>`).join("")}
      </div>
      <button type="button" class="btn btn-primary lesson-card-btn" data-open-lesson="${lesson.id}">
        ${status === "completed" ? "Review lesson" : status === "in-progress" ? "Continue lesson" : "Start lesson"}
      </button>
    </article>`;
}

function renderLessonFilters() {
  const levels = [...new Set(LESSONS_DATA.map((l) => l.level))].sort((a, b) => a - b);
  const allBtn = `<button type="button" class="filter-chip ${_currentLessonFilter === "all" ? "active" : ""}" data-filter="all">All levels</button>`;
  const levelBtns = levels
    .map(
      (lv) =>
        `<button type="button" class="filter-chip ${_currentLessonFilter === String(lv) ? "active" : ""}" data-filter="${lv}">Level ${lv}</button>`
    )
    .join("");
  return `<div class="filter-row">${allBtn}${levelBtns}</div>`;
}

function renderLessonsPage() {
  const container = document.getElementById("lessons-content");
  if (!container) return;

  const filtered =
    _currentLessonFilter === "all" ? LESSONS_DATA : LESSONS_DATA.filter((l) => String(l.level) === _currentLessonFilter);

  container.innerHTML = `
    <div class="page-intro">
      <h2>Lessons</h2>
      <p>Bite-sized, beginner-first explanations. Filter by level, then work through them top to bottom.</p>
    </div>
    ${renderLessonFilters()}
    <div class="lesson-grid">
      ${filtered.length ? filtered.map(renderLessonCard).join("") : `<p class="empty-state">No lessons at this level yet -- check back soon, or head to Practice Projects.</p>`}
    </div>
  `;

  container.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      _currentLessonFilter = btn.getAttribute("data-filter");
      renderLessonsPage();
    });
  });
  container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => openLessonDetail(btn.getAttribute("data-open-lesson")));
  });
}

function openLessonDetail(lessonId) {
  _currentLessonId = lessonId;
  markLessonInProgress(lessonId);
  // navigateTo() shows the lesson-detail section and triggers its page renderer,
  // which calls renderLessonDetailPage() now that _currentLessonId is set.
  navigateTo("lesson-detail");
}

function renderDiagramBlock(diagramLines) {
  if (!diagramLines || !diagramLines.length) return "";
  return `<pre class="diagram-box">${diagramLines.map(escapeHtml).join("\n")}</pre>`;
}

function renderLessonDetailPage() {
  const container = document.getElementById("lesson-detail-content");
  if (!container || !_currentLessonId) return;
  const lesson = LESSONS_DATA.find((l) => l.id === _currentLessonId);
  if (!lesson) {
    container.innerHTML = `<p class="empty-state">Lesson not found.</p>`;
    return;
  }

  const status = getLessonStatus(lesson.id);
  const idx = LESSONS_DATA.findIndex((l) => l.id === lesson.id);
  const prevLesson = LESSONS_DATA[idx - 1];
  const nextLesson = LESSONS_DATA[idx + 1];

  container.innerHTML = `
    <button type="button" class="btn btn-ghost back-link" id="lesson-back-btn">&larr; Back to Lessons</button>

    <div class="lesson-detail-head">
      <span class="level-pill small">Level ${lesson.level}</span>
      <span class="chip ${difficultyClass(lesson.difficulty)}">${lesson.difficulty}</span>
      <span class="chip muted-chip">⏱ ${lesson.estimatedTime}</span>
      ${statusBadge(status)}
    </div>
    <h2>${lesson.title}</h2>
    <p class="lesson-card-summary">${lesson.summary}</p>

    <div class="chip-row">
      ${lesson.keyConcepts.map((k) => `<span class="chip key-concept-chip">${k}</span>`).join("")}
    </div>

    <section class="lesson-section">
      <h3>Explanation</h3>
      ${lesson.explanation.map((p) => `<p>${highlightTerms(p)}</p>`).join("")}
    </section>

    <div class="analogy-box">
      <div class="box-label">💡 Analogy</div>
      <p>${highlightTerms(lesson.analogy)}</p>
    </div>

    <section class="lesson-section">
      <h3>How it flows</h3>
      ${renderDiagramBlock(lesson.diagram)}
    </section>

    <div class="memory-trick-box">
      <div class="box-label">🧠 Memory trick</div>
      <p>${escapeHtml(lesson.memoryTrick)}</p>
    </div>

    <section class="lesson-section">
      <h3>Example</h3>
      <p>${highlightTerms(lesson.example)}</p>
    </section>

    <div class="mistake-box">
      <div class="box-label">⚠️ Common mistakes</div>
      <ul>${lesson.commonMistakes.map((m) => `<li>${highlightTerms(m)}</li>`).join("")}</ul>
    </div>

    <div class="practice-task-box">
      <div class="box-label">✏️ Practice task</div>
      <p>${highlightTerms(lesson.practiceTask)}</p>
    </div>

    <section class="lesson-section quiz-section" id="lesson-quiz-section">
      <h3>Checkpoint question</h3>
      <div id="lesson-quiz-mount"></div>
    </section>

    <div class="lesson-detail-actions">
      <button type="button" class="btn ${status === "completed" ? "btn-secondary" : "btn-success"}" id="lesson-complete-toggle">
        ${status === "completed" ? "Mark as not completed" : "Mark lesson as completed"}
      </button>
    </div>

    <div class="lesson-nav-row">
      ${prevLesson ? `<button type="button" class="btn btn-ghost" data-open-lesson="${prevLesson.id}">&larr; ${prevLesson.title}</button>` : "<span></span>"}
      ${nextLesson ? `<button type="button" class="btn btn-ghost" data-open-lesson="${nextLesson.id}">${nextLesson.title} &rarr;</button>` : "<span></span>"}
    </div>
  `;

  renderLessonQuiz(lesson);

  document.getElementById("lesson-back-btn").addEventListener("click", () => navigateTo("lessons"));
  document.getElementById("lesson-complete-toggle").addEventListener("click", () => {
    toggleLessonCompleted(lesson.id);
    renderLessonDetailPage();
  });
  container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => openLessonDetail(btn.getAttribute("data-open-lesson")));
  });
}

function renderLessonQuiz(lesson) {
  const mount = document.getElementById("lesson-quiz-mount");
  if (!mount) return;
  const q = lesson.quiz;

  mount.innerHTML = `
    <div class="quiz-card">
      <p class="quiz-question">${escapeHtml(q.question)}</p>
      <div class="quiz-choices">
        ${q.choices
          .map((choice, i) => `<button type="button" class="quiz-choice" data-choice-index="${i}">${escapeHtml(choice)}</button>`)
          .join("")}
      </div>
      <div class="quiz-feedback" id="quiz-feedback" hidden></div>
    </div>
  `;

  mount.querySelectorAll(".quiz-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenIndex = Number(btn.getAttribute("data-choice-index"));
      const isCorrect = chosenIndex === q.answerIndex;
      mount.querySelectorAll(".quiz-choice").forEach((b, i) => {
        b.disabled = true;
        if (i === q.answerIndex) b.classList.add("quiz-choice-correct");
        else if (i === chosenIndex) b.classList.add("quiz-choice-incorrect");
      });
      const feedback = document.getElementById("quiz-feedback");
      feedback.hidden = false;
      feedback.className = `quiz-feedback ${isCorrect ? "quiz-feedback-correct" : "quiz-feedback-incorrect"}`;
      feedback.innerHTML = `<strong>${isCorrect ? "Correct! ✅" : "Not quite ❌"}</strong> ${escapeHtml(q.explanation)}`;
      recordQuizResult(lesson.id, isCorrect);
    });
  });
}

// dashboard.js -- Progress Dashboard: completed lessons, current level, projects done,
// glossary terms learned, quiz score, and the next recommended lesson to study.

function renderStatCard(emoji, value, label) {
  return `
    <div class="card stat-card">
      <div class="stat-emoji">${emoji}</div>
      <div class="stat-value">${value}</div>
      <div class="stat-label">${label}</div>
    </div>`;
}

function renderDashboardPage() {
  const container = document.getElementById("dashboard-content");
  if (!container) return;

  const completedLessons = getCompletedLessonCount();
  const totalLessons = LESSONS_DATA.length;
  const currentLevel = getCurrentLevel(LESSONS_DATA, ROADMAP_DATA);
  const currentLevelStage = ROADMAP_DATA.find((s) => s.level === currentLevel) || ROADMAP_DATA[ROADMAP_DATA.length - 1];
  const completedProjects = Object.keys(getProgress().completedProjects).length;
  const totalProjects = PROJECTS_DATA.length;
  const glossaryKnown = Object.keys(getProgress().knownGlossary).length;
  const totalGlossary = GLOSSARY_DATA.length;
  const { correct, total } = getOverallQuizScore();
  const quizPct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const nextLesson = getNextRecommendedLesson(LESSONS_DATA);

  container.innerHTML = `
    <div class="page-intro">
      <h2>Your Progress Dashboard</h2>
      <p>Everything here is saved on this device only, using localStorage -- nothing is sent anywhere.</p>
    </div>

    <div class="stat-grid">
      ${renderStatCard("📘", `${completedLessons} / ${totalLessons}`, "Lessons completed")}
      ${renderStatCard("🪜", `Level ${currentLevel}`, currentLevelStage ? currentLevelStage.title : "Roadmap level")}
      ${renderStatCard("🛠", `${completedProjects} / ${totalProjects}`, "Practice projects done")}
      ${renderStatCard("📚", `${glossaryKnown} / ${totalGlossary}`, "Glossary terms learned")}
      ${renderStatCard("🧩", total > 0 ? `${quizPct}%` : "--", total > 0 ? `Quiz score (${correct}/${total})` : "No quizzes attempted yet")}
    </div>

    <div class="card next-lesson-card">
      <h3>Next recommended lesson</h3>
      ${
        nextLesson
          ? `
        <p><span class="level-pill small">Level ${nextLesson.level}</span> <strong>${nextLesson.title}</strong></p>
        <p>${nextLesson.summary}</p>
        <button type="button" class="btn btn-primary" data-open-lesson="${nextLesson.id}">Go to lesson &rarr;</button>
      `
          : `<p>🎉 You've completed every lesson on this site! Time to focus on Practice Projects and your own PetroLearn MVP.</p>`
      }
    </div>

    <div class="card dashboard-reset-card">
      <h3>Reset progress</h3>
      <p class="muted-note">This clears all completed lessons, known glossary terms, quiz scores, and project checkmarks on this device. There's no undo.</p>
      <button type="button" class="btn btn-secondary" id="reset-progress-btn">Reset all progress</button>
    </div>
  `;

  container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => openLessonDetail(btn.getAttribute("data-open-lesson")));
  });

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    if (confirm("Reset all saved progress on this device? This cannot be undone.")) {
      resetAllProgress();
      renderDashboardPage();
    }
  });
}

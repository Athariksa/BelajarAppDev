// progress.js -- all localStorage read/write logic lives here.
// Nothing in this file touches the DOM; it's pure data helpers so the rest
// of the app can just call these functions without worrying about storage details.

const STORAGE_KEY = "appdevFromZero.progress.v1";

function defaultProgress() {
  return {
    lessonStatus: {}, // { [lessonId]: "in-progress" | "completed" }
    knownGlossary: {}, // { [glossaryId]: true }
    quizResults: {}, // { [lessonId]: { correct, total, attempts } }
    completedProjects: {}, // { [projectId]: true }
  };
}

function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    // merge with defaults so older saved data doesn't break if we add new fields later
    return Object.assign(defaultProgress(), parsed);
  } catch (e) {
    console.warn("Could not read progress from localStorage, starting fresh.", e);
    return defaultProgress();
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn("Could not save progress to localStorage.", e);
  }
}

function getLessonStatus(lessonId) {
  const progress = getProgress();
  return progress.lessonStatus[lessonId] || "not-started";
}

function setLessonStatus(lessonId, status) {
  const progress = getProgress();
  if (status === "not-started") {
    delete progress.lessonStatus[lessonId];
  } else {
    progress.lessonStatus[lessonId] = status;
  }
  saveProgress(progress);
}

function markLessonInProgress(lessonId) {
  // Don't downgrade a completed lesson back to "in-progress" just by viewing it again.
  if (getLessonStatus(lessonId) === "completed") return;
  setLessonStatus(lessonId, "in-progress");
}

function toggleLessonCompleted(lessonId) {
  const current = getLessonStatus(lessonId);
  setLessonStatus(lessonId, current === "completed" ? "in-progress" : "completed");
}

function isGlossaryKnown(termId) {
  return !!getProgress().knownGlossary[termId];
}

function toggleGlossaryKnown(termId) {
  const progress = getProgress();
  if (progress.knownGlossary[termId]) {
    delete progress.knownGlossary[termId];
  } else {
    progress.knownGlossary[termId] = true;
  }
  saveProgress(progress);
}

function recordQuizResult(lessonId, wasCorrect) {
  const progress = getProgress();
  const existing = progress.quizResults[lessonId] || { correct: 0, total: 0, attempts: 0 };
  existing.total += 1;
  existing.attempts += 1;
  if (wasCorrect) existing.correct += 1;
  progress.quizResults[lessonId] = existing;
  saveProgress(progress);
}

function getOverallQuizScore() {
  const progress = getProgress();
  let correct = 0;
  let total = 0;
  Object.values(progress.quizResults).forEach((r) => {
    correct += r.correct;
    total += r.total;
  });
  return { correct, total };
}

function toggleProjectCompleted(projectId) {
  const progress = getProgress();
  if (progress.completedProjects[projectId]) {
    delete progress.completedProjects[projectId];
  } else {
    progress.completedProjects[projectId] = true;
  }
  saveProgress(progress);
}

function isProjectCompleted(projectId) {
  return !!getProgress().completedProjects[projectId];
}

function getCompletedLessonCount() {
  const progress = getProgress();
  return Object.values(progress.lessonStatus).filter((s) => s === "completed").length;
}

// Current level = the highest roadmap level where every lesson in that level
// (and all levels before it) is completed, plus 1 -- i.e. "the level you're working on now".
function getCurrentLevel(lessons, roadmap) {
  const progress = getProgress();
  let currentLevel = 0;
  for (const stage of roadmap) {
    const stageLessons = lessons.filter((l) => l.level === stage.level);
    if (stageLessons.length === 0) {
      // Levels with no direct lessons (like Level 3, which is project-only) are
      // treated as "in progress" rather than blocking advancement.
      continue;
    }
    const allDone = stageLessons.every((l) => progress.lessonStatus[l.id] === "completed");
    if (allDone) {
      currentLevel = stage.level + 1;
    } else {
      break;
    }
  }
  return Math.min(currentLevel, roadmap[roadmap.length - 1].level);
}

// Next recommended lesson = first lesson (in data order) that isn't completed yet.
function getNextRecommendedLesson(lessons) {
  const progress = getProgress();
  return lessons.find((l) => progress.lessonStatus[l.id] !== "completed") || null;
}

function resetAllProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

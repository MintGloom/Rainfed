// ============================================================
//  RAINFED AGRICULTURE EXAM — SCRIPT
//  Renders questions from data.js and handles all interactions
// ============================================================

let answersVisible = false;
let currentSet = 'A';

const OPTION_KEYS = ['a', 'b', 'c', 'd'];

// ---- RENDER MCQs ----
function renderMCQs(set, containerId) {
  const container = document.getElementById(containerId);
  const questions = DATA[`set${set}`].mcqs;

  container.innerHTML = questions.map((item, i) => {
    const optionsHTML = item.options.map((opt, j) => `
      <div class="mcq-option">
        <span class="opt-key">(${OPTION_KEYS[j]})</span>${opt}
      </div>
    `).join('');

    return `
      <div class="mcq-card" id="mcq${set}_${i}">
        <div class="mcq-num">Question ${i + 1} &nbsp;·&nbsp; 1 Mark</div>
        <div class="mcq-question">${item.q}</div>
        <div class="mcq-options">${optionsHTML}</div>
        <div class="mcq-answer" id="mcqAns${set}_${i}">
          ✓ Correct Answer: <strong>(${item.ans.toUpperCase()})</strong> — ${item.options[OPTION_KEYS.indexOf(item.ans)]}
        </div>
      </div>
    `;
  }).join('');
}

// ---- RENDER LONG QUESTIONS ----
function renderLQs(set, containerId) {
  const container = document.getElementById(containerId);
  const questions = DATA[`set${set}`].lqs;

  container.innerHTML = questions.map((item, i) => {
    const pointsHTML = item.answer.map(pt => `<li>${pt}</li>`).join('');

    return `
      <div class="lq-card" id="lq${set}_${i}">
        <div class="lq-header">
          <div class="lq-num">Long Question ${i + 1}</div>
          <div class="lq-question">${item.q}</div>
          <div class="lq-marks">14 Marks</div>
        </div>
        <div class="lq-answer" id="lqAns${set}_${i}">
          <div class="lq-answer-title">📝 Answer Guidelines (Evaluator Key)</div>
          <ul>${pointsHTML}</ul>
        </div>
      </div>
    `;
  }).join('');
}

// ---- SWITCH SET TAB ----
function switchSet(set) {
  currentSet = set;

  document.querySelectorAll('.set-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.set-tab').forEach(el => el.classList.remove('active'));

  document.getElementById(`set${set}`).classList.add('active');
  document.querySelector(`[data-set="${set}"]`).classList.add('active');

  // Sync answer visibility for the newly shown set
  syncAnswerVisibility(set);
}

// ---- TOGGLE ALL ANSWERS ----
function toggleAllAnswers() {
  answersVisible = !answersVisible;

  // Update button text
  const btn = document.getElementById('toggleBtnText');
  btn.textContent = answersVisible ? '🙈 Hide Answer Key' : '👁 Show Answer Key';

  // Apply to both sets
  ['A', 'B'].forEach(set => syncAnswerVisibility(set, answersVisible));
}

function syncAnswerVisibility(set, forceState) {
  const state = (forceState !== undefined) ? forceState : answersVisible;
  const setData = DATA[`set${set}`];

  setData.mcqs.forEach((_, i) => {
    const el = document.getElementById(`mcqAns${set}_${i}`);
    if (el) el.classList.toggle('visible', state);
  });

  setData.lqs.forEach((_, i) => {
    const el = document.getElementById(`lqAns${set}_${i}`);
    if (el) el.classList.toggle('visible', state);
  });
}

// ---- INIT ----
function init() {
  // Render all sets
  renderMCQs('A', 'mcqGridA');
  renderLQs('A', 'lqListA');
  renderMCQs('B', 'mcqGridB');
  renderLQs('B', 'lqListB');
}

document.addEventListener('DOMContentLoaded', init);

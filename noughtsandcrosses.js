/* =========================================================================
   NOUGHTS AND CROSSES — APPLICATION STATE & LOGIC (British English)
   Reads shared verb list & range from verbs.js / localStorage.
   ========================================================================= */
const state = {
  allVerbs: [],
  mode: 'pvp',          // 'pvp' or 'ai'
  difficulty: 'basic',  // 'basic' or 'advanced'
  matchLength: 1,       // 1, 3, or 5
  rangeFrom: 1,
  rangeTo: 81,
  playerNames: { X: 'Player X', O: 'Player O' },

  // Smart non-repetition verb pool
  unusedPool: [],

  // Match-level state
  scores: { X: 0, O: 0 },
  stats: {
    X: { correct: 0, incorrect: 0 },
    O: { correct: 0, incorrect: 0 }
  },
  errorLog: [],            // Verbs missed across the entire match (unique by infinitive)
  boardMistakes: [],       // Verbs missed during the current board (for Sudden Death priority)
  savedFirstBoardVerbs: [], // Saved for "Rematch (same verbs)"

  // Current board state
  currentTurn: 'X',
  board: [],               // Array of 9 objects: { verb, owner: null|'X'|'O' }
  boardActive: false,
  activeCellIndex: null,
  currentQuestion: null,   // { verb, askPast, askParticiple, isSuddenDeath }
  isProcessingFeedback: false,
  pendingRoundWinner: null,

  // Sudden Death tie-breaker state
  suddenDeath: {
    active: false,
    queue: [],
    currentVerb: null,
    results: { X: null, O: null }, // null | true | false
    currentResponder: 'X'
  }
};

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

/* =========================================================================
   INITIALISATION & SHARED DATA LOADING
   ========================================================================= */
window.addEventListener('DOMContentLoaded', () => {
  loadVerbsFromStore();
});

function loadVerbsFromStore() {
  const badge = document.getElementById('verb-loaded-badge');
  const topIndicator = document.getElementById('top-source-indicator');

  if (window.verbStore) {
    const data = window.verbStore.getData();
    state.allVerbs = data.verbs;
    state.rangeFrom = data.rangeFrom;
    state.rangeTo = data.rangeTo;

    badge.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
    badge.textContent = `${state.allVerbs.length} verbs loaded from ${data.sourceLabel}`;
    topIndicator.textContent = `Source: ${data.sourceLabel} (${state.allVerbs.length} verbs)`;
  } else {
    state.allVerbs = [
      { infinitive: 'be', past: 'was/were', participle: 'been' },
      { infinitive: 'begin', past: 'began', participle: 'begun' },
      { infinitive: 'break', past: 'broke', participle: 'broken' },
      { infinitive: 'bring', past: 'brought', participle: 'brought' },
      { infinitive: 'buy', past: 'bought', participle: 'bought' },
      { infinitive: 'come', past: 'came', participle: 'come' },
      { infinitive: 'do', past: 'did', participle: 'done' },
      { infinitive: 'eat', past: 'ate', participle: 'eaten' },
      { infinitive: 'go', past: 'went', participle: 'gone' }
    ];
    state.rangeFrom = 1;
    state.rangeTo = 9;
    badge.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-red-100 text-danger';
    badge.textContent = 'verbs.js not found — using 9 fallback verbs';
  }

  const total = state.allVerbs.length;
  state.unusedPool = [];

  const fromInput = document.getElementById('input-range-from');
  const toInput = document.getElementById('input-range-to');
  fromInput.value = state.rangeFrom;
  fromInput.max = total;
  toInput.value = state.rangeTo;
  toInput.max = total;
}

/* =========================================================================
   SETUP SCREEN CONTROLS
   ========================================================================= */
function setGameMode(mode) {
  state.mode = mode;
  const pvpBtn = document.getElementById('btn-mode-pvp');
  const aiBtn = document.getElementById('btn-mode-ai');
  const inputO = document.getElementById('input-player-o');

  if (mode === 'pvp') {
    pvpBtn.className = 'mode-btn py-3 px-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all border-playerX bg-blue-50 text-playerX';
    aiBtn.className = 'mode-btn py-3 px-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all border-slate-200 bg-white text-slate-600 hover:border-slate-300';
    inputO.disabled = false;
    if (inputO.value === 'Computer') inputO.value = 'Player O';
  } else {
    aiBtn.className = 'mode-btn py-3 px-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all border-playerX bg-blue-50 text-playerX';
    pvpBtn.className = 'mode-btn py-3 px-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all border-slate-200 bg-white text-slate-600 hover:border-slate-300';
    inputO.value = 'Computer';
    inputO.disabled = true;
  }
}

function setDifficulty(diff) {
  state.difficulty = diff;
  const basicBtn = document.getElementById('btn-diff-basic');
  const advBtn = document.getElementById('btn-diff-advanced');

  const activeClass = 'py-3 px-3 rounded-2xl border-2 font-bold text-sm transition-all border-playerX bg-blue-50 text-playerX';
  const inactiveClass = 'py-3 px-3 rounded-2xl border-2 font-bold text-sm transition-all border-slate-200 bg-white text-slate-600 hover:border-slate-300';

  basicBtn.className = diff === 'basic' ? activeClass : inactiveClass;
  advBtn.className = diff === 'advanced' ? activeClass : inactiveClass;
}

function setMatchLength(len) {
  state.matchLength = len;
  const activeClass = 'py-3 px-2 rounded-2xl border-2 font-bold text-sm transition-all border-playerX bg-blue-50 text-playerX';
  const inactiveClass = 'py-3 px-2 rounded-2xl border-2 font-bold text-sm transition-all border-slate-200 bg-white text-slate-600 hover:border-slate-300';

  document.getElementById('btn-len-1').className = len === 1 ? activeClass : inactiveClass;
  document.getElementById('btn-len-3').className = len === 3 ? activeClass : inactiveClass;
  document.getElementById('btn-len-5').className = len === 5 ? activeClass : inactiveClass;
}

function showScreen(screenId) {
  document.getElementById('screen-setup').classList.add('hidden');
  document.getElementById('screen-game').classList.add('hidden');
  document.getElementById('screen-results').classList.add('hidden');
  document.getElementById(screenId).classList.remove('hidden');
}

function returnToSetup() {
  state.boardActive = false;
  closeAllModals();
  showScreen('screen-setup');
}

/* =========================================================================
   SMART VERB POOL (NON-REPETITION LOGIC)
   ========================================================================= */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function refillUnusedPool() {
  const subset = state.allVerbs.slice(state.rangeFrom - 1, state.rangeTo);
  state.unusedPool = shuffleArray(subset);
}

function drawNineVerbs() {
  if (state.unusedPool.length < 9) {
    refillUnusedPool();
  }
  const selected = state.unusedPool.splice(0, 9);
  updatePoolIndicator();
  return selected;
}

function updatePoolIndicator() {
  const el = document.getElementById('pool-indicator');
  const totalInRange = state.rangeTo - state.rangeFrom + 1;
  el.textContent = `Unused pool: ${state.unusedPool.length} / ${totalInRange}`;
}

/* =========================================================================
   MATCH & ROUND LIFECYCLE
   ========================================================================= */
function startNewMatch() {
  const fromVal = parseInt(document.getElementById('input-range-from').value, 10);
  const toVal = parseInt(document.getElementById('input-range-to').value, 10);
  const errEl = document.getElementById('range-error');

  if (isNaN(fromVal) || isNaN(toVal) || fromVal < 1 || toVal > state.allVerbs.length || (toVal - fromVal + 1) < 9) {
    errEl.textContent = `Please select a valid range containing at least 9 verbs (1 to ${state.allVerbs.length}).`;
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');

  const rangeChanged = (fromVal !== state.rangeFrom || toVal !== state.rangeTo);
  state.rangeFrom = fromVal;
  state.rangeTo = toVal;

  if (window.verbStore) {
    window.verbStore.saveRange(fromVal, toVal);
  }

  if (rangeChanged || state.unusedPool.length === 0) {
    refillUnusedPool();
  }

  const nameX = document.getElementById('input-player-x').value.trim() || 'Player X';
  const nameO = state.mode === 'ai' ? 'Computer' : (document.getElementById('input-player-o').value.trim() || 'Player O');
  state.playerNames = { X: nameX, O: nameO };

  resetMatchStats();
  startBoard(false);
}

function rematchSameVerbs() {
  resetMatchStats();
  startBoard(true);
}

function newGameNewVerbs() {
  resetMatchStats();
  startBoard(false);
}

function resetMatchStats() {
  state.scores = { X: 0, O: 0 };
  state.stats = {
    X: { correct: 0, incorrect: 0 },
    O: { correct: 0, incorrect: 0 }
  };
  state.errorLog = [];
  state.currentTurn = 'X';
  state.pendingRoundWinner = null;
}

function startBoard(useSavedVerbs) {
  let nineVerbs;
  if (useSavedVerbs && state.savedFirstBoardVerbs.length === 9) {
    nineVerbs = shuffleArray(state.savedFirstBoardVerbs);
  } else {
    nineVerbs = drawNineVerbs();
    if (state.scores.X === 0 && state.scores.O === 0) {
      state.savedFirstBoardVerbs = [...nineVerbs];
    }
  }

  state.board = nineVerbs.map(verb => ({ verb, owner: null }));
  state.boardMistakes = [];
  state.boardActive = true;
  state.suddenDeath.active = false;
  state.pendingRoundWinner = null;

  updateGameHeader();
  renderBoard();
  showScreen('screen-game');

  if (state.mode === 'ai' && state.currentTurn === 'O') {
    scheduleComputerMove();
  }
}

function updateGameHeader() {
  document.getElementById('display-name-x').textContent = state.playerNames.X;
  document.getElementById('display-name-o').textContent = state.playerNames.O;
  document.getElementById('score-x').textContent = state.scores.X;
  document.getElementById('score-o').textContent = state.scores.O;

  const seriesEl = document.getElementById('series-indicator');
  if (state.matchLength === 1) {
    seriesEl.textContent = 'Single Game';
  } else {
    const needed = Math.ceil(state.matchLength / 2);
    seriesEl.textContent = `Best of ${state.matchLength} (First to ${needed})`;
  }

  const cardX = document.getElementById('score-card-x');
  const cardO = document.getElementById('score-card-o');
  const banner = document.getElementById('turn-banner');
  const turnSym = document.getElementById('turn-symbol');
  const turnText = document.getElementById('turn-text');

  if (state.currentTurn === 'X') {
    cardX.className = 'flex items-center justify-between p-3 sm:p-4 rounded-2xl border-2 border-playerX bg-blue-50/70 transition-all shadow-sm';
    cardO.className = 'flex items-center justify-between p-3 sm:p-4 rounded-2xl border-2 border-slate-200 bg-white transition-all opacity-80';
    banner.className = 'text-center py-2.5 px-4 rounded-2xl font-bold text-sm sm:text-base bg-blue-50 text-playerX border border-blue-200 flex items-center justify-center gap-2';
    turnSym.innerHTML = '&times;';
    turnText.textContent = `${state.playerNames.X}'s turn — Choose a verb!`;
  } else {
    cardO.className = 'flex items-center justify-between p-3 sm:p-4 rounded-2xl border-2 border-playerO bg-orange-50/70 transition-all shadow-sm';
    cardX.className = 'flex items-center justify-between p-3 sm:p-4 rounded-2xl border-2 border-slate-200 bg-white transition-all opacity-80';
    banner.className = 'text-center py-2.5 px-4 rounded-2xl font-bold text-sm sm:text-base bg-orange-50 text-playerO border border-orange-200 flex items-center justify-center gap-2';
    turnSym.innerHTML = '&#9675;';
    turnText.textContent = state.mode === 'ai'
      ? 'Computer is thinking...'
      : `${state.playerNames.O}'s turn — Choose a verb!`;
  }

  updatePoolIndicator();
}

function renderBoard(winningIndices = []) {
  const grid = document.getElementById('board-grid');
  grid.innerHTML = '';

  state.board.forEach((cell, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'relative aspect-square rounded-3xl border-2 flex flex-col items-center justify-center p-2 sm:p-4 transition-all select-none ';

    if (cell.owner === 'X') {
      btn.className += 'bg-blue-50 border-playerX cursor-default';
      if (winningIndices.includes(index)) btn.className += ' winning-cell';
      btn.innerHTML = `
        <span class="text-5xl sm:text-6xl md:text-7xl font-black text-playerX leading-none" aria-label="Claimed by X">&times;</span>
        <span class="mt-2 text-xs sm:text-sm font-bold text-slate-400 truncate max-w-full">${cell.verb.infinitive}</span>
      `;
      btn.disabled = true;
    } else if (cell.owner === 'O') {
      btn.className += 'bg-orange-50 border-playerO cursor-default';
      if (winningIndices.includes(index)) btn.className += ' winning-cell';
      btn.innerHTML = `
        <span class="text-5xl sm:text-6xl md:text-7xl font-black text-playerO leading-none" aria-label="Claimed by O">&#9675;</span>
        <span class="mt-2 text-xs sm:text-sm font-bold text-slate-400 truncate max-w-full">${cell.verb.infinitive}</span>
      `;
      btn.disabled = true;
    } else {
      btn.className += 'bg-white border-slate-200 hover:border-slate-400 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer';
      btn.innerHTML = `
        <span class="text-lg sm:text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight text-center leading-tight">${cell.verb.infinitive}</span>
      `;
      btn.onclick = () => onCellClick(index);
    }

    grid.appendChild(btn);
  });
}

/* =========================================================================
   TURN INTERACTION & ANSWER DIALOGUE
   ========================================================================= */
function onCellClick(index) {
  if (!state.boardActive || state.suddenDeath.active) return;
  if (state.mode === 'ai' && state.currentTurn === 'O') return;
  if (state.board[index].owner !== null) return;

  state.activeCellIndex = index;
  const verb = state.board[index].verb;

  let askPast = true;
  let askParticiple = true;
  const hasParticiple = verb.participle && verb.participle.trim() !== '—' && verb.participle.trim() !== '-';

  if (!hasParticiple) {
    askPast = true;
    askParticiple = false;
  } else if (state.difficulty === 'basic') {
    askPast = Math.random() < 0.5;
    askParticiple = !askPast;
  }

  state.currentQuestion = { verb, askPast, askParticiple, isSuddenDeath: false };
  openAnswerModal();
}

function openAnswerModal() {
  const q = state.currentQuestion;
  const modal = document.getElementById('answer-modal');
  const badge = document.getElementById('modal-badge');
  const sdBanner = document.getElementById('sudden-death-banner');
  const closeBtn = document.getElementById('modal-close-btn');
  const verbTitle = document.getElementById('modal-verb-title');

  const pastContainer = document.getElementById('field-past-container');
  const partContainer = document.getElementById('field-participle-container');
  const inputPast = document.getElementById('input-past');
  const inputPart = document.getElementById('input-participle');

  const feedback = document.getElementById('modal-feedback');
  const checkBtn = document.getElementById('btn-check-answer');
  const continueBtn = document.getElementById('btn-continue-turn');

  state.isProcessingFeedback = false;

  const player = q.isSuddenDeath ? state.suddenDeath.currentResponder : state.currentTurn;
  const name = state.playerNames[player];
  if (player === 'X') {
    badge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-playerX';
    badge.innerHTML = `&times; ${name}'s Turn`;
  } else {
    badge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-50 text-playerO';
    badge.innerHTML = `&#9675; ${name}'s Turn`;
  }

  if (q.isSuddenDeath) {
    sdBanner.classList.remove('hidden');
    closeBtn.classList.add('hidden');
  } else {
    sdBanner.classList.add('hidden');
    closeBtn.classList.remove('hidden');
  }

  verbTitle.textContent = q.verb.infinitive;

  inputPast.value = '';
  inputPast.disabled = false;
  inputPart.value = '';
  inputPart.disabled = false;

  const hintPast = document.getElementById('hint-past');
  const hintPart = document.getElementById('hint-participle');
  hintPast.classList.add('hidden');
  hintPart.classList.add('hidden');

  if (q.askPast) {
    if (q.verb.past.includes('&')) {
      hintPast.textContent = 'Hint: Enter both forms (e.g., separated by "/", ",", or "and").';
      hintPast.classList.remove('hidden');
    } else if (q.verb.infinitive.toLowerCase() === 'be') {
      hintPast.textContent = 'Hint: You can type one form or the full pair (e.g., "was/were").';
      hintPast.classList.remove('hidden');
    } else if (q.verb.past.includes('/')) {
      hintPast.textContent = 'Hint: Multiple spellings accepted — type one or both.';
      hintPast.classList.remove('hidden');
    }
  }

  if (q.askParticiple) {
    if (q.verb.participle.includes('&')) {
      hintPart.textContent = 'Hint: Enter both forms (e.g., separated by "/", ",", or "and").';
      hintPart.classList.remove('hidden');
    } else if (q.verb.participle.includes('/')) {
      hintPart.textContent = 'Hint: Multiple spellings accepted — type one or both.';
      hintPart.classList.remove('hidden');
    }
  }

  pastContainer.classList.toggle('hidden', !q.askPast);
  partContainer.classList.toggle('hidden', !q.askParticiple);

  feedback.classList.add('hidden');
  checkBtn.classList.remove('hidden');
  continueBtn.classList.add('hidden');

  modal.classList.remove('hidden');

  setTimeout(() => {
    if (q.askPast) inputPast.focus();
    else inputPart.focus();
  }, 60);
}

function closeModalWithoutPenalty() {
  if (state.isProcessingFeedback || state.suddenDeath.active) return;
  document.getElementById('answer-modal').classList.add('hidden');
  state.activeCellIndex = null;
  state.currentQuestion = null;
}

function closeAllModals() {
  document.getElementById('answer-modal').classList.add('hidden');
  document.getElementById('round-over-modal').classList.add('hidden');
}

function normaliseAnswer(str) {
  return (str || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function formatDisplayForm(rawForm) {
  return (rawForm || '')
    .split(/[\/&]/)
    .map(s => s.trim())
    .filter(Boolean)
    .join(' / ');
}

function isFormMatch(userInput, validFormsStr) {
  const cleaned = normaliseAnswer(userInput);
  if (!cleaned) return false;

  const isStrictPair = validFormsStr.includes('&');
  const validOptions = validFormsStr
    .split(/[\/&]/)
    .map(s => normaliseAnswer(s))
    .filter(Boolean);

  const userTokens = cleaned
    .split(/\s*(?:\/|,|\bor\b|\band\b|&)\s*/i)
    .map(s => normaliseAnswer(s))
    .filter(Boolean);

  if (userTokens.length === 0) return false;

  if (isStrictPair) {
    const allUserTokensValid = userTokens.every(tok => validOptions.includes(tok));
    const allRequiredPresent = validOptions.every(opt => userTokens.includes(opt));
    return allUserTokensValid && allRequiredPresent;
  }

  return userTokens.every(tok => validOptions.includes(tok));
}

function handleAnswerSubmit(event) {
  event.preventDefault();
  if (state.isProcessingFeedback) {
    continueAfterFeedback();
    return;
  }

  const q = state.currentQuestion;
  if (!q) return;

  const inputPast = document.getElementById('input-past');
  const inputPart = document.getElementById('input-participle');

  const pastOk = q.askPast ? isFormMatch(inputPast.value, q.verb.past) : true;
  const partOk = q.askParticiple ? isFormMatch(inputPart.value, q.verb.participle) : true;
  const allCorrect = pastOk && partOk;

  const activePlayer = q.isSuddenDeath ? state.suddenDeath.currentResponder : state.currentTurn;

  inputPast.disabled = true;
  inputPart.disabled = true;
  state.isProcessingFeedback = true;

  if (allCorrect) {
    state.stats[activePlayer].correct += 1;
    showModalFeedback(true, `Correct! <strong>${q.verb.infinitive}</strong> &rarr; <strong>${formatDisplayForm(q.verb.past)}</strong> &rarr; <strong>${formatDisplayForm(q.verb.participle)}</strong>`);

    if (!q.isSuddenDeath) {
      state.board[state.activeCellIndex].owner = activePlayer;
      renderBoard();
      setTimeout(() => {
        if (state.isProcessingFeedback) {
          continueAfterFeedback();
        }
      }, 950);
    } else {
      state.suddenDeath.results[activePlayer] = true;
    }
  } else {
    state.stats[activePlayer].incorrect += 1;
    recordMistake(q.verb);

    const correctionParts = [];
    if (q.askPast) correctionParts.push(`Past Simple: <strong>${formatDisplayForm(q.verb.past)}</strong>`);
    if (q.askParticiple) correctionParts.push(`Past Participle: <strong>${formatDisplayForm(q.verb.participle)}</strong>`);

    showModalFeedback(false, `Not quite! Correct form: ${correctionParts.join(' &bull; ')}`);

    if (q.isSuddenDeath) {
      state.suddenDeath.results[activePlayer] = false;
    }
  }
}

function showModalFeedback(isSuccess, htmlMessage) {
  const feedback = document.getElementById('modal-feedback');
  const icon = document.getElementById('feedback-icon');
  const msg = document.getElementById('feedback-message');
  const checkBtn = document.getElementById('btn-check-answer');
  const continueBtn = document.getElementById('btn-continue-turn');

  feedback.classList.remove('hidden');
  if (isSuccess) {
    feedback.className = 'rounded-2xl p-4 font-semibold text-sm sm:text-base flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-900';
    icon.textContent = '✓';
    icon.className = 'text-xl leading-none shrink-0 font-black text-success';
  } else {
    feedback.className = 'rounded-2xl p-4 font-semibold text-sm sm:text-base flex items-start gap-3 bg-red-50 border border-red-200 text-red-900';
    icon.textContent = '✗';
    icon.className = 'text-xl leading-none shrink-0 font-black text-danger';
  }
  msg.innerHTML = htmlMessage;

  checkBtn.classList.add('hidden');
  continueBtn.classList.remove('hidden');
  continueBtn.focus();
}

function recordMistake(verb) {
  if (!state.errorLog.some(v => v.infinitive === verb.infinitive)) {
    state.errorLog.push(verb);
  }
  if (!state.boardMistakes.some(v => v.infinitive === verb.infinitive)) {
    state.boardMistakes.push(verb);
  }
}

function continueAfterFeedback() {
  state.isProcessingFeedback = false;
  document.getElementById('answer-modal').classList.add('hidden');

  if (state.suddenDeath.active) {
    advanceSuddenDeath();
    return;
  }

  const winLine = checkWinner();
  if (winLine) {
    renderBoard(winLine);
    finishRound(state.currentTurn, 'Three in a row!');
    return;
  }

  if (isBoardFull()) {
    startSuddenDeath();
    return;
  }

  switchTurn();
}

function switchTurn() {
  state.currentTurn = state.currentTurn === 'X' ? 'O' : 'X';
  updateGameHeader();

  if (state.mode === 'ai' && state.currentTurn === 'O' && state.boardActive) {
    scheduleComputerMove();
  }
}

/* =========================================================================
   COMPUTER (AI) TURN
   ========================================================================= */
function scheduleComputerMove() {
  setTimeout(() => {
    if (!state.boardActive || state.currentTurn !== 'O' || state.suddenDeath.active) return;

    const emptyIndices = state.board
      .map((c, idx) => c.owner === null ? idx : -1)
      .filter(idx => idx !== -1);

    if (emptyIndices.length === 0) return;

    const chosenIndex = findBestMove(emptyIndices);
    state.board[chosenIndex].owner = 'O';
    state.stats.O.correct += 1;
    renderBoard();

    const winLine = checkWinner();
    if (winLine) {
      renderBoard(winLine);
      finishRound('O', 'Three in a row!');
      return;
    }

    if (isBoardFull()) {
      startSuddenDeath();
      return;
    }

    switchTurn();
  }, 1000);
}

function findBestMove(emptyIndices) {
  for (const idx of emptyIndices) {
    state.board[idx].owner = 'O';
    const win = checkWinner();
    state.board[idx].owner = null;
    if (win) return idx;
  }
  for (const idx of emptyIndices) {
    state.board[idx].owner = 'X';
    const win = checkWinner();
    state.board[idx].owner = null;
    if (win) return idx;
  }
  if (emptyIndices.includes(4)) return 4;
  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}

/* =========================================================================
   WIN CHECK & SUDDEN DEATH TIE-BREAKER
   ========================================================================= */
function checkWinner() {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    const owner = state.board[a].owner;
    if (owner && owner === state.board[b].owner && owner === state.board[c].owner) {
      return line;
    }
  }
  return null;
}

function isBoardFull() {
  return state.board.every(cell => cell.owner !== null);
}

function startSuddenDeath() {
  const boardVerbs = state.board.map(c => c.verb);
  const priority = shuffleArray(state.boardMistakes);
  const remaining = shuffleArray(
    boardVerbs.filter(v => !priority.some(p => p.infinitive === v.infinitive))
  );

  state.suddenDeath = {
    active: true,
    queue: [...priority, ...remaining],
    currentVerb: null,
    results: { X: null, O: null },
    currentResponder: 'X'
  };

  nextSuddenDeathVerb();
}

function nextSuddenDeathVerb() {
  if (state.suddenDeath.queue.length === 0) {
    state.suddenDeath.queue = shuffleArray(state.board.map(c => c.verb));
  }

  state.suddenDeath.currentVerb = state.suddenDeath.queue.shift();
  state.suddenDeath.results = { X: null, O: null };
  state.suddenDeath.currentResponder = 'X';
  askSuddenDeathResponder();
}

function askSuddenDeathResponder() {
  const verb = state.suddenDeath.currentVerb;
  let askPast = true;
  let askParticiple = true;
  const hasParticiple = verb.participle && verb.participle.trim() !== '—' && verb.participle.trim() !== '-';

  if (!hasParticiple) {
    askPast = true;
    askParticiple = false;
  } else if (state.difficulty === 'basic') {
    askPast = Math.random() < 0.5;
    askParticiple = !askPast;
  }

  state.currentQuestion = {
    verb,
    askPast,
    askParticiple,
    isSuddenDeath: true
  };

  openAnswerModal();
}

function advanceSuddenDeath() {
  const res = state.suddenDeath.results;

  if (state.suddenDeath.currentResponder === 'X') {
    if (state.mode === 'ai') {
      const aiCorrect = Math.random() < 0.7;
      res.O = aiCorrect;
      if (aiCorrect) state.stats.O.correct += 1;
      else state.stats.O.incorrect += 1;
      evaluateSuddenDeathPair();
      return;
    }
    state.suddenDeath.currentResponder = 'O';
    askSuddenDeathResponder();
    return;
  }

  evaluateSuddenDeathPair();
}

function evaluateSuddenDeathPair() {
  const { X, O } = state.suddenDeath.results;
  if (X === true && O === false) {
    state.suddenDeath.active = false;
    finishRound('X', 'Won the Sudden Death Tie-Breaker!');
  } else if (O === true && X === false) {
    state.suddenDeath.active = false;
    finishRound('O', 'Won the Sudden Death Tie-Breaker!');
  } else {
    nextSuddenDeathVerb();
  }
}

/* =========================================================================
   ROUND & MATCH COMPLETION
   ========================================================================= */
function finishRound(winner, reason) {
  state.boardActive = false;
  state.scores[winner] += 1;
  state.pendingRoundWinner = winner;
  updateGameHeader();

  const winsNeeded = Math.ceil(state.matchLength / 2);
  const matchWon = state.scores[winner] >= winsNeeded;

  if (matchWon) {
    setTimeout(() => showResultsScreen(winner), 700);
    return;
  }

  document.getElementById('round-over-title').textContent = `${state.playerNames[winner]} wins this board!`;
  document.getElementById('round-over-subtitle').textContent = `${reason} Series score: ${state.scores.X} - ${state.scores.O}`;
  document.getElementById('round-over-modal').classList.remove('hidden');
}

function proceedAfterRound() {
  document.getElementById('round-over-modal').classList.add('hidden');
  state.currentTurn = state.pendingRoundWinner === 'X' ? 'O' : 'X';
  startBoard(false);
}

function showResultsScreen(winner) {
  const badge = document.getElementById('winner-badge');
  const headline = document.getElementById('winner-headline');
  const scoreEl = document.getElementById('final-series-score');

  const winColourClass = winner === 'X'
    ? 'bg-blue-100 text-playerX'
    : 'bg-orange-100 text-playerO';

  badge.className = `inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-3 ${winColourClass}`;
  badge.textContent = state.matchLength === 1 ? 'Game Over' : `Best of ${state.matchLength} Complete`;
  headline.textContent = `${state.playerNames[winner]} Wins!`;
  scoreEl.textContent = `Final Score: ${state.playerNames.X} ${state.scores.X} – ${state.scores.O} ${state.playerNames.O}`;

  document.getElementById('stats-name-x').textContent = state.playerNames.X;
  document.getElementById('stats-correct-x').textContent = state.stats.X.correct;
  document.getElementById('stats-incorrect-x').textContent = state.stats.X.incorrect;

  document.getElementById('stats-name-o').textContent = state.playerNames.O;
  document.getElementById('stats-correct-o').textContent = state.stats.O.correct;
  document.getElementById('stats-incorrect-o').textContent = state.stats.O.incorrect;

  renderReviewTable();
  showScreen('screen-results');
}

function renderReviewTable() {
  const container = document.getElementById('review-container');

  if (state.errorLog.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center bg-emerald-50 text-emerald-800">
        <div class="text-2xl mb-1">&#10003;</div>
        <p class="font-bold text-base">Perfect match! No verbs were missed.</p>
      </div>
    `;
    return;
  }

  const rows = state.errorLog.map(v => `
    <tr class="border-t border-slate-200 hover:bg-slate-50">
      <td class="px-4 py-3 font-bold text-slate-900">${v.infinitive}</td>
      <td class="px-4 py-3 font-semibold text-playerX">${formatDisplayForm(v.past)}</td>
      <td class="px-4 py-3 font-semibold text-playerO">${formatDisplayForm(v.participle)}</td>
    </tr>
  `).join('');

  container.innerHTML = `
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base">
        <thead class="bg-slate-100 text-slate-600 text-xs uppercase tracking-wider">
          <tr>
            <th class="px-4 py-3 font-bold">Infinitive</th>
            <th class="px-4 py-3 font-bold">Past Simple</th>
            <th class="px-4 py-3 font-bold">Past Participle</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}
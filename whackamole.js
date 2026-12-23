/* =========================================================================
   WHACK-A-MOLE — IRREGULAR VERBS (British English)
   Reads active verbs from window.verbStore (verbs.js + localStorage).
   ========================================================================= */

const moleState = {
  verbs: [],
  score: 0,
  lives: 3,
  timeLeft: 60,
  running: false,
  timerId: null,
  waveTimeoutId: null,
  currentTarget: null, // { verb, tenseKey: 'past'|'participle', tenseLabel, correctText }
  lockClicks: false
};

window.addEventListener('DOMContentLoaded', () => {
  if (window.verbStore) {
    moleState.verbs = window.verbStore.getActiveVerbs();
    const data = window.verbStore.getData();
    document.getElementById('mole-pool-badge').textContent = `${moleState.verbs.length} active verbs (${data.sourceLabel})`;
  } else {
    moleState.verbs = [
      { infinitive: 'be', past: 'was/were', participle: 'been' },
      { infinitive: 'buy', past: 'bought', participle: 'bought' },
      { infinitive: 'eat', past: 'ate', participle: 'eaten' },
      { infinitive: 'go', past: 'went', participle: 'gone' },
      { infinitive: 'see', past: 'saw', participle: 'seen' },
      { infinitive: 'take', past: 'took', participle: 'taken' },
      { infinitive: 'write', past: 'wrote', participle: 'written' }
    ];
  }
  buildEmptyGrid();
});

function buildEmptyGrid() {
  const grid = document.getElementById('mole-grid');
  grid.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const hole = document.createElement('div');
    hole.className = 'mole-hole aspect-square rounded-3xl p-2 flex items-end justify-center';
    hole.dataset.index = String(i);
    grid.appendChild(hole);
  }
}

function startMoleGame() {
  clearInterval(moleState.timerId);
  clearTimeout(moleState.waveTimeoutId);

  moleState.score = 0;
  moleState.lives = 3;
  moleState.timeLeft = 60;
  moleState.running = true;
  moleState.lockClicks = false;

  updateMoleHud();

  document.getElementById('mole-start-screen').classList.add('hidden');
  document.getElementById('mole-over-screen').classList.add('hidden');
  document.getElementById('mole-game-screen').classList.remove('hidden');

  moleState.timerId = setInterval(() => {
    if (!moleState.running) return;
    moleState.timeLeft = Math.max(0, moleState.timeLeft - 1);
    updateMoleHud();
    if (moleState.timeLeft <= 0) {
      endMoleGame("Time's Up!");
    }
  }, 1000);

  nextMoleWave();
}

function updateMoleHud() {
  document.getElementById('mole-score').textContent = moleState.score;
  document.getElementById('mole-timer').textContent = `${moleState.timeLeft}s`;
  document.getElementById('mole-lives').innerHTML = moleState.lives > 0 ? '&hearts;'.repeat(moleState.lives) : '—';
}

function formatPrimaryForm(raw) {
  return (raw || '').split(/[\/&]/)[0].trim();
}

function getAllValidForms(raw) {
  return (raw || '').split(/[\/&]/).map(s => s.trim().toLowerCase()).filter(Boolean);
}

function createTrapForm(infinitive) {
  const clean = infinitive.toLowerCase();
  if (clean.endsWith('e')) return `${clean}d`;
  if (clean.endsWith('y') && !/[aeiou]y$/.test(clean)) return `${clean.slice(0, -1)}ied`;
  return `${clean}ed`;
}

function pickRandomVerb() {
  return moleState.verbs[Math.floor(Math.random() * moleState.verbs.length)];
}

function nextMoleWave() {
  if (!moleState.running) return;
  moleState.lockClicks = false;

  // Choose target verb and tense
  const targetVerb = pickRandomVerb();
  const hasParticiple = targetVerb.participle && targetVerb.participle.trim() !== '—' && targetVerb.participle.trim() !== '-';
  const askPast = !hasParticiple || Math.random() < 0.5;
  const tenseKey = askPast ? 'past' : 'participle';
  const tenseLabel = askPast ? 'Past Simple' : 'Past Participle';
  const correctRaw = targetVerb[tenseKey];
  const correctText = formatPrimaryForm(correctRaw);

  moleState.currentTarget = { verb: targetVerb, tenseKey, tenseLabel, correctText };

  document.getElementById('mole-target-tense').textContent = tenseLabel;
  document.getElementById('mole-target-verb').textContent = targetVerb.infinitive;

  // Build 4 unique options (1 correct + 3 distractors)
  const options = [{ text: correctText, isCorrect: true }];
  const used = new Set([correctText.toLowerCase()]);

  // Add a clever regularised trap if it's not actually valid
  const trap = createTrapForm(targetVerb.infinitive);
  if (!getAllValidForms(correctRaw).includes(trap) && !used.has(trap)) {
    options.push({ text: trap, isCorrect: false });
    used.add(trap);
  }

  // Add the opposite tense if it's different
  const otherRaw = askPast ? targetVerb.participle : targetVerb.past;
  if (otherRaw && otherRaw !== '—' && otherRaw !== '-') {
    const otherForm = formatPrimaryForm(otherRaw);
    if (!used.has(otherForm.toLowerCase()) && !getAllValidForms(correctRaw).includes(otherForm.toLowerCase())) {
      options.push({ text: otherForm, isCorrect: false });
      used.add(otherForm.toLowerCase());
    }
  }

  // Fill remaining slots with other verbs' forms
  let safety = 0;
  while (options.length < 4 && safety < 50) {
    safety++;
    const other = pickRandomVerb();
    const candidate = formatPrimaryForm(Math.random() < 0.5 ? other.past : other.participle);
    if (candidate && candidate !== '—' && candidate !== '-' && !used.has(candidate.toLowerCase())) {
      options.push({ text: candidate, isCorrect: false });
      used.add(candidate.toLowerCase());
    }
  }

  // Pick random unique holes for the moles
  const holeIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - 0.5).slice(0, options.length);
  const holes = document.querySelectorAll('#mole-grid .mole-hole');
  holes.forEach(h => (h.innerHTML = ''));

  options.forEach((opt, idx) => {
    const hole = holes[holeIndices[idx]];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mole-btn w-full h-[82%] rounded-2xl bg-amber-100 hover:bg-amber-200 border-b-4 border-amber-500 text-slate-900 font-extrabold text-base sm:text-lg px-2 flex items-center justify-center text-center shadow-lg cursor-pointer';
    btn.textContent = opt.text;
    btn.onclick = () => handleMoleHit(btn, opt.isCorrect);
    hole.appendChild(btn);
  });

  // Auto-refresh wave if player takes too long (4.2 seconds)
  clearTimeout(moleState.waveTimeoutId);
  moleState.waveTimeoutId = setTimeout(() => {
    if (moleState.running && !moleState.lockClicks) {
      nextMoleWave();
    }
  }, 4200);
}

function handleMoleHit(btn, isCorrect) {
  if (!moleState.running || moleState.lockClicks) return;
  moleState.lockClicks = true;
  clearTimeout(moleState.waveTimeoutId);

  if (isCorrect) {
    moleState.score += 10;
    btn.className = 'mole-btn w-full h-[82%] rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 text-white font-extrabold text-base sm:text-lg px-2 flex items-center justify-center text-center shadow-lg';
    btn.textContent = '✓ ' + btn.textContent;
    updateMoleHud();
    setTimeout(nextMoleWave, 420);
  } else {
    moleState.lives -= 1;
    moleState.timeLeft = Math.max(0, moleState.timeLeft - 3);
    btn.className = 'mole-btn animate-shake w-full h-[82%] rounded-2xl bg-red-500 border-b-4 border-red-700 text-white font-extrabold text-base sm:text-lg px-2 flex items-center justify-center text-center shadow-lg';
    btn.textContent = '✗ ' + btn.textContent;
    updateMoleHud();

    if (moleState.lives <= 0) {
      setTimeout(() => endMoleGame('Out of Lives!'), 450);
    } else if (moleState.timeLeft <= 0) {
      setTimeout(() => endMoleGame("Time's Up!"), 450);
    } else {
      setTimeout(nextMoleWave, 550);
    }
  }
}

function endMoleGame(headline) {
  moleState.running = false;
  clearInterval(moleState.timerId);
  clearTimeout(moleState.waveTimeoutId);

  document.getElementById('mole-over-title').textContent = headline;
  document.getElementById('mole-final-score').textContent = moleState.score;

  document.getElementById('mole-game-screen').classList.add('hidden');
  document.getElementById('mole-over-screen').classList.remove('hidden');
}
/* =========================================================================
   VERB TINDER — IRREGULAR VERBS (British English)
   Supports mouse/touch drag swiping, buttons, and keyboard arrow keys.
   ========================================================================= */

const tinderState = {
  verbs: [],
  deck: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  roundSize: 15,
  isAnimating: false,
  running: false
};

let activeDrag = null;

window.addEventListener('DOMContentLoaded', () => {
  if (window.verbStore) {
    tinderState.verbs = window.verbStore.getActiveVerbs();
  } else {
    tinderState.verbs = [
      { infinitive: 'be', past: 'was/were', participle: 'been' },
      { infinitive: 'buy', past: 'bought', participle: 'bought' },
      { infinitive: 'eat', past: 'ate', participle: 'eaten' },
      { infinitive: 'go', past: 'went', participle: 'gone' },
      { infinitive: 'see', past: 'saw', participle: 'seen' },
      { infinitive: 'write', past: 'wrote', participle: 'written' }
    ];
  }

  document.addEventListener('keydown', (e) => {
    if (!tinderState.running || tinderState.isAnimating) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      triggerSwipe('right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      triggerSwipe('left');
    }
  });
});

function formatPrimary(raw) {
  return (raw || '').split(/[\/&]/)[0].trim();
}

function makeRegularTrap(infinitive) {
  const clean = infinitive.toLowerCase();
  if (clean.endsWith('e')) return `${clean}d`;
  if (clean.endsWith('y') && !/[aeiou]y$/.test(clean)) return `${clean.slice(0, -1)}ied`;
  return `${clean}ed`;
}

function buildDeck() {
  const shuffled = [...tinderState.verbs].sort(() => Math.random() - 0.5);
  const deck = [];

  for (let i = 0; i < tinderState.roundSize; i++) {
    const verb = shuffled[i % shuffled.length];
    const hasParticiple = verb.participle && verb.participle.trim() !== '—' && verb.participle.trim() !== '-';
    const usePast = !hasParticiple || Math.random() < 0.5;
    const tenseLabel = usePast ? 'Past Simple' : 'Past Participle';
    const rawTarget = usePast ? verb.past : verb.participle;
    const correctForm = formatPrimary(rawTarget);
    const shouldBeTrue = Math.random() < 0.5;

    let displayedForm = correctForm;
    let isValid = true;

    if (!shouldBeTrue) {
      const trap = makeRegularTrap(verb.infinitive);
      const validList = rawTarget.split(/[\/&]/).map(s => s.trim().toLowerCase());
      if (!validList.includes(trap.toLowerCase())) {
        displayedForm = trap;
        isValid = false;
      } else {
        const other = shuffled[(i + 1) % shuffled.length];
        const otherForm = formatPrimary(usePast ? other.past : other.participle);
        if (otherForm && otherForm !== '—' && !validList.includes(otherForm.toLowerCase())) {
          displayedForm = otherForm;
          isValid = false;
        }
      }
    }

    deck.push({
      infinitive: verb.infinitive,
      displayedForm,
      correctForm,
      tenseLabel,
      isValid
    });
  }

  return deck;
}

function startTinderGame() {
  tinderState.deck = buildDeck();
  tinderState.currentIndex = 0;
  tinderState.score = 0;
  tinderState.streak = 0;
  tinderState.bestStreak = 0;
  tinderState.isAnimating = false;
  tinderState.running = true;

  updateTinderHud();

  document.getElementById('tinder-start-screen').classList.add('hidden');
  document.getElementById('tinder-results-screen').classList.add('hidden');
  document.getElementById('tinder-game-screen').classList.remove('hidden');

  renderCurrentCard();
}

function updateTinderHud() {
  document.getElementById('tinder-score').textContent = tinderState.score;
  document.getElementById('tinder-streak').innerHTML = `${tinderState.streak} &#128293;`;
  const prog = document.getElementById('tinder-progress');
  if (tinderState.running) {
    prog.textContent = `Card ${Math.min(tinderState.currentIndex + 1, tinderState.roundSize)} / ${tinderState.roundSize}`;
  } else {
    prog.textContent = '';
  }
}

function renderCurrentCard() {
  const stage = document.getElementById('tinder-stage');
  stage.innerHTML = '';

  const item = tinderState.deck[tinderState.currentIndex];
  if (!item) {
    finishTinderRound();
    return;
  }

  const card = document.createElement('div');
  card.id = 'active-tinder-card';
  card.className = 'tinder-card bg-white rounded-3xl shadow-xl border-2 border-slate-200 p-8 flex flex-col items-center justify-center text-center';
  card.innerHTML = `
    <div id="stamp-left" class="tinder-stamp opacity-0 absolute top-6 left-6 px-3 py-1 rounded-xl border-4 border-danger text-danger font-black text-xl uppercase -rotate-12">
      Trap
    </div>
    <div id="stamp-right" class="tinder-stamp opacity-0 absolute top-6 right-6 px-3 py-1 rounded-xl border-4 border-success text-success font-black text-xl uppercase rotate-12">
      Correct
    </div>

    <span class="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-extrabold uppercase tracking-wider mb-6">
      ${item.tenseLabel}
    </span>

    <div class="text-4xl sm:text-5xl font-black text-slate-900 mb-3">
      ${item.infinitive.toUpperCase()}
    </div>
    <div class="text-2xl font-black text-slate-300 mb-3" aria-hidden="true">&darr;</div>
    <div class="text-4xl sm:text-5xl font-black text-playerX">
      ${item.displayedForm.toUpperCase()}
    </div>
  `;

  attachDragHandlers(card);
  stage.appendChild(card);
  updateTinderHud();
}

function attachDragHandlers(card) {
  const onPointerDown = (e) => {
    if (tinderState.isAnimating) return;
    card.setPointerCapture(e.pointerId);
    card.classList.remove('is-returning');
    activeDrag = { startX: e.clientX, currentX: 0, card };
  };

  const onPointerMove = (e) => {
    if (!activeDrag || activeDrag.card !== card) return;
    const dx = e.clientX - activeDrag.startX;
    activeDrag.currentX = dx;
    const rotate = dx * 0.06;
    card.style.transform = `translateX(${dx}px) rotate(${rotate}deg)`;

    const stampRight = card.querySelector('#stamp-right');
    const stampLeft = card.querySelector('#stamp-left');
    const ratio = Math.min(Math.abs(dx) / 90, 1);

    if (dx > 0) {
      stampRight.style.opacity = String(ratio);
      stampLeft.style.opacity = '0';
      card.style.borderColor = ratio > 0.3 ? '#10B981' : '#E2E8F0';
    } else {
      stampLeft.style.opacity = String(ratio);
      stampRight.style.opacity = '0';
      card.style.borderColor = ratio > 0.3 ? '#EF4444' : '#E2E8F0';
    }
  };

  const onPointerUp = () => {
    if (!activeDrag || activeDrag.card !== card) return;
    const dx = activeDrag.currentX;
    activeDrag = null;

    if (dx > 95) {
      triggerSwipe('right');
    } else if (dx < -95) {
      triggerSwipe('left');
    } else {
      card.classList.add('is-returning');
      card.style.transform = 'translateX(0) rotate(0deg)';
      card.style.borderColor = '#E2E8F0';
      card.querySelector('#stamp-right').style.opacity = '0';
      card.querySelector('#stamp-left').style.opacity = '0';
    }
  };

  card.addEventListener('pointerdown', onPointerDown);
  card.addEventListener('pointermove', onPointerMove);
  card.addEventListener('pointerup', onPointerUp);
  card.addEventListener('pointercancel', onPointerUp);
}

function triggerSwipe(direction) {
  if (!tinderState.running || tinderState.isAnimating) return;
  const card = document.getElementById('active-tinder-card');
  const item = tinderState.deck[tinderState.currentIndex];
  if (!card || !item) return;

  tinderState.isAnimating = true;

  const userSaidCorrect = direction === 'right';
  const wasRight = userSaidCorrect === item.isValid;

  if (wasRight) {
    tinderState.score += 1;
    tinderState.streak += 1;
    if (tinderState.streak > tinderState.bestStreak) {
      tinderState.bestStreak = tinderState.streak;
    }
    showTinderFeedback(true, `Spot on! ${item.infinitive} → ${item.correctForm}`);
  } else {
    tinderState.streak = 0;
    showTinderFeedback(false, `Oops! Correct: ${item.infinitive} → ${item.correctForm}`);
  }

  updateTinderHud();
  card.classList.add(direction === 'right' ? 'fly-right' : 'fly-left');

  setTimeout(() => {
    tinderState.currentIndex += 1;
    tinderState.isAnimating = false;
    renderCurrentCard();
  }, 360);
}

function showTinderFeedback(isSuccess, message) {
  const fb = document.getElementById('tinder-feedback');
  fb.textContent = message;
  fb.className = isSuccess
    ? 'h-10 mb-3 flex items-center justify-center font-extrabold text-sm rounded-xl bg-emerald-100 text-emerald-800 opacity-100 transition-opacity'
    : 'h-10 mb-3 flex items-center justify-center font-extrabold text-sm rounded-xl bg-red-100 text-danger opacity-100 transition-opacity';

  setTimeout(() => {
    fb.style.opacity = '0';
  }, 1100);
}

function finishTinderRound() {
  tinderState.running = false;
  document.getElementById('tinder-final-score').textContent = `${tinderState.score} / ${tinderState.roundSize}`;
  document.getElementById('tinder-best-streak').textContent = tinderState.bestStreak;
  document.getElementById('tinder-progress').textContent = '';

  document.getElementById('tinder-game-screen').classList.add('hidden');
  document.getElementById('tinder-results-screen').classList.remove('hidden');
}

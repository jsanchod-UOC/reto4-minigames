/**
 * ============================================================================
 *  IRREGULAR VERBS ARCADE — TEACHER CONFIGURATION & PERSISTENCE FILE
 * ============================================================================
 *
 *  Source: NY4 Irregular verbs-1.pdf (81 verbs)
 *
 *  How to customise this file before class:
 *  1. Adjust defaultStart and defaultEnd inside GAME_CONFIG below to choose
 *     which numbered verbs are selected by default when the app opens.
 *  2. Add, edit, or delete verbs in the IRREGULAR_VERBS list below.
 *  3. Use a slash "/" for alternative spellings (learners can type either one
 *     or both): e.g., { infinitive: "learn", past: "learnt/learned", participle: "learnt/learned" }
 *  4. Use "&" if you want to strictly REQUIRE both forms (e.g., past: "was&were").
 */

const GAME_CONFIG = {
  // Default starting verb number (1-indexed)
  defaultStart: 1,
  // Default ending verb number (1-indexed)
  defaultEnd: 81
};

const IRREGULAR_VERBS = [
  /* 01 */ { infinitive: "be", past: "was/were", participle: "been" },
  /* 02 */ { infinitive: "become", past: "became", participle: "become" },
  /* 03 */ { infinitive: "begin", past: "began", participle: "begun" },
  /* 04 */ { infinitive: "bite", past: "bit", participle: "bitten" },
  /* 05 */ { infinitive: "break", past: "broke", participle: "broken" },
  /* 06 */ { infinitive: "bring", past: "brought", participle: "brought" },
  /* 07 */ { infinitive: "build", past: "built", participle: "built" },
  /* 08 */ { infinitive: "buy", past: "bought", participle: "bought" },
  /* 09 */ { infinitive: "can", past: "could", participle: "—" },
  /* 10 */ { infinitive: "catch", past: "caught", participle: "caught" },
  /* 11 */ { infinitive: "choose", past: "chose", participle: "chosen" },
  /* 12 */ { infinitive: "come", past: "came", participle: "come" },
  /* 13 */ { infinitive: "cost", past: "cost", participle: "cost" },
  /* 14 */ { infinitive: "cut", past: "cut", participle: "cut" },
  /* 15 */ { infinitive: "do", past: "did", participle: "done" },
  /* 16 */ { infinitive: "draw", past: "drew", participle: "drawn" },
  /* 17 */ { infinitive: "dream", past: "dreamt/dreamed", participle: "dreamt/dreamed" },
  /* 18 */ { infinitive: "drink", past: "drank", participle: "drunk" },
  /* 19 */ { infinitive: "drive", past: "drove", participle: "driven" },
  /* 20 */ { infinitive: "eat", past: "ate", participle: "eaten" },
  /* 21 */ { infinitive: "fall", past: "fell", participle: "fallen" },
  /* 22 */ { infinitive: "feel", past: "felt", participle: "felt" },
  /* 23 */ { infinitive: "fight", past: "fought", participle: "fought" },
  /* 24 */ { infinitive: "find", past: "found", participle: "found" },
  /* 25 */ { infinitive: "fly", past: "flew", participle: "flown" },
  /* 26 */ { infinitive: "forget", past: "forgot", participle: "forgotten" },
  /* 27 */ { infinitive: "get", past: "got", participle: "got" },
  /* 28 */ { infinitive: "give", past: "gave", participle: "given" },
  /* 29 */ { infinitive: "go", past: "went", participle: "gone" },
  /* 30 */ { infinitive: "grow", past: "grew", participle: "grown" },
  /* 31 */ { infinitive: "have", past: "had", participle: "had" },
  /* 32 */ { infinitive: "hear", past: "heard", participle: "heard" },
  /* 33 */ { infinitive: "hide", past: "hid", participle: "hidden" },
  /* 34 */ { infinitive: "hit", past: "hit", participle: "hit" },
  /* 35 */ { infinitive: "hold", past: "held", participle: "held" },
  /* 36 */ { infinitive: "hurt", past: "hurt", participle: "hurt" },
  /* 37 */ { infinitive: "keep", past: "kept", participle: "kept" },
  /* 38 */ { infinitive: "know", past: "knew", participle: "known" },
  /* 39 */ { infinitive: "lay", past: "laid", participle: "laid" },
  /* 40 */ { infinitive: "learn", past: "learnt/learned", participle: "learnt/learned" },
  /* 41 */ { infinitive: "leave", past: "left", participle: "left" },
  /* 42 */ { infinitive: "let", past: "let", participle: "let" },
  /* 43 */ { infinitive: "lose", past: "lost", participle: "lost" },
  /* 44 */ { infinitive: "make", past: "made", participle: "made" },
  /* 45 */ { infinitive: "mean", past: "meant", participle: "meant" },
  /* 46 */ { infinitive: "meet", past: "met", participle: "met" },
  /* 47 */ { infinitive: "pay", past: "paid", participle: "paid" },
  /* 48 */ { infinitive: "put", past: "put", participle: "put" },
  /* 49 */ { infinitive: "read", past: "read", participle: "read" },
  /* 50 */ { infinitive: "ride", past: "rode", participle: "ridden" },
  /* 51 */ { infinitive: "ring", past: "rang", participle: "rung" },
  /* 52 */ { infinitive: "run", past: "ran", participle: "run" },
  /* 53 */ { infinitive: "say", past: "said", participle: "said" },
  /* 54 */ { infinitive: "see", past: "saw", participle: "seen" },
  /* 55 */ { infinitive: "sell", past: "sold", participle: "sold" },
  /* 56 */ { infinitive: "send", past: "sent", participle: "sent" },
  /* 57 */ { infinitive: "set", past: "set", participle: "set" },
  /* 58 */ { infinitive: "shoot", past: "shot", participle: "shot" },
  /* 59 */ { infinitive: "show", past: "showed", participle: "shown" },
  /* 60 */ { infinitive: "shut", past: "shut", participle: "shut" },
  /* 61 */ { infinitive: "sing", past: "sang", participle: "sung" },
  /* 62 */ { infinitive: "sink", past: "sank", participle: "sunk" },
  /* 63 */ { infinitive: "sit", past: "sat", participle: "sat" },
  /* 64 */ { infinitive: "sleep", past: "slept", participle: "slept" },
  /* 65 */ { infinitive: "smell", past: "smelt/smelled", participle: "smelt/smelled" },
  /* 66 */ { infinitive: "speak", past: "spoke", participle: "spoken" },
  /* 67 */ { infinitive: "spend", past: "spent", participle: "spent" },
  /* 68 */ { infinitive: "stand", past: "stood", participle: "stood" },
  /* 69 */ { infinitive: "steal", past: "stole", participle: "stolen" },
  /* 70 */ { infinitive: "sweep", past: "swept", participle: "swept" },
  /* 71 */ { infinitive: "swim", past: "swam", participle: "swum" },
  /* 72 */ { infinitive: "take", past: "took", participle: "taken" },
  /* 73 */ { infinitive: "teach", past: "taught", participle: "taught" },
  /* 74 */ { infinitive: "tell", past: "told", participle: "told" },
  /* 75 */ { infinitive: "think", past: "thought", participle: "thought" },
  /* 76 */ { infinitive: "throw", past: "threw", participle: "thrown" },
  /* 77 */ { infinitive: "understand", past: "understood", participle: "understood" },
  /* 78 */ { infinitive: "wake", past: "woke", participle: "woken" },
  /* 79 */ { infinitive: "wear", past: "wore", participle: "worn" },
  /* 80 */ { infinitive: "win", past: "won", participle: "won" },
  /* 81 */ { infinitive: "write", past: "wrote", participle: "written" }
];

/* ============================================================================
 *  CROSS-PAGE PERSISTENCE MANAGER (localStorage)
 *  Exposes window.verbStore and window.verbsData for all minigames.
 * ============================================================================ */
const STORAGE_KEYS = {
  customVerbs: 'irregular_verbs_arcade_custom_list',
  sourceLabel: 'irregular_verbs_arcade_source_label',
  rangeFrom: 'irregular_verbs_arcade_range_from',
  rangeTo: 'irregular_verbs_arcade_range_to'
};

window.verbStore = {
  getData() {
    let verbs = IRREGULAR_VERBS;
    let sourceLabel = 'verbs.js';

    try {
      const storedVerbs = localStorage.getItem(STORAGE_KEYS.customVerbs);
      if (storedVerbs) {
        const parsed = JSON.parse(storedVerbs);
        if (Array.isArray(parsed) && parsed.length >= 9) {
          verbs = parsed;
          sourceLabel = localStorage.getItem(STORAGE_KEYS.sourceLabel) || 'custom file';
        }
      }
    } catch (e) {
      // Fallback safely to IRREGULAR_VERBS if localStorage is unavailable
    }

    const total = verbs.length;
    let rangeFrom = Math.max(1, Math.min(GAME_CONFIG.defaultStart || 1, total));
    let rangeTo = Math.max(rangeFrom, Math.min(GAME_CONFIG.defaultEnd || total, total));

    try {
      const storedFrom = parseInt(localStorage.getItem(STORAGE_KEYS.rangeFrom), 10);
      const storedTo = parseInt(localStorage.getItem(STORAGE_KEYS.rangeTo), 10);
      if (!isNaN(storedFrom) && !isNaN(storedTo) && storedFrom >= 1 && storedTo <= total && (storedTo - storedFrom + 1) >= 9) {
        rangeFrom = storedFrom;
        rangeTo = storedTo;
      }
    } catch (e) {
      // Ignore storage read errors
    }

    const data = { verbs, sourceLabel, rangeFrom, rangeTo };
    window.verbsData = data;
    return data;
  },

  getActiveVerbs() {
    const data = this.getData();
    return data.verbs.slice(data.rangeFrom - 1, data.rangeTo);
  },

  saveCustomVerbs(verbsArray, label) {
    localStorage.setItem(STORAGE_KEYS.customVerbs, JSON.stringify(verbsArray));
    localStorage.setItem(STORAGE_KEYS.sourceLabel, label || 'custom file');
    localStorage.setItem(STORAGE_KEYS.rangeFrom, '1');
    localStorage.setItem(STORAGE_KEYS.rangeTo, String(verbsArray.length));
    this.getData();
  },

  saveRange(fromVal, toVal) {
    localStorage.setItem(STORAGE_KEYS.rangeFrom, String(fromVal));
    localStorage.setItem(STORAGE_KEYS.rangeTo, String(toVal));
    this.getData();
  },

  resetToDefaults() {
    localStorage.removeItem(STORAGE_KEYS.customVerbs);
    localStorage.removeItem(STORAGE_KEYS.sourceLabel);
    localStorage.removeItem(STORAGE_KEYS.rangeFrom);
    localStorage.removeItem(STORAGE_KEYS.rangeTo);
    this.getData();
  }
};

// Initialise global window.verbsData immediately when loaded
window.verbStore.getData();
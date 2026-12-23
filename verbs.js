/**
 * ============================================================================
 *  NOUGHTS AND CROSSES: IRREGULAR VERBS — TEACHER CONFIGURATION FILE
 * ============================================================================
 *
 *  How to customize this file before class:
 *  1. Adjust defaultStart and defaultEnd inside GAME_CONFIG below to choose
 *     which numbered verbs are selected by default when the game opens.
 *  2. Add, edit, or delete verbs in the IRREGULAR_VERBS list below.
 *  3. Use a slash "/" for alternative spellings (students can type either one
 *     or both): e.g., { infinitive: "learn", past: "learnt/learned", participle: "learnt/learned" }
 *  4. Use "&" if you want to strictly REQUIRE both forms (e.g., past: "was&were").
 */

const GAME_CONFIG = {
  // Default starting verb number (1-indexed) shown on the Setup Screen
  defaultStart: 1,
  // Default ending verb number (1-indexed) shown on the Setup Screen
  defaultEnd: 60
};

const IRREGULAR_VERBS = [
  /* 01 */ { infinitive: "be", past: "was/were", participle: "been" },
  /* 02 */ { infinitive: "beat", past: "beat", participle: "beaten" },
  /* 03 */ { infinitive: "become", past: "became", participle: "become" },
  /* 04 */ { infinitive: "begin", past: "began", participle: "begun" },
  /* 05 */ { infinitive: "bite", past: "bit", participle: "bitten" },
  /* 06 */ { infinitive: "blow", past: "blew", participle: "blown" },
  /* 07 */ { infinitive: "break", past: "broke", participle: "broken" },
  /* 08 */ { infinitive: "bring", past: "brought", participle: "brought" },
  /* 09 */ { infinitive: "build", past: "built", participle: "built" },
  /* 10 */ { infinitive: "burn", past: "burnt/burned", participle: "burnt/burned" },
  /* 11 */ { infinitive: "buy", past: "bought", participle: "bought" },
  /* 12 */ { infinitive: "catch", past: "caught", participle: "caught" },
  /* 13 */ { infinitive: "choose", past: "chose", participle: "chosen" },
  /* 14 */ { infinitive: "come", past: "came", participle: "come" },
  /* 15 */ { infinitive: "cost", past: "cost", participle: "cost" },
  /* 16 */ { infinitive: "cut", past: "cut", participle: "cut" },
  /* 17 */ { infinitive: "do", past: "did", participle: "done" },
  /* 18 */ { infinitive: "draw", past: "drew", participle: "drawn" },
  /* 19 */ { infinitive: "dream", past: "dreamt/dreamed", participle: "dreamt/dreamed" },
  /* 20 */ { infinitive: "drink", past: "drank", participle: "drunk" },
  /* 21 */ { infinitive: "drive", past: "drove", participle: "driven" },
  /* 22 */ { infinitive: "eat", past: "ate", participle: "eaten" },
  /* 23 */ { infinitive: "fall", past: "fell", participle: "fallen" },
  /* 24 */ { infinitive: "feel", past: "felt", participle: "felt" },
  /* 25 */ { infinitive: "fight", past: "fought", participle: "fought" },
  /* 26 */ { infinitive: "find", past: "found", participle: "found" },
  /* 27 */ { infinitive: "fly", past: "flew", participle: "flown" },
  /* 28 */ { infinitive: "forget", past: "forgot", participle: "forgotten" },
  /* 29 */ { infinitive: "forgive", past: "forgave", participle: "forgiven" },
  /* 30 */ { infinitive: "freeze", past: "froze", participle: "frozen" },
  /* 31 */ { infinitive: "get", past: "got", participle: "got/gotten" },
  /* 32 */ { infinitive: "give", past: "gave", participle: "given" },
  /* 33 */ { infinitive: "go", past: "went", participle: "gone" },
  /* 34 */ { infinitive: "grow", past: "grew", participle: "grown" },
  /* 35 */ { infinitive: "have", past: "had", participle: "had" },
  /* 36 */ { infinitive: "hear", past: "heard", participle: "heard" },
  /* 37 */ { infinitive: "hide", past: "hid", participle: "hidden" },
  /* 38 */ { infinitive: "hit", past: "hit", participle: "hit" },
  /* 39 */ { infinitive: "hold", past: "held", participle: "held" },
  /* 40 */ { infinitive: "hurt", past: "hurt", participle: "hurt" },
  /* 41 */ { infinitive: "keep", past: "kept", participle: "kept" },
  /* 42 */ { infinitive: "know", past: "knew", participle: "known" },
  /* 43 */ { infinitive: "learn", past: "learnt/learned", participle: "learnt/learned" },
  /* 44 */ { infinitive: "leave", past: "left", participle: "left" },
  /* 45 */ { infinitive: "lend", past: "lent", participle: "lent" },
  /* 46 */ { infinitive: "let", past: "let", participle: "let" },
  /* 47 */ { infinitive: "lose", past: "lost", participle: "lost" },
  /* 48 */ { infinitive: "make", past: "made", participle: "made" },
  /* 49 */ { infinitive: "mean", past: "meant", participle: "meant" },
  /* 50 */ { infinitive: "meet", past: "met", participle: "met" },
  /* 51 */ { infinitive: "pay", past: "paid", participle: "paid" },
  /* 52 */ { infinitive: "put", past: "put", participle: "put" },
  /* 53 */ { infinitive: "read", past: "read", participle: "read" },
  /* 54 */ { infinitive: "ride", past: "rode", participle: "ridden" },
  /* 55 */ { infinitive: "ring", past: "rang", participle: "rung" },
  /* 56 */ { infinitive: "run", past: "ran", participle: "run" },
  /* 57 */ { infinitive: "say", past: "said", participle: "said" },
  /* 58 */ { infinitive: "see", past: "saw", participle: "seen" },
  /* 59 */ { infinitive: "sell", past: "sold", participle: "sold" },
  /* 60 */ { infinitive: "send", past: "sent", participle: "sent" },
  /* 61 */ { infinitive: "sing", past: "sang", participle: "sung" },
  /* 62 */ { infinitive: "sit", past: "sat", participle: "sat" },
  /* 63 */ { infinitive: "sleep", past: "slept", participle: "slept" },
  /* 64 */ { infinitive: "speak", past: "spoke", participle: "spoken" },
  /* 65 */ { infinitive: "write", past: "wrote", participle: "written" }
];
// --- WARSH ENGINE (Enhanced with Developer Mode) ---

// 1. Constants
const SUKUN = '\u0652';
const SHADDA = '\u0651';
const FATHA = '\u064E';
const DAMMA = '\u064F';
const KASRA = '\u0650';
const TANWEEN_FATH = '\u064B';
const TANWEEN_DAMM = '\u064C';
const TANWEEN_KASR = '\u064D';
const TANWEEN = [TANWEEN_FATH, TANWEEN_DAMM, TANWEEN_KASR];
const ALIF_KHANJARIA = '\u0670';
const HAMZA = 'ءأإؤئ';
const MADD_SIGN = '\u0653';
const WARSH_DOT = '\u06EC';

// Warsh Specific Ghunnah/Ikhfa Markers
const GHUNNA_MARKER_HIGH = '\u065E'; // ٞ
const GHUNNA_MARKER_LOW = '\u065F'; // ٗ

// Default Rule Sets (fallbacks)
const QALQ_DEFAULT = 'قطبجد';
const IDGH_GH_DEFAULT = 'ينمو';
const IDGH_NO_DEFAULT = 'لر';
const IKHFA_DEFAULT = 'تثجدذزسشصضطظفقك';
const MADD_LETTERS_DEFAULT = 'اوىي' + ALIF_KHANJARIA;
const HEAVY_LETTERS_DEFAULT = 'صضطظق';
const LAM_SHAMSIYYA_DEFAULT = 'تثدذرزسشصضطظلن';

// Default Color Configuration
const DEFAULT_RULES = [
  { id: 'tj-ghunnah', name: 'Ghunnah', nameAr: 'غنة', color: '#16a34a', defaultColor: '#16a34a', bold: false,
    patterns: { noonShadda: true, meemShadda: true, ikhfa: true, iqlab: true, idghamGhunnah: true, meemSakinah: true, explicitMarker: true }
  },
  { id: 'tj-qalqalah', name: 'Qalqalah', nameAr: 'قلقة', color: '#0284c7', defaultColor: '#0284c7', bold: false,
    patterns: { withSukun: true, withShadda: true, atEnd: true }
  },
  { id: 'tj-heavy', name: 'Heavy Letters', nameAr: 'تفخيم', color: '#1e3a8a', defaultColor: '#1e3a8a', bold: true },
  { id: 'tj-ra-heavy', name: 'Ra Heavy', nameAr: 'ر تفخيم', color: '#1e3a8a', defaultColor: '#1e3a8a', bold: true,
    patterns: { withFatha: true, withDamma: true, sukunAfterFatha: true, sukunAfterDamma: true, withShadda: true }
  },
  { id: 'tj-ra-light', name: 'Ra Light', nameAr: 'ر ترقيق', color: '#06b6d4', defaultColor: '#06b6d4', bold: false,
    patterns: { withKasra: true, sukunAfterKasra: true }
  },
  { id: 'tj-madd', name: 'Madd', nameAr: 'مد', color: '#dc2626', defaultColor: '#dc2626', bold: false,
    patterns: { beforeHamza: true, beforeSukun: true, beforeShadda: true, withMaddSign: true }
  },
  { id: 'tj-madd-jaiz', name: 'Madd Ja\'iz (2, 4 or 6)', nameAr: 'مد جائز', color: '#ea580c', defaultColor: '#ea580c', bold: true,
    patterns: { aridSukun: true, aridLeen: true, badal: true }
  },
  { id: 'tj-silent', name: 'Silent', nameAr: 'ساكن', color: '#9ca3af', defaultColor: '#9ca3af', bold: false,
    patterns: { lamShamsiyya: true, idghamNoGhunnah: true, noonIdgham: true, meemIdgham: true }
  },
  { id: 'tj-special', name: 'Special', nameAr: 'خاص', color: '#d97706', defaultColor: '#d97706', bold: true }
];

const DEFAULT_CONDITIONS = {
  qalqalah: {
    id: 'tj-qalqalah',
    name: 'Qalqalah',
    nameAr: 'قلقة',
    letters: 'قطبجد',
    triggers: ['sukun', 'shadda', 'wordEnd']
  },
  ghunnah: {
    id: 'tj-ghunnah',
    name: 'Ghunnah',
    nameAr: 'غنة',
    letters: 'نم',
    triggers: ['shadda', 'noonSakinah', 'meemSakinah', 'tanween', 'explicitMarker']
  },
  heavy: {
    id: 'tj-heavy',
    name: 'Heavy Letters',
    nameAr: 'تفخيم',
    letters: 'صضطظق',
    triggers: ['always']
  },
  raHeavy: {
    id: 'tj-ra-heavy',
    name: 'Ra Heavy',
    nameAr: 'ر تفخيم',
    letters: 'ر',
    triggers: ['fatha', 'damma', 'tanweenFathDamm', 'sukunAfterHeavy']
  },
  raLight: {
    id: 'tj-ra-light',
    name: 'Ra Light',
    nameAr: 'ر ترقيق',
    letters: 'ر',
    triggers: ['kasra', 'tanweenKasr', 'sukunAfterLight']
  },
  madd: {
    id: 'tj-madd',
    name: 'Madd',
    nameAr: 'مد',
    letters: 'اوىي\u0670',
    triggers: ['beforeHamza', 'beforeSukun', 'withMaddSign']
  },
  silent: {
    id: 'tj-silent',
    name: 'Silent',
    nameAr: 'ساكن',
    letters: 'لنم',
    triggers: ['lamShamsiyya', 'idghamNoGhunnah', 'idghamWithGhunnah']
  },
  special: {
    id: 'tj-special',
    name: 'Special',
    nameAr: 'خاص',
    letters: '',
    triggers: []
  }
};

const DEFAULT_SETS = {
  idghamWithGhunnah: 'ينمو',
  idghamNoGhunnah: 'لر',
  ikhfa: 'تثجدذزسشصضطظفقك',
  lamShamsiyya: 'تثدذرزسشصضطظلن',
  hamzaLetters: 'ءأإؤئ'
};

// State
let tajweedRules = JSON.parse(JSON.stringify(DEFAULT_RULES));
let letterOverrides = [];
let devMode = false;
let tajweedConditions = JSON.parse(JSON.stringify(DEFAULT_CONDITIONS));
let tajweedSets = JSON.parse(JSON.stringify(DEFAULT_SETS));

// === HELPER: Check if a pattern is enabled for a rule ===
function isPatternEnabled(ruleId, patternId) {
  const rule = tajweedRules.find(r => r.id === ruleId);
  if (!rule) return true; 
  if (!rule.patterns) return true; 
  return rule.patterns[patternId] !== false;
}

// === DYNAMIC VALUE GETTERS ===
function getQalqLetters() {
  return tajweedConditions.qalqalah?.letters || QALQ_DEFAULT;
}

function getGhunnahLetters() {
  return tajweedConditions.ghunnah?.letters || 'نم';
}

function getHeavyLetters() {
  return tajweedConditions.heavy?.letters || HEAVY_LETTERS_DEFAULT;
}

function getMaddLetters() {
  return tajweedConditions.madd?.letters || MADD_LETTERS_DEFAULT;
}

function getSilentLetters() {
  return tajweedConditions.silent?.letters || 'لنم';
}

function getIdghamWithGhunnah() {
  return tajweedSets.idghamWithGhunnah || IDGH_GH_DEFAULT;
}

function getIdghamNoGhunnah() {
  return tajweedSets.idghamNoGhunnah || IDGH_NO_DEFAULT;
}

function getIkhfaLetters() {
  return tajweedSets.ikhfa || IKHFA_DEFAULT;
}

function getLamShamsiyyaLetters() {
  return tajweedSets.lamShamsiyya || LAM_SHAMSIYYA_DEFAULT;
}

function getHamzaLetters() {
  return tajweedSets.hamzaLetters || HAMZA;
}

// 2. Helpers
function isDiac(c) {
  const x = c.charCodeAt(0);
  return (x >= 0x064B && x <= 0x065F) || x === 0x0670 || (x >= 0x06D6 && x <= 0x06ED);
}

function isLtr(c) {
  const x = c.charCodeAt(0);
  if (x < 0x0600 || x > 0x06FF) return false;
  if (isDiac(c)) return false;
  
  if ((x >= 0x0621 && x <= 0x063A) || (x >= 0x0641 && x <= 0x064A)) return true;
  if (x === 0x0670 || x === 0x0675 || x === 0x0666) return true;
  if (x >= 0x0671 && x <= 0x06D3) return true;
  
  return false;
}

function getDiac(t, i) {
  let diacs = [];
  for (let j = i + 1; j < t.length; j++) {
    if (isDiac(t[j])) {
      diacs.push(t[j]);
    } else if (isLtr(t[j])) {
      break;
    }
  }
  return diacs;
}

function has(t, i, c) {
  return getDiac(t, i).includes(c);
}

function hasAny(t, i, chars) {
  const d = getDiac(t, i);
  return d.some(x => chars.includes(x));
}

// NEW: Check if a letter has any vowel (Haraka)
function hasVowel(t, i) {
  return hasAny(t, i, [FATHA, DAMMA, KASRA, ...TANWEEN]);
}

function nextL(t, i) {
  for (let j = i + 1; j < t.length; j++) {
    if (isLtr(t[j])) return { c: t[j], i: j };
  }
  return null;
}

function prevL(t, i) {
  for (let j = i - 1; j >= 0; j--) {
    if (isLtr(t[j])) return { c: t[j], i: j };
  }
  return null;
}

function endW(t, i) {
  const n = nextL(t, i);
  return !n || t.slice(i + 1, n.i).includes(' ');
}

function getEnd(t, i) {
  let j = i + 1;
  while (j < t.length && isDiac(t[j])) j++;
  return j;
}

function hasTanween(t, i) {
  return getDiac(t, i).some(x => TANWEEN.includes(x));
}

function getTanween(t, i) {
  return getDiac(t, i).find(x => TANWEEN.includes(x));
}

// Madd Ja'iz (2, 4 or 6 counts): the madd or leen letter just before the last letter of an ayah,
// because stopping gives that last letter a temporary sukun (تَعْبُدُونَ).
// Returns { i, type } or null.
function findMaddJaiz(t) {
  let last = t.length - 1;
  while (last >= 0 && !isLtr(t[last])) last--;
  if (last < 1) return null;
  const c = t[last];
  if ('اىيوےآٱ'.includes(c) || getHamzaLetters().includes(c)) return null; // ends in a long vowel, or a hamza (own rule)
  if (c !== 'ة' && hasAny(t, last, [TANWEEN_FATH, '\u0657'])) return null; // stops on an alif instead
  const p = prevL(t, last);
  if (!p || /\s/.test(t.slice(p.i, last))) return null;
  if (hasAny(t, p.i, [ALIF_KHANJARIA, '\u06E5', '\u06E6'])) return { i: p.i, type: 'aridSukun' };
  if (!'اويى'.includes(p.c) || has(t, p.i, SHADDA) || hasVowel(t, p.i)) return null;
  const before = prevL(t, p.i);
  const leen = p.c !== 'ا' && before && has(t, before.i, FATHA);
  return { i: p.i, type: leen ? 'aridLeen' : 'aridSukun' };
}

// Madd Badal (2, 4 or 6 counts in Warsh, tariq al-Azraq): a madd letter after a hamza in the same word.
// Returns the positions to color. Left out, because they are 2 counts only:
//   the ya of إِسْرَآءِيلَ, a hamza after a sound sakin letter (قُرْءَان، مَسْـُٔولاً), the alif of tanween,
//   a madd after hamzat al-wasl, يُوَ۬اخِذُ, and ءَالِدُ / ءَامِنتُم (question forms); also عَاداً اَ۬لُّاول۪ىٰ, which is disputed.
const NAQL_ALIF = /^[وفب]*(?:ال|لل)(?:اخرة|اخر|اخرين|ايت|اية|اثمين|افلين|اصال|امرون|اكلين|امنين|الهة|ازفة|افاق|ان)$/;
function findMaddBadal(t) {
  const out = [];
  const words = [...t.matchAll(/\S+/g)];
  const VOWELLED = /[\u064B-\u0653\u0656\u0657\u065E]/;
  words.forEach((m, wi) => {
    const w = m[0], o = m.index;
    const marksEnd = k => { let e = k; while (e < w.length && isDiac(w[e])) e++; return e; };
    const nextWasl = words[wi + 1] && /^ا[\u064B-\u0650]*\u06EC/.test(words[wi + 1][0]);

    // 1. The hamza is written
    if (!/^ءَالِدُ|^ءَالَٰنَ|^ءَامِنتُم/.test(w)) for (let k = 0; k < w.length; k++) {
      const seat = w[k] === '\u0654' || w[k] === '\u0655'; // small hamza over a letter or a tatweel
      if (!seat && !'ءأإؤئ'.includes(w[k])) continue;
      let base = k;
      if (seat) while (base > 0 && isDiac(w[base])) base--;
      const e = marksEnd(k + 1), marks = w.slice(base + 1, e);
      let q = base - 1;
      while (q >= 0 && !isLtr(w[q])) q--;
      if (q >= 0 && !'اويىے'.includes(w[q]) && w.slice(q + 1, base + 1).includes(SUKUN)) continue; // قُرْءَان
      if (seat && w[base] !== '\u0640' && marks.includes('\u0670')) continue; // فَادَّٰرَٰٔتُمْ: the hamza is sakin
      if (/[\u0670\u06E5\u06E6\u06E7]/.test(marks)) { if (!marks.includes(MADD_SIGN)) out.push(o + base); continue; }
      const n = w[e], nEnd = marksEnd(e + 1);
      if (!n || VOWELLED.test(w.slice(e + 1, nEnd))) continue;
      const long = /[\u064E\u06EA]/.test(marks) ? 'اى' : marks.includes(DAMMA) ? 'و' : marks.includes(KASRA) ? 'يےى' : '';
      if (!long.includes(n)) continue;
      if (/سر[اآ]?ءيل/.test(w.replace(/[^\u0621-\u064A]/g, '')) && n === 'ي') continue; // إِسْرَآءِيلَ
      if (nextWasl && !/[\u0621-\u064A\u06D2]/.test(w.slice(nEnd))) continue; // رَءَا اَ۬لْقَمَرَ: the alif is dropped
      out.push(o + e);
    }

    // 2. Warsh drops the hamza or moves its vowel to the letter before; the madd keeps the same three lengths
    let x;
    if (/^ا\u0670(?!\u0653)/.test(w)) out.push(o); // اٰمَنَ
    else if (/^ا\u064F?\u06DF?و/.test(w)) { const e = w.indexOf('و'); if (!VOWELLED.test(w.slice(e + 1, marksEnd(e + 1)))) out.push(o + e); } // ا۟وتِيَ
    else if (/^ا\u0650[يے]/.test(w)) { if (!VOWELLED.test(w.slice(3, marksEnd(3)))) out.push(o + 2); } // اِيمَٰنُهَا
    else if (/^ا[\u064E\u06DF]{1,2}(?:لَ$|لِهَةٗ|يَةٗ)/.test(w)) out.push(o); // جَآءَ ا۟لَ
    else if ((x = w.match(/ل\u064Fاو|ل\u0650اي/))) { const e = x.index + 3; if (!VOWELLED.test(w.slice(e + 1, marksEnd(e + 1)))) out.push(o + e); } // اَ۬لُاول۪ىٰ، اِ۬لِايمَٰنِ
    else {
      const bare = w.replace(/[^\u0621-\u064A]/g, '').replace(/\u0640/g, '');
      if (NAQL_ALIF.test(bare) && (x = w.match(/ل\u064Eا/))) out.push(o + x.index + 2); // اَ۬لَاخِرَةِ
      else if (/^[وف]?الن$/.test(bare) && !w.includes(MADD_SIGN) && (x = w.match(/ل\u064E\u0670/))) out.push(o + x.index); // اَ۬لَٰنَ
    }
  });
  return out;
}

// 3. Detection Function
function detect(t) {
  const a = [];
  
  const QALQ = getQalqLetters();
  const IDGH_GH = getIdghamWithGhunnah();
  const IDGH_NO = getIdghamNoGhunnah();
  const IKHFA = getIkhfaLetters();
  const LAM_SHAMSIYYA = getLamShamsiyyaLetters();
  const MADD_LETTERS = getMaddLetters();
  const HEAVY_LETTERS = getHeavyLetters();
  const HAMZA_DYNAMIC = getHamzaLetters();
  
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (!isLtr(c)) continue;
    
    const n = nextL(t, i);
    const p = prevL(t, i);
    const end = endW(t, i);
    const diacs = getDiac(t, i);

    // ===== EXPLICIT GHUNNA/IKHFA MARKERS (Warsh Specific) =====
    if (has(t, i, GHUNNA_MARKER_HIGH) || has(t, i, GHUNNA_MARKER_LOW)) {
      if (isPatternEnabled('tj-ghunnah', 'explicitMarker')) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
      }
    }
    // ===== MADD RULE (Warsh Specific: Explicit Madd Sign) =====
    else if (has(t, i, MADD_SIGN)) {
      if (isPatternEnabled('tj-madd', 'withMaddSign')) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-madd' });
      }
    }
    // ===== MADD RULE (Standard Logic) =====
    else if (MADD_LETTERS.includes(c)) {
      let isMadd = false;
      
      if (n && HAMZA_DYNAMIC.includes(n.c) && isPatternEnabled('tj-madd', 'beforeHamza')) {
        isMadd = true;
      }
      if (n && has(t, n.i, SUKUN) && isPatternEnabled('tj-madd', 'beforeSukun')) {
        isMadd = true;
      }
      if (n && has(t, n.i, SHADDA) && isPatternEnabled('tj-madd', 'beforeShadda')) {
        isMadd = true;
      }
      
      if (isMadd) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-madd' });
      }
    }

    // ===== QALQALAH =====
    if (QALQ.includes(c)) {
      let isQalqalah = false;
      
      if (has(t, i, SUKUN) && isPatternEnabled('tj-qalqalah', 'withSukun')) {
        isQalqalah = true;
      }
      if (has(t, i, SHADDA) && isPatternEnabled('tj-qalqalah', 'withShadda')) {
        isQalqalah = true;
      }
      if (end && isPatternEnabled('tj-qalqalah', 'atEnd')) {
        isQalqalah = true;
      }
      
      if (isQalqalah) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-qalqalah' });
      }
    }

    // ===== NOON SAKINAH =====
    // FIX: Check !hasVowel instead of just looking for Sukun.
    // A Noon in the middle of a word is Sakinah if it has no vowel (Fatha, Damma, Kasra, Tanween).
    if (c === 'ن' && !has(t, i, SHADDA) && !hasVowel(t, i) && n) {
      if (IDGH_GH.includes(n.c)) {
        if (isPatternEnabled('tj-silent', 'noonIdgham')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-silent' });
        }
        if (isPatternEnabled('tj-ghunnah', 'idghamGhunnah')) {
          a.push({ s: n.i, e: getEnd(t, n.i), cls: 'tj-ghunnah' });
        }
      } else if (IDGH_NO.includes(n.c)) {
        if (isPatternEnabled('tj-silent', 'idghamNoGhunnah')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-silent' });
        }
      } else if (n.c === 'ب') {
        if (isPatternEnabled('tj-ghunnah', 'iqlab')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
        }
      } else if (IKHFA.includes(n.c)) {
        if (isPatternEnabled('tj-ghunnah', 'ikhfa')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
        }
      }
    }

    // ===== TANWEEN =====
    const tw = getTanween(t, i);
    if (tw && n) {
      if (IDGH_GH.includes(n.c)) {
        if (isPatternEnabled('tj-ghunnah', 'idghamGhunnah')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
        }
      } else if (n.c === 'ب') {
        if (isPatternEnabled('tj-ghunnah', 'iqlab')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
        }
      } else if (IKHFA.includes(n.c)) {
        if (isPatternEnabled('tj-ghunnah', 'ikhfa')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
        }
      }
    }

    // ===== MEEM SAKINAH =====
    // FIX: Same logic update for Meem Sakinah
    if (c === 'م' && !has(t, i, SHADDA) && !hasVowel(t, i) && n) {
      if (n.c === 'م') {
        if (isPatternEnabled('tj-silent', 'meemIdgham')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-silent' });
        }
        if (isPatternEnabled('tj-ghunnah', 'meemShadda')) {
          a.push({ s: n.i, e: getEnd(t, n.i), cls: 'tj-ghunnah' });
        }
      } else if (n.c === 'ب') {
        if (isPatternEnabled('tj-ghunnah', 'meemSakinah')) {
          a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
        }
      }
    }

    // ===== GHUNNAH MUSHADDA (نّ or مّ) =====
    if (c === 'ن' && has(t, i, SHADDA)) {
      if (isPatternEnabled('tj-ghunnah', 'noonShadda')) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
      }
    }
    if (c === 'م' && has(t, i, SHADDA)) {
      if (isPatternEnabled('tj-ghunnah', 'meemShadda')) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-ghunnah' });
      }
    }

    // ===== LAM SHAMSIYYAH =====
    if (c === 'ل' && p && (p.c === 'ا' || p.c === '\u0671') && n && LAM_SHAMSIYYA.includes(n.c)) {
      if (isPatternEnabled('tj-silent', 'lamShamsiyya')) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-silent' });
      }
    }

    // ===== RA RULES =====
    if (c === 'ر') {
      let isHeavy = false;
      let isLight = false;
      
      if (has(t, i, FATHA) && isPatternEnabled('tj-ra-heavy', 'withFatha')) {
        isHeavy = true;
      }
      if (has(t, i, DAMMA) && isPatternEnabled('tj-ra-heavy', 'withDamma')) {
        isHeavy = true;
      }
      if (hasAny(t, i, [TANWEEN_FATH, TANWEEN_DAMM])) {
        if (isPatternEnabled('tj-ra-heavy', 'withFatha') || isPatternEnabled('tj-ra-heavy', 'withDamma')) {
          isHeavy = true;
        }
      }
      if (has(t, i, KASRA) && isPatternEnabled('tj-ra-light', 'withKasra')) {
        isLight = true;
      }
      if (has(t, i, TANWEEN_KASR) && isPatternEnabled('tj-ra-light', 'withKasra')) {
        isLight = true;
      }
      if (has(t, i, SUKUN) || end) {
        if (p) {
          const pDiacs = getDiac(t, p.i);
          if (pDiacs.includes(FATHA)) {
            if (isPatternEnabled('tj-ra-heavy', 'sukunAfterFatha')) {
              isHeavy = true;
            }
          } else if (pDiacs.includes(DAMMA)) {
            if (isPatternEnabled('tj-ra-heavy', 'sukunAfterDamma')) {
              isHeavy = true;
            }
          } else if (pDiacs.includes(KASRA)) {
            if (isPatternEnabled('tj-ra-light', 'sukunAfterKasra')) {
              isLight = true;
            }
          } else {
            if (isPatternEnabled('tj-ra-heavy', 'sukunAfterFatha')) {
              isHeavy = true;
            }
          }
        } else {
          if (isPatternEnabled('tj-ra-heavy', 'sukunAfterFatha')) {
            isHeavy = true;
          }
        }
      }
      if (has(t, i, SHADDA) && isPatternEnabled('tj-ra-heavy', 'withShadda')) {
        isHeavy = true;
      }
      
      if (isLight) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-ra-light' });
      } else if (isHeavy) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-ra-heavy' });
      }
    }

    // ===== HEAVY LETTERS =====
    const HEAVY_ONLY = HEAVY_LETTERS.replace('ق', '');
    if (HEAVY_ONLY.includes(c)) {
      const alreadyMarked = a.some(r => i >= r.s && i < r.e);
      if (!alreadyMarked) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-heavy' });
      }
    }

    // ===== QAF =====
    if (c === 'ق' && HEAVY_LETTERS.includes('ق')) {
      const alreadyMarked = a.some(r => i >= r.s && i < r.e);
      if (!alreadyMarked) {
        a.push({ s: i, e: getEnd(t, i), cls: 'tj-heavy' });
      }
    }
  }

  // ===== MADD JA'IZ (2, 4 or 6) =====
  // Added last, and only on a letter that no other rule has colored.
  const jaiz = findMaddJaiz(t);
  const orange = jaiz && isPatternEnabled('tj-madd-jaiz', jaiz.type) ? [jaiz.i] : [];
  if (isPatternEnabled('tj-madd-jaiz', 'badal')) orange.push(...findMaddBadal(t));
  orange.forEach(i => {
    if (!a.some(r => i >= r.s && i < r.e)) a.push({ s: i, e: getEnd(t, i), cls: 'tj-madd-jaiz' });
  });
  
  return a;
}

// 4. APPLY (Original CSS class version)
function apply(text, rules) {
  if (!rules || rules.length === 0) return text;
  let charClasses = new Array(text.length).fill(null);
  
  rules.forEach(r => {
    for (let i = r.s; i < r.e; i++) {
      if (!charClasses[i]) charClasses[i] = r.cls;
    }
  });

  let out = '';
  let currentClass = null;

  for (let i = 0; i < text.length; i++) {
    let cls = charClasses[i];
    if (cls !== currentClass) {
      if (currentClass) out += '</span>';
      if (cls) out += `<span class="${cls}">`;
      currentClass = cls;
    }
    out += text[i];
  }
  if (currentClass) out += '</span>';
  return out;
}

// A bold font on the alif of lam-alif (لَآ) would split the joined shape into two letters,
// so there the letter is thickened with an outline in its own color instead (madd ja'iz only).
function boldStyle(text, i) {
  const p = prevL(text, i);
  const lamAlif = 'اأإآٱ'.includes(text[i]) && p && p.c === 'ل' && getEnd(text, p.i) === i;
  return lamAlif ? ' -webkit-text-stroke: 0.03em currentColor;' : ' font-weight: bold;';
}

// Readable shades. The saved colors never change: this only picks a lighter or darker shade of the
// same hue when a color is too faint on the page background. Colors that are clear enough stay as they are.
const THEME_CONTRAST = { light: { bg: '#fffcf2', min: 5.1 }, dark: { bg: '#121212', min: 6.5 } };
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function readableShade(hex, theme) {
  const { bg } = THEME_CONTRAST[theme], back = luminance(bg);
  let min = THEME_CONTRAST[theme].min;
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255);
  const max = Math.max(r, g, b), low = Math.min(r, g, b), d = max - low;
  let l = (max + low) / 2;
  let sat = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  if (theme === 'dark' && sat > 0.6) sat = 1; // keeps red red and blue blue when they are lightened
  const hue = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  if (theme === 'dark' && hue > 0.2 && hue < 0.8) min = 9; // orange: lighter, so it is not mistaken for the red
  if (theme === 'light' && (sat < 0.2 || (hue > 0.2 && hue < 0.8))) min = 4.1; // gray stays softer than the text, orange stays apart from the red
  for (let c = hex; ; l += theme === 'dark' ? 0.01 : -0.01) {
    if (c !== hex || l < 0 || l > 1) {
      const a = sat * Math.min(l, 1 - l), f = n => { const k = (n + hue * 2) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); };
      c = '#' + f(0) + f(8) + f(4);
    }
    const x = luminance(c);
    if ((Math.max(x, back) + 0.05) / (Math.min(x, back) + 0.05) >= min || l <= 0 || l >= 1) return c;
    if (c === hex) c = '';
  }
}
function colorVar(color) {
  return /^#[0-9a-f]{6}$/i.test(color) ? `var(--c${color.slice(1).toLowerCase()}, ${color})` : color;
}

// 5. Apply with inline styles
function applyWithColors(text, rules, surahNum, verseNum, editMode) {
  if (!rules || rules.length === 0) return text;
  
  let charClasses = new Array(text.length).fill(null);
  rules.forEach(r => {
    for (let i = r.s; i < r.e; i++) {
      if (!charClasses[i]) charClasses[i] = r.cls;
    }
  });

  const overrideMap = new Map();
  letterOverrides.filter(o => o.surah === surahNum && o.verse === verseNum).forEach(o => {
    overrideMap.set(o.charIndex, o);
  });

  let letterIndex = 0;
  let out = '';

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    
    if (isLtr(c)) {
      const endIdx = getEnd(text, i);
      const letterUnit = text.slice(i, endIdx);
      const cls = charClasses[i];
      const override = overrideMap.get(letterIndex);
      
      let style = '';
      if (override) {
        style = `color: ${colorVar(override.color)};${override.bold ? ' font-weight: bold;' : ''}`;
      } else if (cls) {
        const rule = tajweedRules.find(r => r.id === cls);
        if (rule) {
          style = `color: ${colorVar(rule.color)};${rule.bold ? (cls === 'tj-madd-jaiz' ? boldStyle(text, i) : ' font-weight: bold;') : ''}`;
        }
      }
      
      if (editMode) {
        const dataAttrs = `data-letter-index="${letterIndex}" data-surah="${surahNum}" data-verse="${verseNum}" data-letter="${c}"`;
        out += `<span class="letter-unit" style="${style}cursor: pointer; user-select: none;" ${dataAttrs}>${letterUnit}</span>`;
      } else {
        if (style) {
          out += `<span style="${style}">${letterUnit}</span>`;
        } else {
          out += letterUnit;
        }
      }
      
      letterIndex++;
      i = endIdx - 1;
    } else if (c === '\u0640' && charClasses[i] === 'tj-madd-jaiz') {
      const endIdx = getEnd(text, i);
      const rule = tajweedRules.find(r => r.id === 'tj-madd-jaiz');
      const unit = text.slice(i, endIdx);
      out += rule ? `<span style="color: ${colorVar(rule.color)};${rule.bold ? ' font-weight: bold;' : ''}">${unit}</span>` : unit;
      i = endIdx - 1;
    } else {
      out += c;
    }
  }

  return out;
}

// 6. Render function
function renderVerse(text, surahNum, verseNum) {
  const annotations = detect(text);
  if (devMode) {
    return applyWithColors(text, annotations, surahNum, verseNum, true);
  } else {
    return applyWithColors(text, annotations, surahNum, verseNum, false);
  }
}

// 7. Config Management
function loadConfig() {
  try {
    const savedRules = localStorage.getItem('warsh_tajweed_rules');
    if (savedRules) {
      const parsedRules = JSON.parse(savedRules);
      tajweedRules = DEFAULT_RULES.map(defaultRule => {
        const savedRule = parsedRules.find(r => r.id === defaultRule.id);
        if (savedRule) {
          return { ...defaultRule, ...savedRule, patterns: { ...defaultRule.patterns, ...savedRule.patterns } };
        }
        return defaultRule;
      });
      parsedRules.forEach(r => {
        if (r.id.startsWith('tj-custom-') && !tajweedRules.find(rule => rule.id === r.id)) {
          tajweedRules.push(r);
        }
      });
    }
    
    const savedOverrides = localStorage.getItem('warsh_letter_overrides');
    if (savedOverrides) letterOverrides = JSON.parse(savedOverrides);

    const savedConditions = localStorage.getItem('warsh_tajweed_conditions');
    if (savedConditions) tajweedConditions = JSON.parse(savedConditions);

    const savedSets = localStorage.getItem('warsh_tajweed_sets');
    if (savedSets) tajweedSets = JSON.parse(savedSets);
  } catch(e) {
    console.error('Error loading config:', e);
  }
}

function saveConfig() {
  localStorage.setItem('warsh_tajweed_rules', JSON.stringify(tajweedRules));
  localStorage.setItem('warsh_letter_overrides', JSON.stringify(letterOverrides));
  localStorage.setItem('warsh_tajweed_conditions', JSON.stringify(tajweedConditions));
  localStorage.setItem('warsh_tajweed_sets', JSON.stringify(tajweedSets));
}

// 8. Rule Management
function updateRuleColor(ruleId, color) {
  const rule = tajweedRules.find(r => r.id === ruleId);
  if (rule) {
    rule.color = color;
    saveConfig();
  }
}

function resetRules() {
  tajweedRules = JSON.parse(JSON.stringify(DEFAULT_RULES));
  saveConfig();
}

// 9. Letter Override Management
function setLetterOverride(surah, verse, charIndex, letter, color, bold) {
  letterOverrides = letterOverrides.filter(o => 
    !(o.surah === surah && o.verse === verse && o.charIndex === charIndex)
  );
  letterOverrides.push({ surah, verse, charIndex, letter, color, bold });
  saveConfig();
}

function removeLetterOverride(surah, verse, charIndex) {
  letterOverrides = letterOverrides.filter(o => 
    !(o.surah === surah && o.verse === verse && o.charIndex === charIndex)
  );
  saveConfig();
}

function clearAllOverrides() {
  letterOverrides = [];
  saveConfig();
}

// Condition Management
function getConditions() {
  return tajweedConditions;
}

function setConditions(conditions) {
  tajweedConditions = conditions;
  saveConfig();
}

function updateCondition(key, updates) {
  if (tajweedConditions[key]) {
    tajweedConditions[key] = { ...tajweedConditions[key], ...updates };
    saveConfig();
  }
}

function resetConditions() {
  tajweedConditions = JSON.parse(JSON.stringify(DEFAULT_CONDITIONS));
  saveConfig();
}

function getSets() {
  return tajweedSets;
}

function setSets(sets) {
  tajweedSets = sets;
  saveConfig();
}

function updateSet(key, value) {
  tajweedSets[key] = value;
  saveConfig();
}

function resetSets() {
  tajweedSets = JSON.parse(JSON.stringify(DEFAULT_SETS));
  saveConfig();
}

function getTriggerOptions() {
  return {
    qalqalah: [
      { id: 'sukun', label: 'With Sukun (ْ)' },
      { id: 'shadda', label: 'With Shadda (ّ)' },
      { id: 'wordEnd', label: 'At Word End' }
    ],
    ghunnah: [
      { id: 'shadda', label: 'نّ or مّ (with Shadda)' },
      { id: 'noonSakinah', label: 'Noon Sakinah Rules' },
      { id: 'meemSakinah', label: 'Meem Sakinah Rules' },
      { id: 'tanween', label: 'Tanween Rules' },
      { id: 'explicitMarker', label: 'Explicit Marker (ٞ/ٗ)' }
    ],
    heavy: [
      { id: 'always', label: 'Always Heavy' }
    ],
    raHeavy: [
      { id: 'fatha', label: 'With Fatha (َ)' },
      { id: 'damma', label: 'With Damma (ُ)' },
      { id: 'tanweenFathDamm', label: 'With Tanween Fath/Damm (ً/ٌ)' },
      { id: 'sukunAfterHeavy', label: 'Sukun after Fatha/Damma' }
    ],
    raLight: [
      { id: 'kasra', label: 'With Kasra (ِ)' },
      { id: 'tanweenKasr', label: 'With Tanween Kasr (ٍ)' },
      { id: 'sukunAfterLight', label: 'Sukun after Kasra' }
    ],
    madd: [
      { id: 'beforeHamza', label: 'Before Hamza (ءأإؤئ)' },
      { id: 'beforeSukun', label: 'Before Sukun/Shadda' },
      { id: 'withMaddSign', label: 'With Madd Sign (ٓ)' }
    ],
    silent: [
      { id: 'lamShamsiyya', label: 'Lam Shamsiyya' },
      { id: 'idghamNoGhunnah', label: 'Idgham without Ghunnah' },
      { id: 'idghamWithGhunnah', label: 'Idgham with Ghunnah' }
    ],
    special: []
  };
}

// 10. Dev Mode
function setDevMode(enabled) {
  devMode = enabled;
}

function isDevMode() {
  return devMode;
}

// 11. Config Get/Set
function getConfig() {
  return { 
    rules: tajweedRules, 
    overrides: letterOverrides,
    conditions: tajweedConditions,
    sets: tajweedSets
  };
}

function setConfig(config) {
  if (config.rules) {
    tajweedRules = config.rules;
    // A config saved before a rule existed must not switch that rule off: add missing built-in rules
    DEFAULT_RULES.forEach((rule, idx) => {
      if (!tajweedRules.some(x => x.id === rule.id)) tajweedRules.splice(idx, 0, JSON.parse(JSON.stringify(rule)));
    });
  }
  if (config.overrides) letterOverrides = config.overrides;
  if (config.conditions) tajweedConditions = config.conditions;
  if (config.sets) tajweedSets = config.sets;
  saveConfig();
}

function getRules() {
  return tajweedRules;
}

function getOverrides() {
  return letterOverrides;
}

// 12. Dynamic CSS
function generateDynamicCSS() {
  let css = '';
  tajweedRules.forEach(rule => {
    css += `.${rule.id} { color: ${rule.color} !important;${rule.bold ? ' font-weight: bold;' : ''} }\n`;
  });
  const colors = [...new Set([...tajweedRules, ...letterOverrides].map(x => x.color).filter(c => /^#[0-9a-f]{6}$/i.test(c)).map(c => c.toLowerCase()))];
  const shades = theme => colors.map(c => `--c${c.slice(1)}: ${readableShade(c, theme)};`).join(' ');
  return css + `:root { ${shades('light')} }\nbody.dark { ${shades('dark')} }\n`;
}

function injectDynamicCSS() {
  let styleEl = document.getElementById('tajweed-dynamic-styles');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'tajweed-dynamic-styles';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = generateDynamicCSS();
}

// === Rule editing functions ===

function updateRuleLetters(ruleId, letters) {
  const rule = tajweedRules.find(r => r.id === ruleId);
  if (rule) {
    rule.letters = letters;
    saveConfig();
  }
}

function updateRuleProperty(ruleId, prop, value) {
  const rule = tajweedRules.find(r => r.id === ruleId);
  if (rule) {
    rule[prop] = value;
    saveConfig();
  }
}

function updateRulePattern(ruleId, patternName, enabled) {
  const rule = tajweedRules.find(r => r.id === ruleId);
  if (rule) {
    if (!rule.patterns) rule.patterns = {};
    rule.patterns[patternName] = enabled;
    saveConfig();
  }
}

function addNewRule(name, nameAr, color) {
  const id = 'tj-custom-' + Date.now();
  const newRule = {
    id: id,
    name: name,
    nameAr: nameAr || name,
    color: color || '#ff0000',
    defaultColor: color || '#ff0000',
    bold: false,
    type: 'custom',
    letters: '',
    customPositions: []
  };
  tajweedRules.push(newRule);
  saveConfig();
  return newRule;
}

function deleteRule(ruleId) {
  if (ruleId.startsWith('tj-custom-')) {
    tajweedRules = tajweedRules.filter(r => r.id !== ruleId);
    saveConfig();
    return true;
  }
  return false;
}

function addCustomPosition(ruleId, surah, verse, charIndex, letter) {
  const rule = tajweedRules.find(r => r.id === ruleId);
  if (rule) {
    if (!rule.customPositions) rule.customPositions = [];
    const exists = rule.customPositions.some(p => 
      p.surah === surah && p.verse === verse && p.charIndex === charIndex
    );
    if (!exists) {
      rule.customPositions.push({ surah, verse, charIndex, letter });
      saveConfig();
    }
  }
}

function removeCustomPosition(ruleId, surah, verse, charIndex) {
  const rule = tajweedRules.find(r => r.id === ruleId);
  if (rule && rule.customPositions) {
    rule.customPositions = rule.customPositions.filter(p => 
      !(p.surah === surah && p.verse === verse && p.charIndex === charIndex)
    );
    saveConfig();
  }
}

// Exports
window.detect = detect;
window.apply = apply;
window.renderVerse = renderVerse;
window.applyWithColors = applyWithColors;
window.updateRuleColor = updateRuleColor;
window.resetRules = resetRules;
window.setLetterOverride = setLetterOverride;
window.removeLetterOverride = removeLetterOverride;
window.clearAllOverrides = clearAllOverrides;
window.setDevMode = setDevMode;
window.isDevMode = isDevMode;
window.getConfig = getConfig;
window.setConfig = setConfig;
window.loadConfig = loadConfig;
window.saveConfig = saveConfig;
window.getRules = getRules;
window.getOverrides = getOverrides;
window.injectDynamicCSS = injectDynamicCSS;
window.generateDynamicCSS = generateDynamicCSS;
window.colorVar = colorVar;
window.updateRulePattern = updateRulePattern;
window.isPatternEnabled = isPatternEnabled;
window.getConditions = getConditions;
window.setConditions = setConditions;
window.updateCondition = updateCondition;
window.resetConditions = resetConditions;
window.getSets = getSets;
window.setSets = setSets;
window.updateSet = updateSet;
window.resetSets = resetSets;
window.getTriggerOptions = getTriggerOptions;
window.updateRuleLetters = updateRuleLetters;
window.updateRuleProperty = updateRuleProperty;
window.addNewRule = addNewRule;
window.deleteRule = deleteRule;

// Auto-load
loadConfig();

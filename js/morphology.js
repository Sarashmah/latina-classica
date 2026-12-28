/* ==========================================================================
   LATĪNA CLASSICA — Classical Latin Morphological Engine & IPA Transcriber
   - Strictly Classical Latin: natural macrons (ā ē ī ō ū ȳ), ZERO 'j'
   - Pre-indexed exact O(1) inflection lookup + live paradigm generator
   - Classical Restored Pronunciation (Prōnūntiātiō Restitūta) IPA converter
   ========================================================================== */

(function (global) {
  'use strict';

  const MACRON_MAP = {
    'ā': 'a', 'ē': 'e', 'ī': 'i', 'ō': 'o', 'ū': 'u', 'ȳ': 'y',
    'Ā': 'A', 'Ē': 'E', 'Ī': 'I', 'Ō': 'O', 'Ū': 'U', 'Ȳ': 'Y',
    'ă': 'a', 'ĕ': 'e', 'ĭ': 'i', 'ŏ': 'o', 'ŭ': 'u'
  };

  function stripMacrons(str) {
    if (!str) return '';
    return str.replace(/[āēīōūȳĀĒĪŌŪȲăĕĭŏŭ]/g, (ch) => MACRON_MAP[ch] || ch);
  }

  function normalizeQuery(str) {
    if (!str) return '';
    return stripMacrons(str.trim().toLowerCase()).replace(/j/g, 'i');
  }

  function hasNonClassicalJ(str) {
    return /[jJ]/.test(str || '');
  }

  // Words that lexically end in -que / -ne / -ve and should NOT be split as enclitics
  const LEXICAL_QUE = new Set([
    'atque', 'neque', 'quoque', 'usque', 'ubique', 'undique', 'utique',
    'itaque', 'namque', 'quinque', 'quisque', 'quaeque', 'quodque', 'quidque',
    'quemque', 'quamque', 'quaque', 'quoque', 'cuiusque', 'cuique',
    'uterque', 'utraque', 'utrumque', 'utriusque', 'utrique', 'plerumque',
    'denique', 'absque', 'abusque', 'quousque', 'aeque', 'inique', 'oblique',
    'propinque', 'relique', 'torque', 'coque', 'loque', 'seque'
  ]);
  const LEXICAL_NE = new Set([
    'ne', 'sine', 'bene', 'paene', 'pene', 'plane', 'sane', 'mane', 'fine',
    'prae', 'tene', 'pone', 'mone', 'cane', 'dane', 'omne', 'humane', 'inane',
    'commune', 'immune', 'impune', 'iuvene', 'sene', 'homine', 'nomine',
    'carmine', 'flumine', 'lumine', 'numine', 'agmine', 'crimine', 'limine',
    'semine', 'gramine', 'fulmine', 'culmine', 'turbine', 'ordine', 'sanguine',
    'virgine', 'origine', 'imagine', 'ratione', 'natione', 'oratione', 'sermone',
    'regione', 'legione', 'opinione', 'condicione', 'fortunane', 'catilinae',
    'aeneane', 'iunone', 'pisone', 'cicerone', 'plutone', 'neptuno', 'leone',
    'donec', 'tamen', 'nunc', 'famaene'
  ]);
  const LEXICAL_VE = new Set([
    've', 'sive', 'neve', 'seu', 'ave', 'salve', 'cave', 'fave', 'move',
    'vove', 'solve', 'vive', 'grave', 'breve', 'leve', 'suave', 'nave',
    'cive', 'nive', 'bove', 'iove', 'iuvare', 'nova', 'nove', 'parve', 'serve',
    'salve', 'proterve', 'acerve', 'curve', 'fulve', 'saeve', 'laeve', 'divae'
  ]);

  /* ========================================================================
     1. CLASSICAL RESTORED PRONUNCIATION (Restitūta) IPA TRANSCRIBER
     ======================================================================== */
  const VOWELS = 'aeiouyāēīōūȳ';
  function isVowel(ch) {
    return ch && VOWELS.indexOf(ch.toLowerCase()) !== -1;
  }

  // Distinguish true hiatus (poēta, coēgit, āēr, aēneus, Isrāēl) from diphthongs ae/oe
  function isHiatusAeOe(w, idx) {
    const ch = w[idx] || '';
    const next = w[idx + 1] || '';
    const pair = stripMacrons(ch + next);
    if (pair !== 'ae' && pair !== 'oe') return false;
    // Any macron on either vowel proves hiatus (diphthongs ae/oe never take macrons on a/o/e)
    if (/[āēō]/.test(ch) || /[āēō]/.test(next)) return true;
    const wPlain = stripMacrons(w);
    const rest = wPlain.slice(idx);
    if (pair === 'oe') {
      if (wPlain.startsWith('poet') || wPlain.startsWith('poem')) return idx === 1;
      if (/^co(eg|erc|em)/.test(wPlain)) return idx === 1;
      if (/^(noe|ioel|joel|aloe)$/.test(wPlain)) return true;
      if (/^hero(e|em|es)$/.test(wPlain)) return idx === 3;
    }
    if (pair === 'ae') {
      if (/^aer($|[ieaou])/.test(wPlain)) return idx === 0;
      if (/^aene(us|um|o|orum|os|arum)$/.test(wPlain)) return idx === 0; // aēneus (hiatus), NOT Aenēās (diphthong)
      if (/^(israel|michael|raphael|ismael)/.test(wPlain) && rest.startsWith('ael')) return true;
    }
    return false;
  }

  function isPostUConsI(wPlain, idx) {
    if (wPlain[idx] !== 'i' || idx < 2 || wPlain[idx - 1] !== 'u') return false;
    if (!isVowel(wPlain[idx + 1])) return false;
    if (/^[ch]uius/.test(wPlain) && idx === 2) return 'geminate';
    if (/^h?alleluia$/.test(wPlain) && idx === wPlain.length - 2) return 'single';
    return false;
  }

  function isCompoundConsI(wPlain, idx) {
    if (wPlain[idx] !== 'i' || !isVowel(wPlain[idx + 1])) return false;
    const m = wPlain.match(/^(con|ad|in|sub|ob|ab|dis|tra|pro|de|re|se|per)/);
    if (!m || idx !== m[0].length) return false;
    const stem = wPlain.slice(idx);
    return /^(iur|iuv|iac|iust|iung|iug|iunx|iudic|iect|iecer|iecis|iun)/.test(stem);
  }

  function isLabiovelarSu(wPlain, idx) {
    if (wPlain[idx] !== 's' || wPlain[idx + 1] !== 'u') return false;
    const rest = wPlain.slice(idx);
    if (!/^su(av|ad|es|et)/.test(rest)) return false;
    const before = wPlain.slice(0, idx);
    return before === '' || /^(per|dis|con|ad|as|in|man)$/.test(before);
  }

  function isEncliticNe(wPlain) {
    return (
      wPlain.length > 3 &&
      wPlain.endsWith('ne') &&
      !LEXICAL_NE.has(wPlain) &&
      !/(min|din|gin|tin|rin|vin|cin|lin|nin|pin|on|an|en)e$/.test(wPlain)
    );
  }

  function wordToClassicalIPA(rawWord) {
    const clean = rawWord.replace(/[^A-Za-zāēīōūȳĀĒĪŌŪȲ]/g, '');
    if (!clean) return '';
    let w = clean.toLowerCase();
    const wPlain = stripMacrons(w);

    // Special liturgical Hebrew loanword (always unmacronized in Vulgate/Hymns, penult -lū- stressed)
    if (/^h?alleluia$/.test(wPlain)) return (wPlain.startsWith('h') ? '/hal.lɛ.ˈluː.ja/' : '/al.lɛ.ˈluː.ja/');

    // Tokenize into units: vowels/diphthongs vs consonants
    const diphthongs = new Set(['ae', 'oe', 'au', 'eu']);
    const units = [];
    let i = 0;

    while (i < w.length) {
      const ch = w[i];
      const next = w[i + 1] || '';
      const prev = i > 0 ? w[i - 1] : '';

      // Special ui diphthong in cui, huic
      if ((wPlain === 'cui' || wPlain === 'huic') && ch === 'u' && next === 'i') {
        units.push({ type: 'V', raw: 'ui', ipa: 'ui̯', long: true });
        i += 2;
        continue;
      }

      // Consonantal i: word-initial, intervocalic (incl. cuius/huius/Alleluia), or compound prefix + i
      if (ch === 'i' && isVowel(next)) {
        const postU = isPostUConsI(wPlain, i);
        if (postU === 'geminate') {
          units.push({ type: 'C', raw: 'i', ipa: 'j' });
          units.push({ type: 'C', raw: 'i', ipa: 'j' });
          i += 1;
          continue;
        }
        if (postU === 'single') {
          units.push({ type: 'C', raw: 'i', ipa: 'j' });
          i += 1;
          continue;
        }
        const isInitialConsI = (i === 0);
        const isIntervocalic = (i > 0 && isVowel(prev) && !['u', 'ū', 'q'].includes(prev));
        if (isInitialConsI || isCompoundConsI(wPlain, i)) {
          units.push({ type: 'C', raw: 'i', ipa: 'j' });
          i += 1;
          continue;
        }
        if (isIntervocalic && !/^(pi|di|fi|ti|li|ni|mi|ri|si|ci|vi)i/.test(w.slice(Math.max(0, i - 2)))) {
          // Classical intervocalic i is geminated /jj/
          units.push({ type: 'C', raw: 'i', ipa: 'j' });
          units.push({ type: 'C', raw: 'i', ipa: 'j' });
          i += 1;
          continue;
        }
      }

      // qu -> kʷ, ngu + vowel -> ŋɡʷ, labiovelar su (suāvis, suādeō, suēscō) -> sw
      if (ch === 'q' && next === 'u') {
        units.push({ type: 'C', raw: 'qu', ipa: 'kʷ' });
        i += 2;
        continue;
      }
      if (ch === 'g' && next === 'u' && prev === 'n' && isVowel(w[i + 2])) {
        units.push({ type: 'C', raw: 'gu', ipa: 'ɡʷ' });
        i += 2;
        continue;
      }
      if (isLabiovelarSu(wPlain, i)) {
        units.push({ type: 'C', raw: 'su', ipa: 'sw' });
        i += 2;
        continue;
      }

      // Aspirated Greek digraphs
      if ((ch === 'c' || ch === 'p' || ch === 't') && next === 'h') {
        const mapAsp = { c: 'kʰ', p: 'pʰ', t: 'tʰ' };
        units.push({ type: 'C', raw: ch + 'h', ipa: mapAsp[ch] });
        i += 2;
        continue;
      }

      // Diphthongs (skipping hiatus pairs like poēta, coēgit, āēr, aēneus)
      if (diphthongs.has(ch + next) && !isHiatusAeOe(w, i)) {
        units.push({ type: 'V', raw: ch + next, ipa: ch + next + '̯', long: true });
        i += 2;
        continue;
      }

      // Single vowels
      if (isVowel(ch)) {
        const vMap = {
          'ā': ['aː', true], 'a': ['a', false],
          'ē': ['eː', true], 'e': ['ɛ', false],
          'ī': ['iː', true], 'i': ['ɪ', false],
          'ō': ['oː', true], 'o': ['ɔ', false],
          'ū': ['uː', true], 'u': ['ʊ', false],
          'ȳ': ['yː', true], 'y': ['ʏ', false]
        };
        const [ipaV, isLong] = vMap[ch] || [ch, false];
        units.push({ type: 'V', raw: ch, ipa: ipaV, long: isLong });
        i += 1;
        continue;
      }

      // Classical voicing assimilation: bs -> ps, bt -> pt (urbs, plēbs, obtineō, subtīlis)
      if (ch === 'b' && (next === 's' || next === 't')) {
        units.push({ type: 'C', raw: 'b', ipa: 'p' });
        i += 1;
        continue;
      }

      // Double consonants x (reducing exs- -> ks), z
      if (ch === 'x') {
        units.push({ type: 'C', raw: 'k', ipa: 'k' });
        units.push({ type: 'C', raw: 's', ipa: 's' });
        i += (next === 's' ? 2 : 1);
        continue;
      }
      if (ch === 'z') {
        units.push({ type: 'C', raw: 'd', ipa: 'd' });
        units.push({ type: 'C', raw: 'z', ipa: 'z' });
        i += 1;
        continue;
      }

      // gn -> ŋn
      if (ch === 'g' && next === 'n') {
        units.push({ type: 'C', raw: 'g', ipa: 'ŋ' });
        i += 1;
        continue;
      }
      // n before c/g/q -> ŋ
      if (ch === 'n' && (next === 'c' || next === 'g' || next === 'q')) {
        units.push({ type: 'C', raw: 'n', ipa: 'ŋ' });
        i += 1;
        continue;
      }

      const cMap = {
        c: 'k', g: 'ɡ', v: 'w', h: 'h', r: 'r', s: 's', t: 't',
        p: 'p', b: 'b', d: 'd', f: 'f', l: 'l', m: 'm', n: 'n', k: 'k'
      };
      units.push({ type: 'C', raw: ch, ipa: cMap[ch] || ch });
      i += 1;
    }

    // Group units into syllables
    const vowelIndices = [];
    units.forEach((u, idx) => {
      if (u.type === 'V') vowelIndices.push(idx);
    });
    if (vowelIndices.length === 0) return '/' + units.map((u) => u.ipa).join('') + '/';

    const muta = new Set(['p', 'b', 't', 'd', 'k', 'ɡ', 'f', 'pʰ', 'tʰ', 'kʰ']);
    const liquida = new Set(['r', 'l']);
    const sylStarts = [0];

    for (let v = 0; v < vowelIndices.length - 1; v++) {
      const v1 = vowelIndices[v];
      const v2 = vowelIndices[v + 1];
      const consCount = v2 - v1 - 1;
      if (consCount === 0) {
        sylStarts.push(v2);
      } else if (consCount === 1) {
        sylStarts.push(v1 + 1);
      } else if (
        consCount === 2 &&
        muta.has(units[v1 + 1].ipa) &&
        liquida.has(units[v1 + 2].ipa)
      ) {
        sylStarts.push(v1 + 1);
      } else {
        // Split consonants: at least first goes to coda
        if (
          consCount >= 3 &&
          muta.has(units[v2 - 2].ipa) &&
          liquida.has(units[v2 - 1].ipa)
        ) {
          sylStarts.push(v2 - 2);
        } else {
          sylStarts.push(v2 - 1);
        }
      }
    }

    const syllables = [];
    for (let s = 0; s < sylStarts.length; s++) {
      const start = sylStarts[s];
      const end = s + 1 < sylStarts.length ? sylStarts[s + 1] : units.length;
      const slice = units.slice(start, end);
      const vUnit = slice.find((u) => u.type === 'V');
      const vPos = slice.findIndex((u) => u.type === 'V');
      const hasCoda = vPos < slice.length - 1;
      const heavy = (vUnit && vUnit.long) || hasCoda;
      syllables.push({
        ipa: slice.map((u) => u.ipa).join(''),
        heavy
      });
    }

    // Penultimate stress law
    let stressIdx = -1;
    if (syllables.length === 2) {
      stressIdx = 0;
    } else if (syllables.length >= 3) {
      const penult = syllables.length - 2;
      // Enclitic stress shift for words clearly bearing -que/-ve/-ne
      if (
        (/(que|ve)$/.test(wPlain) && !LEXICAL_QUE.has(wPlain) && !LEXICAL_VE.has(wPlain)) ||
        isEncliticNe(wPlain)
      ) {
        stressIdx = penult;
      } else {
        stressIdx = syllables[penult].heavy ? penult : penult - 1;
      }
    }

    const rendered = syllables.map((s, idx) => (idx === stressIdx ? 'ˈ' : '') + s.ipa).join('.');
    return '/' + rendered + '/';
  }

  function toClassicalIPA(text) {
    if (!text) return '';
    const tokens = text.split(/\s+/).filter(Boolean);
    return tokens.map((t) => wordToClassicalIPA(t).replace(/^\/|\/$/g, '')).filter(Boolean).join(' ');
  }

  /* ========================================================================
     1B. ECCLESIASTICAL / ROMAN PRONUNCIATION (Prōnūntiātiō Ecclēsiastica)
     ======================================================================== */
  const FRONT_VOWELS = new Set(['e', 'ē', 'i', 'ī', 'y', 'ȳ']);
  function isFrontStart(w, idx) {
    const ch = w[idx] || '';
    const nxt = w[idx + 1] || '';
    if (FRONT_VOWELS.has(ch)) return true;
    const pair = stripMacrons(ch + nxt);
    if ((pair === 'ae' || pair === 'oe') && !isHiatusAeOe(w, idx)) return true;
    return false;
  }

  function wordToEcclesiasticalIPA(rawWord) {
    const clean = (rawWord || '').replace(/[^A-Za-zāēīōūȳĀĒĪŌŪȲ]/g, '');
    if (!clean) return '';
    const w = clean.toLowerCase();
    const wPlain = stripMacrons(w);

    // Special Italianate Ecclesiastical exceptions: mihi / nihil -> /k/, Alleluia -> /al.le.ˈlu.ja/
    if (wPlain === 'mihi' || wPlain === 'michi') return '/ˈmi.ki/';
    if (wPlain === 'nihil' || wPlain === 'nichil') return '/ˈni.kil/';
    if (/^h?alleluia$/.test(wPlain)) return '/al.le.ˈlu.ja/';

    const units = [];
    let i = 0;

    while (i < w.length) {
      const ch = w[i];
      const chP = stripMacrons(ch);
      const next = w[i + 1] || '';
      const nextP = stripMacrons(next);
      const next2 = w[i + 2] || '';
      const prev = i > 0 ? w[i - 1] : '';
      const prevP = stripMacrons(prev);

      // cui / huic
      if ((wPlain === 'cui' || wPlain === 'huic') && chP === 'u' && nextP === 'i') {
        units.push({ type: 'V', ipa: 'uj', heavy: true });
        i += 2;
        continue;
      }

      // j -> /j/
      if (chP === 'j') {
        if (units.length && units[units.length - 1].type === 'V') units[units.length - 1].heavy = true;
        units.push({ type: 'C', ipa: 'j' });
        i += 1;
        continue;
      }

      // Consonantal i (initial, post-u in cuius/huius/Alleluia, intervocalic, or compound prefix + i)
      if (chP === 'i' && isVowel(next)) {
        const postU = isPostUConsI(wPlain, i);
        const isInit = i === 0;
        const isInter = i > 0 && isVowel(prev) && !['u', 'q'].includes(prevP);
        if (postU || isInit || isInter || isCompoundConsI(wPlain, i)) {
          // Preserve classical geminate-j penultimate weight (e.g. Pompeius /pom.ˈpe.jus/)
          if ((isInter || postU === 'geminate') && units.length && units[units.length - 1].type === 'V') {
            units[units.length - 1].heavy = true;
          }
          units.push({ type: 'C', ipa: 'j' });
          i += 1;
          continue;
        }
      }

      // qu -> single onset kw, ngu + vowel -> single onset ɡw, labiovelar su -> sw
      if (chP === 'q' && nextP === 'u') {
        units.push({ type: 'C', ipa: 'kw' });
        i += 2;
        continue;
      }
      if (chP === 'g' && nextP === 'u' && prevP === 'n' && isVowel(next2)) {
        units.push({ type: 'C', ipa: 'ɡw' });
        i += 2;
        continue;
      }
      if (isLabiovelarSu(wPlain, i)) {
        units.push({ type: 'C', ipa: 'sw' });
        i += 2;
        continue;
      }

      // Ecclesiastical digraphs: ph -> f, ch -> k, th -> t
      if (chP === 'p' && nextP === 'h') { units.push({ type: 'C', ipa: 'f' }); i += 2; continue; }
      if (chP === 'c' && nextP === 'h') { units.push({ type: 'C', ipa: 'k' }); i += 2; continue; }
      if (chP === 't' && nextP === 'h') { units.push({ type: 'C', ipa: 't' }); i += 2; continue; }

      // Silent h (except mihi/nihil already handled)
      if (chP === 'h') { i += 1; continue; }

      // xc + front vowel -> k.ʃ (e.g., excelsis)
      if (chP === 'x' && nextP === 'c' && isFrontStart(w, i + 2)) {
        units.push({ type: 'C', ipa: 'k' });
        units.push({ type: 'C', ipa: 'ʃ' });
        i += 2;
        continue;
      }

      // sc + front vowel -> ʃ (e.g., scio, descendit; skip morpheme boundary in huiusce)
      if (chP === 's' && nextP === 'c' && isFrontStart(w, i + 2) && !wPlain.slice(0, i + 1).endsWith('uius')) {
        units.push({ type: 'C', ipa: 'ʃ' });
        i += 2;
        continue;
      }

      // cc + front vowel -> t.tʃ (e.g., ecce)
      if (chP === 'c' && nextP === 'c' && isFrontStart(w, i + 2)) {
        units.push({ type: 'C', ipa: 't' });
        units.push({ type: 'C', ipa: 'tʃ' });
        i += 2;
        continue;
      }

      // c + front vowel -> tʃ (e.g., caelum, Cicero, pace; NOT coēgit!)
      if (chP === 'c' && isFrontStart(w, i + 1)) {
        units.push({ type: 'C', ipa: 'tʃ' });
        i += 1;
        continue;
      }

      // g + front vowel -> dʒ (e.g., gens, regina, angeli)
      if (chP === 'g' && isFrontStart(w, i + 1)) {
        units.push({ type: 'C', ipa: 'dʒ' });
        i += 1;
        continue;
      }

      // gn -> palatal nasal ɲ (e.g., Agnus, magnus)
      if (chP === 'g' && nextP === 'n') {
        units.push({ type: 'C', ipa: 'ɲ' });
        i += 2;
        continue;
      }

      // ti + vowel (not preceded by s/t/x, not stressed ī as in totīus) -> tsi
      if (chP === 't' && next === 'i' && isVowel(next2) && !['s', 't', 'x'].includes(prevP) && i > 0) {
        units.push({ type: 'C', ipa: 'ts' });
        i += 1;
        continue;
      }

      // ae / oe monophthongized to /e/ (ONLY true diphthongs, NOT hiatus poēta/coēgit/āēr/aēneus/Isrāēl!)
      if ((chP === 'a' || chP === 'o') && nextP === 'e' && !isHiatusAeOe(w, i)) {
        units.push({ type: 'V', ipa: 'e', heavy: true });
        i += 2;
        continue;
      }
      // au / eu diphthongs preserved
      if ((chP === 'a' || chP === 'e') && nextP === 'u' && !/[āēū]/.test(ch + next)) {
        units.push({ type: 'V', ipa: chP + 'u̯', heavy: true });
        i += 2;
        continue;
      }

      // Single vowels (ecclesiastical neutralizes phonemic length, keeps classical stress weight)
      if (isVowel(ch)) {
        const isLong = /[āēīōūȳ]/.test(ch);
        const vMap = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'u', y: 'i' };
        units.push({ type: 'V', ipa: vMap[chP] || chP, heavy: isLong });
        i += 1;
        continue;
      }

      // x -> ks (reducing exs- -> ks), z -> dz
      if (chP === 'x') {
        units.push({ type: 'C', ipa: 'k' });
        units.push({ type: 'C', ipa: 's' });
        i += (nextP === 's' ? 2 : 1);
        continue;
      }
      if (chP === 'z') { units.push({ type: 'C', ipa: 'dz' }); i += 1; continue; }

      // Intervocalic s -> z (common Italianate ecclesiastical usage)
      if (chP === 's' && isVowel(prev) && isVowel(next)) {
        units.push({ type: 'C', ipa: 'z' });
        i += 1;
        continue;
      }

      // v -> /v/ (labiodental!)
      const cMap = {
        c: 'k', g: 'ɡ', v: 'v', r: 'r', s: 's', t: 't',
        p: 'p', b: 'b', d: 'd', f: 'f', l: 'l', m: 'm', n: 'n', k: 'k'
      };
      units.push({ type: 'C', ipa: cMap[chP] || chP });
      i += 1;
    }

    const vowelIndices = [];
    units.forEach((u, idx) => { if (u.type === 'V') vowelIndices.push(idx); });
    if (vowelIndices.length === 0) return '/' + units.map((u) => u.ipa).join('') + '/';

    const muta = new Set(['p', 'b', 't', 'd', 'k', 'ɡ', 'f']);
    const liquida = new Set(['r', 'l']);
    const sylStarts = [0];
    for (let v = 0; v < vowelIndices.length - 1; v++) {
      const v1 = vowelIndices[v];
      const v2 = vowelIndices[v + 1];
      const consCount = v2 - v1 - 1;
      if (consCount === 0) sylStarts.push(v2);
      else if (consCount === 1) sylStarts.push(v1 + 1);
      else if (consCount === 2 && muta.has(units[v1 + 1].ipa) && liquida.has(units[v1 + 2].ipa)) sylStarts.push(v1 + 1);
      else if (consCount >= 3 && muta.has(units[v2 - 2].ipa) && liquida.has(units[v2 - 1].ipa)) sylStarts.push(v2 - 2);
      else sylStarts.push(v2 - 1);
    }

    const syllables = [];
    for (let s = 0; s < sylStarts.length; s++) {
      const start = sylStarts[s];
      const end = s + 1 < sylStarts.length ? sylStarts[s + 1] : units.length;
      const slice = units.slice(start, end);
      const vUnit = slice.find((u) => u.type === 'V');
      const vPos = slice.findIndex((u) => u.type === 'V');
      const hasCoda = vPos < slice.length - 1;
      syllables.push({
        ipa: slice.map((u) => u.ipa).join(''),
        heavy: (vUnit && vUnit.heavy) || hasCoda
      });
    }

    let stressIdx = -1;
    if (syllables.length === 2) stressIdx = 0;
    else if (syllables.length >= 3) {
      const penult = syllables.length - 2;
      if (
        (/(que|ve)$/.test(wPlain) && !LEXICAL_QUE.has(wPlain) && !LEXICAL_VE.has(wPlain)) ||
        isEncliticNe(wPlain)
      ) {
        stressIdx = penult;
      } else {
        stressIdx = syllables[penult].heavy ? penult : penult - 1;
      }
    }

    return '/' + syllables.map((s, idx) => (idx === stressIdx ? 'ˈ' : '') + s.ipa).join('.') + '/';
  }

  function toEcclesiasticalIPA(text) {
    if (!text) return '';
    const tokens = text.split(/\s+/).filter(Boolean);
    return tokens.map((t) => wordToEcclesiasticalIPA(t).replace(/^\/|\/$/g, '')).filter(Boolean).join(' ');
  }

  function explainPronunciationDiffs(rawText) {
    const t = (rawText || '').toLowerCase();
    const tPlain = stripMacrons(t);
    const tokens = t.split(/[^a-zāēīōūȳ]+/).filter(Boolean);
    const hasTrueDiphthongAeOe = tokens.some((tok) => {
      for (let k = 0; k < tok.length - 1; k++) {
        const p = stripMacrons(tok[k] + tok[k + 1]);
        if ((p === 'ae' || p === 'oe') && !isHiatusAeOe(tok, k)) return true;
      }
      return false;
    });
    const hasPalatalC = tokens.some((tok) => {
      for (let k = 0; k < tok.length - 1; k++) {
        if (tok[k] === 'c' && tok[k - 1] !== 's' && isFrontStart(tok, k + 1)) return true;
      }
      return false;
    });
    const diffs = [];
    if (/[āēīōūȳ]/.test(t)) diffs.push('自然长元音：古典严格区分长短音（如 /aː/ vs /a/），教会拉丁语基本不再区分元音长短。');
    if (hasPalatalC) diffs.push('c + 前元音 (e/i/ae/oe)：古典恒发硬音 /k/，教会腭化为 /tʃ/（如 Cicerō, caelum；元音分立如 coēgit 不腭化）。');
    if (/sc(e|ē|i|ī|ae|oe)/.test(t)) diffs.push('sc + 前元音：古典读 /sk/，教会读 /ʃ/（如 sciō, dēscendit）。');
    if (/xc(e|ē|i|ī|ae|oe)/.test(t)) diffs.push('xc + 前元音：古典读 /ksk/，教会读 /kʃ/（如 excelsīs）。');
    if (/g(e|ē|i|ī|y|ȳ|ae|oe)/.test(t)) diffs.push('g + 前元音：古典恒发硬音 /ɡ/，教会腭化为 /dʒ/（如 gēns, rēgīna, angelus）。');
    if (/gn/.test(tPlain)) diffs.push('gn 组合：古典读 /ŋn/，教会读意大利式腭鼻音 /ɲ/（如 Agnus, magnus）。');
    if (/[^stx]ti[aeiouāēīōū]/.test(t)) diffs.push('ti + 元音：古典保持 /ti/，教会塞擦化为 /tsi/（如 grātia, ōrātiō）。');
    if (hasTrueDiphthongAeOe) diffs.push('ae / oe：古典读双元音 /ae̯, oe̯/，教会单元音化为 /e/（如 Caesar, caelum；元音分立 poēta / āēr 除外）。');
    if (/v/.test(tPlain)) diffs.push('字母 v：古典发半元音 /w/，教会发唇齿浊擦音 /v/（如 vēnī, vīta）。');
    if (/ph/.test(tPlain)) diffs.push('ph（希腊借词）：古典读送气清塞音 /pʰ/，教会读擦音 /f/（如 philosophia）。');
    if (/\b(mihi|michi|nihil|nichil)\b/.test(tPlain)) diffs.push('mihi / nihil：古典 h 轻吐气，罗马教会习惯将中间 h 读作 /k/（/ˈmi.ki/, /ˈni.kil/）。');
    else if (/h/.test(tPlain) && !/(ph|ch|th)/.test(tPlain)) diffs.push('字母 h：古典发轻送气 /h/，教会拉丁语几乎完全静音。');
    if (/[aeiouāēīōū]s[aeiouāēīōū]/.test(t)) diffs.push('两元音间 s：古典恒清音 /s/，教会多浊化为 /z/（如 rosa, miserēre）。');
    if (/j/.test(tPlain)) diffs.push('字母 j：古典拉丁语无 j（写作 i），教会/后世文本常以 j 标示半元音 /j/。');
    return diffs;
  }

  /* ========================================================================
     2. NOUN DECLENSION GENERATOR (Declensions I - V + Irregulars)
     ======================================================================== */
  const IRREGULAR_NOUNS = {
    'vis': {
      sg: ['vīs', '(vīs)', '(vī)', 'vim', 'vī', 'vīs'],
      pl: ['vīrēs', 'vīrium', 'vīribus', 'vīrēs', 'vīribus', 'vīrēs']
    },
    'domus': {
      sg: ['domus', 'domūs', 'domuī', 'domum', 'domō', 'domus'],
      pl: ['domūs', 'domuum', 'domibus', 'domōs', 'domibus', 'domūs'],
      extra: [
        { form: 'domī', label: '方位格 (在家)' },
        { form: 'domū', label: '单数夺格 (变体)' },
        { form: 'domōrum', label: '复数属格 (变体)' },
        { form: 'domūs', label: '复数宾格 (变体)' }
      ]
    },
    'deus': {
      sg: ['deus', 'deī', 'deō', 'deum', 'deō', 'deus'],
      pl: ['dī', 'deōrum', 'dīs', 'deōs', 'dīs', 'dī'],
      extra: [
        { form: 'diī', label: '复数主格 (变体)' },
        { form: 'deī', label: '复数主格 (变体)' },
        { form: 'deum', label: '复数属格 (诗歌)' },
        { form: 'diīs', label: '复数与/夺格 (变体)' },
        { form: 'deīs', label: '复数与/夺格 (变体)' }
      ]
    },
    'caelum': {
      sg: ['caelum', 'caelī', 'caelō', 'caelum', 'caelō', 'caelum'],
      pl: ['caelī', 'caelōrum', 'caelīs', 'caelōs', 'caelīs', 'caelī'],
      extra: [{ form: 'caelī', label: '复数主格 (异类阳性复数，非 caela)' }]
    },
    'locus': {
      sg: ['locus', 'locī', 'locō', 'locum', 'locō', 'loce'],
      pl: ['loca / locī', 'locōrum', 'locīs', 'loca / locōs', 'locīs', 'loca / locī'],
      extra: [
        { form: 'loca', label: '复数主/宾格 (中性，地域/处所)' },
        { form: 'locī', label: '复数主格 (阳性，书卷段落)' }
      ]
    },
    'iocus': {
      sg: ['iocus', 'iocī', 'iocō', 'iocum', 'iocō', 'ioce'],
      pl: ['iocī / ioca', 'iocōrum', 'iocīs', 'iocōs / ioca', 'iocīs', 'iocī / ioca']
    },
    'pelagus': {
      sg: ['pelagus', 'pelagī', 'pelagō', 'pelagus', 'pelagō', 'pelagus'],
      pl: ['pelagē', '—', '—', 'pelagē', '—', 'pelagē'],
      extra: [{ form: 'pelagē', label: '复数主/宾格 (希腊式中性复数)' }]
    },
    'vulgus': {
      sg: ['vulgus', 'vulgī', 'vulgō', 'vulgus', 'vulgō', 'vulgus'],
      pl: ['—', '—', '—', '—', '—', '—']
    },
    'chaos': {
      sg: ['Chaos', '(Chaī)', '—', 'Chaos', 'Chaō', 'Chaos'],
      pl: ['—', '—', '—', '—', '—', '—']
    },
    'cor': {
      sg: ['cor', 'cordis', 'cordī', 'cor', 'corde', 'cor'],
      pl: ['corda', '—', 'cordibus', 'corda', 'cordibus', 'corda'],
      extra: [{ form: 'cordium', label: '复数属格 (晚期/罕见)' }]
    },
    'respublica': {
      sg: ['rēspūblica', 'reīpūblicae', 'reīpūblicae', 'rempūblicam', 'rēpūblicā', 'rēspūblica'],
      pl: ['rēspūblicae', 'rērumpūblicārum', 'rēbuspūblicīs', 'rēspūblicās', 'rēbuspūblicīs', 'rēspūblicae']
    },
    'requies': {
      sg: ['requiēs', 'requiētis / requiēī', 'requiētī', 'requiem / requiētem', 'requiē / requiēte', 'requiēs'],
      pl: ['—', '—', '—', '—', '—', '—']
    },
    'spes': {
      sg: ['spēs', 'speī', 'speī', 'spem', 'spē', 'spēs'],
      pl: ['spēs', '—', '—', 'spēs', '—', 'spēs']
    },
    'iuppiter': {
      sg: ['Iuppiter', 'Iovis', 'Iovī', 'Iovem', 'Iove', 'Iuppiter'],
      pl: ['—', '—', '—', '—', '—', '—']
    },
    'nemo': {
      sg: ['nēmō', 'nūllīus', 'nēminī', 'nēminem', 'nūllō', 'nēmō'],
      pl: ['—', '—', '—', '—', '—', '—']
    },
    'nihil': {
      sg: ['nihil', 'nūllīus reī', 'nūllī reī', 'nihil', 'nūllā rē', 'nihil'],
      pl: ['—', '—', '—', '—', '—', '—'],
      extra: [{ form: 'nīl', label: '诗歌缩合形 (主/宾格)' }]
    },
    'iter': {
      sg: ['iter', 'itineris', 'itinerī', 'iter', 'itinere', 'iter'],
      pl: ['itinera', 'itinerum', 'itineribus', 'itinera', 'itineribus', 'itinera']
    },
    'senex': {
      sg: ['senex', 'senis', 'senī', 'senem', 'sene', 'senex'],
      pl: ['senēs', 'senum', 'senibus', 'senēs', 'senibus', 'senēs']
    },
    'bos': {
      sg: ['bōs', 'bovis', 'bovī', 'bovem', 'bove', 'bōs'],
      pl: ['bovēs', 'boum', 'būbus / bōbus', 'bovēs', 'būbus / bōbus', 'bovēs']
    },
    'os_bone': {
      sg: ['os', 'ossis', 'ossī', 'os', 'osse', 'os'],
      pl: ['ossa', 'ossium', 'ossibus', 'ossa', 'ossibus', 'ossa']
    },
    'iesus': {
      sg: ['Iēsūs', 'Iēsū', 'Iēsū', 'Iēsum', 'Iēsū', 'Iēsū'],
      pl: ['—', '—', '—', '—', '—', '—'],
      extra: [
        { form: 'Jesus', label: '教会/后世拼写 主格' },
        { form: 'Jesu', label: '教会/后世拼写 属/与/夺/呼格' },
        { form: 'Jesum', label: '教会/后世拼写 宾格' }
      ]
    }
  };

  const FIRST_DECL_ABUS = new Set(['filia', 'dea', 'liberta', 'equa', 'mula', 'famula', 'nata']);
  const FOURTH_DECL_UBUS = new Set(['arcus', 'artus', 'lacus', 'partus', 'portus', 'quercus', 'specus', 'tribus', 'veru']);

  function makePart(stem, end) {
    return { text: stem + end, html: stem + '<span class="end">' + end + '</span>' };
  }
  function makeRaw(form) {
    return { text: form, html: form };
  }

  function declineNoun(entry) {
    if (!entry || entry.pos !== 'n.') return null;
    const key = normalizeQuery(entry.lemma);
    const ir = IRREGULAR_NOUNS[entry.id] || IRREGULAR_NOUNS[key];
    if (ir) {
      return {
        cases: ['主格 Nom.', '属格 Gen.', '与格 Dat.', '宾格 Acc.', '夺格 Abl.', '呼格 Voc.'],
        sg: ir.sg.map(makeRaw),
        pl: ir.pl.map(makeRaw),
        extra: ir.extra || []
      };
    }

    const d = entry.decl;
    if (!d || !entry.stem) return null;
    const s = entry.stem;
    const nom = entry.lemma;
    const nomPlain = stripMacrons(nom).toLowerCase();
    const plOnly = !!entry.plOnly;
    const sgOnly = !!entry.sgOnly;
    let sg = [];
    let pl = [];

    if (d === '1') {
      // Greek 1st declension (-ās, -ēs, -ē) vs standard Latin -a
      if (!plOnly && nomPlain.endsWith('as')) {
        sg = [makePart(s, 'ās'), makePart(s, 'ae'), makePart(s, 'ae'), makeRaw(s + 'ān / ' + s + 'am'), makePart(s, 'ā'), makePart(s, 'ā')];
      } else if (!plOnly && nomPlain.endsWith('es')) {
        sg = [makePart(s, 'ēs'), makePart(s, 'ae'), makePart(s, 'ae'), makeRaw(s + 'ēn / ' + s + 'am'), makeRaw(s + 'ē / ' + s + 'ā'), makeRaw(s + 'ē / ' + s + 'ā')];
      } else if (!plOnly && nomPlain.endsWith('e')) {
        sg = [makePart(s, 'ē'), makePart(s, 'ēs'), makePart(s, 'ae'), makePart(s, 'ēn'), makePart(s, 'ē'), makePart(s, 'ē')];
      } else {
        sg = [makePart(s, 'a'), makePart(s, 'ae'), makePart(s, 'ae'), makePart(s, 'am'), makePart(s, 'ā'), makePart(s, 'a')];
      }
      const datAblPl = (entry.datAblPlAbus || FIRST_DECL_ABUS.has(key)) ? makePart(s, 'ābus') : makePart(s, 'īs');
      pl = [makePart(s, 'ae'), makePart(s, 'ārum'), datAblPl, makePart(s, 'ās'), datAblPl, makePart(s, 'ae')];
    } else if (d === '2') {
      const isProper = /^[A-ZĀĒĪŌŪ]/.test(nom);
      const isContractedIusVoc = nomPlain.endsWith('ius') && (isProper || key === 'filius' || key === 'genius');
      let voc;
      if (isContractedIusVoc) voc = makePart(s.slice(0, -1), 'ī');
      else if (nomPlain.endsWith('us') || nomPlain.endsWith('os')) voc = makePart(s, 'e');
      else voc = makeRaw(nom);
      const accSg = (!plOnly && nomPlain.endsWith('os')) ? makeRaw(s + 'on / ' + s + 'um') : makePart(s, 'um');
      sg = [makeRaw(nom), makePart(s, 'ī'), makePart(s, 'ō'), accSg, makePart(s, 'ō'), voc];
      pl = [makePart(s, 'ī'), makePart(s, 'ōrum'), makePart(s, 'īs'), makePart(s, 'ōs'), makePart(s, 'īs'), makePart(s, 'ī')];
    } else if (d === '2n') {
      sg = [makePart(s, 'um'), makePart(s, 'ī'), makePart(s, 'ō'), makePart(s, 'um'), makePart(s, 'ō'), makePart(s, 'um')];
      pl = [makePart(s, 'a'), makePart(s, 'ōrum'), makePart(s, 'īs'), makePart(s, 'a'), makePart(s, 'īs'), makePart(s, 'a')];
    } else if (d === '3') {
      const accSg = entry.greekAccA ? makeRaw(s + 'a / ' + s + 'em') : makePart(s, 'em');
      sg = [makeRaw(nom), makePart(s, 'is'), makePart(s, 'ī'), accSg, makePart(s, 'e'), makeRaw(nom)];
      pl = [makePart(s, 'ēs'), makePart(s, 'um'), makePart(s, 'ibus'), makePart(s, 'ēs'), makePart(s, 'ibus'), makePart(s, 'ēs')];
    } else if (d === '3i') {
      const accSg = entry.pureIStem ? makeRaw(s + 'im / ' + s + 'em') : makePart(s, 'em');
      const ablSg = entry.pureIStem ? makeRaw(s + 'ī / ' + s + 'e') : makePart(s, 'e');
      sg = [makeRaw(nom), makePart(s, 'is'), makePart(s, 'ī'), accSg, ablSg, makeRaw(nom)];
      pl = [makePart(s, 'ēs'), makePart(s, 'ium'), makePart(s, 'ibus'), makePart(s, 'ēs'), makePart(s, 'ibus'), makePart(s, 'ēs')];
    } else if (d === '3n') {
      sg = [makeRaw(nom), makePart(s, 'is'), makePart(s, 'ī'), makeRaw(nom), makePart(s, 'e'), makeRaw(nom)];
      pl = [makePart(s, 'a'), makePart(s, 'um'), makePart(s, 'ibus'), makePart(s, 'a'), makePart(s, 'ibus'), makePart(s, 'a')];
    } else if (d === '3ni') {
      sg = [makeRaw(nom), makePart(s, 'is'), makePart(s, 'ī'), makeRaw(nom), makePart(s, 'ī'), makeRaw(nom)];
      pl = [makePart(s, 'ia'), makePart(s, 'ium'), makePart(s, 'ibus'), makePart(s, 'ia'), makePart(s, 'ibus'), makePart(s, 'ia')];
    } else if (d === '4') {
      const datAblPl = (entry.datAblPlUbus || FOURTH_DECL_UBUS.has(key))
        ? (key === 'portus' ? makeRaw(s + 'ubus / ' + s + 'ibus') : makePart(s, 'ubus'))
        : makePart(s, 'ibus');
      sg = [makePart(s, 'us'), makePart(s, 'ūs'), makePart(s, 'uī'), makePart(s, 'um'), makePart(s, 'ū'), makePart(s, 'us')];
      pl = [makePart(s, 'ūs'), makePart(s, 'uum'), datAblPl, makePart(s, 'ūs'), datAblPl, makePart(s, 'ūs')];
    } else if (d === '4n') {
      const datAblPl = (entry.datAblPlUbus || FOURTH_DECL_UBUS.has(key)) ? makePart(s, 'ubus') : makePart(s, 'ibus');
      sg = [makePart(s, 'ū'), makePart(s, 'ūs'), makePart(s, 'ū'), makePart(s, 'ū'), makePart(s, 'ū'), makePart(s, 'ū')];
      pl = [makePart(s, 'ua'), makePart(s, 'uum'), datAblPl, makePart(s, 'ua'), datAblPl, makePart(s, 'ua')];
    } else if (d === '5') {
      const endsWithVowel = isVowel(s.slice(-1));
      const genEnd = endsWithVowel ? 'ēī' : 'eī';
      sg = [makePart(s, 'ēs'), makePart(s, genEnd), makePart(s, genEnd), makePart(s, 'em'), makePart(s, 'ē'), makePart(s, 'ēs')];
      if (entry.noObliquePl) {
        pl = [makePart(s, 'ēs'), makeRaw('—'), makeRaw('—'), makePart(s, 'ēs'), makeRaw('—'), makePart(s, 'ēs')];
      } else {
        pl = [makePart(s, 'ēs'), makePart(s, 'ērum'), makePart(s, 'ēbus'), makePart(s, 'ēs'), makePart(s, 'ēbus'), makePart(s, 'ēs')];
      }
    } else {
      return null;
    }

    if (plOnly) sg = sg.map(() => makeRaw('—'));
    if (sgOnly) pl = pl.map(() => makeRaw('—'));

    return {
      cases: ['主格 Nom.', '属格 Gen.', '与格 Dat.', '宾格 Acc.', '夺格 Abl.', '呼格 Voc.'],
      sg,
      pl,
      extra: entry.extraForms || []
    };
  }

  /* ========================================================================
     3. ADJECTIVE DECLENSION & COMPARISON GENERATOR
     ======================================================================== */
  function declineAdjective(entry) {
    if (!entry || entry.pos !== 'adj.' || !entry.adjType || !entry.stem) return null;
    const s = entry.stem;
    const t = entry.adjType; // '12', '12er', '12pronom', '3-2', '3-1', '3-3', '3comp'
    const plain = stripMacrons(entry.lemma).toLowerCase();
    const cases = ['主格 Nom.', '属格 Gen.', '与格 Dat.', '宾格 Acc.', '夺格 Abl.'];

    let sg = { m: [], f: [], n: [] };
    let pl = { m: [], f: [], n: [] };

    if (t === '12' || t === '12er' || t === '12pronom') {
      const suf = entry.suffix || '';
      const mk = (end) => suf ? makePart(s, end + suf) : makePart(s, end);
      const nomM = (t === '12er' || (t === '12pronom' && plain.endsWith('er'))) ? makeRaw(entry.lemma) : mk('us');
      const nomN = plain === 'alius' ? makeRaw('aliud') : mk('um');
      const genS = t === '12pronom' ? (plain === 'alius' ? makeRaw('alterīus / alīus') : mk('īus')) : null;
      const datS = t === '12pronom' ? mk('ī') : null;

      sg.m = [nomM, genS || mk('ī'), datS || mk('ō'), mk('um'), mk('ō')];
      sg.f = [mk('a'), genS || mk('ae'), datS || mk('ae'), mk('am'), mk('ā')];
      sg.n = [nomN, genS || mk('ī'), datS || mk('ō'), nomN, mk('ō')];

      pl.m = [mk('ī'), mk('ōrum'), mk('īs'), mk('ōs'), mk('īs')];
      pl.f = [mk('ae'), mk('ārum'), mk('īs'), mk('ās'), mk('īs')];
      pl.n = [mk('a'), mk('ōrum'), mk('īs'), mk('a'), mk('īs')];
    } else if (t === '3-2' || t === '3-1' || t === '3-3') {
      const nomM = t === '3-2' ? makePart(s, 'is') : makeRaw(entry.lemma);
      const nomF = t === '3-1' ? makeRaw(entry.lemma) : makePart(s, 'is');
      const nomN = t === '3-1' ? makeRaw(entry.lemma) : makePart(s, 'e');
      const isConsStem = !!entry.consStem;
      const ablSg = (isConsStem && !entry.ablSgI) ? makePart(s, 'e') : makePart(s, 'ī');
      const genPl = (isConsStem || entry.genPlUm) ? makePart(s, 'um') : makePart(s, 'ium');
      const neutPl = entry.noNeutPl
        ? makeRaw('—')
        : (entry.neutPlA ? makeRaw(s + 'a / ' + s + 'ia') : (isConsStem ? makePart(s, 'a') : makePart(s, 'ia')));

      sg.m = [nomM, makePart(s, 'is'), makePart(s, 'ī'), makePart(s, 'em'), ablSg];
      sg.f = [nomF, makePart(s, 'is'), makePart(s, 'ī'), makePart(s, 'em'), ablSg];
      sg.n = [nomN, makePart(s, 'is'), makePart(s, 'ī'), nomN, ablSg];

      pl.m = [makePart(s, 'ēs'), genPl, makePart(s, 'ibus'), makePart(s, 'ēs'), makePart(s, 'ibus')];
      pl.f = pl.m;
      pl.n = [neutPl, genPl, makePart(s, 'ibus'), neutPl, makePart(s, 'ibus')];
    } else if (t === '3comp') {
      // Comparative adjective (consonant stem)
      const base = s.replace(/ōr$/, 'or');
      const neut = s.replace(/ōr$/, 'us');
      sg.m = [makeRaw(base), makePart(s, 'is'), makePart(s, 'ī'), makePart(s, 'em'), makePart(s, 'e')];
      sg.f = sg.m;
      sg.n = [makeRaw(neut), makePart(s, 'is'), makePart(s, 'ī'), makeRaw(neut), makePart(s, 'e')];
      pl.m = [makePart(s, 'ēs'), makePart(s, 'um'), makePart(s, 'ibus'), makePart(s, 'ēs'), makePart(s, 'ibus')];
      pl.f = pl.m;
      pl.n = [makePart(s, 'a'), makePart(s, 'um'), makePart(s, 'ibus'), makePart(s, 'a'), makePart(s, 'ibus')];
    } else {
      return null;
    }

    if (entry.plOnly) {
      sg.m = sg.m.map(() => makeRaw('—'));
      sg.f = sg.f.map(() => makeRaw('—'));
      sg.n = sg.n.map(() => makeRaw('—'));
    }

    // Comparison & Adverb
    let comp = entry.comp || null;
    let sup = entry.sup || null;
    let adv = entry.adv || null;
    const sPlain = stripMacrons(s).toLowerCase();
    if (!comp && t !== '12pronom' && t !== '3comp' && !entry.noComp) {
      if (t === '12' && /[eiu]$/.test(sPlain) && !sPlain.endsWith('qu')) {
        // Classical periphrastic comparison for -eus, -ius, -uus stems
        comp = 'magis ' + entry.lemma;
        sup = 'maximē ' + entry.lemma;
      } else if (/(dic|fic|vol)$/.test(sPlain)) {
        comp = s + 'entior, ' + s + 'entius';
        sup = s + 'entissimus, -a, -um';
      } else {
        comp = s + 'ior, ' + s + 'ius';
        if (t === '12er' || t === '3-3') {
          sup = entry.lemma + 'rimus, -a, -um';
        } else if (['facilis', 'difficilis', 'similis', 'dissimilis', 'humilis', 'gracilis'].includes(plain)) {
          sup = s + 'limus, -a, -um';
        } else {
          sup = s + 'issimus, -a, -um';
        }
      }
    }
    if (!adv && !entry.noAdv && t !== '12pronom' && t !== '3comp' && !entry.noComp) {
      if (t === '12' || t === '12er') adv = s + 'ē';
      else if (s.endsWith('nt')) adv = s + 'er';
      else if (plain === 'audax') adv = 'audācter';
      else adv = s + 'iter';
    }
    if (adv === '—') adv = null;

    return { cases, sg, pl, comp, sup, adv };
  }

  /* ========================================================================
     4. VERB CONJUGATION GENERATOR (I–IV, III-io, Deponents, Irregulars)
     ======================================================================== */
  const IRREGULAR_VERBS = {
    'sum': {
      indAct: {
        pres: ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'],
        impf: ['eram', 'erās', 'erat', 'erāmus', 'erātis', 'erant'],
        fut:  ['erō', 'eris', 'erit', 'erimus', 'eritis', 'erunt'],
        perf: ['fuī', 'fuistī', 'fuit', 'fuimus', 'fuistis', 'fuērunt'],
        plup: ['fueram', 'fuerās', 'fuerat', 'fuerāmus', 'fuerātis', 'fuerant'],
        futp: ['fuerō', 'fueris', 'fuerit', 'fuerimus', 'fueritis', 'fuerint']
      },
      subjAct: {
        pres: ['sim', 'sīs', 'sit', 'sīmus', 'sītis', 'sint'],
        impf: ['essem', 'essēs', 'esset', 'essēmus', 'essētis', 'essent'],
        perf: ['fuerim', 'fuerīs', 'fuerit', 'fuerīmus', 'fuerītis', 'fuerint'],
        plup: ['fuissem', 'fuissēs', 'fuisset', 'fuissēmus', 'fuissētis', 'fuissent']
      },
      imp: { sg: 'es', pl: 'este', futSg: 'estō', futPl: 'estōte / suntō' },
      inf: { presAct: 'esse', perfAct: 'fuisse', futAct: 'futūrus esse / fore' },
      part: { futAct: 'futūrus, -a, -um' }
    },
    'possum': {
      indAct: {
        pres: ['possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'],
        impf: ['poteram', 'poterās', 'poterat', 'poterāmus', 'poterātis', 'poterant'],
        fut:  ['poterō', 'poteris', 'poterit', 'poterimus', 'poteritis', 'poterunt'],
        perf: ['potuī', 'potuistī', 'potuit', 'potuimus', 'potuistis', 'potuērunt'],
        plup: ['potueram', 'potuerās', 'potuerat', 'potuerāmus', 'potuerātis', 'potuerant'],
        futp: ['potuerō', 'potueris', 'potuerit', 'potuerimus', 'potueritis', 'potuerint']
      },
      subjAct: {
        pres: ['possim', 'possīs', 'possit', 'possīmus', 'possītis', 'possint'],
        impf: ['possem', 'possēs', 'posset', 'possēmus', 'possētis', 'possent'],
        perf: ['potuerim', 'potuerīs', 'potuerit', 'potuerīmus', 'potuerītis', 'potuerint'],
        plup: ['potuissem', 'potuissēs', 'potuisset', 'potuissēmus', 'potuissētis', 'potuissent']
      },
      inf: { presAct: 'posse', perfAct: 'potuisse' },
      part: { presAct: 'potēns, potentis' }
    },
    'volo': {
      indAct: {
        pres: ['volō', 'vīs', 'vult', 'volumus', 'vultis', 'volunt'],
        impf: ['volēbam', 'volēbās', 'volēbat', 'volēbāmus', 'volēbātis', 'volēbant'],
        fut:  ['volam', 'volēs', 'volet', 'volēmus', 'volētis', 'volent'],
        perf: ['voluī', 'voluistī', 'voluit', 'voluimus', 'voluistis', 'voluērunt'],
        plup: ['volueram', 'voluerās', 'voluerat', 'voluerāmus', 'voluerātis', 'voluerant'],
        futp: ['voluerō', 'volueris', 'voluerit', 'voluerimus', 'volueritis', 'voluerint']
      },
      subjAct: {
        pres: ['velim', 'velīs', 'velit', 'velīmus', 'velītis', 'velint'],
        impf: ['vellem', 'vellēs', 'vellet', 'vellēmus', 'vellētis', 'vellent'],
        perf: ['voluerim', 'voluerīs', 'voluerit', 'voluerīmus', 'voluerītis', 'voluerint'],
        plup: ['voluissem', 'voluissēs', 'voluisset', 'voluissēmus', 'voluissētis', 'voluissent']
      },
      inf: { presAct: 'velle', perfAct: 'voluisse' },
      part: { presAct: 'volēns, volentis' }
    },
    'nolo': {
      indAct: {
        pres: ['nōlō', 'nōn vīs', 'nōn vult', 'nōlumus', 'nōn vultis', 'nōlunt'],
        impf: ['nōlēbam', 'nōlēbās', 'nōlēbat', 'nōlēbāmus', 'nōlēbātis', 'nōlēbant'],
        fut:  ['nōlam', 'nōlēs', 'nōlet', 'nōlēmus', 'nōlētis', 'nōlent'],
        perf: ['nōluī', 'nōluistī', 'nōluit', 'nōluimus', 'nōluistis', 'nōluērunt'],
        plup: ['nōlueram', 'nōluerās', 'nōluerat', 'nōluerāmus', 'nōluerātis', 'nōluerant'],
        futp: ['nōluerō', 'nōlueris', 'nōluerit', 'nōluerimus', 'nōlueritis', 'nōluerint']
      },
      subjAct: {
        pres: ['nōlim', 'nōlīs', 'nōlit', 'nōlīmus', 'nōlītis', 'nōlint'],
        impf: ['nōllem', 'nōllēs', 'nōllet', 'nōllēmus', 'nōllētis', 'nōllent'],
        perf: ['nōluerim', 'nōluerīs', 'nōluerit', 'nōluerīmus', 'nōluerītis', 'nōluerint'],
        plup: ['nōluissem', 'nōluissēs', 'nōluisset', 'nōluissēmus', 'nōluissētis', 'nōluissent']
      },
      imp: { sg: 'nōlī', pl: 'nōlīte' },
      inf: { presAct: 'nōlle', perfAct: 'nōluisse' },
      part: { presAct: 'nōlēns, nōlentis' }
    },
    'malo': {
      indAct: {
        pres: ['mālō', 'māvīs', 'māvult', 'mālumus', 'māvultis', 'mālunt'],
        impf: ['mālēbam', 'mālēbās', 'mālēbat', 'mālēbāmus', 'mālēbātis', 'mālēbant'],
        fut:  ['mālam', 'mālēs', 'mālet', 'mālēmus', 'mālētis', 'mālent'],
        perf: ['māluī', 'māluistī', 'māluit', 'māluimus', 'māluistis', 'māluērunt'],
        plup: ['mālueram', 'māluerās', 'māluerat', 'māluerāmus', 'māluerātis', 'māluerant'],
        futp: ['māluerō', 'mālueris', 'māluerit', 'māluerimus', 'mālueritis', 'māluerint']
      },
      subjAct: {
        pres: ['mālim', 'mālīs', 'mālit', 'mālīmus', 'mālītis', 'mālint'],
        impf: ['māllem', 'māllēs', 'māllet', 'māllēmus', 'māllētis', 'māllent'],
        perf: ['māluerim', 'māluerīs', 'māluerit', 'māluerīmus', 'māluerītis', 'māluerint'],
        plup: ['māluissem', 'māluissēs', 'māluisset', 'māluissēmus', 'māluissētis', 'māluissent']
      },
      inf: { presAct: 'mālle', perfAct: 'māluisse' }
    },
    'do': {
      indAct: {
        pres: ['dō', 'dās', 'dat', 'damus', 'datis', 'dant'],
        impf: ['dabam', 'dabās', 'dabat', 'dabāmus', 'dabātis', 'dabant'],
        fut:  ['dabō', 'dabis', 'dabit', 'dabimus', 'dabitis', 'dabunt'],
        perf: ['dedī', 'dedistī', 'dedit', 'dedimus', 'dedistis', 'dedērunt'],
        plup: ['dederam', 'dederās', 'dederat', 'dederāmus', 'dederātis', 'dederant'],
        futp: ['dederō', 'dederis', 'dederit', 'dederimus', 'dederitis', 'dederint']
      },
      indPass: {
        pres: ['(dor)', 'daris', 'datur', 'damur', 'daminī', 'dantur'],
        impf: ['dabar', 'dabāris', 'dabātur', 'dabāmur', 'dabāminī', 'dabantur'],
        fut:  ['dabor', 'daberis', 'dabitur', 'dabimur', 'dabiminī', 'dabuntur'],
        perf: ['datus sum', 'datus es', 'datus est', 'datī sumus', 'datī estis', 'datī sunt'],
        plup: ['datus eram', 'datus erās', 'datus erat', 'datī erāmus', 'datī erātis', 'datī erant'],
        futp: ['datus erō', 'datus eris', 'datus erit', 'datī erimus', 'datī eritis', 'datī erunt']
      },
      subjAct: {
        pres: ['dem', 'dēs', 'det', 'dēmus', 'dētis', 'dent'],
        impf: ['darem', 'darēs', 'daret', 'darēmus', 'darētis', 'darent'],
        perf: ['dederim', 'dederīs', 'dederit', 'dederīmus', 'dederītis', 'dederint'],
        plup: ['dedissem', 'dedissēs', 'dedisset', 'dedissēmus', 'dedissētis', 'dedissent']
      },
      subjPass: {
        pres: ['(der)', 'dēris', 'dētur', 'dēmur', 'dēminī', 'dentur'],
        impf: ['darer', 'darēris', 'darētur', 'darēmur', 'darēminī', 'darentur'],
        perf: ['datus sim', 'datus sīs', 'datus sit', 'datī sīmus', 'datī sītis', 'datī sint'],
        plup: ['datus essem', 'datus essēs', 'datus esset', 'datī essēmus', 'datī essētis', 'datī essent']
      },
      imp: { sg: 'dā', pl: 'date' },
      inf: { presAct: 'dare', presPass: 'darī', perfAct: 'dedisse', perfPass: 'datus esse', futAct: 'datūrus esse' },
      part: { presAct: 'dāns, dantis', perfPass: 'datus, -a, -um', futAct: 'datūrus, -a, -um', gerundive: 'dandus, -a, -um' }
    },
    'fero': {
      indAct: {
        pres: ['ferō', 'fers', 'fert', 'ferimus', 'fertis', 'ferunt'],
        impf: ['ferēbam', 'ferēbās', 'ferēbat', 'ferēbāmus', 'ferēbātis', 'ferēbant'],
        fut:  ['feram', 'ferēs', 'feret', 'ferēmus', 'ferētis', 'ferent'],
        perf: ['tulī', 'tulistī', 'tulit', 'tulimus', 'tulistis', 'tulērunt'],
        plup: ['tuleram', 'tulerās', 'tulerat', 'tulerāmus', 'tulerātis', 'tulerant'],
        futp: ['tulerō', 'tuleris', 'tulerit', 'tulerimus', 'tuleritis', 'tulerint']
      },
      indPass: {
        pres: ['feror', 'ferris', 'fertur', 'ferimur', 'feriminī', 'feruntur'],
        impf: ['ferēbar', 'ferēbāris', 'ferēbātur', 'ferēbāmur', 'ferēbāminī', 'ferēbantur'],
        fut:  ['ferar', 'ferēris', 'ferētur', 'ferēmur', 'ferēminī', 'ferentur'],
        perf: ['lātus sum', 'lātus es', 'lātus est', 'lātī sumus', 'lātī estis', 'lātī sunt'],
        plup: ['lātus eram', 'lātus erās', 'lātus erat', 'lātī erāmus', 'lātī erātis', 'lātī erant'],
        futp: ['lātus erō', 'lātus eris', 'lātus erit', 'lātī erimus', 'lātī eritis', 'lātī erunt']
      },
      subjAct: {
        pres: ['feram', 'ferās', 'ferat', 'ferāmus', 'ferātis', 'ferant'],
        impf: ['ferrem', 'ferrēs', 'ferret', 'ferrēmus', 'ferrētis', 'ferrent'],
        perf: ['tulerim', 'tulerīs', 'tulerit', 'tulerīmus', 'tulerītis', 'tulerint'],
        plup: ['tulissem', 'tulissēs', 'tulisset', 'tulissēmus', 'tulissētis', 'tulissent']
      },
      subjPass: {
        pres: ['ferar', 'ferāris', 'ferātur', 'ferāmur', 'ferāminī', 'ferantur'],
        impf: ['ferrer', 'ferrēris', 'ferrētur', 'ferrēmur', 'ferrēminī', 'ferrentur'],
        perf: ['lātus sim', 'lātus sīs', 'lātus sit', 'lātī sīmus', 'lātī sītis', 'lātī sint'],
        plup: ['lātus essem', 'lātus essēs', 'lātus esset', 'lātī essēmus', 'lātī essētis', 'lātī essent']
      },
      imp: { sg: 'fer', pl: 'ferte' },
      inf: { presAct: 'ferre', presPass: 'ferrī', perfAct: 'tulisse', perfPass: 'lātus esse', futAct: 'lātūrus esse' },
      part: { presAct: 'ferēns', perfPass: 'lātus, -a, -um', futAct: 'lātūrus, -a, -um', gerundive: 'ferendus, -a, -um' }
    },
    'eo': {
      indAct: {
        pres: ['eō', 'īs', 'it', 'īmus', 'ītis', 'eunt'],
        impf: ['ībam', 'ībās', 'ībat', 'ībāmus', 'ībātis', 'ībant'],
        fut:  ['ībō', 'ībis', 'ībit', 'ībimus', 'ībitis', 'ībunt'],
        perf: ['iī', 'īstī', 'iit', 'iimus', 'īstis', 'iērunt'],
        plup: ['ieram', 'ierās', 'ierat', 'ierāmus', 'ierātis', 'ierant'],
        futp: ['ierō', 'ieris', 'ierit', 'ierimus', 'ieritis', 'ierint']
      },
      subjAct: {
        pres: ['eam', 'eās', 'eat', 'eāmus', 'eātis', 'eant'],
        impf: ['īrem', 'īrēs', 'īret', 'īrēmus', 'īrētis', 'īrent'],
        perf: ['ierim', 'ierīs', 'ierit', 'ierīmus', 'ierītis', 'ierint'],
        plup: ['īssem', 'īssēs', 'īsset', 'īssēmus', 'īssētis', 'īssent']
      },
      imp: { sg: 'ī', pl: 'īte' },
      inf: { presAct: 'īre', perfAct: 'īsse / iisse', futAct: 'itūrus esse' },
      part: { presAct: 'iēns, euntis', futAct: 'itūrus, -a, -um' }
    },
    'orior': {
      isDeponent: true,
      indAct: {
        pres: ['orior', 'oreris', 'oritur', 'orimur', 'oriminī', 'oriuntur'],
        impf: ['oriēbar', 'oriēbāris', 'oriēbātur', 'oriēbāmur', 'oriēbāminī', 'oriēbantur'],
        fut:  ['oriar', 'oriēris', 'oriētur', 'oriēmur', 'oriēminī', 'orientur'],
        perf: ['ortus sum', 'ortus es', 'ortus est', 'ortī sumus', 'ortī estis', 'ortī sunt'],
        plup: ['ortus eram', 'ortus erās', 'ortus erat', 'ortī erāmus', 'ortī erātis', 'ortī erant'],
        futp: ['ortus erō', 'ortus eris', 'ortus erit', 'ortī erimus', 'ortī eritis', 'ortī erunt']
      },
      subjAct: {
        pres: ['oriar', 'oriāris', 'oriātur', 'oriāmur', 'oriāminī', 'oriantur'],
        impf: ['orīrer / orerer', 'orīrēris / orerēris', 'orīrētur / orerētur', 'orīrēmur / orerēmur', 'orīrēminī / orerēminī', 'orīrentur / orerentur'],
        perf: ['ortus sim', 'ortus sīs', 'ortus sit', 'ortī sīmus', 'ortī sītis', 'ortī sint'],
        plup: ['ortus essem', 'ortus essēs', 'ortus esset', 'ortī essēmus', 'ortī essētis', 'ortī essent']
      },
      imp: { sg: 'orere', pl: 'oriminī' },
      inf: { presAct: 'orīrī', perfAct: 'ortus esse', futAct: 'oritūrus esse' },
      part: { presAct: 'oriēns, orientis', perfPass: 'ortus, -a, -um (主动义)', futAct: 'oritūrus, -a, -um', gerundive: 'oriundus, -a, -um' }
    },
    'coepi': {
      indAct: {
        perf: ['coepī', 'coepistī', 'coepit', 'coepimus', 'coepistis', 'coepērunt'],
        plup: ['coeperam', 'coeperās', 'coeperat', 'coeperāmus', 'coeperātis', 'coeperant'],
        futp: ['coeperō', 'coeperis', 'coeperit', 'coeperimus', 'coeperitis', 'coeperint']
      },
      subjAct: {
        perf: ['coeperim', 'coeperīs', 'coeperit', 'coeperīmus', 'coeperītis', 'coeperint'],
        plup: ['coepissem', 'coepissēs', 'coepisset', 'coepissēmus', 'coepissētis', 'coepissent']
      },
      inf: { perfAct: 'coepisse', futAct: 'coeptūrus esse' },
      part: { perfPass: 'coeptus, -a, -um', futAct: 'coeptūrus, -a, -um' }
    },
    'fio': {
      indAct: {
        pres: ['fīō', 'fīs', 'fit', 'fīmus', 'fītis', 'fīunt'],
        impf: ['fīēbam', 'fīēbās', 'fīēbat', 'fīēbāmus', 'fīēbātis', 'fīēbant'],
        fut:  ['fīam', 'fīēs', 'fīet', 'fīēmus', 'fīētis', 'fīent'],
        perf: ['factus sum', 'factus es', 'factus est', 'factī sumus', 'factī estis', 'factī sunt'],
        plup: ['factus eram', 'factus erās', 'factus erat', 'factī erāmus', 'factī erātis', 'factī erant'],
        futp: ['factus erō', 'factus eris', 'factus erit', 'factī erimus', 'factī eritis', 'factī erunt']
      },
      subjAct: {
        pres: ['fīam', 'fīās', 'fīat', 'fīāmus', 'fīātis', 'fīant'],
        impf: ['fierem', 'fierēs', 'fieret', 'fierēmus', 'fierētis', 'fierent'],
        perf: ['factus sim', 'factus sīs', 'factus sit', 'factī sīmus', 'factī sītis', 'factī sint'],
        plup: ['factus essem', 'factus essēs', 'factus esset', 'factī essēmus', 'factī essētis', 'factī essent']
      },
      inf: { presAct: 'fierī', perfAct: 'factus esse' },
      part: { perfPass: 'factus, -a, -um' }
    },
    'odi': {
      indAct: {
        perf: ['ōdī', 'ōdistī', 'ōdit', 'ōdimus', 'ōdistis', 'ōdērunt'],
        plup: ['ōderam', 'ōderās', 'ōderat', 'ōderāmus', 'ōderātis', 'ōderant'],
        futp: ['ōderō', 'ōderis', 'ōderit', 'ōderimus', 'ōderitis', 'ōderint']
      },
      subjAct: {
        perf: ['ōderim', 'ōderīs', 'ōderit', 'ōderīmus', 'ōderītis', 'ōderint'],
        plup: ['ōdissem', 'ōdissēs', 'ōdisset', 'ōdissēmus', 'ōdissētis', 'ōdissent']
      },
      inf: { perfAct: 'ōdisse' },
      part: { futAct: 'ōsūrus, -a, -um' }
    },
    'memini': {
      indAct: {
        perf: ['meminī', 'meministī', 'meminit', 'meminimus', 'meministis', 'meminērunt'],
        plup: ['memineram', 'meminerās', 'meminerat', 'meminerāmus', 'meminerātis', 'meminerant'],
        futp: ['meminerō', 'memineris', 'meminerit', 'meminerimus', 'memineritis', 'meminerint']
      },
      subjAct: {
        perf: ['meminerim', 'meminerīs', 'meminerit', 'meminerīmus', 'meminerītis', 'meminerint'],
        plup: ['meminissem', 'meminissēs', 'meminisset', 'meminissēmus', 'meminissētis', 'meminissent']
      },
      imp: { sg: 'mementō', pl: 'mementōte' },
      inf: { perfAct: 'meminisse' }
    },
    'aio': {
      indAct: {
        pres: ['āiō', 'ais', 'ait', '—', '—', 'āiunt'],
        impf: ['āiēbam', 'āiēbās', 'āiēbat', 'āiēbāmus', 'āiēbātis', 'āiēbant'],
        perf: ['—', '—', 'ait', '—', '—', '—']
      },
      subjAct: {
        pres: ['—', 'āiās', 'āiat', '—', '—', 'āiant']
      },
      part: { presAct: 'āiēns, āientis' }
    },
    'inquam': {
      indAct: {
        pres: ['inquam', 'inquis', 'inquit', 'inquimus', '(inquitis)', 'inquiunt'],
        impf: ['—', '—', 'inquiēbat', '—', '—', '—'],
        fut:  ['—', 'inquiēs', 'inquiet', '—', '—', '—'],
        perf: ['—', 'inquistī', 'inquit', '—', '—', '—']
      },
      imp: { sg: 'inque', pl: '—' }
    },
    'edo': {
      indAct: {
        pres: ['edō', 'ēs / edis', 'ēst / edit', 'edimus', 'ēstis / editis', 'edunt'],
        impf: ['edēbam', 'edēbās', 'edēbat', 'edēbāmus', 'edēbātis', 'edēbant'],
        fut:  ['edam', 'edēs', 'edet', 'edēmus', 'edētis', 'edent'],
        perf: ['ēdī', 'ēdistī', 'ēdit', 'ēdimus', 'ēdistis', 'ēdērunt'],
        plup: ['ēderam', 'ēderās', 'ēderat', 'ēderāmus', 'ēderātis', 'ēderant'],
        futp: ['ēderō', 'ēderis', 'ēderit', 'ēderimus', 'ēderitis', 'ēderint']
      },
      indPass: {
        pres: ['edor', 'ederis', 'ēstur / editur', 'edimur', 'ediminī', 'eduntur'],
        impf: ['edēbar', 'edēbāris', 'edēbātur', 'edēbāmur', 'edēbāminī', 'edēbantur'],
        fut:  ['edar', 'edēris', 'edētur', 'edēmur', 'edēminī', 'edentur'],
        perf: ['ēsus sum', 'ēsus es', 'ēsus est', 'ēsī sumus', 'ēsī estis', 'ēsī sunt'],
        plup: ['ēsus eram', 'ēsus erās', 'ēsus erat', 'ēsī erāmus', 'ēsī erātis', 'ēsī erant'],
        futp: ['ēsus erō', 'ēsus eris', 'ēsus erit', 'ēsī erimus', 'ēsī eritis', 'ēsī erunt']
      },
      subjAct: {
        pres: ['edam / edim', 'edās / edīs', 'edat / edit', 'edāmus / edīmus', 'edātis / edītis', 'edant / edint'],
        impf: ['ēssem / ederem', 'ēssēs / ederēs', 'ēsset / ederet', 'ēssēmus / ederēmus', 'ēssētis / ederētis', 'ēssent / ederent'],
        perf: ['ēderim', 'ēderīs', 'ēderit', 'ēderīmus', 'ēderītis', 'ēderint'],
        plup: ['ēdissem', 'ēdissēs', 'ēdisset', 'ēdissēmus', 'ēdissētis', 'ēdissent']
      },
      subjPass: {
        pres: ['edar', 'edāris', 'edātur', 'edāmur', 'edāminī', 'edantur'],
        impf: ['ederer', 'ederēris', 'ēssētur / ederētur', 'ederēmur', 'ederēminī', 'ederentur'],
        perf: ['ēsus sim', 'ēsus sīs', 'ēsus sit', 'ēsī sīmus', 'ēsī sītis', 'ēsī sint'],
        plup: ['ēsus essem', 'ēsus essēs', 'ēsus esset', 'ēsī essēmus', 'ēsī essētis', 'ēsī essent']
      },
      imp: { sg: 'ēs / ede', pl: 'ēste / edite' },
      inf: { presAct: 'ēsse / edere', presPass: 'edī', perfAct: 'ēdisse', perfPass: 'ēsus esse', futAct: 'ēsūrus esse' },
      part: { presAct: 'edēns, edentis', perfPass: 'ēsus, -a, -um', futAct: 'ēsūrus, -a, -um', gerundive: 'edendus, -a, -um' }
    }
  };

  function applyVerbPrefix(raw, pref, dBeforeVowel) {
    if (!raw || raw === '—') return raw;
    return raw.split(/\s*\/\s*/).map((seg) => {
      return seg.split(/,\s*/).map((part) => {
        const trimmed = part.trim();
        if (!trimmed || trimmed.startsWith('-')) return part;
        const paren = trimmed.startsWith('(') && trimmed.endsWith(')');
        const inner = paren ? trimmed.slice(1, -1) : trimmed;
        const words = inner.split(' ');
        const first = words[0];
        const usePref = (dBeforeVowel && isVowel(first[0])) ? (pref + 'd') : pref;
        words[0] = usePref + first;
        const joined = words.join(' ');
        return paren ? '(' + joined + ')' : joined;
      }).join(', ');
    }).join(' / ');
  }

  function prefixVerbTable(entry, baseTable) {
    const presPref = entry.irrPrefix || '';
    const perfPref = entry.irrPerfPrefix !== undefined ? entry.irrPerfPrefix : presPref;
    const supPref = entry.irrSupPrefix !== undefined ? entry.irrSupPrefix : presPref;
    const dBV = !!entry.irrDBeforeVowel;
    const out = {};
    for (const group of ['indAct', 'indPass', 'subjAct', 'subjPass']) {
      if (!baseTable[group]) continue;
      out[group] = {};
      for (const tense of Object.keys(baseTable[group])) {
        const isPerfT = (tense === 'perf' || tense === 'plup' || tense === 'futp');
        const isPassG = (group === 'indPass' || group === 'subjPass');
        const p = isPerfT ? (isPassG ? supPref : perfPref) : presPref;
        out[group][tense] = baseTable[group][tense].map((f) => applyVerbPrefix(f, p, dBV));
      }
    }
    if (baseTable.imp) {
      out.imp = {};
      for (const k of Object.keys(baseTable.imp)) {
        out.imp[k] = applyVerbPrefix(baseTable.imp[k], presPref, dBV);
      }
    }
    if (baseTable.inf) {
      out.inf = {};
      for (const k of Object.keys(baseTable.inf)) {
        const p = (k === 'perfAct') ? perfPref : ((k === 'perfPass' || k === 'futAct') ? supPref : presPref);
        out.inf[k] = applyVerbPrefix(baseTable.inf[k], p, dBV);
      }
    }
    if (baseTable.part) {
      out.part = {};
      for (const k of Object.keys(baseTable.part)) {
        const p = (k === 'perfPass' || k === 'futAct') ? supPref : presPref;
        out.part[k] = applyVerbPrefix(baseTable.part[k], p, dBV);
      }
    }
    return out;
  }

  const IRREG_FUT_PART = {
    'morior': 'morit',
    'nascor': 'nāscit',
    'orior': 'orit',
    'fruor': 'fruit',
    'pario': 'parit',
    'ruo': 'ruit',
    'sto': 'stāt',
    'seco': 'secāt',
    'sono': 'sonāt',
    'iuvo': 'iuvāt',
    'praesto': 'praestāt'
  };

  function conjugateVerb(entry) {
    if (!entry || entry.pos !== 'v.') return null;
    const key = normalizeQuery(entry.lemma);
    if (!entry.conj && IRREGULAR_VERBS[key]) return IRREGULAR_VERBS[key];

    // Compound irregular verbs (sum, eo, fero, do compounds with exact prefix assimilation)
    if (entry.irrBase && IRREGULAR_VERBS[entry.irrBase]) {
      return prefixVerbTable(entry, IRREGULAR_VERBS[entry.irrBase]);
    }

    const c = entry.conj; // '1','2','3','3io','4','1d','2d','3d','3iod','4d'
    if (!c || !entry.presStem) return null;

    const isDep = c.endsWith('d');
    const baseC = isDep ? c.slice(0, -1) : c;
    const p = entry.presStem; // stem without thematic vowel: am-, mon-, reg-, cap-, aud-
    const pf = entry.perfStem || null; // amāv-, monu-, rēx-, cēp-, audīv-
    const sp = entry.supStem || null;  // amāt-, monit-, rēct-, capt-, audīt-
    const intrans = !!entry.intrans;

    // Present system active & passive
    let presA, impfA, futA, subjPresA, subjImpfA;
    let presP, impfP, futP, subjPresP, subjImpfP;
    let infPresA, infPresP, impSg, impPl, partPres, gerStem;

    if (baseC === '1') {
      presA = [p + 'ō', p + 'ās', p + 'at', p + 'āmus', p + 'ātis', p + 'ant'];
      impfA = [p + 'ābam', p + 'ābās', p + 'ābat', p + 'ābāmus', p + 'ābātis', p + 'ābant'];
      futA  = [p + 'ābō', p + 'ābis', p + 'ābit', p + 'ābimus', p + 'ābitis', p + 'ābunt'];
      subjPresA = [p + 'em', p + 'ēs', p + 'et', p + 'ēmus', p + 'ētis', p + 'ent'];
      subjImpfA = [p + 'ārem', p + 'ārēs', p + 'āret', p + 'ārēmus', p + 'ārētis', p + 'ārent'];

      presP = [p + 'or', p + 'āris', p + 'ātur', p + 'āmur', p + 'āminī', p + 'antur'];
      impfP = [p + 'ābar', p + 'ābāris', p + 'ābātur', p + 'ābāmur', p + 'ābāminī', p + 'ābantur'];
      futP  = [p + 'ābor', p + 'āberis', p + 'ābitur', p + 'ābimur', p + 'ābiminī', p + 'ābuntur'];
      subjPresP = [p + 'er', p + 'ēris', p + 'ētur', p + 'ēmur', p + 'ēminī', p + 'entur'];
      subjImpfP = [p + 'ārer', p + 'ārēris', p + 'ārētur', p + 'ārēmur', p + 'ārēminī', p + 'ārentur'];

      infPresA = p + 'āre';
      infPresP = p + 'ārī';
      impSg = isDep ? p + 'āre' : p + 'ā';
      impPl = isDep ? p + 'āminī' : p + 'āte';
      partPres = p + 'āns, ' + p + 'antis';
      gerStem = p + 'and';
    } else if (baseC === '2') {
      presA = [p + 'eō', p + 'ēs', p + 'et', p + 'ēmus', p + 'ētis', p + 'ent'];
      impfA = [p + 'ēbam', p + 'ēbās', p + 'ēbat', p + 'ēbāmus', p + 'ēbātis', p + 'ēbant'];
      futA  = [p + 'ēbō', p + 'ēbis', p + 'ēbit', p + 'ēbimus', p + 'ēbitis', p + 'ēbunt'];
      subjPresA = [p + 'eam', p + 'eās', p + 'eat', p + 'eāmus', p + 'eātis', p + 'eant'];
      subjImpfA = [p + 'ērem', p + 'ērēs', p + 'ēret', p + 'ērēmus', p + 'ērētis', p + 'ērent'];

      presP = [p + 'eor', p + 'ēris', p + 'ētur', p + 'ēmur', p + 'ēminī', p + 'entur'];
      impfP = [p + 'ēbar', p + 'ēbāris', p + 'ēbātur', p + 'ēbāmur', p + 'ēbāminī', p + 'ēbantur'];
      futP  = [p + 'ēbor', p + 'ēberis', p + 'ēbitur', p + 'ēbimur', p + 'ēbiminī', p + 'ēbuntur'];
      subjPresP = [p + 'ear', p + 'eāris', p + 'eātur', p + 'eāmur', p + 'eāminī', p + 'eantur'];
      subjImpfP = [p + 'ērer', p + 'ērēris', p + 'ērētur', p + 'ērēmur', p + 'ērēminī', p + 'ērentur'];

      infPresA = p + 'ēre';
      infPresP = p + 'ērī';
      impSg = isDep ? p + 'ēre' : p + 'ē';
      impPl = isDep ? p + 'ēminī' : p + 'ēte';
      partPres = p + 'ēns, ' + p + 'entis';
      gerStem = p + 'end';
    } else if (baseC === '3') {
      presA = [p + 'ō', p + 'is', p + 'it', p + 'imus', p + 'itis', p + 'unt'];
      impfA = [p + 'ēbam', p + 'ēbās', p + 'ēbat', p + 'ēbāmus', p + 'ēbātis', p + 'ēbant'];
      futA  = [p + 'am', p + 'ēs', p + 'et', p + 'ēmus', p + 'ētis', p + 'ent'];
      subjPresA = [p + 'am', p + 'ās', p + 'at', p + 'āmus', p + 'ātis', p + 'ant'];
      subjImpfA = [p + 'erem', p + 'erēs', p + 'eret', p + 'erēmus', p + 'erētis', p + 'erent'];

      presP = [p + 'or', p + 'eris', p + 'itur', p + 'imur', p + 'iminī', p + 'untur'];
      impfP = [p + 'ēbar', p + 'ēbāris', p + 'ēbātur', p + 'ēbāmur', p + 'ēbāminī', p + 'ēbantur'];
      futP  = [p + 'ar', p + 'ēris', p + 'ētur', p + 'ēmur', p + 'ēminī', p + 'entur'];
      subjPresP = [p + 'ar', p + 'āris', p + 'ātur', p + 'āmur', p + 'āminī', p + 'antur'];
      subjImpfP = [p + 'erer', p + 'erēris', p + 'erētur', p + 'erēmur', p + 'erēminī', p + 'erentur'];

      infPresA = p + 'ere';
      infPresP = p + 'ī';
      const isShortImp3 = p.endsWith('dīc') || p.endsWith('dūc');
      impSg = isDep ? p + 'ere' : (isShortImp3 ? p : p + 'e');
      impPl = isDep ? p + 'iminī' : p + 'ite';
      partPres = p + 'ēns, ' + p + 'entis';
      gerStem = p + 'end';
    } else if (baseC === '3io') {
      presA = [p + 'iō', p + 'is', p + 'it', p + 'imus', p + 'itis', p + 'iunt'];
      impfA = [p + 'iēbam', p + 'iēbās', p + 'iēbat', p + 'iēbāmus', p + 'iēbātis', p + 'iēbant'];
      futA  = [p + 'iam', p + 'iēs', p + 'iet', p + 'iēmus', p + 'iētis', p + 'ient'];
      subjPresA = [p + 'iam', p + 'iās', p + 'iat', p + 'iāmus', p + 'iātis', p + 'iant'];
      subjImpfA = [p + 'erem', p + 'erēs', p + 'eret', p + 'erēmus', p + 'erētis', p + 'erent'];

      presP = [p + 'ior', p + 'eris', p + 'itur', p + 'imur', p + 'iminī', p + 'iuntur'];
      impfP = [p + 'iēbar', p + 'iēbāris', p + 'iēbātur', p + 'iēbāmur', p + 'iēbāminī', p + 'iēbantur'];
      futP  = [p + 'iar', p + 'iēris', p + 'iētur', p + 'iēmur', p + 'iēminī', p + 'ientur'];
      subjPresP = [p + 'iar', p + 'iāris', p + 'iātur', p + 'iāmur', p + 'iāminī', p + 'iantur'];
      subjImpfP = [p + 'erer', p + 'erēris', p + 'erētur', p + 'erēmur', p + 'erēminī', p + 'erentur'];

      infPresA = p + 'ere';
      infPresP = p + 'ī';
      impSg = isDep ? p + 'ere' : (p === 'fac' ? 'fac' : p + 'e');
      impPl = isDep ? p + 'iminī' : p + 'ite';
      partPres = p + 'iēns, ' + p + 'ientis';
      gerStem = p + 'iend';
    } else if (baseC === '4') {
      presA = [p + 'iō', p + 'īs', p + 'it', p + 'īmus', p + 'ītis', p + 'iunt'];
      impfA = [p + 'iēbam', p + 'iēbās', p + 'iēbat', p + 'iēbāmus', p + 'iēbātis', p + 'iēbant'];
      futA  = [p + 'iam', p + 'iēs', p + 'iet', p + 'iēmus', p + 'iētis', p + 'ient'];
      subjPresA = [p + 'iam', p + 'iās', p + 'iat', p + 'iāmus', p + 'iātis', p + 'iant'];
      subjImpfA = [p + 'īrem', p + 'īrēs', p + 'īret', p + 'īrēmus', p + 'īrētis', p + 'īrent'];

      presP = [p + 'ior', p + 'īris', p + 'ītur', p + 'īmur', p + 'īminī', p + 'iuntur'];
      impfP = [p + 'iēbar', p + 'iēbāris', p + 'iēbātur', p + 'iēbāmur', p + 'iēbāminī', p + 'iēbantur'];
      futP  = [p + 'iar', p + 'iēris', p + 'iētur', p + 'iēmur', p + 'iēminī', p + 'ientur'];
      subjPresP = [p + 'iar', p + 'iāris', p + 'iātur', p + 'iāmur', p + 'iāminī', p + 'iantur'];
      subjImpfP = [p + 'īrer', p + 'īrēris', p + 'īrētur', p + 'īrēmur', p + 'īrēminī', p + 'īrentur'];

      infPresA = p + 'īre';
      infPresP = p + 'īrī';
      impSg = isDep ? p + 'īre' : p + 'ī';
      impPl = isDep ? p + 'īminī' : p + 'īte';
      partPres = p + 'iēns, ' + p + 'ientis';
      gerStem = p + 'iend';
    } else {
      return null;
    }

    // Perfect system
    const perfA = pf ? [pf + 'ī', pf + 'istī', pf + 'it', pf + 'imus', pf + 'istis', pf + 'ērunt'] : null;
    const plupA = pf ? [pf + 'eram', pf + 'erās', pf + 'erat', pf + 'erāmus', pf + 'erātis', pf + 'erant'] : null;
    const futpA = pf ? [pf + 'erō', pf + 'eris', pf + 'erit', pf + 'erimus', pf + 'eritis', pf + 'erint'] : null;
    const subjPerfA = pf ? [pf + 'erim', pf + 'erīs', pf + 'erit', pf + 'erīmus', pf + 'erītis', pf + 'erint'] : null;
    const subjPlupA = pf ? [pf + 'issem', pf + 'issēs', pf + 'isset', pf + 'issēmus', pf + 'issētis', pf + 'issent'] : null;

    const perfP = sp ? [sp + 'us sum', sp + 'us es', sp + 'us est', sp + 'ī sumus', sp + 'ī estis', sp + 'ī sunt'] : null;
    const plupP = sp ? [sp + 'us eram', sp + 'us erās', sp + 'us erat', sp + 'ī erāmus', sp + 'ī erātis', sp + 'ī erant'] : null;
    const futpP = sp ? [sp + 'us erō', sp + 'us eris', sp + 'us erit', sp + 'ī erimus', sp + 'ī eritis', sp + 'ī erunt'] : null;
    const subjPerfP = sp ? [sp + 'us sim', sp + 'us sīs', sp + 'us sit', sp + 'ī sīmus', sp + 'ī sītis', sp + 'ī sint'] : null;
    const subjPlupP = sp ? [sp + 'us essem', sp + 'us essēs', sp + 'us esset', sp + 'ī essēmus', sp + 'ī essētis', sp + 'ī essent'] : null;

    const futSp = entry.futPartStem || IRREG_FUT_PART[key] || sp;
    const isSemiDep = !!entry.semiDep;
    const isImpersonal = !!entry.impersonal;
    const only3s = (arr) => arr ? ['—', '—', arr[2], '—', '—', '—'] : null;

    if (isDep) {
      return {
        isDeponent: true,
        indAct: { pres: presP, impf: impfP, fut: futP, perf: perfP, plup: plupP, futp: futpP },
        subjAct: { pres: subjPresP, impf: subjImpfP, perf: subjPerfP, plup: subjPlupP },
        imp: { sg: impSg, pl: impPl },
        inf: {
          presAct: infPresP,
          perfAct: sp ? sp + 'us esse' : null,
          futAct: futSp ? futSp + 'ūrus esse' : null
        },
        part: {
          presAct: partPres,
          perfPass: sp ? sp + 'us, -a, -um (主动义)' : null,
          futAct: futSp ? futSp + 'ūrus, -a, -um' : null,
          gerundive: gerStem + 'us, -a, -um'
        }
      };
    }

    if (isSemiDep) {
      return {
        isSemiDeponent: true,
        indAct: { pres: presA, impf: impfA, fut: futA, perf: perfP, plup: plupP, futp: futpP },
        subjAct: { pres: subjPresA, impf: subjImpfA, perf: subjPerfP, plup: subjPlupP },
        imp: { sg: impSg, pl: impPl },
        inf: {
          presAct: infPresA,
          perfAct: sp ? sp + 'us esse' : null,
          futAct: futSp ? futSp + 'ūrus esse' : null
        },
        part: {
          presAct: partPres,
          perfPass: sp ? sp + 'us, -a, -um (半异态主动义)' : null,
          futAct: futSp ? futSp + 'ūrus, -a, -um' : null
        }
      };
    }

    if (isImpersonal) {
      return {
        isImpersonal: true,
        indAct: { pres: only3s(presA), impf: only3s(impfA), fut: only3s(futA), perf: only3s(perfA), plup: only3s(plupA), futp: only3s(futpA) },
        subjAct: { pres: only3s(subjPresA), impf: only3s(subjImpfA), perf: only3s(subjPerfA), plup: only3s(subjPlupA) },
        inf: { presAct: infPresA, perfAct: pf ? pf + 'isse' : null }
      };
    }

    const isBareFacio = (key === 'facio');
    const res = {
      indAct: { pres: presA, impf: impfA, fut: futA, perf: perfA, plup: plupA, futp: futpA },
      subjAct: { pres: subjPresA, impf: subjImpfA, perf: subjPerfA, plup: subjPlupA },
      imp: { sg: impSg, pl: impPl },
      inf: {
        presAct: infPresA,
        presPass: isBareFacio ? 'fierī (用 fīō 作被动)' : (!intrans ? infPresP : null),
        perfAct: pf ? pf + 'isse' : null,
        perfPass: (!intrans && sp) ? sp + 'us esse' : null,
        futAct: futSp ? futSp + 'ūrus esse' : null
      },
      part: {
        presAct: partPres,
        perfPass: (!intrans && sp) ? sp + 'us, -a, -um' : null,
        futAct: futSp ? futSp + 'ūrus, -a, -um' : null,
        gerundive: !intrans ? gerStem + 'us, -a, -um' : null
      }
    };

    if (!intrans) {
      if (isBareFacio) {
        // Classical passive of bare faciō uses fīō in the present system!
        res.indPass = {
          pres: IRREGULAR_VERBS.fio.indAct.pres,
          impf: IRREGULAR_VERBS.fio.indAct.impf,
          fut:  IRREGULAR_VERBS.fio.indAct.fut,
          perf: perfP, plup: plupP, futp: futpP
        };
        res.subjPass = {
          pres: IRREGULAR_VERBS.fio.subjAct.pres,
          impf: IRREGULAR_VERBS.fio.subjAct.impf,
          perf: subjPerfP, plup: subjPlupP
        };
      } else {
        res.indPass = { pres: presP, impf: impfP, fut: futP, perf: perfP, plup: plupP, futp: futpP };
        res.subjPass = { pres: subjPresP, impf: subjImpfP, perf: subjPerfP, plup: subjPlupP };
      }
    } else if (entry.impPass) {
      // Strictly intransitive verbs used passively ONLY impersonally in 3s neuter (pugnātur, mihi persuādētur, ventum est)
      const neut3s = (aux) => sp ? ['—', '—', sp + 'um ' + aux, '—', '—', '—'] : null;
      res.isImpersonalPassive = true;
      res.indPass = {
        pres: only3s(presP), impf: only3s(impfP), fut: only3s(futP),
        perf: neut3s('est'), plup: neut3s('erat'), futp: neut3s('erit')
      };
      res.subjPass = {
        pres: only3s(subjPresP), impf: only3s(subjImpfP),
        perf: neut3s('sit'), plup: neut3s('esset')
      };
    }
    return res;
  }

  /* ========================================================================
     5. EXACT REVERSE INFLECTION INDEX BUILDER (O(1) Morphological Analysis)
     ======================================================================== */
  const CASE_NAMES_ZH = ['主格', '属格', '与格', '宾格', '夺格', '呼格'];
  const PERS_ZH = ['1s', '2s', '3s', '1p', '2p', '3p'];
  const TENSE_ZH = {
    pres: '现在时', impf: '未完成时', fut: '将来时',
    perf: '完成时', plup: '过去完成时', futp: '将来完成时'
  };

  function addToIndex(index, rawForm, entryId, tag) {
    if (!rawForm || rawForm === '—') return;
    // Clean parenthesized or slash variants
    const variants = rawForm.replace(/[()]/g, '').split(/\s*\/\s*/);
    for (const v of variants) {
      const clean = v.trim();
      if (!clean || clean.includes(' ')) continue; // multi-word compounds indexed by participle separately
      const k = normalizeQuery(clean);
      if (!k) continue;
      let list = index.get(k);
      if (!list) {
        list = [];
        index.set(k, list);
      }
      // Avoid exact duplicate (entryId + tag)
      if (!list.some((item) => item.entryId === entryId && item.tag === tag)) {
        list.push({ entryId, tag, form: clean });
      }
    }
  }

  function indexAdjStem(index, stem, type, entryId, prefixLabel) {
    const fake = { pos: 'adj.', lemma: stem, stem, adjType: type, noComp: true };
    const dec = declineAdjective(fake);
    if (!dec) return;
    const gMap = { m: '阳', f: '阴', n: '中' };
    for (const num of ['sg', 'pl']) {
      const numZh = num === 'sg' ? '单' : '复';
      for (const g of ['m', 'f', 'n']) {
        dec[num][g].forEach((cell, ci) => {
          addToIndex(index, cell.text, entryId, `${prefixLabel}${gMap[g]}${numZh}${CASE_NAMES_ZH[ci]}`);
        });
      }
    }
    if (type === '12') {
      addToIndex(index, stem + 'e', entryId, `${prefixLabel}阳单呼格`);
    }
  }

  function buildMorphIndex(dictionary) {
    const index = new Map();

    for (const entry of dictionary) {
      const id = entry.id;
      addToIndex(index, entry.lemma, id, '词典原形');

      // Explicit extra/irregular forms declared on entry: { form: 'label' }
      if (entry.forms) {
        for (const [f, lbl] of Object.entries(entry.forms)) {
          addToIndex(index, f, id, lbl);
        }
      }

      if (entry.pos === 'n.') {
        const dec = declineNoun(entry);
        if (dec) {
          dec.sg.forEach((cell, ci) => {
            if (ci === 5 && cell.text === dec.sg[0].text) return; // skip redundant voc
            addToIndex(index, cell.text, id, `单数${CASE_NAMES_ZH[ci]}`);
          });
          dec.pl.forEach((cell, ci) => {
            if (ci === 5 && cell.text === dec.pl[0].text) return;
            addToIndex(index, cell.text, id, `复数${CASE_NAMES_ZH[ci]}`);
          });
          if (dec.extra) {
            dec.extra.forEach((ex) => addToIndex(index, ex.form, id, ex.label));
          }
          // Classical 3rd declension i-stem Acc Pl alternate -īs
          if (entry.decl === '3i' && entry.stem) {
            addToIndex(index, entry.stem + 'īs', id, '复数宾格 (古典 i-干变体)');
          }
        }
      } else if (entry.pos === 'adj.') {
        const dec = declineAdjective(entry);
        if (dec) {
          const gMap = { m: '阳', f: '阴', n: '中' };
          for (const num of ['sg', 'pl']) {
            const numZh = num === 'sg' ? '单' : '复';
            for (const g of ['m', 'f', 'n']) {
              dec[num][g].forEach((cell, ci) => {
                addToIndex(index, cell.text, id, `${gMap[g]}${numZh}${CASE_NAMES_ZH[ci]}`);
              });
            }
          }
          // Also index vocative -e for 1/2 decl masc (meus -> mī!)
          if (entry.adjType === '12' && entry.stem && !entry.plOnly) {
            const vocM = stripMacrons(entry.lemma).toLowerCase() === 'meus' ? 'mī' : entry.stem + 'e';
            addToIndex(index, vocM, id, '阳单呼格');
          }
          // Comparative & superlative & adverb
          if (dec.comp) {
            const compNom = dec.comp.split(',')[0].trim();
            if (compNom.endsWith('ior')) {
              indexAdjStem(index, compNom.slice(0, -2) + 'ōr', '3comp', id, '比较级 ');
              addToIndex(index, compNom.slice(0, -2) + 'us', id, '比较级副词');
            }
          }
          if (dec.sup) {
            const supNom = dec.sup.split(',')[0].trim();
            if (supNom.endsWith('us')) {
              indexAdjStem(index, supNom.slice(0, -2), '12', id, '最高级 ');
              addToIndex(index, supNom.slice(0, -2) + 'ē', id, '最高级副词');
            }
          }
          if (dec.adv) {
            addToIndex(index, dec.adv, id, '派生副词');
          }
        }
      } else if (entry.pos === 'v.') {
        const conj = conjugateVerb(entry);
        if (conj) {
          const groups = [
            ['indAct', conj.isDeponent ? '陈述异态' : '陈述主动'],
            ['indPass', '陈述被动'],
            ['subjAct', conj.isDeponent ? '虚拟异态' : '虚拟主动'],
            ['subjPass', '虚拟被动']
          ];
          for (const [gk, gLabel] of groups) {
            if (!conj[gk]) continue;
            for (const [tense, arr] of Object.entries(conj[gk])) {
              if (!arr) continue;
              arr.forEach((form, pi) => {
                addToIndex(index, form, id, `${TENSE_ZH[tense]}${gLabel} ${PERS_ZH[pi]}`);
                // Alternate passive/deponent 2s -re (classical standard; NEVER on active -ris!)
                if (pi === 1 && form.endsWith('ris') && (gk === 'indPass' || gk === 'subjPass' || conj.isDeponent)) {
                  addToIndex(index, form.slice(0, -3) + 're', id, `${TENSE_ZH[tense]}${gLabel} 2s (-re 变体)`);
                }
                // Alternate perf 3p -ēre (poetic/Livy/Vergil)
                if (gk === 'indAct' && tense === 'perf' && pi === 5 && form.endsWith('ērunt')) {
                  addToIndex(index, form.slice(0, -5) + 'ēre', id, '完成时陈述主动 3p (诗歌变体)');
                }
              });
            }
          }
          if (conj.imp) {
            if (conj.imp.sg) addToIndex(index, conj.imp.sg, id, '命令式 2s');
            if (conj.imp.pl) addToIndex(index, conj.imp.pl, id, '命令式 2p');
          }
          if (conj.inf) {
            if (conj.inf.presAct) addToIndex(index, conj.inf.presAct, id, '现在主动不定式');
            if (conj.inf.presPass) addToIndex(index, conj.inf.presPass, id, '现在被动不定式');
            if (conj.inf.perfAct) addToIndex(index, conj.inf.perfAct, id, '完成主动不定式');
          }
          // Index participles & gerundives!
          const vKey = normalizeQuery(entry.lemma);
          const futPartStem = entry.futPartStem || IRREG_FUT_PART[vKey] || entry.supStem;
          if (entry.supStem) {
            indexAdjStem(index, entry.supStem, '12', id, (conj.isDeponent || conj.isSemiDeponent) ? '完成分词(主动义) ' : '完成被动分词 ');
            addToIndex(index, entry.supStem + 'um', id, '目的动名词 (宾格)');
            addToIndex(index, entry.supStem + 'ū', id, '目的动名词 (夺格)');
          }
          if (futPartStem) {
            indexAdjStem(index, futPartStem + 'ūr', '12', id, '将来主动分词 ');
          }
          // Index irregular verb participles (do, eo, fero, orior & compounds)
          if (!entry.conj && conj.part) {
            const pPref = entry.irrPrefix || '';
            const sPref = entry.irrSupPrefix !== undefined ? entry.irrSupPrefix : pPref;
            if (vKey === 'eo' || entry.irrBase === 'eo') {
              addToIndex(index, pPref + 'iēns', id, '现在主动分词 单数主格');
              indexAdjStem(index, pPref + 'eunt', '3-1', id, '现在分词 ');
              addToIndex(index, pPref + 'eunte', id, '现在分词 单数夺格');
              indexAdjStem(index, sPref + 'itūr', '12', id, '将来主动分词 ');
              indexAdjStem(index, pPref + 'eund', '12', id, '动形词/动名词 ');
            } else if (vKey === 'do' || entry.irrBase === 'do') {
              addToIndex(index, pPref + 'dāns', id, '现在主动分词 单数主格');
              indexAdjStem(index, pPref + 'dant', '3-1', id, '现在分词 ');
              addToIndex(index, pPref + 'dante', id, '现在分词 单数夺格');
              indexAdjStem(index, sPref + 'dat', '12', id, '完成被动分词 ');
              indexAdjStem(index, sPref + 'datūr', '12', id, '将来主动分词 ');
              indexAdjStem(index, pPref + 'dand', '12', id, '动形词/动名词 ');
            } else if (vKey === 'fero' || entry.irrBase === 'fero') {
              addToIndex(index, pPref + 'ferēns', id, '现在主动分词 单数主格');
              indexAdjStem(index, pPref + 'ferent', '3-1', id, '现在分词 ');
              addToIndex(index, pPref + 'ferente', id, '现在分词 单数夺格');
              indexAdjStem(index, sPref + 'lāt', '12', id, '完成被动分词 ');
              indexAdjStem(index, sPref + 'lātūr', '12', id, '将来主动分词 ');
              indexAdjStem(index, pPref + 'ferend', '12', id, '动形词/动名词 ');
            } else if (vKey === 'orior') {
              addToIndex(index, 'oriēns', id, '现在主动分词 单数主格');
              indexAdjStem(index, 'orient', '3-1', id, '现在分词 ');
              addToIndex(index, 'oriente', id, '现在分词 单数夺格');
              indexAdjStem(index, 'ort', '12', id, '完成分词(主动义) ');
              indexAdjStem(index, 'oritūr', '12', id, '将来主动分词 ');
              indexAdjStem(index, 'oriund', '12', id, '动形词/派生形容词 ');
            }
          }
          if (entry.presStem && entry.conj) {
            const bc = entry.conj.replace(/d$/, '');
            const pStem = entry.presStem;
            const partStem = (bc === '1') ? pStem + 'ant' : (bc === '2' || bc === '3') ? pStem + 'ent' : pStem + 'ient';
            const partNom = (bc === '1') ? pStem + 'āns' : (bc === '2' || bc === '3') ? pStem + 'ēns' : pStem + 'iēns';
            addToIndex(index, partNom, id, '现在主动分词 单数主格');
            const partFake = { pos: 'adj.', lemma: partNom, stem: partStem, adjType: '3-1', noComp: true };
            const pDec = declineAdjective(partFake);
            if (pDec) {
              for (const num of ['sg', 'pl']) {
                const nZh = num === 'sg' ? '单' : '复';
                pDec[num].m.forEach((cell, ci) => addToIndex(index, cell.text, id, `现在分词 ${nZh}${CASE_NAMES_ZH[ci]}`));
                pDec[num].n.forEach((cell, ci) => addToIndex(index, cell.text, id, `现在分词 中${nZh}${CASE_NAMES_ZH[ci]}`));
              }
              addToIndex(index, partStem + 'e', id, '现在分词 单数夺格 (独立夺格)');
            }
            // Gerundive & Gerund
            const gStem = (bc === '1') ? pStem + 'and' : (bc === '2' || bc === '3') ? pStem + 'end' : pStem + 'iend';
            indexAdjStem(index, gStem, '12', id, '动形词/动名词 ');
          }
        }
      }
    }

    return index;
  }

  /* ========================================================================
     6. WORD ANALYZER (Handles Enclitics -que/-ne/-ve + Exact + Heuristic)
     ======================================================================== */
  function analyzeWord(rawToken, morphIndex, dictMap) {
    const clean = (rawToken || '').replace(/[^A-Za-zāēīōūȳĀĒĪŌŪȲ]/g, '');
    if (!clean) return { raw: rawToken, clean: '', enclitic: null, matches: [] };
    const norm = normalizeQuery(clean);

    // 1. Direct hit in exact reverse inflection index
    let hits = morphIndex.get(norm);
    let enclitic = null;
    let medievalNote = null;

    // 1B. Medieval / Late Latin spelling fallback (only when direct match misses!)
    if (!hits || hits.length === 0) {
      const medCandidates = [];
      if (norm === 'michi') medCandidates.push(['mihi', '中世纪拼写 michi = mihi']);
      if (norm === 'nichil') medCandidates.push(['nihil', '中世纪拼写 nichil = nihil']);
      if (norm.includes('iic')) medCandidates.push([norm.replace(/iic/g, 'ic'), '武加大/后世拼写 -jic- = 古典 -ic-']);
      if (norm.includes('oe')) medCandidates.push([norm.replace(/oe/g, 'ae'), '历史拼写变体 oe ↔ ae']);
      if (norm.includes('ch')) medCandidates.push([norm.replace(/ch/g, 'c'), '中世纪拼写变体 ch ↔ c']);
      if (norm.includes('ci') && /[aeiou]/.test(norm[norm.indexOf('ci') + 2] || '')) {
        medCandidates.push([norm.replace(/ci([aeiou])/g, 'ti$1'), '中世纪拼写变体 ci ↔ ti']);
      }
      // Try ae <-> e medieval monophthongization for missed words
      if (norm.includes('e') && !norm.includes('ae')) {
        for (let idx = 0; idx < norm.length; idx++) {
          if (norm[idx] === 'e') {
            medCandidates.push([norm.slice(0, idx) + 'ae' + norm.slice(idx + 1), '中世纪单化拼写 e = ae']);
          }
        }
      }
      for (const [cand, note] of medCandidates) {
        if (morphIndex.has(cand)) {
          hits = morphIndex.get(cand);
          medievalNote = note;
          break;
        }
      }
    }

    // 2. If not direct hit, check enclitics -que, -ve, -ne
    if (!hits || hits.length === 0) {
      if (norm.length > 4 && norm.endsWith('que') && !LEXICAL_QUE.has(norm)) {
        const base = norm.slice(0, -3);
        if (morphIndex.has(base)) {
          hits = morphIndex.get(base);
          enclitic = { suffix: '-que', meaning: '附着连词“并且、与”（相当于词前加 et）' };
        }
      } else if (norm.length > 3 && norm.endsWith('ve') && !LEXICAL_VE.has(norm)) {
        const base = norm.slice(0, -2);
        if (morphIndex.has(base)) {
          hits = morphIndex.get(base);
          enclitic = { suffix: '-ve', meaning: '附着连词“或者”（相当于 vel）' };
        }
      } else if (norm.length > 3 && norm.endsWith('ne') && !LEXICAL_NE.has(norm)) {
        const base = norm.slice(0, -2);
        if (morphIndex.has(base)) {
          hits = morphIndex.get(base);
          enclitic = { suffix: '-ne', meaning: '疑问附着助词（引导一般疑问句）' };
        }
      }
    }

    // Group hits by entryId; if caller passed macrons, prioritize exact macron-matching forms!
    const inputHasMacrons = /[āēīōūȳĀĒĪŌŪȲ]/.test(clean);
    const cleanLowerBase = enclitic ? clean.toLowerCase().slice(0, -enclitic.suffix.length + 1) : clean.toLowerCase();
    let effectiveHits = hits || [];
    if (inputHasMacrons && effectiveHits.length > 1) {
      const exactMacronHits = effectiveHits.filter((h) => h.form && h.form.toLowerCase() === cleanLowerBase);
      if (exactMacronHits.length > 0) effectiveHits = exactMacronHits;
    }

    const grouped = new Map();
    if (effectiveHits.length > 0) {
      for (const h of effectiveHits) {
        const entry = dictMap.get(h.entryId);
        if (!entry) continue;
        if (!grouped.has(h.entryId)) {
          grouped.set(h.entryId, { entry, tags: [] });
        }
        const g = grouped.get(h.entryId);
        if (!g.tags.includes(h.tag)) g.tags.push(h.tag);
      }
    }

    return {
      raw: rawToken,
      clean,
      ipa: wordToClassicalIPA(clean),
      ipaEccl: wordToEcclesiasticalIPA(clean),
      enclitic,
      medievalNote,
      hadJ: hasNonClassicalJ(rawToken),
      matches: Array.from(grouped.values())
    };
  }

  /* ========================================================================
     7. ENDING LOOKUP TABLE (For Grammar Inflection Lab "词尾反查器")
     ======================================================================== */
  const ENDING_GUIDE = [
    { end: '-a', matches: ['I 变格 单数主格/呼格（短 -a）', 'II/III/IV 中性复数主/宾格'] },
    { end: '-ā', matches: ['I 变格 单数夺格（长 -ā！）', 'I 变位 主动命令式单数（amā!）'] },
    { end: '-ae', matches: ['I 变格 单数属格 / 单数与格 / 复数主格'] },
    { end: '-am', matches: ['I 变格 单数宾格', 'III 变位 将来陈述 1s / 现在虚拟 1s（regam）'] },
    { end: '-ārum', matches: ['I 变格 复数属格'] },
    { end: '-ābus', matches: ['I 变格 少数阴性词不规则复数与/夺格（fīliābus, deābus，以别于阳性 -īs）'] },
    { end: '-ās', matches: ['I 变格 复数宾格', 'I 变位 陈述现在主动 2s（amās）', 'III 变位 虚拟现在主动 2s（regās）'] },
    { end: '-ī', matches: ['II 变格 单数属格 / 复数主格', 'III 变格 单数与格（及 i-干/形容词 单数夺格）', '所有动词 完成陈述主动 1s（amāvī, vēnī）', 'III 变位 现在被动不定式（regī）'] },
    { end: '-īs', matches: ['I/II 变格 复数与格 / 复数夺格', 'IV 变位 陈述现在主动 2s（audīs）'] },
    { end: '-ō', matches: ['II 变格 单数与格 / 单数夺格', '所有变位 陈述现在主动 1s（amō, regō）'] },
    { end: '-ōrum', matches: ['II 变格 复数属格'] },
    { end: '-ōs', matches: ['II 变格 阳性复数宾格'] },
    { end: '-um', matches: ['II 变格 单数宾格（阳）/ 单数主宾格（中）', 'III 变格 辅音干复数属格', '目的动名词宾格（amātum）'] },
    { end: '-us', matches: ['II 变格 单数主格', 'IV 变格 单数主格（短 -us）', 'III 变格 部分中性名词（corpus, tempus）'] },
    { end: '-ūs', matches: ['IV 变格 单数属格 / 复数主格 / 复数宾格（长 -ūs！）'] },
    { end: '-is', matches: ['III 变格 单数属格（及部分主格）', 'III 变位 陈述现在主动 2s（regis）'] },
    { end: '-em', matches: ['III/V 变格 单数宾格', 'I 变位 现在虚拟主动 1s（amem）'] },
    { end: '-e', matches: ['III 变格 单数夺格（辅音干）', 'II 变格 单数呼格（domine）', 'III 变位 命令式单数（rege）'] },
    { end: '-ēs', matches: ['III/V 变格 复数主格 / 复数宾格（V 变格亦作单数主格）', 'II 变位 现在 2s / III 变位 将来 2s'] },
    { end: '-ium', matches: ['III 变格 i-干及形容词 复数属格'] },
    { end: '-ibus', matches: ['III/IV 变格 复数与格 / 复数夺格'] },
    { end: '-ubus', matches: ['IV 变格 少数词不规则复数与/夺格（arcubus, lacubus, portubus, tribubus）'] },
    { end: '-ēbus', matches: ['V 变格 复数与格 / 复数夺格'] },
    { end: '-bam/-bās/-bat', matches: ['I–IV 变位 未完成时陈述主动（持续/习惯过去）'] },
    { end: '-bō/-bis/-bit', matches: ['I/II 变位 将来时陈述主动'] },
    { end: '-ērunt / -ēre', matches: ['所有动词 完成时陈述主动 3p（-ēre 为诗歌/史家体）'] },
    { end: '-eram/-erās/-erat', matches: ['所有动词 过去完成时陈述主动'] },
    { end: '-erim/-erīs/-erit', matches: ['所有动词 完成时虚拟主动（与将来完成仅 1s -erō 不同）'] },
    { end: '-issem/-issēs/-isset', matches: ['所有动词 过去完成时虚拟主动'] },
    { end: '-isse', matches: ['所有动词 完成时主动不定式'] },
    { end: '-ns / -ntis', matches: ['现在主动分词（amāns, regēns）'] },
    { end: '-ndus / -nda / -ndum', matches: ['动形词（将来被动分词：应当被……的）'] },
    { end: '-tūrus / -sūrus', matches: ['将来主动分词（将要……的）'] }
  ];

  /* ========================================================================
     8. IRREGULARITY CLASSIFIER & CELL-LEVEL HIGHLIGHT ENGINE
     ======================================================================== */
  const IRREG_NOUN_DETAILS = {
    'vis': {
      badge: '不规则名词', shortBadge: '不规则', tier: 'irregular',
      summary: '高度不规则：单数属/与格极罕用，单数宾/夺作 vim / vī；复数换词干为 vīr-（vīrēs, vīrium, vīribus）。',
      sg: { 1: '单数属格古典极罕用', 2: '单数与格古典极罕用', 3: '纯 i-干宾格 -im', 4: '纯 i-干夺格 -ī' },
      pl: { 0: '复数换词干 vīr-', 1: 'i-干复属 -ium', 2: '复数换词干 vīr-', 3: '复数换词干 vīr-', 4: '复数换词干 vīr-', 5: '复数换词干 vīr-' }
    },
    'domus': {
      badge: '不规则名词', shortBadge: '不规则', tier: 'irregular',
      summary: '第二/第四变格混合：单夺常作 domō（II），复宾常作 domōs（II），方位格作 domī（在家）。',
      sg: { 4: '借用第二变格单夺 -ō（偶作 domū）' },
      pl: { 1: '第四变格 domuum / 第二变格 domōrum', 3: '常借用第二变格复宾 domōs（偶作 domūs）' }
    },
    'deus': {
      badge: '不规则名词', shortBadge: '不规则', tier: 'irregular',
      summary: '单数呼格作 deus（不作 dee）；复数主格与复数与/夺格古典多缩合为 dī / dīs（亦作 diī, deī / diīs, deīs）。',
      sg: { 5: '不规则呼格 deus（非 dee）' },
      pl: { 0: '古典缩合复主 dī（亦作 diī / deī）', 2: '古典缩合复与 dīs（亦作 diīs / deīs）', 4: '古典缩合复夺 dīs（亦作 diīs / deīs）', 5: '缩合复呼 dī' }
    },
    'caelum': {
      badge: '异类复数', shortBadge: '不规则', tier: 'irregular',
      summary: '异类名词（Heterogeneous）：单数为中性 caelum，复数转为阳性 caelī, caelōrum, caelōs（不作 caela）。',
      sg: {},
      pl: { 0: '复数转为阳性 caelī（非 caela！）', 3: '复数转为阳性 caelōs（非 caela！）', 5: '阳性复呼 caelī' }
    },
    'locus': {
      badge: '异类复数', shortBadge: '不规则', tier: 'irregular',
      summary: '复数分义：loca（中性复数）表“地域、处所”；locī（阳性复数）表“书卷中的段落、论题”。',
      sg: {},
      pl: { 0: 'loca（中性·处所）vs. locī（阳性·段落）', 3: 'loca（中性）vs. locōs（阳性）', 5: 'loca / locī' }
    },
    'iocus': {
      badge: '异类复数', shortBadge: '不规则', tier: 'irregular',
      summary: '复数兼有阳性 iocī / iocōs 与中性 ioca 两套形态。',
      sg: {},
      pl: { 0: '兼有阳性 iocī 与中性 ioca', 3: '兼有阳性 iocōs 与中性 ioca' }
    },
    'pelagus': {
      badge: '不规则中性 -us', shortBadge: '不规则', tier: 'irregular',
      summary: '罕见以 -us 结尾的第二变格中性词（单主/宾皆作 pelagus，非 pelagum）；复数取希腊式 pelagē。',
      sg: { 0: '罕见第二变格中性 -us', 3: '中性宾格同主格 pelagus（非 pelagum）', 5: 'pelagus' },
      pl: { 0: '希腊式中性复数 pelagē', 3: '希腊式中性复数 pelagē', 5: '希腊式复数 pelagē' }
    },
    'vulgus': {
      badge: '不规则中性 -us', shortBadge: '不规则', tier: 'irregular',
      summary: '罕见以 -us 结尾的第二变格中性词（单主/宾作 vulgus，非 vulgum），仅用单数。',
      sg: { 0: '罕见第二变格中性 -us', 3: '中性宾格同主格 vulgus（偶作阳性 vulgum）', 5: 'vulgus' },
      pl: {}
    },
    'chaos': {
      badge: '希腊缺陷名词', shortBadge: '不规则', tier: 'irregular',
      summary: '希腊借词缺陷中性名词：古典主要使用主/宾格 Chaos 与夺格 Chaō，无复数。',
      sg: { 0: '希腊中性 -os', 1: '属格罕用', 3: '同主格 Chaos', 4: '夺格 Chaō' },
      pl: {}
    },
    'cor': {
      badge: '缺陷复属', shortBadge: '特殊', tier: 'special',
      summary: '第三变格中性名词，古典时期无复数属格（晚期偶作 cordium）。',
      sg: {},
      pl: { 1: '古典无复数属格（晚期偶作 cordium）' }
    },
    'respublica': {
      badge: '双词复合变格', shortBadge: '不规则', tier: 'irregular',
      summary: '由第五变格 rēs 与第一变格形容词 pūblica 复合而成，变格时前后两部分必须同步变化。',
      sg: { 0: 'rēs + pūblica', 1: 'reī + pūblicae 同步变格', 2: 'reī + pūblicae 同步变格', 3: 'rem + pūblicam 同步变格', 4: 'rē + pūblicā 同步变格', 5: 'rēs + pūblica' },
      pl: { 0: '同步复数变格', 1: 'rērum + pūblicārum', 2: 'rēbus + pūblicīs', 3: 'rēs + pūblicās', 4: 'rēbus + pūblicīs', 5: '同步复数变格' }
    },
    'requies': {
      badge: '三/五混合变格', shortBadge: '不规则', tier: 'irregular',
      summary: '第三与第五变格混合：属格多用第三变格 requiētis，宾格与夺格常用第五变格 requiem / requiē。',
      sg: { 1: '多用第三变格 requiētis（偶作 requiēī）', 2: '第三变格 requiētī', 3: '第五变格 requiem（亦作 requiētem）', 4: '第五变格 requiē（亦作 requiēte）' },
      pl: {}
    },
    'spes': {
      badge: '缺陷复数', shortBadge: '特殊', tier: 'special',
      summary: '第五变格名词，古典复数仅见主/宾格 spēs，无复数属/与/夺格（全第五变格仅 diēs、rēs 复数完整）。',
      sg: {},
      pl: { 1: '古典无复数属格', 2: '古典无复数与格', 4: '古典无复数夺格' }
    },
    'iuppiter': {
      badge: '不规则词干', shortBadge: '不规则', tier: 'irregular',
      summary: '主/呼格 Iuppiter（原由 *Diou-pater 合音而来），其余各格词干陡变为 Iov-（无 j！）。',
      sg: { 1: '不规则词干 Iov-', 2: '不规则词干 Iov-', 3: '不规则词干 Iov-', 4: '不规则词干 Iov-' },
      pl: {}
    },
    'nemo': {
      badge: '补足型不规则', shortBadge: '不规则', tier: 'irregular',
      summary: '单数属格与夺格古典散文借用代词性形容词 nūllus 的形式（nūllīus / nūllō），无复数。',
      sg: { 1: '古典借用 nūllīus（不用 nēminis）', 4: '古典借用 nūllō（不用 nēmine）' },
      pl: {}
    },
    'nihil': {
      badge: '不变格 / 补足型', shortBadge: '不规则', tier: 'irregular',
      summary: '主/宾格为不变格 nihil（诗歌缩合 nīl），属/与/夺格古典以 nūlla rēs 补足。',
      sg: { 1: '以 nūllīus reī 补足', 2: '以 nūllī reī 补足', 4: '以 nūllā rē 补足' },
      pl: {}
    },
    'iter': {
      badge: '不规则词干', shortBadge: '不规则', tier: 'irregular',
      summary: '主/宾格为 iter，其余全部格词干扩增为不规则的 itiner-（itineris, itinera）。',
      sg: { 1: '不规则扩增词干 itiner-', 2: '不规则扩增词干 itiner-', 4: '不规则扩增词干 itiner-' },
      pl: { 0: '不规则词干 itiner-', 1: '不规则词干 itiner-', 2: '不规则词干 itiner-', 3: '不规则词干 itiner-', 4: '不规则词干 itiner-', 5: '不规则词干 itiner-' }
    },
    'senex': {
      badge: '不规则词干', shortBadge: '不规则', tier: 'irregular',
      summary: '主格作 senex，斜格词干缩短为 sen-（非 i-干，复数属格作 senum）。',
      sg: { 1: '不规则词干 sen-', 2: '不规则词干 sen-', 3: '不规则词干 sen-', 4: '不规则词干 sen-' },
      pl: { 1: '非 i-干复属 senum（非 senium）' }
    },
    'bos': {
      badge: '不规则名词', shortBadge: '不规则', tier: 'irregular',
      summary: '经典不规则第三变格：单主 bōs、斜格词干 bov-，复数属格作 boum，复数与/夺格作 būbus / bōbus（非 *bovibus）。',
      sg: { 0: '不规则长音主格 bōs', 1: '斜格词干 bov-' },
      pl: { 1: '不规则复属 boum（非 bovum）', 2: '不规则复与 būbus / bōbus', 4: '不规则复夺 būbus / bōbus' }
    },
    'os_bone': {
      badge: '特殊中性词 / 辨长音', shortBadge: '特殊格', tier: 'special',
      summary: '短 o 的 os, ossis（骨头），复数主宾作 ossa（非 *ossia）而复数属格作 ossium！切勿与长 ō 的 ōs, ōris（口、面容）混淆。',
      sg: { 0: '短 o（区别于 ōs, ōris 口！）' },
      pl: { 0: '中性复主 ossa（非 ossia）', 1: 'i-干复属 ossium', 3: '中性复宾 ossa' }
    },
    'iesus': {
      badge: '礼仪特殊变格', shortBadge: '特殊格', tier: 'special',
      summary: '源于希腊语 Ἰησοῦς 的圣经/礼仪特殊变格：单数主格 Iēsūs、单数宾格 Iēsum，其余四格（属/与/夺/呼）一律作 Iēsū。',
      sg: { 0: '礼仪主格 Iēsūs', 1: '四格同形 Iēsū', 2: '四格同形 Iēsū', 3: '宾格 Iēsum', 4: '四格同形 Iēsū', 5: '呼格 Iēsū' },
      pl: {}
    }
  };

  const ALL_6 = { 0: true, 1: true, 2: true, 3: true, 4: true, 5: true };

  function getIrregularInfo(entry) {
    if (!entry) return null;
    const key = normalizeQuery(entry.lemma);
    const plain = stripMacrons(entry.lemma).toLowerCase();

    // ---- NOUNS ----
    if (entry.pos === 'n.') {
      const nd = IRREG_NOUN_DETAILS[entry.id] || IRREG_NOUN_DETAILS[key];
      if (nd) {
        return {
          isIrregular: true, tier: nd.tier, badge: nd.badge, shortBadge: nd.shortBadge,
          summary: nd.summary,
          nounCells: { sg: nd.sg || {}, pl: nd.pl || {} }
        };
      }
      if (entry.decl === '1' && (entry.datAblPlAbus || FIRST_DECL_ABUS.has(key))) {
        const form = entry.stem + 'ābus';
        return {
          isIrregular: true, tier: 'irregular', badge: '不规则 · -ābus', shortBadge: '不规则',
          summary: `复数与格与复数夺格不作常规 -īs，而作 ${form}，用以区别第二变格对应阳性词（如 fīliīs / dīs）。`,
          nounCells: { sg: {}, pl: { 2: `第一变格 -ābus 例外（非 ${entry.stem}īs！）`, 4: `第一变格 -ābus 例外（非 ${entry.stem}īs！）` } }
        };
      }
      if ((entry.decl === '4' || entry.decl === '4n') && (entry.datAblPlUbus || FOURTH_DECL_UBUS.has(key))) {
        return {
          isIrregular: true, tier: 'irregular', badge: '不规则 · -ubus', shortBadge: '不规则',
          summary: `第四变格少数词复数与/夺格作 -ubus（而非 -ibus）。`,
          nounCells: { sg: {}, pl: { 2: '第四变格 -ubus 例外', 4: '第四变格 -ubus 例外' } }
        };
      }
      if (entry.decl === '1' && !entry.plOnly && (plain.endsWith('as') || plain.endsWith('es') || plain.endsWith('e'))) {
        return {
          isIrregular: true, tier: 'special', badge: '希腊第一变格', shortBadge: '希腊格',
          summary: `希腊语借词第一变格（主格 -${entry.lemma.slice(-2)}），单数主/属/宾/呼格保留古希腊式词尾。`,
          nounCells: { sg: { 0: '希腊第一变格词尾', 1: '希腊式属格', 3: '希腊式宾格 (-ān/-ēn)', 4: '希腊式夺格', 5: '希腊式呼格' }, pl: {} }
        };
      }
      if (entry.decl === '2' && (key === 'filius' || key === 'genius')) {
        return {
          isIrregular: true, tier: 'special', badge: '特殊呼格 -ī', shortBadge: '特殊格',
          summary: `单数呼格缩合为 ${entry.stem.slice(0, -1)}ī（不作 -ie），且重音保持原音节不变。`,
          nounCells: { sg: { 5: '缩合单数呼格 -ī（非 -ie！）' }, pl: {} }
        };
      }
      if (entry.decl === '2' && !entry.plOnly && plain.endsWith('os')) {
        return {
          isIrregular: true, tier: 'special', badge: '希腊第二变格', shortBadge: '希腊格',
          summary: '希腊第二变格阴性岛名（主格 -os，宾格常作 -on）。',
          nounCells: { sg: { 0: '希腊主格 -os', 3: '希腊式宾格 -on' }, pl: {} }
        };
      }
      if (entry.pureIStem) {
        return {
          isIrregular: true, tier: 'special', badge: '纯 i-干特殊', shortBadge: '特殊格',
          summary: `第三变格纯 i-干名词：单数宾格可作 ${entry.stem}im，单数夺格可作 ${entry.stem}ī。`,
          nounCells: { sg: { 3: '纯 i-干宾格 -im', 4: '纯 i-干夺格 -ī' }, pl: {} }
        };
      }
      if (entry.greekAccA) {
        return {
          isIrregular: true, tier: 'special', badge: '希腊宾格 -a', shortBadge: '希腊格',
          summary: `希腊借词第三变格，单数宾格古典常用希腊式 ${entry.stem}a。`,
          nounCells: { sg: { 3: '希腊式单数宾格 -a' }, pl: {} }
        };
      }
      if (entry.decl === '5' && entry.noObliquePl) {
        return {
          isIrregular: true, tier: 'special', badge: '第五变格缺陷复数', shortBadge: '缺陷复',
          summary: '第五变格除 diēs、rēs 外，古典时期其余词均无复数属/与/夺格。',
          nounCells: { sg: {}, pl: { 1: '古典无复属格', 2: '古典无复与格', 4: '古典无复夺格' } }
        };
      }
      if (entry.genPlUm) {
        return {
          isIrregular: true, tier: 'special', badge: '特殊复属 -um', shortBadge: '特殊格',
          summary: `第三类三尾形容词，单夺作 -ī、中复作 -ia，但复数属格古典例外作 ${entry.stem}um（而非 -ium）。`,
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: { 1: `例外复属 ${entry.stem}um` }, f: { 1: `例外复属 ${entry.stem}um` }, n: { 1: `例外复属 ${entry.stem}um` } } }
        };
      }
      if (entry.plOnly) {
        return {
          isIrregular: true, tier: 'special', badge: '仅用复数 (Pl. tantum)', shortBadge: '仅复数',
          summary: '复数专有名词（Plūrālia tantum）：古典拉丁语中仅有复数形式，无单数。',
          nounCells: { sg: {}, pl: {} }
        };
      }
      if (entry.decl === '3' && ['pater', 'mater', 'frater', 'iuvenis', 'panis', 'sedes', 'volucris'].includes(key)) {
        return {
          isIrregular: true, tier: 'special', badge: '非 i-干例外', shortBadge: '特殊格',
          summary: `虽形似等音节，实为辅音干（非 i-干）：复数属格作 ${entry.stem}um（而非 -ium）。`,
          nounCells: { sg: {}, pl: { 1: `非 i-干例外：复属作 ${entry.stem}um` } }
        };
      }
      if (!entry.decl && entry.forms && Object.keys(entry.forms).length > 0 && /不变格|不规则|希腊/.test((entry.parts || '') + (entry.note || ''))) {
        return {
          isIrregular: true, tier: 'special', badge: '不规则 / 不变格', shortBadge: '特殊',
          summary: entry.note || '该名词为不变格或特殊外源变格形态。',
          nounCells: { sg: {}, pl: {} }
        };
      }
      return null;
    }

    // ---- ADJECTIVES ----
    if (entry.pos === 'adj.') {
      if (entry.adjType === '12pronom') {
        const isAlius = key === 'alius';
        return {
          isIrregular: true, tier: 'irregular', badge: '代词性变格 (ŪNUS NAUTA)', shortBadge: '不规则',
          summary: isAlius
            ? 'ŪNUS NAUTA 九词之一：中性主/宾格作 aliud（非 alium），单数属格常借用 alterīus（罕 alīus），单数与格作 aliī。'
            : 'ŪNUS NAUTA 九词之一：单数三性属格一律作 -īus，单数三性与格一律作 -ī。',
          adjCells: {
            sg: {
              m: { 1: '代词性单属 -īus', 2: '代词性单与 -ī' },
              f: { 1: '代词性单属 -īus（非 -ae）', 2: '代词性单与 -ī（非 -ae）' },
              n: isAlius
                ? { 0: '不规则中性主格 aliud', 1: '借用 alterīus / alīus', 2: '代词性单与 aliī', 3: '不规则中性宾格 aliud' }
                : { 1: '代词性单属 -īus', 2: '代词性单与 -ī' }
            },
            pl: { m: {}, f: {}, n: {} }
          }
        };
      }
      if (key === 'meus') {
        return {
          isIrregular: true, tier: 'irregular', badge: '不规则呼格 mī', shortBadge: '不规则',
          summary: '阳性单数呼格不规则作 mī（如 mī Lūcilī, mī fīlī，绝不作 mee！）。',
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: {}, f: {}, n: {} } }
        };
      }
      if (entry.consStem) {
        return {
          isIrregular: true, tier: 'irregular', badge: '辅音干特殊形容词', shortBadge: '不规则',
          summary: `少数非 i-干第三类形容词：${entry.ablSgI ? '单数夺格作 -ī，但' : '单数夺格作 -e（非 -ī），'}复数属格作 -um（非 -ium）${entry.noNeutPl ? '，古典无中性复数' : '，中性复数作 -a（非 -ia）'}。`,
          adjCells: {
            sg: {
              m: entry.ablSgI ? {} : { 4: '辅音干单夺 -e（非 -ī）' },
              f: entry.ablSgI ? {} : { 4: '辅音干单夺 -e（非 -ī）' },
              n: entry.ablSgI ? {} : { 4: '辅音干单夺 -e（非 -ī）' }
            },
            pl: {
              m: { 1: '辅音干复属 -um（非 -ium）' },
              f: { 1: '辅音干复属 -um（非 -ium）' },
              n: entry.noNeutPl
                ? { 0: '古典无中性复数', 1: '辅音干复属 -um', 3: '古典无中性复数' }
                : { 0: '辅音干中复 -a（非 -ia）', 1: '辅音干复属 -um（非 -ium）', 3: '辅音干中复 -a（非 -ia）' }
            },
            comp: !!entry.comp, sup: !!entry.sup
          }
        };
      }
      if (entry.comp || entry.sup) {
        return {
          isIrregular: true, tier: 'irregular', badge: '不规则比较级', shortBadge: '不规则比',
          summary: `比较级 / 最高级不规则：${entry.comp ? '比较级 ' + entry.comp : ''}${entry.comp && entry.sup ? '；' : ''}${entry.sup ? '最高级 ' + entry.sup : ''}${entry.adv ? '；副词 ' + entry.adv : ''}。`,
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: {}, f: {}, n: {} }, comp: !!entry.comp, sup: !!entry.sup, adv: !!entry.adv }
        };
      }
      if (['facilis', 'difficilis', 'similis', 'dissimilis', 'humilis', 'gracilis'].includes(plain)) {
        return {
          isIrregular: true, tier: 'special', badge: '特殊最高级 -limus', shortBadge: '特殊比',
          summary: `六个 -limus 最高级形容词之一：最高级作 ${entry.stem}limus（非 -issimus）。`,
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: {}, f: {}, n: {} }, sup: true }
        };
      }
      const sPlain = stripMacrons(entry.stem || '').toLowerCase();
      if (entry.adjType === '12' && !entry.noComp && /[eiu]$/.test(sPlain) && !sPlain.endsWith('qu')) {
        return {
          isIrregular: true, tier: 'special', badge: '迂回比较级', shortBadge: '特殊比',
          summary: `词干以元音结尾（-eus / -ius / -uus），古典不加 -ior/-issimus，改用 magis ${entry.lemma} / maximē ${entry.lemma}。`,
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: {}, f: {}, n: {} }, comp: true, sup: true }
        };
      }
      if (entry.adjType === '12' && !entry.noComp && /(dic|fic|vol)$/.test(sPlain)) {
        return {
          isIrregular: true, tier: 'special', badge: '特殊比较 -entior', shortBadge: '特殊比',
          summary: `以 -dicus / -ficus / -volus 结尾，比较级与最高级作 ${entry.stem}entior / ${entry.stem}entissimus。`,
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: {}, f: {}, n: {} }, comp: true, sup: true }
        };
      }
      if (entry.genPlUm) {
        return {
          isIrregular: true, tier: 'special', badge: '特殊复属 -um', shortBadge: '特殊格',
          summary: `第三类三尾形容词，单夺作 -ī、中复作 -ia，但复数属格古典例外作 ${entry.stem}um（而非 -ium）。`,
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: { 1: `例外复属 ${entry.stem}um` }, f: { 1: `例外复属 ${entry.stem}um` }, n: { 1: `例外复属 ${entry.stem}um` } } }
        };
      }
      if (entry.plOnly) {
        return {
          isIrregular: true, tier: 'special', badge: '仅用复数', shortBadge: '仅复数',
          summary: '该形容词/数词古典仅用复数形式，无单数变格。',
          adjCells: { sg: { m: {}, f: {}, n: {} }, pl: { m: {}, f: {}, n: {} } }
        };
      }
      return null;
    }

    // ---- VERBS ----
    if (entry.pos === 'v.') {
      const irrKey = (!entry.conj && IRREGULAR_VERBS[key]) ? key : entry.irrBase;
      if (irrKey) {
        if (irrKey === 'odi' || irrKey === 'coepi' || irrKey === 'memini') {
          const defSumm = {
            'odi': '缺陷动词（Verbum dēfectīvum）：仅有完成系统形态，但完成时表“现在意义（我恨）”，过去完成时表过去意义。',
            'coepi': '缺陷动词：仅有完成系统形态（无现在/未完成/将来时），配被动不定式时自身亦作被动 coeptus sum。',
            'memini': '缺陷完成时动词：仅有完成系统形态却表“现在意义（我记得）”，另独有将来命令式 mementō / mementōte（切记！）。'
          };
          return {
            isIrregular: true, tier: 'irregular', badge: '缺陷动词 (仅完成系)', shortBadge: '缺陷',
            summary: defSumm[irrKey],
            verbCells: { indAct: { perf: ALL_6 }, infPerfAct: true, ...(irrKey === 'memini' ? { imp: '独特将来命令式 mementō / mementōte' } : {}) }
          };
        }
        if (irrKey === 'aio' || irrKey === 'inquam') {
          return {
            isIrregular: true, tier: 'irregular', badge: '缺陷引语动词', shortBadge: '缺陷',
            summary: irrKey === 'aio'
              ? '缺陷动词（Verbum dēfectīvum）：高频用于现在陈述 1s/2s/3s/3p（āiō, ais, ait, āiunt）与未完成时 āiēbam，无不定式。'
              : '著名缺陷引语动词（常插在直接引语内部）：高频用 inquam / inquis / inquit，无不定式与分词。',
            verbCells: { indAct: { pres: ALL_6 } }
          };
        }
        if (irrKey === 'edo') {
          return {
            isIrregular: true, tier: 'irregular', badge: '不规则 · 无主题元音形', shortBadge: '不规则',
            summary: '古典“吃”动词除规则第三变位外，兼有与系动词 sum 形似（但长 ē！）的缩合形：ēs, ēst, ēstis, ēsse, ēssem, ēstur。切勿与 ēdō（出版/发出）混淆！',
            verbCells: {
              indAct: { pres: { 1: '长 ē 缩合 ēs（区别于 es）', 2: '长 ē 缩合 ēst（区别于 est）', 4: '长 ē 缩合 ēstis' } },
              indPass: { pres: { 2: '缩合被动 ēstur' } },
              subjAct: { pres: ALL_6, impf: ALL_6 },
              imp: '长 ē 缩合命令式 ēs / ēste',
              infPresAct: '长 ē 缩合不定式 ēsse（区别于 esse！）'
            }
          };
        }
        if (irrKey === 'do') {
          return {
            isIrregular: true, tier: 'irregular', badge: '不规则 · 短 a 动词', shortBadge: '不规则',
            summary: '罕见短 a 第一变位不规则动词：dare, damus, datis, date, dabam, dabō, datus 皆为短 a，唯独 dās、dā 为长 ā！',
            verbCells: {
              indAct: { pres: { 1: '唯一长 ā（dās）', 3: '短 a（非 -āmus！）', 4: '短 a（非 -ātis！）' }, impf: ALL_6, fut: ALL_6 },
              subjAct: { impf: ALL_6 },
              imp: '单数 dā 长 ā，复数 date 短 a！',
              infPresAct: '短 a 不定式（非 -āre！）',
              partPerfPass: '短 a 分词（非 -ātus！）'
            }
          };
        }
        if (irrKey === 'fero') {
          const isComp = key !== 'fero';
          return {
            isIrregular: true, tier: 'irregular', badge: isComp ? '不规则复合动词 (ferō)' : '核心不规则动词', shortBadge: '不规则',
            summary: isComp
              ? `ferō 复合不规则动词：现在系 2s/3s/2p 及不定式脱落连接元音（-fers/-fert/-ferre），且三套词干（现在/完成/分词）发生词首同化。`
              : '七大核心不规则动词之一：现在陈述 2s/3s/2p（fers, fert, fertis）、命令式（fer, ferte）与不定式（ferre, ferrī）脱落连接元音，完成干与分词干异根补足（tulī, lātum）。',
            verbCells: {
              indAct: { pres: { 1: '无主题元音 -fers', 2: '无主题元音 -fert', 4: '无主题元音 -fertis' }, perf: ALL_6 },
              indPass: { pres: { 1: '无主题元音 -ferris', 2: '无主题元音 -fertur' } },
              subjAct: { impf: ALL_6 }, subjPass: { impf: ALL_6 },
              imp: '不规则短命令式 -fer / -ferte',
              infPresAct: '无连接元音不定式 -ferre',
              infPresPass: '不规则被动不定式 -ferrī',
              partPerfPass: '异根分词词干 -lātus'
            }
          };
        }
        if (irrKey === 'orior') {
          return {
            isIrregular: true, tier: 'deponent', badge: '混合不规则异态', shortBadge: '不规则',
            summary: '第三/第四变位混合异态动词：现在陈述按第三变位（oreris, oritur, oriuntur），不定式按第四变位（orīrī），将来主动分词不规则作 oritūrus。',
            verbCells: {
              indAct: { pres: { 1: '第三变位短 e (oreris)', 2: '第三变位短 i (oritur)', 3: '第三变位短 i (orimur)' } },
              subjAct: { impf: ALL_6 },
              infPresAct: '第四变位异态不定式 orīrī',
              partFutAct: '不规则将来主动分词 oritūrus（非 ortūrus）'
            }
          };
        }
        const verbSummaries = {
          'sum': '拉丁语最核心系动词与不规则动词：现在陈述（sum, es, est…）、现在虚拟（sim…）、将来命令式（estō）与完成干（fuī）均高度不规则。',
          'possum': 'potis + sum 缩合不规则动词：s 前同化为 pos-（possum, posse），元音前作 pot-（potes, poteram），完成干作 potu-。',
          'volo': '核心不规则动词：现在陈述 2s/3s/2p（vīs, vult, vultis）、不定式 velle 与现在虚拟 velim 高度不规则，无命令式。',
          'nolo': 'nōn + volō 缩合不规则动词：nōn vīs / nōn vult、不定式 nōlle、现在虚拟 nōlim，命令式 nōlī / nōlīte 用于否定祈使。',
          'malo': 'magis + volō 缩合不规则动词：māvīs, māvult, mālumus, mālle, mālim，无命令式。',
          'eo': '核心不规则动词：元音前词干作 e-（eō, eunt, eam, euntis），辅音前作 ī-（īs, īmus, ībam, ībō, īre），完成 2s/2p 缩合长音 īstī / īstis。',
          'fio': '充当裸词 faciō 的现在系统被动语态：词干 fī- 长音（仅 fit 及 -er- 前 fierem / fierī 缩短为短 i），完成系作 factus sum。'
        };
        return {
          isIrregular: true, tier: 'irregular', badge: key !== irrKey ? `不规则复合动词 (${irrKey})` : '核心不规则动词', shortBadge: '不规则',
          summary: verbSummaries[irrKey] || '核心不规则动词及其复合词。',
          verbCells: {
            indAct: { pres: ALL_6, ...(irrKey === 'eo' ? { impf: ALL_6, fut: ALL_6, perf: { 1: '长 ī 缩合 īstī', 4: '长 ī 缩合 īstis' } } : {}) },
            subjAct: { pres: ALL_6, impf: ALL_6 },
            imp: '不规则命令式',
            infPresAct: '不规则不定式',
            ...(irrKey === 'eo' ? { partPresAct: '不规则分词词干 iēns, euntis' } : {})
          }
        };
      }
      if (entry.semiDep) {
        return {
          isIrregular: true, tier: 'deponent', badge: '半异态动词 (Sēmidēpōnēns)', shortBadge: '半异态',
          summary: '四大半异态动词之一：现在系统为主动形态，完成系统转为被动形态（完成分词 + sum）却表主动意义！',
          verbCells: {
            indAct: { perf: ALL_6, plup: ALL_6, futp: ALL_6 },
            subjAct: { perf: ALL_6, plup: ALL_6 },
            partPerfPass: '半异态完成分词表主动义'
          }
        };
      }
      if (entry.impersonal) {
        return {
          isIrregular: true, tier: 'special', badge: '无人称动词 (Impersōnāle)', shortBadge: '无人称',
          summary: '无人称动词：各时态仅使用第三人称单数（无 1s/2s 及复数，无命令式）。',
          verbCells: { indAct: { pres: { 2: '仅用第三人称单数' }, perf: { 2: '仅用第三人称单数' } } }
        };
      }
      if (key === 'facio') {
        return {
          isIrregular: true, tier: 'irregular', badge: '不规则被动 / 短命令式', shortBadge: '不规则',
          summary: '单数命令式脱落 -e 作 fac；现在系统无 *facior，完整借用不规则动词 fīō / fierī 充当被动语态！',
          verbCells: {
            indPass: { pres: ALL_6, impf: ALL_6, fut: ALL_6 },
            subjPass: { pres: ALL_6, impf: ALL_6 },
            imp: '四大不规则短命令式之一：fac（非 face！）',
            infPresPass: '被动不定式借用 fierī（非 *facī！）'
          }
        };
      }
      if (entry.conj && entry.conj.endsWith('d')) {
        const hasIrregFut = !!IRREG_FUT_PART[key] || !!entry.futPartStem;
        return {
          isIrregular: true, tier: 'deponent', badge: hasIrregFut ? '异态 · 不规则将来分词' : '异态动词 (Dēpōnēns)', shortBadge: '异态',
          summary: hasIrregFut
            ? `异态动词（被动形态表主动意义），且将来主动分词不规则作 ${entry.futPartStem || IRREG_FUT_PART[key]}ūrus！`
            : '异态动词：全部人称变化采用被动形态，但一律表达主动意义（完成分词亦表主动义）。',
          verbCells: hasIrregFut ? { partFutAct: `不规则将来主动分词 ${entry.futPartStem || IRREG_FUT_PART[key]}ūrus` } : {}
        };
      }
      if (entry.conj === '3' && entry.presStem && (entry.presStem.endsWith('dīc') || entry.presStem.endsWith('dūc'))) {
        return {
          isIrregular: true, tier: 'special', badge: '不规则短命令式', shortBadge: '短命令',
          summary: `单数命令式脱落词尾 -e，不规则作 ${entry.presStem}（而非 ${entry.presStem}e）。`,
          verbCells: { imp: `不规则短命令式 ${entry.presStem}（脱落 -e）` }
        };
      }
      if (IRREG_FUT_PART[key] || entry.futPartStem) {
        const fStem = entry.futPartStem || IRREG_FUT_PART[key];
        return {
          isIrregular: true, tier: 'special', badge: '不规则将来分词', shortBadge: '特殊分词',
          summary: `将来主动分词词干异于常规完成分词词干，不规则作 ${fStem}ūrus, -a, -um。`,
          verbCells: { partFutAct: `不规则将来主动分词 ${fStem}ūrus`, infFutAct: `不规则将来不定式 ${fStem}ūrus esse` }
        };
      }
      if (!entry.conj && entry.forms && Object.keys(entry.forms).length > 0) {
        return {
          isIrregular: true, tier: 'irregular', badge: '缺陷 / 不规则动词', shortBadge: '缺陷',
          summary: entry.note || '缺陷或特殊外源动词，仅保留部分屈折形态。',
          verbCells: {}
        };
      }
      return null;
    }

    return null;
  }

  global.LatinMorph = {
    stripMacrons,
    normalizeQuery,
    hasNonClassicalJ,
    wordToClassicalIPA,
    toClassicalIPA,
    wordToEcclesiasticalIPA,
    toEcclesiasticalIPA,
    explainPronunciationDiffs,
    declineNoun,
    declineAdjective,
    conjugateVerb,
    getIrregularInfo,
    buildMorphIndex,
    analyzeWord,
    ENDING_GUIDE
  };
})(window);

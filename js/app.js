/* ==========================================================================
   LATĪNA CLASSICA — Interactive Application Controller
   ========================================================================== */

(function () {
  'use strict';

  const Morph = window.LatinMorph;
  const GRAMMAR = window.LATIN_GRAMMAR || [];
  const QUIZ_BANK = window.GRAMMAR_QUIZ_BANK || [];
  const DICT = window.LATIN_DICTIONARY || [];
  const WORKS = window.CLASSICAL_WORKS || [];

  const dictMap = new Map(DICT.map((e) => [e.id, e]));
  const morphIndex = Morph.buildMorphIndex(DICT);
  const irregMap = new Map();
  DICT.forEach((e) => {
    const info = Morph.getIrregularInfo(e);
    if (info) irregMap.set(e.id, info);
  });

  function irregIcon(tier) {
    return tier === 'irregular' ? '⚠' : (tier === 'deponent' ? '◆' : '★');
  }
  function renderIrregBadge(entry, compact) {
    const info = entry ? irregMap.get(entry.id) : null;
    if (!info) return '';
    const text = compact ? info.shortBadge : info.badge;
    return `<span class="irreg-badge ${compact ? 'irreg-badge-sm' : ''} tier-${escHtml(info.tier)}" title="${escHtml(info.summary)}">${irregIcon(info.tier)} ${escHtml(text)}</span>`;
  }
  function renderIrregBanner(entry) {
    const info = entry ? irregMap.get(entry.id) : null;
    if (!info) return '';
    return `
      <div class="irreg-banner tier-${escHtml(info.tier)}">
        <div class="irreg-banner-title">${irregIcon(info.tier)} ${escHtml(info.badge)} — 重点形态提醒</div>
        <div>${escHtml(info.summary)}</div>
      </div>
    `;
  }

  // Flatten grammar lessons for linear navigation & lookup
  const allLessons = [];
  const lessonMap = new Map();
  GRAMMAR.forEach((ch) => {
    ch.lessons.forEach((les) => {
      const enriched = Object.assign({}, les, { chapterId: ch.id, chapterRoman: ch.roman, chapterTitle: ch.title });
      allLessons.push(enriched);
      lessonMap.set(les.id, enriched);
    });
  });

  // Pre-build citation map: entryId -> Array<{ workId, workTitle, author, num, latin, zh }>
  const citationMap = new Map();
  function buildCitations() {
    for (const work of WORKS) {
      for (const sent of work.sentences) {
        const seenInSent = new Set();
        const tokens = sent.latin.split(/[^A-Za-zāēīōūȳĀĒĪŌŪȲ]+/).filter(Boolean);
        for (const tok of tokens) {
          const analysis = Morph.analyzeWord(tok, morphIndex, dictMap);
          for (const m of analysis.matches) {
            const eid = m.entry.id;
            if (seenInSent.has(eid)) continue;
            seenInSent.add(eid);
            let list = citationMap.get(eid);
            if (!list) {
              list = [];
              citationMap.set(eid, list);
            }
            if (list.length < 4) {
              list.push({
                workId: work.id,
                workTitle: work.title,
                workTitleZh: work.titleZh,
                author: work.author,
                num: sent.num,
                latin: sent.latin.replace(/\n/g, ' / '),
                zh: sent.zh.replace(/\n/g, ' ')
              });
            }
          }
        }
      }
    }
  }
  buildCitations();

  // Persistent storage helpers
  const LS_VOCAB = 'latina_classica_vocab_v1';
  const LS_DONE_LESSONS = 'latina_classica_lessons_done_v1';

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) {
      return new Set();
    }
  }
  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  // Application state
  const state = {
    view: 'home',
    sententiaIdx: 0,

    // Grammar state
    grammarTab: 'lessons',
    activeLessonId: allLessons[0] ? allLessons[0].id : '',
    doneLessons: loadSet(LS_DONE_LESSONS),
    highlightEndings: true,
    grammarMacrons: true,

    // Lab state
    labKind: 'noun',
    labSelectedId: '',
    labOnlyIrreg: false,
    labVerbVoice: 'active',
    labVerbMood: 'indicative',

    // Quiz & Dynamic Drill state
    quizMode: 'mcq', // 'mcq' | 'drill'
    quizCategory: '全部',
    quizQuestions: [],
    quizIdx: 0,
    quizScore: 0,
    quizAnswered: false,
    drillFilter: 'all', // 'all' | 'noun' | 'adj' | 'verb' | 'irreg'
    drillCurrent: null,
    drillAnswered: false,
    drillHintShown: false,
    drillStreak: 0,
    drillCorrect: 0,
    drillTotal: 0,

    // Dictionary state
    dictQuery: '',
    dictPos: 'all',
    dictLetter: 'all',
    dictFilterIrreg: false,
    dictFilterGreek: false,
    dictFilterDeriv: false,
    dictPageSize: 160,
    dictActiveId: DICT[0] ? DICT[0].id : '',
    dictVerbTab: 'indAct',
    modalActiveIdx: 0,

    // Classics Reader state
    activeEra: 'all',
    activeWorkId: WORKS[0] ? WORKS[0].id : '',
    readerLayout: 'parallel',
    readerMacrons: true,
    readerNotes: true,
    readerScansion: false,
    readerBlurZh: false,
    focusedSentenceNum: null,

    // Vocab notebook
    vocab: loadSet(LS_VOCAB),
    flashcardActive: false,
    flashcardList: [],
    flashcardIdx: 0,
    flashcardFlipped: false
  };

  // Curated Daily Classical Sentences drawn from the 8 works
  const DAILY_SENTENTIAE = [
    { workId: 'vergil-aeneid', num: '29–33', latin: 'Tantae mōlis erat Rōmānam condere gentem.', zh: '缔造罗马民族，竟是如此沉重艰巨之伟业！', source: 'Pūblius Vergilius Marō, Aenēis I.33' },
    { workId: 'horace-carpe-diem', num: '7b–8', latin: 'Dum loquimur, fūgerit invida aetās: carpe diem, quam minimum crēdula posterō.', zh: '就在我们交谈之间，善妒的时光便已悄然飞逝：采撷今日吧，对明天切莫轻信半分！', source: 'Quīntus Horātius Flaccus, Carmina I.11' },
    { workId: 'catullus-carmina', num: 'V.1–3', latin: 'Vīvāmus, mea Lesbia, atque amēmus, rūmōrēsque senum sevēriōrum omnēs ūnīus aestimēmus assis!', zh: '让我们活个痛快，我的莱斯比亚，让我们尽情相爱吧！至于刻板老朽的一切闲言碎语，只管看得一文不值！', source: 'Gāius Valerius Catullus, Carmen V.1–3' },
    { workId: 'seneca-epistula1', num: '2.4', latin: 'Dum differtur vīta trānscurrit.', zh: '就在一再拖延之中，生命飞驰而过。', source: 'Lūcius Annaeus Seneca, Epistula I.2' },
    { workId: 'cicero-catilina', num: '1.1', latin: 'Quō usque tandem abūtēre, Catilīna, patientiā nostrā?', zh: '喀提林啊，你究竟还要滥用我们的忍耐到何时？', source: 'Mārcus Tullius Cicerō, In Catilīnam I.1' },
    { workId: 'caesar-bg', num: '1.1', latin: 'Gallia est omnis dīvīsa in partēs trēs.', zh: '整个高卢分为三个部分。', source: 'Gāius Iūlius Caesar, Dē Bellō Gallicō I.1' },
    { workId: 'catullus-carmina', num: 'LXXXV.1–2', latin: 'Ōdī et amō. Quārē id faciam, fortasse requīris. Nesciō, sed fierī sentiō et excrucior.', zh: '我恨，同时我爱。你或许要问我为何如此。我不知道，可我感到它正在发生，我正备受煎熬。', source: 'Gāius Valerius Catullus, Carmen LXXXV' },
    { workId: 'ovid-metamorphoses', num: '1–4', latin: 'In nova fert animus mūtātās dīcere fōrmās corpora.', zh: '我心驱使我去咏唱化作新躯体的流变形貌。', source: 'Pūblius Ovidius Nāsō, Metamorphōsēs I.1–2' }
  ];

  // Utility helpers
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function formatDisplayLatin(text, showMacrons) {
    return showMacrons ? text : Morph.stripMacrons(text);
  }

  /* ========================================================================
     PRONUNCIATION AUDIO SYNTHESIS (Web Speech API) & THEME CONTROLLER
     ======================================================================== */
  const LS_THEME = 'latina_classica_theme_v1';

  function updateThemeButton() {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const icon = $('#themeToggleIcon');
    const btn = $('#themeToggleBtn');
    if (icon) icon.textContent = isDark ? '☀' : '🌙';
    if (btn) btn.title = isDark ? '切换为羊皮纸日间主题' : '切换为黑曜石夜间护眼主题';
  }

  function initTheme() {
    updateThemeButton();
    const btn = $('#themeToggleBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem(LS_THEME, next); } catch (_) {}
        updateThemeButton();
        showToast(next === 'dark' ? '已切换至夜间护眼主题' : '已切换至羊皮纸日间主题');
      });
    }
  }

  function latinToSpeakable(rawText, mode) {
    const plain = Morph.stripMacrons(rawText || '').replace(/[—–]/g, ' ');
    if (mode === 'eccl') {
      // Italian TTS naturally renders c/g+e/i -> tʃ/dʒ, sc+e/i -> ʃ, gn -> ɲ, v -> v, silent h
      return plain
        .replace(/([aA])e/g, 'e')
        .replace(/([oO])e/g, 'e')
        .replace(/ph/gi, 'f')
        .replace(/th/gi, 't')
        .replace(/ch/gi, 'k')
        .replace(/y/gi, 'i')
        .replace(/([^stx])ti([aeiou])/gi, '$1zi$2')
        .replace(/j/gi, 'i');
    }
    // Classical phonetic approximation for TTS (hard c/g, w-like v, diphthongs)
    return plain
      .replace(/qu/gi, 'ku')
      .replace(/c([ei])/gi, 'k$1')
      .replace(/g([ei])/gi, 'gh$1')
      .replace(/ae/gi, 'ai')
      .replace(/oe/gi, 'oi')
      .replace(/ph/gi, 'p')
      .replace(/th/gi, 't')
      .replace(/ch/gi, 'k')
      .replace(/v/gi, 'u')
      .replace(/j/gi, 'i');
  }

  function speakLatin(rawText, mode, triggerBtn) {
    if (!('speechSynthesis' in window)) {
      showToast('当前浏览器不支持原生语音合成（SpeechSynthesis），请参考 IPA 音标。');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      $$('.speak-btn.speaking').forEach((b) => b.classList.remove('speaking'));
      const text = latinToSpeakable(rawText, mode);
      const utter = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices() || [];
      const langPrefs = mode === 'eccl' ? ['it-IT', 'it', 'es-ES', 'la'] : ['it-IT', 'es-ES', 'de-DE', 'it'];
      let chosen = null;
      for (const lp of langPrefs) {
        chosen = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lp.toLowerCase()));
        if (chosen) break;
      }
      if (chosen) utter.voice = chosen;
      utter.lang = mode === 'eccl' ? 'it-IT' : (chosen ? chosen.lang : 'it-IT');
      utter.rate = 0.85;
      if (triggerBtn) {
        triggerBtn.classList.add('speaking');
        utter.onend = () => triggerBtn.classList.remove('speaking');
        utter.onerror = () => triggerBtn.classList.remove('speaking');
      }
      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast('语音播放初始化失败，请稍后重试。');
    }
  }

  function renderSpeakBtn(text, mode, label) {
    const tip = mode === 'eccl'
      ? '教会拉丁语试听（基于意大利语语音合成）'
      : '古典拉丁语近似试听（精准发音请以严式 IPA 为准）';
    return `<button class="speak-btn" type="button" data-speak-text="${escHtml(text)}" data-speak-mode="${escHtml(mode)}" title="${escHtml(tip)}" aria-label="${escHtml(tip)}">🔊${label ? ' ' + escHtml(label) : ''}</button>`;
  }

  function tokenizeLatinHtml(text, showMacrons) {
    const parts = text.split(/([A-Za-zāēīōūȳĀĒĪŌŪȲ]+)/);
    return parts.map((p) => {
      if (/^[A-Za-zāēīōūȳĀĒĪŌŪȲ]+$/.test(p)) {
        const display = formatDisplayLatin(p, showMacrons);
        return `<span class="lat-word" data-word="${escHtml(p)}">${escHtml(display)}</span>`;
      }
      return escHtml(p).replace(/\n/g, '<br/>');
    }).join('');
  }

  /* ========================================================================
     NAVIGATION & URL HASH DEEP-LINKING
     ======================================================================== */
  let suppressHashSync = false;

  function buildCurrentHash() {
    if (state.view === 'home') return '#home';
    if (state.view === 'notebook') return '#notebook';
    if (state.view === 'grammar') {
      if (state.grammarTab === 'lab') {
        return `#grammar/lab/${encodeURIComponent(state.labKind)}${state.labSelectedId ? '/' + encodeURIComponent(state.labSelectedId) : ''}`;
      }
      if (state.grammarTab === 'quiz') {
        return state.quizMode === 'drill' ? '#grammar/drill' : '#grammar/quiz';
      }
      return `#grammar/${encodeURIComponent(state.activeLessonId || '')}`;
    }
    if (state.view === 'dictionary') {
      return `#dictionary/${encodeURIComponent(state.dictActiveId || '')}`;
    }
    if (state.view === 'classics') {
      return `#classics/${encodeURIComponent(state.activeWorkId || '')}${state.focusedSentenceNum ? '/' + encodeURIComponent(state.focusedSentenceNum) : ''}`;
    }
    return '#home';
  }

  function syncUrlHash(replace) {
    if (suppressHashSync) return;
    const targetHash = buildCurrentHash();
    if (window.location.hash === targetHash) return;
    try {
      if (replace) history.replaceState(null, '', targetHash);
      else history.pushState(null, '', targetHash);
    } catch (_) {
      window.location.hash = targetHash;
    }
  }

  function applyHashRoute() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '');
    if (!raw) return;
    const parts = raw.split('/').map((s) => {
      try { return decodeURIComponent(s); } catch (_) { return s; }
    });
    const [seg0, seg1, seg2, seg3] = parts;
    suppressHashSync = true;
    try {
      if (seg0 === 'home') {
        navigateTo('home', { fromHash: true });
      } else if (seg0 === 'notebook') {
        navigateTo('notebook', { fromHash: true });
      } else if (seg0 === 'dictionary') {
        navigateTo('dictionary', { entryId: seg1 || undefined, fromHash: true });
      } else if (seg0 === 'classics') {
        navigateTo('classics', { workId: seg1 || undefined, sentenceNum: seg2 || undefined, fromHash: true });
      } else if (seg0 === 'grammar') {
        if (seg1 === 'lab') {
          state.grammarTab = 'lab';
          if (seg2 && ['noun', 'adj', 'verb', 'ending', 'pron'].includes(seg2)) state.labKind = seg2;
          if (seg3) state.labSelectedId = seg3;
          navigateTo('grammar', { fromHash: true });
        } else if (seg1 === 'quiz') {
          state.grammarTab = 'quiz';
          state.quizMode = 'mcq';
          navigateTo('grammar', { fromHash: true });
        } else if (seg1 === 'drill') {
          state.grammarTab = 'quiz';
          state.quizMode = 'drill';
          navigateTo('grammar', { fromHash: true });
        } else {
          navigateTo('grammar', { lessonId: seg1 || undefined, fromHash: true });
        }
      }
    } finally {
      suppressHashSync = false;
    }
  }

  function syncDictFilterControlsUI() {
    const inp = $('#dictSearchInput');
    if (inp) inp.value = state.dictQuery;
    const clearBtn = $('#dictClearBtn');
    if (clearBtn) clearBtn.hidden = !state.dictQuery;
    $$('#dictPosFilters .filter-chip[data-pos]').forEach((b) => b.classList.toggle('active', b.dataset.pos === state.dictPos));
    const irBtn = $('#dictFilterIrreg');
    if (irBtn) irBtn.classList.toggle('active', state.dictFilterIrreg);
    const grBtn = $('#dictFilterGreek');
    if (grBtn) grBtn.classList.toggle('active', state.dictFilterGreek);
    const drBtn = $('#dictFilterDeriv');
    if (drBtn) drBtn.classList.toggle('active', state.dictFilterDeriv);
    $$('#dictAlphaBar .alpha-btn').forEach((b) => b.classList.toggle('active', b.dataset.letter === state.dictLetter));
  }

  function ensureEntryVisibleInDictFilters(entryId) {
    const entry = dictMap.get(entryId);
    if (!entry) return;
    let changed = false;
    if (state.dictPos !== 'all' && entry.pos !== state.dictPos) { state.dictPos = 'all'; changed = true; }
    if (state.dictLetter !== 'all' && !Morph.normalizeQuery(entry.lemma).startsWith(state.dictLetter.toLowerCase())) { state.dictLetter = 'all'; changed = true; }
    if (state.dictFilterIrreg && !irregMap.has(entry.id)) { state.dictFilterIrreg = false; changed = true; }
    if (state.dictFilterGreek && !entry.greek) { state.dictFilterGreek = false; changed = true; }
    if (state.dictFilterDeriv && !entry.derivatives) { state.dictFilterDeriv = false; changed = true; }
    if (state.dictQuery.trim()) {
      const check = searchDictionary(state.dictQuery, state.dictPos, state.dictLetter);
      if (!check.results.some((r) => r.id === entryId)) {
        state.dictQuery = '';
        changed = true;
      }
    }
    if (changed) syncDictFilterControlsUI();
  }

  function navigateTo(view, opts) {
    state.view = view;
    $$('.view').forEach((v) => v.classList.toggle('active', v.dataset.view === view));
    $$('.nav-link').forEach((btn) => btn.classList.toggle('active', btn.dataset.nav === view));
    const nav = $('.main-nav');
    if (nav) nav.classList.remove('open');

    if (view === 'grammar') {
      if (opts && opts.lessonId && lessonMap.has(opts.lessonId)) {
        state.grammarTab = 'lessons';
        state.activeLessonId = opts.lessonId;
      }
      renderGrammarView();
    } else if (view === 'dictionary') {
      if (opts && typeof opts.query === 'string') {
        state.dictQuery = opts.query;
        state.dictPageSize = 160;
        syncDictFilterControlsUI();
      }
      if (opts && opts.entryId && dictMap.has(opts.entryId)) {
        ensureEntryVisibleInDictFilters(opts.entryId);
        state.dictActiveId = opts.entryId;
        state.dictVerbTab = 'indAct';
      }
      renderDictionaryView({ scrollToActive: !!(opts && opts.entryId) });
    } else if (view === 'classics') {
      if (opts && opts.workId) {
        state.activeWorkId = opts.workId;
        const targetW = WORKS.find((w) => w.id === opts.workId);
        if (targetW && state.activeEra !== 'all' && state.activeEra !== targetW.era) {
          state.activeEra = 'all';
        }
      }
      state.focusedSentenceNum = (opts && opts.sentenceNum) || null;
      renderClassicsView();
      if (state.focusedSentenceNum) {
        setTimeout(() => {
          const target = $(`.sentence-pair[data-num="${CSS.escape(state.focusedSentenceNum)}"]`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      }
    } else if (view === 'notebook') {
      renderNotebookView();
    }

    if (!opts || !opts.fromHash) syncUrlHash(false);

    if (!opts || !opts.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function updateVocabBadge() {
    const b = $('#vocabCountBadge');
    if (b) b.textContent = String(state.vocab.size);
  }

  function toggleVocab(entryId) {
    const entry = dictMap.get(entryId);
    if (!entry) return;
    if (state.vocab.has(entryId)) {
      state.vocab.delete(entryId);
      showToast(`已从生词本移除：${entry.lemma}`);
    } else {
      state.vocab.add(entryId);
      showToast(`已收藏至生词本：${entry.lemma}`);
    }
    saveSet(LS_VOCAB, state.vocab);
    updateVocabBadge();
  }

  /* ========================================================================
     HOME VIEW
     ======================================================================== */
  function initHome() {
    const gMeta = $('#homeGrammarMeta');
    if (gMeta) gMeta.textContent = `${GRAMMAR.length} 大章节 · ${allLessons.length} 专题 · 古典/教会读音对比台与 ${QUIZ_BANK.length} 题自测`;
    const dMeta = $('#homeDictMeta');
    const greekCnt = DICT.filter((e) => e.greek).length;
    const derivCnt = DICT.filter((e) => e.derivatives).length;
    if (dMeta) dMeta.textContent = `${DICT.length} 词条 · ${greekCnt} 希腊词源 · ${derivCnt} 衍生词族 · ${morphIndex.size.toLocaleString()} 词形`;
    const cMeta = $('#homeClassicsMeta');
    const totalSent = WORKS.reduce((sum, w) => sum + w.sentences.length, 0);
    if (cMeta) cMeta.textContent = `${WORKS.length} 部跨时代文献（古典/圣经/中世纪/圣颂）· ${totalSent} 组句句对应`;

    renderDailySententia();

    $('#nextSententiaBtn').addEventListener('click', () => {
      state.sententiaIdx = (state.sententiaIdx + 1) % DAILY_SENTENTIAE.length;
      renderDailySententia();
    });

    $('#sententiaJumpBtn').addEventListener('click', () => {
      const s = DAILY_SENTENTIAE[state.sententiaIdx];
      navigateTo('classics', { workId: s.workId, sentenceNum: s.num });
    });

    // Clickable words in daily quote
    $('#sententiaLatin').addEventListener('click', (e) => {
      const span = e.target.closest('.lat-word');
      if (!span) return;
      const word = span.dataset.word;
      const res = Morph.analyzeWord(word, morphIndex, dictMap);
      if (res.matches.length > 0) {
        navigateTo('dictionary', { entryId: res.matches[0].entry.id, query: word });
      } else {
        navigateTo('dictionary', { query: word });
      }
    });

    // Hero instant search
    const heroInput = $('#heroSearchInput');
    const heroBox = $('#heroQuickResults');

    function updateHeroDropdown() {
      const q = heroInput.value.trim();
      if (!q) {
        heroBox.hidden = true;
        return;
      }
      const { results, morph } = searchDictionary(q, 'all', 'all');
      let html = '';
      if (Morph.hasNonClassicalJ(q)) {
        html += `<div style="padding:0.55rem 0.9rem;background:#f9ebe9;font-size:0.8rem;color:#8c231f;">提示：古典拉丁语无字母 j，已为您自动映射古典辅音 i 检索。</div>`;
      }
      if (morph && morph.matches.length > 0) {
        const m0 = morph.matches[0];
        html += `<div style="padding:0.55rem 0.9rem;background:#faf3e1;font-size:0.82rem;border-bottom:1px solid #dfd5c5;">
          <strong>词形解析：</strong> <span class="lat">${escHtml(q)}</span> → <strong>${escHtml(m0.entry.lemma)}</strong>（${escHtml(m0.tags.slice(0, 3).join(' / '))}）
        </div>`;
      }
      if (results.length === 0) {
        html += `<div style="padding:0.9rem;color:#7c7062;font-size:0.88rem;">未找到匹配词条，按回车进入词典页面尝试更多筛选。</div>`;
      } else {
        html += results.slice(0, 6).map((e) => `
          <button class="modal-item" data-jump-entry="${escHtml(e.id)}">
            <div>
              <strong class="lat" style="font-size:1.1rem;">${escHtml(e.lemma)}</strong>
              ${renderIrregBadge(e, true)}
              <span class="pos-pill" style="margin-left:0.4rem;">${escHtml(e.pos)}</span>
              <div style="font-size:0.82rem;color:var(--ink-secondary);">${escHtml(e.zh)}</div>
              ${e.en ? `<div class="gloss-en-inline"><span class="en-pill">EN</span> ${escHtml(e.en)}</div>` : ''}
            </div>
            <span style="font-size:0.78rem;color:#8c231f;">详情 →</span>
          </button>
        `).join('');
      }
      heroBox.innerHTML = html;
      heroBox.hidden = false;
    }

    heroInput.addEventListener('input', updateHeroDropdown);
    heroInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        heroBox.hidden = true;
        navigateTo('dictionary', { query: heroInput.value.trim() });
      }
    });
    $('#heroSearchBtn').addEventListener('click', () => {
      heroBox.hidden = true;
      navigateTo('dictionary', { query: heroInput.value.trim() });
    });

    heroBox.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-entry]');
      if (!btn) return;
      heroBox.hidden = true;
      navigateTo('dictionary', { entryId: btn.dataset.jumpEntry, query: heroInput.value.trim() });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.hero-search-box')) heroBox.hidden = true;
    });

    $$('.hint-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const w = chip.dataset.quickWord;
        heroInput.value = w;
        navigateTo('dictionary', { query: w });
      });
    });
  }

  function renderDailySententia() {
    const s = DAILY_SENTENTIAE[state.sententiaIdx];
    $('#sententiaLatin').innerHTML = tokenizeLatinHtml(s.latin, true);
    $('#sententiaIpa').innerHTML =
      `<span>古典复原：/${escHtml(Morph.toClassicalIPA(s.latin))}/</span> ${renderSpeakBtn(s.latin, 'classical', '古典')} &nbsp;·&nbsp; ` +
      `<span>教会拉丁：/${escHtml(Morph.toEcclesiasticalIPA(s.latin))}/</span> ${renderSpeakBtn(s.latin, 'eccl', '教会')}`;
    $('#sententiaZh').textContent = s.zh;
    $('#sententiaSource').textContent = '—— ' + s.source;
  }

  // Reusable Classical vs. Ecclesiastical Pronunciation Comparator renderer
  function bindPronComparator(containerEl, inputEl, outputEl) {
    if (!inputEl || !outputEl) return;
    const update = () => {
      const val = inputEl.value.trim();
      if (!val) {
        outputEl.innerHTML = '<div style="color:#7c7062;font-size:0.86rem;">请输入任意拉丁语单词或句子以实时对比读音。</div>';
        return;
      }
      const clsIpa = '/' + Morph.toClassicalIPA(val) + '/';
      const eccIpa = '/' + Morph.toEcclesiasticalIPA(val) + '/';
      const diffs = Morph.explainPronunciationDiffs(val);
      outputEl.innerHTML = `
        <div class="dual-ipa-grid">
          <div class="ipa-pill-card ipa-classical">
            <div class="ipa-card-head">
              <span class="ipa-pill-label">古典复原发音 (Prōnūntiātiō Restitūta)</span>
              ${renderSpeakBtn(val, 'classical', '试听')}
            </div>
            <span class="ipa-pill-val">${escHtml(clsIpa)}</span>
          </div>
          <div class="ipa-pill-card ipa-eccl">
            <div class="ipa-card-head">
              <span class="ipa-pill-label">教会拉丁发音 (Prōnūntiātiō Ecclēsiastica)</span>
              ${renderSpeakBtn(val, 'eccl', '试听')}
            </div>
            <span class="ipa-pill-val">${escHtml(eccIpa)}</span>
          </div>
        </div>
        ${diffs.length ? `
          <ul class="pron-diff-list">
            ${diffs.map((d) => `<li>${escHtml(d)}</li>`).join('')}
          </ul>
        ` : `<div style="margin-top:0.55rem;font-size:0.84rem;color:#385742;">本段未触发主要辅音腭化或双元音单化差异，两种读音体系基本一致。</div>`}
      `;
    };
    inputEl.addEventListener('input', update);
    if (containerEl) {
      $$('[data-pron-preset]', containerEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          inputEl.value = btn.dataset.pronPreset;
          update();
        });
      });
    }
    update();
  }

  /* ========================================================================
     GRAMMAR MODULE (Lessons + Inflection Lab + Quiz)
     ======================================================================== */
  function renderGrammarView() {
    // Update mode tabs
    $$('[data-grammar-tab]').forEach((b) => b.classList.toggle('active', b.dataset.grammarTab === state.grammarTab));
    $('#grammarPanelLessons').classList.toggle('active', state.grammarTab === 'lessons');
    $('#grammarPanelLab').classList.toggle('active', state.grammarTab === 'lab');
    $('#grammarPanelQuiz').classList.toggle('active', state.grammarTab === 'quiz');

    renderGrammarToc();
    if (state.grammarTab === 'lessons') renderGrammarLesson();
    else if (state.grammarTab === 'lab') renderInflectionLab();
    else if (state.grammarTab === 'quiz') renderQuizView();
  }

  function renderGrammarToc() {
    const done = state.doneLessons.size;
    const total = allLessons.length;
    $('#grammarProgressText').textContent = `${done} / ${total}`;
    $('#grammarProgressFill').style.width = total ? `${Math.round((done / total) * 100)}%` : '0%';

    const toc = $('#grammarToc');
    toc.innerHTML = GRAMMAR.map((ch) => `
      <div class="toc-chapter">
        <div class="toc-chapter-btn">
          <span><span class="toc-num">${escHtml(ch.roman)}.</span>${escHtml(ch.title)}</span>
        </div>
        <ul class="toc-lessons">
          ${ch.lessons.map((les) => {
            const isActive = state.grammarTab === 'lessons' && state.activeLessonId === les.id;
            const isDone = state.doneLessons.has(les.id);
            return `
              <li>
                <button class="toc-lesson-btn ${isActive ? 'active' : ''}" data-lesson-id="${escHtml(les.id)}">
                  <span>${escHtml(les.title)}</span>
                  ${isDone ? '<span class="toc-done-dot" title="已掌握">✓</span>' : ''}
                </button>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    `).join('');
  }

  function renderGrammarLesson() {
    const les = lessonMap.get(state.activeLessonId) || allLessons[0];
    if (!les) return;
    state.activeLessonId = les.id;

    $('#grammarBreadcrumb').textContent = `第 ${les.chapterRoman} 章 · ${les.chapterTitle}  ›  ${les.title}`;
    const doneBtn = $('#markLessonDoneBtn');
    const isDone = state.doneLessons.has(les.id);
    doneBtn.textContent = isDone ? '✓ 已标记掌握（点击取消）' : '标记本节已掌握';
    doneBtn.className = isDone ? 'btn btn-laurel btn-sm' : 'btn btn-outline btn-sm';

    const article = $('#lessonArticle');
    article.classList.toggle('highlight-endings', state.highlightEndings);

    let html = `
      <h1>${escHtml(les.title)}</h1>
      <p class="lesson-latin-subtitle">${escHtml(formatDisplayLatin(les.latinTitle, state.grammarMacrons))}</p>
      <p class="lesson-lead">${escHtml(formatDisplayLatin(les.lead, state.grammarMacrons))}</p>
      ${les.sections.map((sec) => `
        <section class="lesson-section">
          <h2>${escHtml(sec.heading)}</h2>
          ${state.grammarMacrons ? sec.html : Morph.stripMacrons(sec.html)}
        </section>
      `).join('')}
    `;
    article.innerHTML = html;

    // If this lesson contains the inline Classical vs Ecclesiastical comparator, wire it up!
    const inlineComp = $('#inlinePronComparator', article);
    if (inlineComp) {
      bindPronComparator(inlineComp, $('#pronCompInput', inlineComp), $('#pronCompOutput', inlineComp));
    }

    // Pager
    const idx = allLessons.findIndex((l) => l.id === les.id);
    const prev = idx > 0 ? allLessons[idx - 1] : null;
    const next = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    $('#lessonPager').innerHTML = `
      ${prev ? `<button class="btn btn-outline" data-lesson-jump="${escHtml(prev.id)}">← 上一节：${escHtml(prev.title)}</button>` : '<span></span>'}
      ${next ? `<button class="btn btn-primary" data-lesson-jump="${escHtml(next.id)}">下一节：${escHtml(next.title)} →</button>` : '<button class="btn btn-laurel" data-goto-quiz="1">全部学完！前往互动自测 →</button>'}
    `;
  }

  // ---- Inflection Lab ----
  function renderNounTableHtml(entry, dec) {
    if (!dec) return '<p>该名词无规则变格表。</p>';
    const info = entry ? irregMap.get(entry.id) : null;
    const nc = info && info.nounCells ? info.nounCells : { sg: {}, pl: {} };
    let hasHighlightedCell = false;
    const rowsHtml = dec.cases.map((cName, i) => {
      const sgTip = nc.sg && nc.sg[i];
      const plTip = nc.pl && nc.pl[i];
      if (sgTip || plTip) hasHighlightedCell = true;
      return `
        <tr>
          <td class="row-label">${escHtml(cName)}</td>
          <td class="lat-cell ${sgTip ? 'cell-irreg' : ''}" ${sgTip ? `title="${escHtml(sgTip)}"` : ''}>${dec.sg[i].html}</td>
          <td class="lat-cell ${plTip ? 'cell-irreg' : ''}" ${plTip ? `title="${escHtml(plTip)}"` : ''}>${dec.pl[i].html}</td>
        </tr>
      `;
    }).join('');
    return `
      ${renderIrregBanner(entry)}
      <div class="table-wrap highlight-endings">
        <table class="grammar-table">
          <thead>
            <tr><th>格 (Cāsus)</th><th>单数 (Singulāris)</th><th>复数 (Plūrālis)</th></tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      ${hasHighlightedCell ? `<div class="irreg-legend"><span class="irreg-legend-swatch"></span><span>带 ★ 暖金高亮格 = 不规则 / 特殊变格形态（鼠标悬停可看具体原因）</span></div>` : ''}
      ${dec.extra && dec.extra.length ? `<p style="font-size:0.84rem;color:#584e43;margin-top:0.55rem;"><strong>特殊/变体形式：</strong>${dec.extra.map((x) => `<span class="lat">${escHtml(x.form)}</span>（${escHtml(x.label)}）`).join('；')}</p>` : ''}
    `;
  }

  function renderAdjTableHtml(entry, dec) {
    if (!dec) return '<p>该形容词无规则变格表。</p>';
    const info = entry ? irregMap.get(entry.id) : null;
    const ac = info && info.adjCells ? info.adjCells : { sg: { m: {}, f: {}, n: {} }, pl: { m: {}, f: {}, n: {} } };
    let hasHighlightedCell = false;
    const cellTd = (cellObj, tip) => {
      if (tip) hasHighlightedCell = true;
      return `<td class="lat-cell ${tip ? 'cell-irreg' : ''}" ${tip ? `title="${escHtml(tip)}"` : ''}>${cellObj.html}</td>`;
    };
    const sgRows = dec.cases.map((c, i) => `
      <tr>
        <td class="row-label">${escHtml(c)}</td>
        ${cellTd(dec.sg.m[i], ac.sg && ac.sg.m && ac.sg.m[i])}
        ${cellTd(dec.sg.f[i], ac.sg && ac.sg.f && ac.sg.f[i])}
        ${cellTd(dec.sg.n[i], ac.sg && ac.sg.n && ac.sg.n[i])}
      </tr>
    `).join('');
    const plRows = dec.cases.map((c, i) => `
      <tr>
        <td class="row-label">${escHtml(c)}</td>
        ${cellTd(dec.pl.m[i], ac.pl && ac.pl.m && ac.pl.m[i])}
        ${cellTd(dec.pl.f[i], ac.pl && ac.pl.f && ac.pl.f[i])}
        ${cellTd(dec.pl.n[i], ac.pl && ac.pl.n && ac.pl.n[i])}
      </tr>
    `).join('');
    return `
      ${renderIrregBanner(entry)}
      <div class="lab-grid-2">
        <div>
          <h4 style="margin:0 0 0.4rem;color:#8c231f;">单数 (Singulāris)</h4>
          <div class="table-wrap highlight-endings">
            <table class="grammar-table">
              <thead><tr><th>格</th><th>阳性 (m.)</th><th>阴性 (f.)</th><th>中性 (n.)</th></tr></thead>
              <tbody>${sgRows}</tbody>
            </table>
          </div>
        </div>
        <div>
          <h4 style="margin:0 0 0.4rem;color:#8c231f;">复数 (Plūrālis)</h4>
          <div class="table-wrap highlight-endings">
            <table class="grammar-table">
              <thead><tr><th>格</th><th>阳性 (m.)</th><th>阴性 (f.)</th><th>中性 (n.)</th></tr></thead>
              <tbody>${plRows}</tbody>
            </table>
          </div>
        </div>
      </div>
      ${hasHighlightedCell ? `<div class="irreg-legend"><span class="irreg-legend-swatch"></span><span>带 ★ 暖金高亮格 = 不规则 / 特殊变格形态（鼠标悬停可看具体原因）</span></div>` : ''}
      ${(dec.comp || dec.sup || dec.adv) ? `
        <div class="callout callout-tip" style="margin-top:0.75rem;">
          <span class="callout-title">比较级、最高级与派生副词 ${(ac.comp || ac.sup || ac.adv) ? '<span class="irreg-badge irreg-badge-sm tier-irregular">⚠ 含不规则比较</span>' : ''}</span>
          ${dec.comp ? `<div>• <strong>比较级：</strong><span class="lat ${ac.comp ? 'irreg-comp-line' : ''}">${escHtml(dec.comp)}</span></div>` : ''}
          ${dec.sup ? `<div>• <strong>最高级：</strong><span class="lat ${ac.sup ? 'irreg-comp-line' : ''}">${escHtml(dec.sup)}</span></div>` : ''}
          ${dec.adv ? `<div>• <strong>副词：</strong><span class="lat ${ac.adv ? 'irreg-comp-line' : ''}">${escHtml(dec.adv)}</span></div>` : ''}
        </div>
      ` : ''}
    `;
  }

  function renderVerbMoodHtml(conj, groupKey, title, entry) {
    const grp = conj[groupKey];
    if (!grp) return `<div class="callout callout-warn">该动词无此语态/语气形态（不及物或异态/缺陷动词）。</div>`;
    const info = entry ? irregMap.get(entry.id) : null;
    const vc = info && info.verbCells && info.verbCells[groupKey] ? info.verbCells[groupKey] : {};
    const tenseLabels = {
      pres: '现在时 (Praes.)', impf: '未完成 (Impf.)', fut: '将来时 (Fut.)',
      perf: '完成时 (Perf.)', plup: '过去完成 (Plup.)', futp: '将来完成 (Fut.P.)'
    };
    const persons = ['1s (ego)', '2s (tū)', '3s (is/ea/id)', '1p (nōs)', '2p (vōs)', '3p (eī)'];
    const tenses = Object.keys(grp).filter((t) => Array.isArray(grp[t]));
    if (!tenses.length) return '';
    let hasHighlightedCell = false;
    const bodyRows = persons.map((p, pi) => `
      <tr>
        <td class="row-label">${escHtml(p)}</td>
        ${tenses.map((t) => {
          const val = grp[t][pi] || '—';
          const rawTip = vc[t] && vc[t][pi];
          const isIrregCell = !!rawTip && val !== '—';
          if (isIrregCell) hasHighlightedCell = true;
          const tipStr = typeof rawTip === 'string' ? rawTip : (info ? info.badge : '不规则形态');
          return `<td class="lat-cell ${isIrregCell ? 'cell-irreg' : ''}" ${isIrregCell ? `title="${escHtml(tipStr)}"` : ''}>${escHtml(val)}</td>`;
        }).join('')}
      </tr>
    `).join('');
    return `
      <h4 style="margin:0.4rem 0 0.45rem;color:#8c231f;">${escHtml(title)}</h4>
      <div class="table-wrap">
        <table class="grammar-table">
          <thead>
            <tr><th>人称</th>${tenses.map((t) => `<th>${escHtml(tenseLabels[t] || t)}</th>`).join('')}</tr>
          </thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>
      ${hasHighlightedCell ? `<div class="irreg-legend"><span class="irreg-legend-swatch"></span><span>带 ★ 暖金高亮格 = 不规则 / 特殊变位形态（鼠标悬停可看具体原因）</span></div>` : ''}
    `;
  }

  function renderVerbNonFiniteHtml(conj, entry) {
    const inf = conj.inf || {};
    const part = conj.part || {};
    const imp = conj.imp || {};
    const info = entry ? irregMap.get(entry.id) : null;
    const vc = (info && info.verbCells) || {};
    let hasHighlightedCell = false;
    const row = (label, val, tip) => {
      if (!val) return '';
      if (tip) hasHighlightedCell = true;
      const tipStr = typeof tip === 'string' ? tip : (info ? info.badge : '不规则形态');
      return `<tr><td class="row-label">${escHtml(label)}</td><td class="lat-cell ${tip ? 'cell-irreg' : ''}" ${tip ? `title="${escHtml(tipStr)}"` : ''}>${escHtml(val)}</td></tr>`;
    };
    const impStr = imp.sg ? `${imp.sg} / ${imp.pl || '—'}${imp.futSg ? `（将来：${imp.futSg} / ${imp.futPl || ''}）` : ''}` : '';
    return `
      <div class="lab-grid-2">
        <div class="lab-subcard">
          <h4>命令式与不定式 (Imperātīvus & Īnfīnītīva)</h4>
          <table class="grammar-table">
            <tbody>
              ${row('命令式 (2s / 2p)', impStr, vc.imp)}
              ${row('现在主动不定式', inf.presAct, vc.infPresAct)}
              ${row('现在被动不定式', inf.presPass, vc.infPresPass)}
              ${row('完成主动不定式', inf.perfAct, vc.infPerfAct)}
              ${row('完成被动不定式', inf.perfPass, vc.infPerfPass)}
              ${row('将来主动不定式', inf.futAct, vc.infFutAct)}
            </tbody>
          </table>
        </div>
        <div class="lab-subcard">
          <h4>分词与动形词 (Participia & Gerundīvum)</h4>
          <table class="grammar-table">
            <tbody>
              ${row('现在主动分词', part.presAct, vc.partPresAct)}
              ${row('完成被动分词', part.perfPass, vc.partPerfPass)}
              ${row('将来主动分词', part.futAct, vc.partFutAct)}
              ${row('动形词 (Gerundīvum)', part.gerundive, vc.partGerundive)}
            </tbody>
          </table>
        </div>
      </div>
      ${hasHighlightedCell ? `<div class="irreg-legend"><span class="irreg-legend-swatch"></span><span>带 ★ 暖金高亮格 = 不规则命令式 / 不定式 / 分词形态（鼠标悬停可看原因）</span></div>` : ''}
    `;
  }

  function renderInflectionLab() {
    $$('[data-lab-kind]').forEach((b) => b.classList.toggle('active', b.dataset.labKind === state.labKind));
    const selRow = $('#labSelectorRow');
    const out = $('#labOutput');

    if (state.labKind === 'pron') {
      selRow.innerHTML = `
        <label style="font-size:0.86rem;font-weight:600;">输入任意拉丁词或名句，即时对比古典复原 vs. 教会拉丁读音：</label>
        <input type="text" id="labPronInput" class="lab-input" style="flex:1;min-width:260px;" value="Gloria in excelsis Deo, et in terra pax; Vēnī, vīdī, vīcī" />
        <div class="pron-presets" style="width:100%;margin-top:0.3rem;">
          <button class="hint-chip" data-pron-preset="Cicerō, Caesar, Rēgīna caelī">Cicerō &amp; Caesar</button>
          <button class="hint-chip" data-pron-preset="Vēnī, vīdī, vīcī">Vēnī, vīdī, vīcī</button>
          <button class="hint-chip" data-pron-preset="In principio erat Verbum">In principio erat Verbum</button>
          <button class="hint-chip" data-pron-preset="Agnus Dei, qui tollis peccata mundi, miserere nobis">Agnus Dei</button>
          <button class="hint-chip" data-pron-preset="Dies irae, dies illa, rex tremendae majestatis">Dies irae</button>
          <button class="hint-chip" data-pron-preset="scientia, grātia, philosophia, mihi, nihil">五大高频差异词</button>
        </div>
      `;
      out.innerHTML = `<div id="labPronOut"></div>`;
      bindPronComparator(selRow, $('#labPronInput'), $('#labPronOut'));
      return;
    }

    if (state.labKind === 'ending') {
      selRow.innerHTML = `
        <label style="font-size:0.86rem;font-weight:600;">输入词尾或任意拉丁变格/变位词：</label>
        <input type="text" id="labEndingInput" class="lab-input" placeholder="如 -ibus / -ōrum / abūtēre / rēgibus / virumque…" value="" />
        <span style="font-size:0.8rem;color:#7c7062;">同时检索经典词尾表与 ${morphIndex.size.toLocaleString()} 条精确词形索引</span>
      `;
      const renderEndingResults = (q) => {
        const cleanQ = (q || '').trim();
        let html = '';
        if (cleanQ && !cleanQ.startsWith('-')) {
          const analysis = Morph.analyzeWord(cleanQ, morphIndex, dictMap);
          if (analysis.matches.length > 0) {
            html += `<div class="callout callout-classical">
              <span class="callout-title">精确词形还原：${escHtml(cleanQ)} <span style="font-family:monospace;font-weight:400;">${escHtml(analysis.ipa)}</span></span>
              ${analysis.enclitic ? `<p style="margin:0.2rem 0 0.5rem;">附着词识别：<strong>${escHtml(analysis.enclitic.suffix)}</strong>（${escHtml(analysis.enclitic.meaning)}）</p>` : ''}
              ${analysis.matches.map((m) => `
                <div style="margin:0.35rem 0;">
                  <strong class="lat" style="font-size:1.1rem;">${escHtml(m.entry.lemma)}</strong> (${escHtml(m.entry.pos)}) — ${escHtml(m.entry.zh)}${m.entry.en ? ` <span class="gloss-en-sep">/</span> <em class="gloss-en-text">${escHtml(m.entry.en)}</em>` : ''}
                  <br/><span style="font-size:0.82rem;color:#385742;">形态：${escHtml(m.tags.join('；'))}</span>
                </div>
              `).join('')}
            </div>`;
          }
        }
        const normQ = Morph.normalizeQuery(cleanQ.replace(/^-/, ''));
        const filtered = normQ
          ? Morph.ENDING_GUIDE.filter((g) => Morph.normalizeQuery(g.end).includes(normQ) || g.matches.some((m) => m.toLowerCase().includes(normQ)))
          : Morph.ENDING_GUIDE;
        html += `
          <div class="table-wrap">
            <table class="grammar-table">
              <thead><tr><th>常见古典词尾</th><th>可能对应的语法形态（名词 / 动词）</th></tr></thead>
              <tbody>
                ${filtered.map((g) => `<tr><td class="lat-cell row-label">${escHtml(g.end)}</td><td>${g.matches.map(escHtml).join('<br/>')}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        `;
        out.innerHTML = html;
      };
      renderEndingResults('');
      $('#labEndingInput').addEventListener('input', (e) => renderEndingResults(e.target.value));
      return;
    }

    const posFilter = state.labKind === 'noun' ? 'n.' : state.labKind === 'adj' ? 'adj.' : 'v.';
    const allCandidates = DICT.filter((e) => {
      if (e.pos !== posFilter) return false;
      if (posFilter === 'n.') return !!Morph.declineNoun(e);
      if (posFilter === 'adj.') return !!Morph.declineAdjective(e);
      return !!Morph.conjugateVerb(e);
    });
    const irregCount = allCandidates.filter((e) => irregMap.has(e.id)).length;
    const candidates = state.labOnlyIrreg ? allCandidates.filter((e) => irregMap.has(e.id)) : allCandidates;

    const defaults = { noun: 'rex', adj: 'bonus', verb: 'amo' };
    let active = candidates.find((c) => c.id === state.labSelectedId) || candidates.find((c) => c.id === defaults[state.labKind]) || candidates[0];
    if (!active) return;
    state.labSelectedId = active.id;

    let extraControls = '';
    if (state.labKind === 'verb') {
      extraControls = `
        <div style="display:flex;gap:0.3rem;margin-left:auto;">
          <button class="seg-btn ${state.labVerbMood === 'indicative' ? 'active' : ''}" data-lab-mood="indicative">陈述式</button>
          <button class="seg-btn ${state.labVerbMood === 'subjunctive' ? 'active' : ''}" data-lab-mood="subjunctive">虚拟式</button>
          <button class="seg-btn ${state.labVerbMood === 'nonfinite' ? 'active' : ''}" data-lab-mood="nonfinite">命令/不定/分词</button>
        </div>
      `;
    }

    selRow.innerHTML = `
      <label style="font-size:0.86rem;font-weight:600;">选择词条（共 ${candidates.length} 词）：</label>
      <select id="labWordSelect" class="lab-select">
        ${candidates.map((c) => {
          const ir = irregMap.get(c.id);
          const prefix = ir ? `${irregIcon(ir.tier)} [${ir.shortBadge}] ` : '';
          return `<option value="${escHtml(c.id)}" ${c.id === active.id ? 'selected' : ''}>${escHtml(prefix + c.lemma)} — ${escHtml(c.zh.slice(0, 20))}</option>`;
        }).join('')}
      </select>
      <button class="filter-chip filter-chip-irreg ${state.labOnlyIrreg ? 'active' : ''}" id="labOnlyIrregBtn">⚠ 仅看不规则/特殊 (${irregCount})</button>
      <button class="btn btn-outline btn-sm" id="labOpenInDict">在词典中打开 →</button>
      ${extraControls}
    `;

    $('#labWordSelect').addEventListener('change', (e) => {
      state.labSelectedId = e.target.value;
      renderInflectionLab();
    });
    $('#labOnlyIrregBtn').addEventListener('click', () => {
      state.labOnlyIrreg = !state.labOnlyIrreg;
      renderInflectionLab();
    });
    $('#labOpenInDict').addEventListener('click', () => navigateTo('dictionary', { entryId: active.id }));
    $$('[data-lab-mood]', selRow).forEach((b) => {
      b.addEventListener('click', () => {
        state.labVerbMood = b.dataset.labMood;
        renderInflectionLab();
      });
    });

    const headerHtml = `
      <div style="margin-bottom:1rem;padding-bottom:0.75rem;border-bottom:1px solid #dfd5c5;">
        <span class="lat" style="font-size:1.55rem;font-weight:700;">${escHtml(active.lemma)}</span>
        ${renderIrregBadge(active, false)}
        <span class="lat" style="color:#8c231f;margin-left:0.6rem;">${escHtml(active.parts)}</span>
        <div style="font-family:monospace;font-size:0.82rem;color:#385742;margin-top:0.2rem;">古典 IPA：${escHtml(Morph.wordToClassicalIPA(active.lemma))}</div>
        <div style="font-size:0.9rem;color:var(--ink-secondary);margin-top:0.25rem;">${escHtml(active.zh)} ${active.note ? `（${escHtml(active.note)}）` : ''}</div>
        ${active.en ? `<div class="gloss-en-inline" style="margin-top:0.2rem;"><span class="en-pill">EN</span> ${escHtml(active.en)}</div>` : ''}
      </div>
    `;

    if (state.labKind === 'noun') {
      out.innerHTML = headerHtml + renderNounTableHtml(active, Morph.declineNoun(active));
    } else if (state.labKind === 'adj') {
      out.innerHTML = headerHtml + renderAdjTableHtml(active, Morph.declineAdjective(active));
    } else {
      const conj = Morph.conjugateVerb(active);
      let body = renderIrregBanner(active);
      if (state.labVerbMood === 'indicative') {
        body += renderVerbMoodHtml(conj, 'indAct', conj.isDeponent ? '陈述式（异态动词：被动形表主动义）' : (conj.isSemiDeponent ? '陈述式（半异态：完成系被动形表主动义）' : (conj.isImpersonal ? '陈述式（无人称：仅第三人称单数）' : '陈述式 · 主动语态 (Indicātīvus Āctīvus)')), active);
        if (conj.indPass) {
          body += renderVerbMoodHtml(conj, 'indPass', conj.isImpersonalPassive ? '陈述式 · 无人称被动（不及物动词仅用第三人称单数中性，如 pugnātur / ventum est）' : '陈述式 · 被动语态 (Indicātīvus Passīvus)', active);
        }
      } else if (state.labVerbMood === 'subjunctive') {
        body += renderVerbMoodHtml(conj, 'subjAct', conj.isDeponent ? '虚拟式（异态动词）' : (conj.isSemiDeponent ? '虚拟式（半异态：完成系被动形表主动义）' : (conj.isImpersonal ? '虚拟式（无人称：仅第三人称单数）' : '虚拟式 · 主动语态 (Coniūnctīvus Āctīvus)')), active);
        if (conj.subjPass) {
          body += renderVerbMoodHtml(conj, 'subjPass', conj.isImpersonalPassive ? '虚拟式 · 无人称被动（仅第三人称单数中性）' : '虚拟式 · 被动语态 (Coniūnctīvus Passīvus)', active);
        }
      } else {
        body += renderVerbNonFiniteHtml(conj, active);
      }
      out.innerHTML = headerHtml + body;
    }
  }

  // ---- Interactive Grammar Quiz & Unlimited Dynamic Inflection Drill ----
  function startQuiz(cat) {
    state.quizCategory = cat;
    const pool = cat === '全部' ? QUIZ_BANK : QUIZ_BANK.filter((q) => q.category === cat);
    state.quizQuestions = pool.slice();
    state.quizIdx = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuizView();
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generateDrillQuestion(filter) {
    const pools = {
      noun: DICT.filter((e) => e.pos === 'n.' && Morph.declineNoun(e)),
      adj: DICT.filter((e) => e.pos === 'adj.' && Morph.declineAdjective(e)),
      verb: DICT.filter((e) => e.pos === 'v.' && Morph.conjugateVerb(e))
    };
    let candidates = [];
    if (filter === 'irreg') {
      candidates = [...pools.noun, ...pools.adj, ...pools.verb].filter((e) => irregMap.has(e.id));
    } else if (filter === 'noun' || filter === 'adj' || filter === 'verb') {
      candidates = pools[filter];
    } else {
      // Blend irregular & regular entries so drills stay rich and challenging
      const all = [...pools.noun, ...pools.adj, ...pools.verb];
      const irregOnly = all.filter((e) => irregMap.has(e.id));
      candidates = Math.random() < 0.45 && irregOnly.length ? irregOnly : all;
    }

    for (let attempt = 0; attempt < 40; attempt++) {
      const entry = pickRandom(candidates);
      if (!entry) break;
      const ir = irregMap.get(entry.id);

      if (entry.pos === 'n.') {
        const dec = Morph.declineNoun(entry);
        if (!dec) continue;
        const slots = [];
        const irregSlots = [];
        for (const numKey of ['sg', 'pl']) {
          const numZh = numKey === 'sg' ? '单数' : '复数';
          dec[numKey].forEach((cell, ci) => {
            if (!cell.text || cell.text === '—' || cell.text.startsWith('(')) return;
            if (numKey === 'sg' && ci === 0) return; // don't trivially ask Nom Sg
            const item = { label: `${numZh} ${dec.cases[ci]}`, answer: cell.text };
            slots.push(item);
            if (ir && ir.nounCells && ir.nounCells[numKey] && ir.nounCells[numKey][ci]) irregSlots.push(item);
          });
        }
        const chosen = (filter === 'irreg' && irregSlots.length) ? pickRandom(irregSlots) : pickRandom(slots);
        if (chosen) return { entry, targetLabel: chosen.label, expected: chosen.answer };
      } else if (entry.pos === 'adj.') {
        const dec = Morph.declineAdjective(entry);
        if (!dec) continue;
        const slots = [];
        const irregSlots = [];
        const gZh = { m: '阳性', f: '阴性', n: '中性' };
        for (const numKey of ['sg', 'pl']) {
          const numZh = numKey === 'sg' ? '单数' : '复数';
          for (const g of ['m', 'f', 'n']) {
            dec[numKey][g].forEach((cell, ci) => {
              if (!cell.text || cell.text === '—') return;
              if (numKey === 'sg' && g === 'm' && ci === 0) return;
              const item = { label: `${gZh[g]} · ${numZh} ${dec.cases[ci]}`, answer: cell.text };
              slots.push(item);
              if (ir && ir.adjCells && ir.adjCells[numKey] && ir.adjCells[numKey][g] && ir.adjCells[numKey][g][ci]) irregSlots.push(item);
            });
          }
        }
        if (dec.comp) {
          const compNom = dec.comp.split(',')[0].trim();
          const item = { label: '比较级（阳性单数主格）', answer: compNom };
          slots.push(item);
          if (ir && ir.adjCells && ir.adjCells.comp) irregSlots.push(item);
        }
        if (dec.sup) {
          const supNom = dec.sup.split(',')[0].trim();
          const item = { label: '最高级（阳性单数主格）', answer: supNom };
          slots.push(item);
          if (ir && ir.adjCells && ir.adjCells.sup) irregSlots.push(item);
        }
        if (dec.adv) {
          const item = { label: '派生副词', answer: dec.adv };
          slots.push(item);
          if (ir && ir.adjCells && ir.adjCells.adv) irregSlots.push(item);
        }
        const chosen = (filter === 'irreg' && irregSlots.length) ? pickRandom(irregSlots) : pickRandom(slots);
        if (chosen) return { entry, targetLabel: chosen.label, expected: chosen.answer };
      } else if (entry.pos === 'v.') {
        const conj = Morph.conjugateVerb(entry);
        if (!conj) continue;
        const tenseZh = { pres: '现在时', impf: '未完成时', fut: '将来时', perf: '完成时', plup: '过去完成时', futp: '将来完成时' };
        const persZh = ['1s (ego)', '2s (tū)', '3s (is/ea/id)', '1p (nōs)', '2p (vōs)', '3p (eī)'];
        const groups = [
          ['indAct', conj.isDeponent ? '陈述异态' : '陈述主动'],
          ['subjAct', conj.isDeponent ? '虚拟异态' : '虚拟主动'],
          ...(conj.indPass ? [['indPass', conj.isImpersonalPassive ? '陈述无人称被动' : '陈述被动']] : [])
        ];
        const slots = [];
        const irregSlots = [];
        for (const [gk, gLabel] of groups) {
          const grp = conj[gk];
          if (!grp) continue;
          for (const t of Object.keys(grp)) {
            if (!Array.isArray(grp[t])) continue;
            grp[t].forEach((val, pi) => {
              if (!val || val === '—' || val.startsWith('(')) return;
              if (gk === 'indAct' && t === 'pres' && pi === 0) return;
              const item = { label: `${gLabel} · ${tenseZh[t]} · ${persZh[pi]}`, answer: val };
              slots.push(item);
              if (ir && ir.verbCells && ir.verbCells[gk] && ir.verbCells[gk][t] && ir.verbCells[gk][t][pi]) irregSlots.push(item);
            });
          }
        }
        if (conj.imp && conj.imp.sg && conj.imp.sg !== '—') {
          const item = { label: '命令式单数 (2s)', answer: conj.imp.sg };
          slots.push(item);
          if (ir && ir.verbCells && ir.verbCells.imp) irregSlots.push(item);
        }
        if (conj.inf && conj.inf.presAct && conj.inf.presAct !== '—') {
          const item = { label: '现在主动不定式', answer: conj.inf.presAct.split(' (')[0].trim() };
          slots.push(item);
          if (ir && ir.verbCells && ir.verbCells.infPresAct) irregSlots.push(item);
        }
        const chosen = (filter === 'irreg' && irregSlots.length) ? pickRandom(irregSlots) : pickRandom(slots);
        if (chosen) return { entry, targetLabel: chosen.label, expected: chosen.answer };
      }
    }
    return null;
  }

  function startNextDrill() {
    state.drillCurrent = generateDrillQuestion(state.drillFilter);
    state.drillAnswered = false;
    state.drillHintShown = false;
    renderQuizView();
    setTimeout(() => {
      const inp = $('#drillAnswerInput');
      if (inp) inp.focus();
    }, 30);
  }

  function renderQuizView() {
    $$('#quizModeTabs [data-quiz-mode]').forEach((b) => b.classList.toggle('active', b.dataset.quizMode === state.quizMode));

    if (state.quizMode === 'drill') {
      const drillFilters = [
        { k: 'all', lbl: '全部词类混合' },
        { k: 'irreg', lbl: `⚠ 专攻不规则/特殊词 (${irregMap.size})` },
        { k: 'noun', lbl: '名词变格 (I–V)' },
        { k: 'adj', lbl: '形容词与比较级' },
        { k: 'verb', lbl: '动词变位' }
      ];
      $('#quizFilters').innerHTML = drillFilters.map((f) => `
        <button class="filter-chip ${f.k === 'irreg' ? 'filter-chip-irreg' : ''} ${state.drillFilter === f.k ? 'active' : ''}" data-drill-filter="${f.k}">${escHtml(f.lbl)}</button>
      `).join('');

      if (!state.drillCurrent) state.drillCurrent = generateDrillQuestion(state.drillFilter);
      const q = state.drillCurrent;
      if (!q) return;

      const stage = $('#quizStage');
      const hintStr = state.drillHintShown
        ? `提示：首字母 <strong>${escHtml(q.expected.slice(0, Math.min(3, q.expected.length)))}…</strong>（共 ${q.expected.split(' / ')[0].length} 字母）`
        : '';

      stage.innerHTML = `
        <div class="drill-card">
          <div class="drill-stats-row">
            <span>已练习 <strong>${state.drillTotal}</strong> 题 · 正确率 <strong>${state.drillTotal ? Math.round((state.drillCorrect / state.drillTotal) * 100) : 0}%</strong></span>
            <span class="drill-streak">🔥 当前连对：${state.drillStreak}</span>
          </div>
          <div class="drill-word-banner">
            <div>
              <span class="drill-lemma">${escHtml(q.entry.lemma)}</span>
              ${renderIrregBadge(q.entry, false)}
              <span class="pos-pill" style="margin-left:0.4rem;">${escHtml(q.entry.pos)}</span>
            </div>
            <div class="lat" style="color:var(--ink-secondary);margin-top:0.2rem;">${escHtml(q.entry.parts)}</div>
            <div style="font-size:0.88rem;color:var(--ink-secondary);margin-top:0.2rem;">释义：${escHtml(q.entry.zh)}</div>
            ${q.entry.en ? `<div class="gloss-en-inline" style="margin-top:0.15rem;"><span class="en-pill">EN</span> ${escHtml(q.entry.en)}</div>` : ''}
            <div class="drill-target-pill">请写出：${escHtml(q.targetLabel)}</div>
          </div>

          <div class="drill-input-row">
            <input type="text" id="drillAnswerInput" class="drill-input" placeholder="输入古典拉丁词形（可不标长元音，标对更有加成）…" autocomplete="off" ${state.drillAnswered ? 'disabled' : ''} />
            <button class="btn btn-primary" id="drillSubmitBtn" ${state.drillAnswered ? 'disabled' : ''}>检查答案</button>
            <button class="btn btn-outline btn-sm" id="drillHintBtn" ${state.drillAnswered ? 'disabled' : ''}>提示</button>
            <button class="btn btn-ghost btn-sm" id="drillSkipBtn">换一题 ↻</button>
          </div>
          <div class="drill-macron-bar">
            <span>长元音快捷输入：</span>
            ${['ā', 'ē', 'ī', 'ō', 'ū', 'ȳ'].map((ch) => `<button type="button" class="macron-key" data-insert-macron="${ch}">${ch}</button>`).join('')}
            ${hintStr ? `<span style="margin-left:0.6rem;color:var(--laurel);">${hintStr}</span>` : ''}
          </div>
          <div class="drill-feedback" id="drillFeedback" hidden></div>
        </div>
      `;
      return;
    }

    const categories = ['全部', ...Array.from(new Set(QUIZ_BANK.map((q) => q.category)))];
    $('#quizFilters').innerHTML = categories.map((cat) => `
      <button class="filter-chip ${state.quizCategory === cat ? 'active' : ''}" data-quiz-cat="${escHtml(cat)}">${escHtml(cat)}</button>
    `).join('');

    if (state.quizQuestions.length === 0) {
      startQuiz(state.quizCategory);
      return;
    }

    const stage = $('#quizStage');
    if (state.quizIdx >= state.quizQuestions.length) {
      const pct = Math.round((state.quizScore / state.quizQuestions.length) * 100);
      stage.innerHTML = `
        <div class="quiz-card" style="text-align:center;padding:2rem;">
          <div style="font-family:Cinzel,serif;font-size:2.2rem;color:#8c231f;font-weight:700;">${state.quizScore} / ${state.quizQuestions.length}</div>
          <p style="font-size:1.05rem;margin:0.5rem 0 1.2rem;">正确率 <strong>${pct}%</strong> · ${pct >= 85 ? 'Optime! 你的古典语法功底相当扎实！' : 'Bene! 结合系统语法表格复习错题会进步飞快。'}</p>
          <button class="btn btn-primary" id="quizRestartBtn">重新开始本组练习</button>
        </div>
      `;
      $('#quizRestartBtn').addEventListener('click', () => startQuiz(state.quizCategory));
      return;
    }

    const q = state.quizQuestions[state.quizIdx];
    stage.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-meta-row">
          <span>专题：<strong>${escHtml(q.category)}</strong></span>
          <span>第 ${state.quizIdx + 1} / ${state.quizQuestions.length} 题 · 当前得分 ${state.quizScore}</span>
        </div>
        <div class="quiz-prompt">${escHtml(q.prompt)}</div>
        <div class="quiz-options">
          ${q.options.map((opt, idx) => `<button class="quiz-opt" data-opt-idx="${idx}">${String.fromCharCode(65 + idx)}. ${escHtml(opt)}</button>`).join('')}
        </div>
        <div class="quiz-feedback" id="quizFeedback" hidden></div>
      </div>
    `;
  }

  function evaluateDrillAnswer() {
    if (state.drillAnswered || !state.drillCurrent) return;
    const inp = $('#drillAnswerInput');
    const fb = $('#drillFeedback');
    if (!inp || !fb) return;
    const userRaw = inp.value.trim();
    if (!userRaw) {
      showToast('请先输入拉丁词形，或点击“换一题”跳过');
      return;
    }
    const q = state.drillCurrent;
    const accepted = q.expected.split(/\s*\/\s*/).map((s) => s.replace(/[()]/g, '').trim()).filter(Boolean);
    const exactMatch = accepted.some((a) => a.toLowerCase() === userRaw.toLowerCase());
    const normMatch = accepted.some((a) => Morph.normalizeQuery(a) === Morph.normalizeQuery(userRaw));

    state.drillAnswered = true;
    state.drillTotal++;
    inp.disabled = true;
    const submitBtn = $('#drillSubmitBtn');
    if (submitBtn) submitBtn.disabled = true;

    if (normMatch) {
      state.drillCorrect++;
      state.drillStreak++;
    } else {
      state.drillStreak = 0;
    }

    const ir = irregMap.get(q.entry.id);
    fb.hidden = false;
    fb.className = `drill-feedback ${normMatch ? 'is-ok' : 'is-wrong'}`;
    fb.innerHTML = `
      <div style="font-weight:700;margin-bottom:0.4rem;">
        ${exactMatch
          ? '✓ Optime! 词形与古典长元音完全准确！'
          : (normMatch
            ? `✓ 词形正确！标准古典长元音写作：<span class="lat" style="font-size:1.15rem;">${escHtml(q.expected)}</span>`
            : `✕ 答案有误。标准古典形态应为：<span class="lat" style="font-size:1.2rem;">${escHtml(q.expected)}</span>`)}
      </div>
      ${ir ? `<div style="font-size:0.84rem;margin-bottom:0.55rem;"><strong>${irregIcon(ir.tier)} ${escHtml(ir.badge)}：</strong>${escHtml(ir.summary)}</div>` : ''}
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" id="drillNextBtn">下一题 (Enter) →</button>
        <button class="btn btn-outline btn-sm" data-open-dict-entry="${escHtml(q.entry.id)}">查看完整范式表 →</button>
      </div>
    `;
    const nextBtn = $('#drillNextBtn');
    if (nextBtn) nextBtn.focus();
  }

  /* ========================================================================
     DICTIONARY MODULE
     ======================================================================== */
  function searchDictionary(query, posFilter, letterFilter) {
    const qRaw = (query || '').trim();
    const qNorm = Morph.normalizeQuery(qRaw);
    const isLatinQuery = /^[a-zāēīōūȳ\s-]+$/i.test(qRaw);

    let morph = null;
    const morphEntryIds = new Set();
    if (qRaw && isLatinQuery && !qRaw.includes(' ')) {
      morph = Morph.analyzeWord(qRaw, morphIndex, dictMap);
      morph.matches.forEach((m) => morphEntryIds.add(m.entry.id));
    }

    let pool = DICT;
    if (posFilter && posFilter !== 'all') {
      pool = pool.filter((e) => e.pos === posFilter);
    }
    if (letterFilter && letterFilter !== 'all') {
      pool = pool.filter((e) => Morph.normalizeQuery(e.lemma).startsWith(letterFilter.toLowerCase()));
    }
    if (state.dictFilterIrreg) {
      pool = pool.filter((e) => irregMap.has(e.id));
    }
    if (state.dictFilterGreek) {
      pool = pool.filter((e) => !!e.greek);
    }
    if (state.dictFilterDeriv) {
      pool = pool.filter((e) => !!e.derivatives);
    }

    if (!qRaw) {
      return { results: pool, morph: null };
    }

    const qLower = qRaw.toLowerCase();
    const escRe = qLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const enWordRe = qLower.length >= 2 && /^[a-z\s'-]+$/i.test(qLower) ? new RegExp(`\\b${escRe}\\b`, 'i') : null;
    const scored = [];
    for (const e of pool) {
      const lemNorm = Morph.normalizeQuery(e.lemma);
      const partsNorm = Morph.normalizeQuery(e.parts);
      const enLower = e.en ? e.en.toLowerCase() : '';
      let score = 0;

      const irInfo = irregMap.get(e.id);
      if (lemNorm === qNorm) score = 100;
      else if (morphEntryIds.has(e.id)) score = 92;
      else if (lemNorm.startsWith(qNorm)) score = 80;
      else if (enWordRe && enWordRe.test(enLower)) score = 74;
      else if (e.zh.includes(qRaw) || (e.note && e.note.includes(qRaw))) score = 70;
      else if (enLower && enLower.includes(qLower)) score = 69;
      else if (irInfo && (irInfo.badge.includes(qRaw) || irInfo.summary.includes(qRaw))) score = 69;
      else if (partsNorm.includes(qNorm)) score = 60;
      else if (e.greek && (
        e.greek.form.toLowerCase().includes(qLower) ||
        e.greek.roman.toLowerCase().includes(qLower) ||
        e.greek.gloss.includes(qRaw)
      )) score = 68;
      else if (e.derivatives && (
        (e.derivatives.en && e.derivatives.en.some((d) => d.toLowerCase().includes(qLower))) ||
        (e.derivatives.romance && e.derivatives.romance.toLowerCase().includes(qLower)) ||
        (e.derivatives.latin && Morph.normalizeQuery(e.derivatives.latin).includes(qNorm))
      )) score = 64;

      if (score > 0) scored.push({ entry: e, score });
    }

    scored.sort((a, b) => b.score - a.score || Morph.normalizeQuery(a.entry.lemma).localeCompare(Morph.normalizeQuery(b.entry.lemma)));
    return { results: scored.map((s) => s.entry), morph };
  }

  function initDictionaryControls() {
    $('#dictStatsPill').textContent = `${DICT.length} 核心词条 · ${morphIndex.size.toLocaleString()} 屈折词形 · ${irregMap.size} 特殊/不规则词`;
    const irregChip = $('#dictFilterIrreg');
    if (irregChip) irregChip.textContent = `⚠ 不规则/特殊词 (${irregMap.size})`;

    // Classical Latin Alphabet Bar (complete A–Z with visible absence of J!)
    const letters = ['全部', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'NO_J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'Z'];
    $('#dictAlphaBar').innerHTML = letters.map((lt) => {
      if (lt === 'NO_J') {
        return `<button class="alpha-btn alpha-noj" data-noj="1" title="古典拉丁语没有字母 J（辅音 /j/ 写作 I）"><s>J</s></button>`;
      }
      const val = lt === '全部' ? 'all' : lt;
      const tip = (lt === 'Y' || lt === 'Z') ? ' title="公元前1世纪引入，专用于希腊语借词"' : '';
      return `<button class="alpha-btn ${state.dictLetter === val ? 'active' : ''}" data-letter="${val}"${tip}>${lt}</button>`;
    }).join('');

    const inp = $('#dictSearchInput');
    const clearBtn = $('#dictClearBtn');
    inp.addEventListener('input', () => {
      state.dictQuery = inp.value;
      state.dictPageSize = 160;
      clearBtn.hidden = !inp.value;
      renderDictionaryView();
    });
    clearBtn.addEventListener('click', () => {
      inp.value = '';
      state.dictQuery = '';
      state.dictPageSize = 160;
      clearBtn.hidden = true;
      renderDictionaryView();
    });

    $('#dictPosFilters').addEventListener('click', (e) => {
      if (e.target.closest('#dictFilterIrreg')) {
        state.dictFilterIrreg = !state.dictFilterIrreg;
        state.dictPageSize = 160;
        $('#dictFilterIrreg').classList.toggle('active', state.dictFilterIrreg);
        renderDictionaryView();
        return;
      }
      if (e.target.closest('#dictFilterGreek')) {
        state.dictFilterGreek = !state.dictFilterGreek;
        state.dictPageSize = 160;
        $('#dictFilterGreek').classList.toggle('active', state.dictFilterGreek);
        renderDictionaryView();
        return;
      }
      if (e.target.closest('#dictFilterDeriv')) {
        state.dictFilterDeriv = !state.dictFilterDeriv;
        state.dictPageSize = 160;
        $('#dictFilterDeriv').classList.toggle('active', state.dictFilterDeriv);
        renderDictionaryView();
        return;
      }
      const btn = e.target.closest('[data-pos]');
      if (!btn) return;
      state.dictPos = btn.dataset.pos;
      state.dictPageSize = 160;
      $$('#dictPosFilters .filter-chip[data-pos]').forEach((b) => b.classList.toggle('active', b.dataset.pos === state.dictPos));
      renderDictionaryView();
    });

    $('#dictAlphaBar').addEventListener('click', (e) => {
      const noj = e.target.closest('[data-noj]');
      if (noj) {
        showToast('古典拉丁语无字母 J：请点 I 检索 Iūlius、iam、iūs、iubeō 等词！');
        return;
      }
      const btn = e.target.closest('[data-letter]');
      if (!btn) return;
      state.dictLetter = btn.dataset.letter;
      state.dictPageSize = 160;
      $$('#dictAlphaBar .alpha-btn').forEach((b) => b.classList.toggle('active', b.dataset.letter === state.dictLetter));
      renderDictionaryView();
    });
  }

  function renderDictionaryView(opts) {
    const clearBtn = $('#dictClearBtn');
    if (clearBtn) clearBtn.hidden = !state.dictQuery;

    const { results, morph } = searchDictionary(state.dictQuery, state.dictPos, state.dictLetter);

    // Morphological Banner
    const banner = $('#dictMorphBanner');
    if (state.dictQuery.trim() && (Morph.hasNonClassicalJ(state.dictQuery) || (morph && morph.matches.length > 0))) {
      let bHtml = '';
      if (Morph.hasNonClassicalJ(state.dictQuery)) {
        bHtml += `<div style="color:#8c231f;margin-bottom:0.4rem;"><strong>古典正字提示：</strong>古典拉丁语没有字母 <code>j</code>，已自动将您的输入按古典辅音 <code>i</code> 进行匹配。</div>`;
      }
      if (morph && morph.matches.length > 0) {
        bHtml += `<div><strong>智能词形还原：</strong><span class="lat" style="font-size:1.15rem;font-weight:700;">${escHtml(morph.clean)}</span> <span style="font-family:monospace;color:#385742;">${escHtml(morph.ipa)}</span>`;
        if (morph.enclitic) {
          bHtml += ` <span class="pos-pill" style="background:#f9ebe9;color:#8c231f;">含附着词 ${escHtml(morph.enclitic.suffix)}</span>`;
        }
        bHtml += `</div><div class="morph-tags">` + morph.matches.map((m) => `
          <button class="morph-chip" data-select-entry="${escHtml(m.entry.id)}">
            <strong class="lat">${escHtml(m.entry.lemma)}</strong>
            ${renderIrregBadge(m.entry, true)}
            <span style="color:#7c7062;">(${escHtml(m.entry.pos)})</span>
            <span style="color:#385742;">${escHtml(m.tags.slice(0, 3).join(' / '))}</span>
          </button>
        `).join('') + `</div>`;
      }
      banner.innerHTML = bHtml;
      banner.hidden = false;
    } else {
      banner.hidden = true;
    }

    // List column with incremental pagination (no silent truncation!)
    $('#dictResultCount').textContent = `找到 ${results.length} 个古典词条`;
    const listEl = $('#dictResultsList');
    if (results.length === 0) {
      listEl.innerHTML = `<div style="padding:2rem 1rem;text-align:center;color:#7c7062;">未找到匹配词条，请尝试清除词性/字母筛选或输入不同关键词。</div>`;
    } else {
      let activeIdx = results.findIndex((r) => r.id === state.dictActiveId);
      if (activeIdx === -1) {
        state.dictActiveId = results[0].id;
        activeIdx = 0;
      }
      if (activeIdx >= state.dictPageSize) {
        state.dictPageSize = Math.ceil((activeIdx + 1) / 160) * 160;
      }
      const visible = results.slice(0, state.dictPageSize);
      const remaining = results.length - visible.length;
      listEl.innerHTML = visible.map((e) => {
        const ir = irregMap.get(e.id);
        return `
        <div class="dict-row ${e.id === state.dictActiveId ? 'active' : ''} ${ir ? `is-irreg-row tier-${escHtml(ir.tier)}` : ''}" data-select-entry="${escHtml(e.id)}">
          <div class="dict-row-top">
            <span class="dict-headword">
              ${escHtml(e.lemma)}
              ${renderIrregBadge(e, true)}
              ${e.greek ? '<span class="mini-badge mini-badge-greek" title="含古希腊语词源">希</span>' : ''}
              ${e.derivatives ? '<span class="mini-badge mini-badge-deriv" title="含英语/罗曼语衍生词">衍</span>' : ''}
              ${e.era ? `<span class="mini-badge mini-badge-era">${escHtml(e.era)}</span>` : ''}
            </span>
            <span class="pos-pill">${escHtml(e.pos)}</span>
          </div>
          <div class="dict-parts">${escHtml(e.parts)}</div>
          <div class="dict-zh-brief">${escHtml(e.zh)}</div>
          ${e.en ? `<div class="dict-en-brief"><span class="en-pill">EN</span> ${escHtml(e.en)}</div>` : ''}
        </div>
      `;
      }).join('') + (remaining > 0 ? `
        <div class="dict-load-more-bar">
          <button type="button" class="btn btn-outline btn-sm" id="dictLoadMoreBtn">显示更多 (+${Math.min(160, remaining)}，剩余 ${remaining} 条)</button>
          <button type="button" class="btn btn-ghost btn-sm" id="dictLoadAllBtn">展开全部 ${results.length} 条</button>
        </div>
      ` : '');

      if (opts && opts.scrollToActive) {
        requestAnimationFrame(() => {
          const activeRow = $('.dict-row.active', listEl);
          if (activeRow) activeRow.scrollIntoView({ block: 'nearest' });
        });
      }
    }

    renderDictDetail(state.dictActiveId);
  }

  function renderDictDetail(entryId) {
    const panel = $('#dictDetailPanel');
    const entry = dictMap.get(entryId);
    if (!entry) return;

    const inVocab = state.vocab.has(entry.id);
    const ipa = Morph.wordToClassicalIPA(entry.lemma);
    const ipaEccl = Morph.wordToEcclesiasticalIPA(entry.lemma);
    const citations = citationMap.get(entry.id) || [];

    // Paradigm generation
    let paradigmHtml = '';
    if (entry.pos === 'n.') {
      const dec = Morph.declineNoun(entry);
      if (dec) {
        paradigmHtml = `<div class="detail-section"><h4>完整名词变格表 (Dēclīnātiō)</h4>${renderNounTableHtml(entry, dec)}</div>`;
      }
    } else if (entry.pos === 'adj.') {
      const dec = Morph.declineAdjective(entry);
      if (dec) {
        paradigmHtml = `<div class="detail-section"><h4>完整形容词变格与比较级</h4>${renderAdjTableHtml(entry, dec)}</div>`;
      }
    } else if (entry.pos === 'v.') {
      const conj = Morph.conjugateVerb(entry);
      if (conj) {
        const tabs = [
          { k: 'indAct', lbl: conj.isDeponent ? '陈述异态' : (conj.isSemiDeponent ? '陈述 (半异态)' : (conj.isImpersonal ? '陈述 (无人称)' : '陈述主动')) },
          ...(conj.indPass ? [{ k: 'indPass', lbl: conj.isImpersonalPassive ? '陈述被动 (无人称3s)' : '陈述被动' }] : []),
          { k: 'subjAct', lbl: conj.isDeponent ? '虚拟异态' : (conj.isSemiDeponent ? '虚拟 (半异态)' : (conj.isImpersonal ? '虚拟 (无人称)' : '虚拟主动')) },
          ...(conj.subjPass ? [{ k: 'subjPass', lbl: conj.isImpersonalPassive ? '虚拟被动 (无人称3s)' : '虚拟被动' }] : []),
          { k: 'nonfinite', lbl: '命令/不定/分词' }
        ];
        if (!tabs.some((t) => t.k === state.dictVerbTab)) state.dictVerbTab = 'indAct';
        const tabBar = `<div style="display:flex;flex-wrap:wrap;gap:0.28rem;margin-bottom:0.75rem;">` +
          tabs.map((t) => `<button class="filter-chip ${state.dictVerbTab === t.k ? 'active' : ''}" data-dict-vtab="${t.k}">${t.lbl}</button>`).join('') +
          `</div>`;
        const tableHtml = state.dictVerbTab === 'nonfinite'
          ? renderVerbNonFiniteHtml(conj, entry)
          : renderVerbMoodHtml(conj, state.dictVerbTab, tabs.find((t) => t.k === state.dictVerbTab).lbl, entry);
        paradigmHtml = `<div class="detail-section"><h4>完整动词变位表 (Coniugātiō)</h4>${renderIrregBanner(entry)}${tabBar}${tableHtml}</div>`;
      }
    } else if (entry.forms && Object.keys(entry.forms).length > 0) {
      paradigmHtml = `
        <div class="detail-section">
          <h4>全部屈折与变体形式</h4>
          ${renderIrregBanner(entry)}
          <div class="table-wrap"><table class="grammar-table">
            <thead><tr><th>形式</th><th>语法标注</th></tr></thead>
            <tbody>${Object.entries(entry.forms).map(([f, lbl]) => `<tr><td class="lat-cell">${escHtml(f)}</td><td>${escHtml(lbl)}</td></tr>`).join('')}</tbody>
          </table></div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="detail-header">
        <div>
          <div class="detail-lemma">
            ${escHtml(entry.lemma)}
            <span class="pos-pill" style="vertical-align:middle;font-size:0.8rem;">${escHtml(entry.pos)}</span>
            ${renderIrregBadge(entry, false)}
            ${entry.era ? `<span class="mini-badge mini-badge-era" style="font-size:0.75rem;">${escHtml(entry.era)}</span>` : ''}
          </div>
          <div class="detail-parts">${escHtml(entry.parts)}</div>
          <div class="dual-ipa-grid">
            <div class="ipa-pill-card ipa-classical">
              <div class="ipa-card-head">
                <span class="ipa-pill-label">古典复原读音 (Restitūta)</span>
                ${renderSpeakBtn(entry.lemma, 'classical', '试听')}
              </div>
              <span class="ipa-pill-val">${escHtml(ipa)}</span>
            </div>
            <div class="ipa-pill-card ipa-eccl">
              <div class="ipa-card-head">
                <span class="ipa-pill-label">教会拉丁读音 (Ecclēsiastica)</span>
                ${renderSpeakBtn(entry.lemma, 'eccl', '试听')}
              </div>
              <span class="ipa-pill-val">${escHtml(ipaEccl)}</span>
            </div>
          </div>
        </div>
        <button class="btn ${inVocab ? 'btn-laurel' : 'btn-outline'} btn-sm" data-toggle-vocab="${escHtml(entry.id)}">
          ${inVocab ? '★ 已在生词本' : '☆ 加入生词本'}
        </button>
      </div>

      <div class="detail-section">
        <h4>中英释义 (Dēfīnītiō · 中文 / English)</h4>
        <p class="detail-zh-main">${escHtml(entry.zh)}</p>
        ${entry.en ? `<p class="detail-en-main"><span class="en-pill">EN</span> <span>${escHtml(entry.en)}</span></p>` : ''}
      </div>

      ${entry.greek ? `
        <div class="detail-section">
          <h4>古希腊语词源 (Etymologia Graeca)</h4>
          <div class="etym-greek-box">
            <span class="greek-script">${escHtml(entry.greek.form)}</span>
            <span class="greek-roman">${escHtml(entry.greek.roman)}</span>
            <span class="greek-type-tag">${escHtml(entry.greek.type)}</span>
            <div style="margin-top:0.35rem;color:#27445c;">${escHtml(entry.greek.gloss)}</div>
          </div>
        </div>
      ` : ''}

      ${entry.derivatives ? `
        <div class="detail-section">
          <h4>跨语言衍生词 (Dērīvāta)</h4>
          <div class="deriv-box">
            ${entry.derivatives.en && entry.derivatives.en.length ? `
              <div style="font-size:0.78rem;font-weight:700;color:#385742;">英语衍生词：</div>
              <div class="deriv-chips">${entry.derivatives.en.map((d) => `<span class="deriv-chip">${escHtml(d)}</span>`).join('')}</div>
            ` : ''}
            ${entry.derivatives.romance ? `<div class="deriv-meta-line"><strong>罗曼语演变：</strong>${escHtml(entry.derivatives.romance)}</div>` : ''}
            ${entry.derivatives.latin ? `<div class="deriv-meta-line"><strong>拉丁同族词：</strong><span class="lat">${escHtml(entry.derivatives.latin)}</span></div>` : ''}
          </div>
        </div>
      ` : ''}

      ${entry.note ? `
        <div class="detail-section">
          <h4>语法与历史注记</h4>
          <div class="detail-note-box">${escHtml(entry.note)}</div>
        </div>
      ` : ''}

      ${paradigmHtml}

      ${citations.length ? `
        <div class="detail-section">
          <h4>原著文献真实用例（点击直达语境）</h4>
          ${citations.map((c) => `
            <div class="citation-card" data-jump-work="${escHtml(c.workId)}" data-jump-num="${escHtml(c.num)}">
              <span class="citation-lat">${escHtml(c.latin)}</span>
              <div class="citation-zh">${escHtml(c.zh)}</div>
              <div class="citation-src">—— ${escHtml(c.author)}, ${escHtml(c.workTitle)} (§${escHtml(c.num)}) →</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  /* ========================================================================
     CLASSICS READER VIEW (句句对应 + Click-to-Lookup)
     ======================================================================== */
  function renderClassicsView() {
    // Update era filter tab counts & active state
    const eraCounts = {
      all: WORKS.length,
      classical: WORKS.filter((w) => w.era === 'classical').length,
      bible: WORKS.filter((w) => w.era === 'bible').length,
      medieval: WORKS.filter((w) => w.era === 'medieval').length,
      hymn: WORKS.filter((w) => w.era === 'hymn').length
    };
    const eraNames = {
      all: `全部时期 (${eraCounts.all})`,
      classical: `古典时期 · 黄金/白银 (${eraCounts.classical})`,
      bible: `圣经 · 武加大译本 (${eraCounts.bible})`,
      medieval: `中世纪拉丁诗歌 (${eraCounts.medieval})`,
      hymn: `拉丁圣颂 (${eraCounts.hymn})`
    };
    $$('#eraFilterBar .era-tab').forEach((btn) => {
      const era = btn.dataset.era;
      btn.textContent = eraNames[era] || btn.textContent;
      btn.classList.toggle('active', era === state.activeEra);
    });

    const visibleWorks = state.activeEra === 'all' ? WORKS : WORKS.filter((w) => w.era === state.activeEra);
    if (!visibleWorks.some((w) => w.id === state.activeWorkId) && visibleWorks.length > 0) {
      state.activeWorkId = visibleWorks[0].id;
    }

    // Work shelf
    $('#worksShelf').innerHTML = visibleWorks.map((w) => `
      <button class="work-card ${w.id === state.activeWorkId ? 'active' : ''}" data-work-id="${escHtml(w.id)}">
        <div class="work-card-genre">
          <span class="era-badge era-badge-${escHtml(w.era)}">${escHtml(w.eraLabel)}</span>
          <span>${escHtml(w.difficulty)}</span>
        </div>
        <div class="work-card-title">${escHtml(w.title)}</div>
        <div class="work-card-zh">${escHtml(w.titleZh)}</div>
        <div class="work-card-author">${escHtml(w.authorZh)} · ${escHtml(w.date)}</div>
      </button>
    `).join('');

    const work = WORKS.find((w) => w.id === state.activeWorkId) || visibleWorks[0];
    if (!work) return;

    const showMacronsNow = work.preserveOriginal ? true : state.readerMacrons;

    // Header
    $('#readerHeader').innerHTML = `
      <h2 class="reader-title-lat">${escHtml(formatDisplayLatin(work.title, showMacronsNow))}</h2>
      <div class="reader-title-zh">${escHtml(work.titleZh)} · ${escHtml(work.authorZh)}（<span class="lat">${escHtml(work.author)}</span>）</div>
      <div class="reader-meta-tags">
        <span class="era-badge era-badge-${escHtml(work.era)}" style="font-size:0.78rem;padding:0.2rem 0.65rem;">${escHtml(work.eraLabel)}</span>
        <span class="pill-subtle">${escHtml(work.genre)}</span>
        <span class="pill-subtle">时期：${escHtml(work.date)}</span>
        <span class="pill-subtle">难度：${escHtml(work.difficulty)}</span>
        ${work.meterName ? `<span class="pill-subtle">格律：${escHtml(work.meterName)}</span>` : ''}
        <span class="pill-subtle">共 ${work.sentences.length} 组句句对应</span>
      </div>
      <p class="reader-intro">${escHtml(work.intro)}</p>
      <div class="historical-notice-banner ${work.preserveOriginal ? '' : 'classical-notice'}">
        <strong>${work.preserveOriginal ? '历史原文保留声明：' : '古典正字声明：'}</strong>
        <span>${escHtml(work.periodBadge)}</span>
        ${work.preserveOriginal ? `<button class="grammar-jump-chip" data-jump-grammar="phonology-classical-vs-ecclesiastical">对比古典/教会读音 →</button>` : ''}
      </div>
    `;

    // Show macrons toggle ONLY for classical texts (historical texts preserve original unmacronized text!)
    const macronsWrap = $('#readerMacronsToggleWrap');
    if (macronsWrap) macronsWrap.style.display = work.preserveOriginal ? 'none' : 'inline-flex';

    // Show scansion toggle only for poetry
    const scansionWrap = $('#readerScansionToggleWrap');
    if (scansionWrap) scansionWrap.style.display = work.isPoetry ? 'inline-flex' : 'none';

    // Sentences
    const container = $('#readerSentences');
    container.classList.toggle('blur-zh', state.readerBlurZh);
    const layoutClass = state.readerLayout === 'parallel' ? 'layout-parallel' : 'layout-interlinear';

    container.innerHTML = work.sentences.map((s) => {
      const isFocused = state.focusedSentenceNum === s.num;
      const pronMode = work.defaultPron === 'ecclesiastical' ? 'eccl' : 'classical';
      return `
        <article class="sentence-pair ${layoutClass} ${isFocused ? 'focused' : ''}" data-num="${escHtml(s.num)}">
          <div class="pair-columns">
            <div class="pair-tools">
              <span class="pair-num" title="句段编号">${escHtml(s.num)}</span>
              ${renderSpeakBtn(s.latin.replace(/\n/g, ' '), pronMode, '')}
            </div>
            <div>
              <div class="pair-lat">${tokenizeLatinHtml(s.latin, showMacronsNow)}</div>
              ${(work.isPoetry && state.readerScansion && s.scansion) ? `<div class="pair-scansion">${escHtml(s.scansion).replace(/\n/g, '<br/>')}</div>` : ''}
            </div>
            <div class="pair-zh" title="${state.readerBlurZh ? '点击显示/隐藏译文' : ''}">${escHtml(s.zh).replace(/\n/g, '<br/>')}</div>
          </div>
          ${(state.readerNotes && s.note) ? `
            <div class="pair-note">
              <span class="pair-note-head">语法与历史注疏：</span>${escHtml(formatDisplayLatin(s.note, showMacronsNow))}
              ${s.grammarId ? `<button class="grammar-jump-chip" data-jump-grammar="${escHtml(s.grammarId)}">相关语法：${escHtml(s.grammarLabel || '查看章节')} →</button>` : ''}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
    // Sync dynamic reader toolbar height so sticky Word Inspector never overlaps
    requestAnimationFrame(() => {
      const tb = $('.reader-toolbar');
      if (tb) {
        document.documentElement.style.setProperty('--reader-toolbar-h', tb.offsetHeight + 'px');
      }
    });
  }

  function inspectClickedWord(rawWord, wordEl) {
    $$('.lat-word.selected').forEach((el) => el.classList.remove('selected'));
    if (wordEl) wordEl.classList.add('selected');

    const activeWork = WORKS.find((w) => w.id === state.activeWorkId);
    const preferEccl = activeWork && activeWork.defaultPron === 'ecclesiastical';
    const showMacronsNow = (activeWork && activeWork.preserveOriginal) ? true : state.readerMacrons;

    const analysis = Morph.analyzeWord(rawWord, morphIndex, dictMap);
    const inspector = $('#wordInspector');
    const body = $('#inspectorBody');
    inspector.classList.add('mobile-open');
    inspector.scrollTop = 0;
    inspector.classList.remove('inspector-flash');
    void inspector.offsetWidth;
    inspector.classList.add('inspector-flash');
    setTimeout(() => inspector.classList.remove('inspector-flash'), 450);

    const ecclLine = `<div class="inspector-ipa" style="color:#5b3463;">${preferEccl ? '★ ' : ''}教会读音：${escHtml(analysis.ipaEccl)}</div>`;
    const classLine = `<div class="inspector-ipa">${!preferEccl ? '★ ' : ''}古典复原：${escHtml(analysis.ipa)}</div>`;

    let html = `
      <div class="inspector-token-box">
        <div class="inspector-clicked-word">${escHtml(formatDisplayLatin(analysis.clean, showMacronsNow))}</div>
        ${preferEccl ? ecclLine + classLine : classLine + ecclLine}
        ${analysis.enclitic ? `<div class="inspector-analysis-pill" style="background:#f9ebe9;border-color:#dfbab6;color:#8c231f;">附着词 ${escHtml(analysis.enclitic.suffix)}：${escHtml(analysis.enclitic.meaning)}</div>` : ''}
        ${analysis.medievalNote ? `<div class="inspector-analysis-pill" style="background:#f2eaf6;border-color:#d7c1e0;color:#5b3463;">${escHtml(analysis.medievalNote)}</div>` : ''}
        ${analysis.hadJ && activeWork && activeWork.preserveOriginal ? `<div class="inspector-analysis-pill" style="background:#f2eaf6;border-color:#d7c1e0;color:#5b3463;">历史原文拼写含 j（古典作 i）</div>` : ''}
      </div>
    `;

    if (analysis.matches.length === 0) {
      html += `<div class="inspector-entry-card"><p>暂未在索引中匹配到该词，您可前往词典检索相近词干。</p>
        <button class="btn btn-outline btn-sm" data-open-dict-query="${escHtml(analysis.clean)}">去词典检索 →</button></div>`;
    } else {
      html += analysis.matches.map((m) => {
        const e = m.entry;
        const inVocab = state.vocab.has(e.id);
        const ir = irregMap.get(e.id);
        return `
          <div class="inspector-entry-card">
            <div class="inspector-entry-head">
              <span class="inspector-entry-lemma">${escHtml(e.lemma)} ${renderIrregBadge(e, true)} ${e.era ? `<span class="mini-badge mini-badge-era">${escHtml(e.era)}</span>` : ''}</span>
              <span class="pos-pill">${escHtml(e.pos)}</span>
            </div>
            <div class="inspector-entry-parts">${escHtml(e.parts)}</div>
            ${ir ? `<div class="irreg-inspector-alert tier-${escHtml(ir.tier)}"><strong>${irregIcon(ir.tier)} ${escHtml(ir.badge)}：</strong>${escHtml(ir.summary)}</div>` : ''}
            <div style="margin-bottom:0.45rem;">
              ${m.tags.slice(0, 4).map((t) => `<span class="inspector-analysis-pill">${escHtml(t)}</span>`).join('')}
            </div>
            <p class="inspector-entry-zh">${escHtml(e.zh)}</p>
            ${e.en ? `<p class="inspector-entry-en"><span class="en-pill">EN</span> ${escHtml(e.en)}</p>` : ''}
            ${e.greek ? `<div style="font-size:0.78rem;color:#1d4e75;background:#f1f7fb;padding:0.35rem 0.55rem;border-radius:5px;margin-bottom:0.45rem;"><strong>希腊词源（${escHtml(e.greek.type)}）：</strong>${escHtml(e.greek.form)} <em>${escHtml(e.greek.roman)}</em> — ${escHtml(e.greek.gloss)}</div>` : ''}
            ${e.derivatives && e.derivatives.en ? `<div style="font-size:0.77rem;color:#2e4f38;background:#f3f8f4;padding:0.32rem 0.55rem;border-radius:5px;margin-bottom:0.5rem;"><strong>英语衍生：</strong>${escHtml(e.derivatives.en.slice(0, 6).join(', '))}</div>` : ''}
            ${e.note ? `<p style="font-size:0.78rem;color:#584e43;margin:0 0 0.6rem;">注：${escHtml(e.note)}</p>` : ''}
            <div class="inspector-entry-actions">
              <button class="btn ${inVocab ? 'btn-laurel' : 'btn-outline'} btn-sm" data-toggle-vocab="${escHtml(e.id)}">${inVocab ? '★ 已收藏' : '☆ 生词本'}</button>
              <button class="btn btn-primary btn-sm" data-open-dict-entry="${escHtml(e.id)}">词典详情与词源 →</button>
            </div>
          </div>
        `;
      }).join('');
    }

    body.innerHTML = html;
  }

  /* ========================================================================
     VOCABULARY NOTEBOOK & FLASHCARDS
     ======================================================================== */
  function renderNotebookView() {
    const entries = Array.from(state.vocab).map((id) => dictMap.get(id)).filter(Boolean);
    const grid = $('#notebookGrid');
    const fcStage = $('#flashcardStage');

    if (entries.length === 0) {
      fcStage.hidden = true;
      state.flashcardActive = false;
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:3rem 1.5rem;background:#fffdf9;border:1px dashed #c8bba6;border-radius:14px;">
          <div class="empty-roman">LIBELLUS</div>
          <p style="color:#584e43;margin-bottom:1.1rem;">你的古典生词本目前为空。你可以在「快速词典」或「经典原著」点击任意单词将其收藏，或一键载入 12 个古典核心高频词。</p>
          <button class="btn btn-primary" id="emptySeedBtn">载入 12 个古典核心高频词</button>
        </div>
      `;
      const btn = $('#emptySeedBtn');
      if (btn) btn.addEventListener('click', seedStarterVocab);
      return;
    }

    if (state.flashcardActive) {
      renderFlashcardStage();
    } else {
      fcStage.hidden = true;
    }

    grid.innerHTML = entries.map((e) => `
      <article class="vocab-card">
        <div class="dict-row-top">
          <span class="dict-headword">${escHtml(e.lemma)} ${renderIrregBadge(e, true)}</span>
          <span class="pos-pill">${escHtml(e.pos)}</span>
        </div>
        <div class="dict-parts">${escHtml(e.parts)}</div>
        <div style="font-family:monospace;font-size:0.78rem;color:#385742;">${escHtml(Morph.wordToClassicalIPA(e.lemma))}</div>
        <p style="margin:0.35rem 0 0.2rem;font-size:0.88rem;color:var(--ink-primary);">${escHtml(e.zh)}</p>
        ${e.en ? `<p class="vocab-en"><span class="en-pill">EN</span> ${escHtml(e.en)}</p>` : ''}
        <div style="margin-top:auto;display:flex;gap:0.45rem;">
          <button class="btn btn-outline btn-sm" data-open-dict-entry="${escHtml(e.id)}">词典详情</button>
          <button class="btn btn-ghost btn-sm" data-remove-vocab="${escHtml(e.id)}">移除</button>
        </div>
      </article>
    `).join('');
  }

  function renderFlashcardStage() {
    const fcStage = $('#flashcardStage');
    const list = state.flashcardList;
    if (!list.length) {
      fcStage.hidden = true;
      return;
    }
    fcStage.hidden = false;
    const entry = list[state.flashcardIdx % list.length];
    fcStage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
        <span style="font-size:0.84rem;color:#7c7062;">闪卡复习 · 第 ${state.flashcardIdx + 1} / ${list.length} 张</span>
        <button class="btn btn-ghost btn-sm" id="closeFlashcardsBtn">结束复习 ✕</button>
      </div>
      <div class="flashcard-face" id="flashcardFace">
        <div class="flashcard-word">${escHtml(entry.lemma)}</div>
        <div style="font-family:monospace;color:#385742;font-size:0.86rem;">${escHtml(Morph.wordToClassicalIPA(entry.lemma))}</div>
        ${state.flashcardFlipped ? `
          <div class="lat" style="color:#8c231f;font-size:1.05rem;">${escHtml(entry.parts)} · [${escHtml(entry.pos)}]</div>
          <div style="font-family:'Noto Serif SC',serif;font-size:1.1rem;margin-top:0.3rem;">${escHtml(entry.zh)}</div>
          ${entry.en ? `<div class="detail-en-main" style="justify-content:center;margin-top:0.2rem;"><span class="en-pill">EN</span> <span>${escHtml(entry.en)}</span></div>` : ''}
          ${entry.note ? `<div style="font-size:0.82rem;color:var(--ink-secondary);">${escHtml(entry.note)}</div>` : ''}
        ` : `<div style="font-size:0.84rem;color:var(--ink-muted);margin-top:0.5rem;">点击卡片翻转查看主式与中英释义</div>`}
      </div>
      <div style="display:flex;justify-content:center;gap:0.65rem;margin-top:1rem;">
        <button class="btn btn-outline btn-sm" id="fcPrevBtn">← 上一张</button>
        <button class="btn btn-primary btn-sm" id="fcFlipBtn">${state.flashcardFlipped ? '隐藏释义' : '翻转看释义'}</button>
        <button class="btn btn-outline btn-sm" id="fcNextBtn">下一张 →</button>
      </div>
    `;
  }

  function seedStarterVocab() {
    const starter = ['virtus', 'imperium', 'tempus', 'animus', 'ius', 'iulius', 'amo', 'dico', 'fero', 'sequor', 'magnus', 'omnis'];
    let added = 0;
    starter.forEach((id) => {
      if (dictMap.has(id) && !state.vocab.has(id)) {
        state.vocab.add(id);
        added++;
      }
    });
    saveSet(LS_VOCAB, state.vocab);
    updateVocabBadge();
    showToast(`已载入 ${added} 个古典拉丁核心词汇！`);
    renderNotebookView();
  }

  /* ========================================================================
     GLOBAL QUICK SEARCH MODAL (Ctrl+K / /)
     ======================================================================== */
  function openQuickModal() {
    const modal = $('#quickSearchModal');
    const inp = $('#modalSearchInput');
    modal.hidden = false;
    inp.value = '';
    renderModalResults('');
    setTimeout(() => inp.focus(), 30);
  }

  function closeQuickModal() {
    $('#quickSearchModal').hidden = true;
  }

  function renderModalResults(q) {
    const box = $('#modalSearchResults');
    const trimmed = (q || '').trim();
    if (!trimmed) {
      box.innerHTML = `
        <div style="padding:0.8rem 0.9rem;color:#7c7062;font-size:0.85rem;">
          输入任意拉丁词（支持屈折变体如 <span class="lat">virumque</span>、<span class="lat">abūtēre</span>）、中文释义或语法主题（如“虚拟式”、“独立夺格”）。
        </div>
      `;
      return;
    }

    const { results, morph } = searchDictionary(trimmed, 'all', 'all');
    const norm = Morph.normalizeQuery(trimmed);
    const matchingLessons = allLessons.filter((l) =>
      l.title.includes(trimmed) || Morph.normalizeQuery(l.latinTitle).includes(norm) || l.lead.includes(trimmed)
    ).slice(0, 4);

    let html = '';
    if (morph && morph.matches.length > 0) {
      const m0 = morph.matches[0];
      html += `<div style="padding:0.5rem 0.85rem;background:#faf3e1;border-radius:6px;margin-bottom:0.35rem;font-size:0.82rem;">
        <strong>词形还原：</strong><span class="lat">${escHtml(morph.clean)}</span> → <strong>${escHtml(m0.entry.lemma)}</strong>（${escHtml(m0.tags.slice(0, 3).join(' / '))}）
      </div>`;
    }

    if (results.length > 0) {
      html += `<div style="padding:0.3rem 0.85rem;font-size:0.74rem;font-weight:700;color:#7c7062;">词典词条</div>`;
      html += results.slice(0, 8).map((e) => `
        <button class="modal-item" data-modal-dict="${escHtml(e.id)}">
          <div>
            <strong class="lat" style="font-size:1.08rem;">${escHtml(e.lemma)}</strong>
            ${renderIrregBadge(e, true)}
            <span class="pos-pill" style="margin-left:0.35rem;">${escHtml(e.pos)}</span>
            <span style="font-size:0.84rem;color:var(--ink-secondary);margin-left:0.5rem;">${escHtml(e.zh.slice(0, 38))}</span>
            ${e.en ? `<div class="gloss-en-inline" style="margin-top:0.15rem;"><span class="en-pill">EN</span> ${escHtml(e.en)}</div>` : ''}
          </div>
          <span style="font-size:0.78rem;color:#8c231f;">词典 →</span>
        </button>
      `).join('');
    }

    if (matchingLessons.length > 0) {
      html += `<div style="padding:0.45rem 0.85rem 0.25rem;font-size:0.74rem;font-weight:700;color:#7c7062;">系统语法专题</div>`;
      html += matchingLessons.map((l) => `
        <button class="modal-item" data-modal-lesson="${escHtml(l.id)}">
          <div>
            <strong>${escHtml(l.title)}</strong>
            <span class="lat" style="font-size:0.86rem;color:#7c7062;margin-left:0.4rem;">${escHtml(l.latinTitle)}</span>
          </div>
          <span style="font-size:0.78rem;color:#385742;">语法 →</span>
        </button>
      `).join('');
    }

    if (!html) {
      html = `<div style="padding:1.2rem;text-align:center;color:#7c7062;font-size:0.88rem;">未找到与“${escHtml(trimmed)}”直接匹配的内容。</div>`;
    }
    box.innerHTML = html;
    state.modalActiveIdx = 0;
    updateModalActiveItem();
  }

  function updateModalActiveItem() {
    const items = $$('#modalSearchResults .modal-item');
    if (!items.length) return;
    if (state.modalActiveIdx < 0) state.modalActiveIdx = items.length - 1;
    if (state.modalActiveIdx >= items.length) state.modalActiveIdx = 0;
    items.forEach((it, idx) => {
      const isAct = idx === state.modalActiveIdx;
      it.classList.toggle('kbd-active', isAct);
      if (isAct) it.scrollIntoView({ block: 'nearest' });
    });
  }

  function downloadTextFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ========================================================================
     GLOBAL EVENT WIRING
     ======================================================================== */
  function bindEvents() {
    // Top nav & Home pillar cards
    document.addEventListener('click', (e) => {
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) {
        e.preventDefault();
        navigateTo(navTarget.dataset.nav);
        return;
      }

      // Vocab toggle button anywhere
      const vocabBtn = e.target.closest('[data-toggle-vocab]');
      if (vocabBtn) {
        const id = vocabBtn.dataset.toggleVocab;
        toggleVocab(id);
        if (state.view === 'dictionary') renderDictDetail(state.dictActiveId);
        if (state.view === 'classics') {
          const selWord = $('.lat-word.selected');
          if (selWord) inspectClickedWord(selWord.dataset.word, selWord);
        }
        return;
      }

      // Open dict entry from Inspector or Notebook
      const openDict = e.target.closest('[data-open-dict-entry]');
      if (openDict) {
        navigateTo('dictionary', { entryId: openDict.dataset.openDictEntry });
        return;
      }
      const openDictQ = e.target.closest('[data-open-dict-query]');
      if (openDictQ) {
        navigateTo('dictionary', { query: openDictQ.dataset.openDictQuery });
        return;
      }

      // Jump to work citation from Dictionary
      const cite = e.target.closest('[data-jump-work]');
      if (cite) {
        navigateTo('classics', { workId: cite.dataset.jumpWork, sentenceNum: cite.dataset.jumpNum });
        return;
      }

      // Jump to grammar section from Classics Reader
      const gJump = e.target.closest('[data-jump-grammar]');
      if (gJump) {
        navigateTo('grammar', { lessonId: gJump.dataset.jumpGrammar });
        return;
      }

      // Pronunciation audio playback anywhere
      const speakBtn = e.target.closest('[data-speak-text]');
      if (speakBtn) {
        e.stopPropagation();
        speakLatin(speakBtn.dataset.speakText, speakBtn.dataset.speakMode || 'classical', speakBtn);
        return;
      }
    });

    // Mobile menu
    $('#mobileMenuBtn').addEventListener('click', () => {
      $('.main-nav').classList.toggle('open');
    });

    // Grammar events
    $$('[data-grammar-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.grammarTab = btn.dataset.grammarTab;
        renderGrammarView();
        syncUrlHash(false);
      });
    });

    $('#grammarToc').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lesson-id]');
      if (!btn) return;
      state.grammarTab = 'lessons';
      state.activeLessonId = btn.dataset.lessonId;
      renderGrammarView();
      syncUrlHash(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $('#lessonPager').addEventListener('click', (e) => {
      const jump = e.target.closest('[data-lesson-jump]');
      if (jump) {
        state.activeLessonId = jump.dataset.lessonJump;
        renderGrammarView();
        syncUrlHash(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (e.target.closest('[data-goto-quiz]')) {
        state.grammarTab = 'quiz';
        renderGrammarView();
        syncUrlHash(false);
      }
    });

    $('#toggleHighlightEndings').addEventListener('change', (e) => {
      state.highlightEndings = e.target.checked;
      $('#lessonArticle').classList.toggle('highlight-endings', state.highlightEndings);
    });

    $('#toggleGrammarMacrons').addEventListener('change', (e) => {
      state.grammarMacrons = e.target.checked;
      renderGrammarLesson();
    });

    $('#markLessonDoneBtn').addEventListener('click', () => {
      if (state.doneLessons.has(state.activeLessonId)) {
        state.doneLessons.delete(state.activeLessonId);
      } else {
        state.doneLessons.add(state.activeLessonId);
        showToast('太棒了！已标记本节语法已掌握');
      }
      saveSet(LS_DONE_LESSONS, state.doneLessons);
      renderGrammarView();
    });

    // Lab kind switch
    $$('[data-lab-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.labKind = btn.dataset.labKind;
        renderInflectionLab();
        syncUrlHash(true);
      });
    });

    // Quiz & Dynamic Drill events
    const modeTabs = $('#quizModeTabs');
    if (modeTabs) {
      modeTabs.addEventListener('click', (e) => {
        const b = e.target.closest('[data-quiz-mode]');
        if (!b) return;
        state.quizMode = b.dataset.quizMode;
        if (state.quizMode === 'drill' && !state.drillCurrent) {
          state.drillCurrent = generateDrillQuestion(state.drillFilter);
        }
        renderQuizView();
        syncUrlHash(true);
      });
    }

    $('#quizFilters').addEventListener('click', (e) => {
      const db = e.target.closest('[data-drill-filter]');
      if (db) {
        state.drillFilter = db.dataset.drillFilter;
        startNextDrill();
        return;
      }
      const b = e.target.closest('[data-quiz-cat]');
      if (!b) return;
      startQuiz(b.dataset.quizCat);
    });

    $('#quizStage').addEventListener('click', (e) => {
      const macKey = e.target.closest('[data-insert-macron]');
      if (macKey) {
        const inp = $('#drillAnswerInput');
        if (inp && !inp.disabled) {
          const pos = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
          const end = inp.selectionEnd != null ? inp.selectionEnd : pos;
          const ch = macKey.dataset.insertMacron;
          inp.value = inp.value.slice(0, pos) + ch + inp.value.slice(end);
          inp.focus();
          inp.setSelectionRange(pos + ch.length, pos + ch.length);
        }
        return;
      }
      if (e.target.closest('#drillSubmitBtn')) {
        evaluateDrillAnswer();
        return;
      }
      if (e.target.closest('#drillHintBtn')) {
        state.drillHintShown = true;
        renderQuizView();
        const inp = $('#drillAnswerInput');
        if (inp) inp.focus();
        return;
      }
      if (e.target.closest('#drillSkipBtn') || e.target.closest('#drillNextBtn')) {
        startNextDrill();
        return;
      }
      const optBtn = e.target.closest('[data-opt-idx]');
      if (optBtn && !state.quizAnswered) {
        state.quizAnswered = true;
        const chosen = Number(optBtn.dataset.optIdx);
        const q = state.quizQuestions[state.quizIdx];
        const isCorrect = chosen === q.answer;
        if (isCorrect) state.quizScore++;
        $$('.quiz-opt', $('#quizStage')).forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.optIdx);
          if (idx === q.answer) b.classList.add('correct');
          else if (idx === chosen) b.classList.add('wrong');
        });
        const fb = $('#quizFeedback');
        fb.hidden = false;
        fb.innerHTML = `
          <div style="font-weight:700;color:${isCorrect ? '#385742' : '#8c231f'};margin-bottom:0.35rem;">
            ${isCorrect ? '✓ 回答正确！(Optime!)' : '✕ 回答有误，请看解析：'}
          </div>
          <p style="margin:0 0 0.75rem;">${escHtml(q.explanation)}</p>
          <button class="btn btn-primary btn-sm" id="quizNextBtn">${state.quizIdx + 1 < state.quizQuestions.length ? '下一题 →' : '查看成绩单 →'}</button>
        `;
        return;
      }
      if (e.target.closest('#quizNextBtn')) {
        state.quizIdx++;
        state.quizAnswered = false;
        renderQuizView();
      }
    });

    $('#quizStage').addEventListener('keydown', (e) => {
      if (e.target && e.target.id === 'drillAnswerInput' && e.key === 'Enter') {
        e.preventDefault();
        if (!state.drillAnswered) evaluateDrillAnswer();
        else startNextDrill();
      }
    });

    // Dictionary list & pagination & morph chip & verb tab clicks
    $('#dictResultsList').addEventListener('click', (e) => {
      if (e.target.closest('#dictLoadMoreBtn')) {
        state.dictPageSize += 160;
        renderDictionaryView();
        return;
      }
      if (e.target.closest('#dictLoadAllBtn')) {
        state.dictPageSize = DICT.length;
        renderDictionaryView();
        return;
      }
      const row = e.target.closest('[data-select-entry]');
      if (!row) return;
      state.dictActiveId = row.dataset.selectEntry;
      state.dictVerbTab = 'indAct';
      $$('.dict-row').forEach((r) => r.classList.toggle('active', r.dataset.selectEntry === state.dictActiveId));
      renderDictDetail(state.dictActiveId);
      syncUrlHash(true);
    });

    $('#dictMorphBanner').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-select-entry]');
      if (!chip) return;
      ensureEntryVisibleInDictFilters(chip.dataset.selectEntry);
      state.dictActiveId = chip.dataset.selectEntry;
      state.dictVerbTab = 'indAct';
      renderDictionaryView({ scrollToActive: true });
      syncUrlHash(true);
    });

    $('#dictDetailPanel').addEventListener('click', (e) => {
      const vtab = e.target.closest('[data-dict-vtab]');
      if (!vtab) return;
      state.dictVerbTab = vtab.dataset.dictVtab;
      renderDictDetail(state.dictActiveId);
    });

    // Classics Reader events
    $('#eraFilterBar').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-era]');
      if (!tab) return;
      state.activeEra = tab.dataset.era;
      state.focusedSentenceNum = null;
      renderClassicsView();
      syncUrlHash(true);
    });

    $('#worksShelf').addEventListener('click', (e) => {
      const card = e.target.closest('[data-work-id]');
      if (!card) return;
      state.activeWorkId = card.dataset.workId;
      state.focusedSentenceNum = null;
      renderClassicsView();
      syncUrlHash(false);
    });

    $('#layoutParallelBtn').addEventListener('click', () => {
      state.readerLayout = 'parallel';
      $('#layoutParallelBtn').classList.add('active');
      $('#layoutInterlinearBtn').classList.remove('active');
      renderClassicsView();
    });
    $('#layoutInterlinearBtn').addEventListener('click', () => {
      state.readerLayout = 'interlinear';
      $('#layoutInterlinearBtn').classList.add('active');
      $('#layoutParallelBtn').classList.remove('active');
      renderClassicsView();
    });

    $('#readerToggleMacrons').addEventListener('change', (e) => {
      state.readerMacrons = e.target.checked;
      renderClassicsView();
    });
    $('#readerToggleNotes').addEventListener('change', (e) => {
      state.readerNotes = e.target.checked;
      renderClassicsView();
    });
    $('#readerToggleScansion').addEventListener('change', (e) => {
      state.readerScansion = e.target.checked;
      renderClassicsView();
    });
    $('#readerToggleBlurZh').addEventListener('change', (e) => {
      state.readerBlurZh = e.target.checked;
      $('#readerSentences').classList.toggle('blur-zh', state.readerBlurZh);
    });

    $('#readerSentences').addEventListener('click', (e) => {
      const wordEl = e.target.closest('.lat-word');
      if (wordEl) {
        const pair = wordEl.closest('.sentence-pair');
        if (pair) {
          state.focusedSentenceNum = pair.dataset.num;
          $$('.sentence-pair.focused').forEach((p) => p.classList.remove('focused'));
          pair.classList.add('focused');
        }
        inspectClickedWord(wordEl.dataset.word, wordEl);
        return;
      }

      const zhEl = e.target.closest('.pair-zh');
      if (zhEl && state.readerBlurZh) {
        zhEl.classList.toggle('revealed');
        return;
      }

      const pair = e.target.closest('.sentence-pair');
      if (pair) {
        state.focusedSentenceNum = pair.dataset.num;
        $$('.sentence-pair.focused').forEach((p) => p.classList.remove('focused'));
        pair.classList.add('focused');
      }
    });

    $('#closeInspectorBtn').addEventListener('click', () => {
      $('#wordInspector').classList.remove('mobile-open');
    });

    // Notebook, Backup & Flashcards events
    $('#seedStarterVocabBtn').addEventListener('click', seedStarterVocab);
    $('#clearVocabBtn').addEventListener('click', () => {
      if (state.vocab.size === 0) return;
      if (!window.confirm(`确定清空生词本中的全部 ${state.vocab.size} 个拉丁词吗？\n建议清空前先点击“备份 (.json)”保存。`)) return;
      state.vocab.clear();
      saveSet(LS_VOCAB, state.vocab);
      updateVocabBadge();
      state.flashcardActive = false;
      renderNotebookView();
      showToast('已清空生词本');
    });
    const exportAnkiBtn = $('#exportAnkiBtn');
    if (exportAnkiBtn) {
      exportAnkiBtn.addEventListener('click', () => {
        const entries = Array.from(state.vocab).map((id) => dictMap.get(id)).filter(Boolean);
        if (!entries.length) {
          showToast('生词本为空，请先收藏词汇再导出！');
          return;
        }
        const escTsv = (s) => String(s || '').replace(/[\t\r\n]+/g, ' ');
        const lines = entries.map((e) => {
          const front = escTsv(e.lemma);
          const back = escTsv(`${e.parts} [${e.pos}] · 古典 ${Morph.wordToClassicalIPA(e.lemma)} / 教会 ${Morph.wordToEcclesiasticalIPA(e.lemma)} — ${e.zh}${e.en ? ' | EN: ' + e.en : ''}${e.note ? '（' + e.note + '）' : ''}`);
          const tags = escTsv(['latina-classica', irregMap.has(e.id) ? 'irregular' : ''].filter(Boolean).join(' '));
          return `${front}\t${back}\t${tags}`;
        });
        downloadTextFile('latina-classica-anki.tsv', '\uFEFF' + lines.join('\n'), 'text/tab-separated-values;charset=utf-8');
        showToast(`已导出 ${entries.length} 张 Anki 闪卡 (.tsv)！`);
      });
    }
    const exportJsonBtn = $('#exportJsonBtn');
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => {
        const payload = {
          app: 'LATINA_CLASSICA',
          version: 1,
          exportedAt: new Date().toISOString(),
          vocab: Array.from(state.vocab),
          doneLessons: Array.from(state.doneLessons)
        };
        downloadTextFile('latina-classica-backup.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
        showToast(`已备份 ${state.vocab.size} 个生词与 ${state.doneLessons.size} 节学习进度！`);
      });
    }
    const importJsonBtn = $('#importJsonBtn');
    const importJsonInput = $('#importJsonInput');
    if (importJsonBtn && importJsonInput) {
      importJsonBtn.addEventListener('click', () => importJsonInput.click());
      importJsonInput.addEventListener('change', () => {
        const file = importJsonInput.files && importJsonInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            let addedV = 0;
            let addedL = 0;
            if (Array.isArray(parsed.vocab)) {
              parsed.vocab.forEach((id) => {
                if (dictMap.has(id) && !state.vocab.has(id)) {
                  state.vocab.add(id);
                  addedV++;
                }
              });
            }
            if (Array.isArray(parsed.doneLessons)) {
              parsed.doneLessons.forEach((id) => {
                if (lessonMap.has(id) && !state.doneLessons.has(id)) {
                  state.doneLessons.add(id);
                  addedL++;
                }
              });
            }
            saveSet(LS_VOCAB, state.vocab);
            saveSet(LS_DONE_LESSONS, state.doneLessons);
            updateVocabBadge();
            renderNotebookView();
            showToast(`导入成功：新增 ${addedV} 个生词、${addedL} 节学习进度！`);
          } catch (_) {
            showToast('备份文件格式无法识别，请选择本站导出的 .json 文件。');
          }
          importJsonInput.value = '';
        };
        reader.readAsText(file, 'utf-8');
      });
    }
    $('#startFlashcardsBtn').addEventListener('click', () => {
      const list = Array.from(state.vocab).map((id) => dictMap.get(id)).filter(Boolean);
      if (list.length === 0) {
        showToast('请先添加生词或载入核心高频词！');
        return;
      }
      state.flashcardList = list.sort(() => Math.random() - 0.5);
      state.flashcardIdx = 0;
      state.flashcardFlipped = false;
      state.flashcardActive = true;
      renderFlashcardStage();
    });

    $('#notebookGrid').addEventListener('click', (e) => {
      const rm = e.target.closest('[data-remove-vocab]');
      if (!rm) return;
      toggleVocab(rm.dataset.removeVocab);
      renderNotebookView();
    });

    $('#flashcardStage').addEventListener('click', (e) => {
      if (e.target.closest('#closeFlashcardsBtn')) {
        state.flashcardActive = false;
        $('#flashcardStage').hidden = true;
        return;
      }
      if (e.target.closest('#flashcardFace') || e.target.closest('#fcFlipBtn')) {
        state.flashcardFlipped = !state.flashcardFlipped;
        renderFlashcardStage();
        return;
      }
      if (e.target.closest('#fcNextBtn')) {
        state.flashcardIdx = (state.flashcardIdx + 1) % state.flashcardList.length;
        state.flashcardFlipped = false;
        renderFlashcardStage();
        return;
      }
      if (e.target.closest('#fcPrevBtn')) {
        state.flashcardIdx = (state.flashcardIdx - 1 + state.flashcardList.length) % state.flashcardList.length;
        state.flashcardFlipped = false;
        renderFlashcardStage();
      }
    });

    // Quick Search Modal (+ Keyboard ↑/↓/Enter navigation)
    $('#openQuickSearch').addEventListener('click', openQuickModal);
    $('#quickSearchModal').addEventListener('click', (e) => {
      if (e.target.id === 'quickSearchModal') closeQuickModal();
    });
    $('#modalSearchInput').addEventListener('input', (e) => renderModalResults(e.target.value));
    $('#modalSearchInput').addEventListener('keydown', (e) => {
      const items = $$('#modalSearchResults .modal-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.modalActiveIdx++;
        updateModalActiveItem();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.modalActiveIdx--;
        updateModalActiveItem();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const active = items[state.modalActiveIdx] || items[0];
        if (active) active.click();
      }
    });
    $('#modalSearchResults').addEventListener('click', (e) => {
      const d = e.target.closest('[data-modal-dict]');
      if (d) {
        closeQuickModal();
        navigateTo('dictionary', { entryId: d.dataset.modalDict, query: $('#modalSearchInput').value.trim() });
        return;
      }
      const l = e.target.closest('[data-modal-lesson]');
      if (l) {
        closeQuickModal();
        navigateTo('grammar', { lessonId: l.dataset.modalLesson });
      }
    });

    window.addEventListener('hashchange', applyHashRoute);

    /* ======================================================================
       STUDY SHEET & FLASHCARD EXPORT STUDIO (Tabula Memoriae)
       ====================================================================== */
    const StudySheet = window.LatinStudySheet;
    const ssState = {
      source: 'vocab',
      workId: WORKS[0] ? WORKS[0].id : '',
      presetId: 'irreg-verbs',
      customText: '',
      template: 'foldable',
      columns: 1,
      maskMode: 'none',
      duplexMirror: true,
      paradigmMode: 'core',
      quizDirection: 'latToZh',
      sortBy: 'order',
      maxWords: 0,
      showMacrons: true,
      showParts: true,
      showEn: true,
      showIrreg: true,
      showIpaClass: true,
      showIpaEccl: false,
      showGreek: false,
      showDeriv: false,
      showNote: false,
      showFreq: true,
      excludeFunctionWords: false,
      customTitle: ''
    };
    let lastBuiltSheet = null;

    function getStudySheetDeps() {
      return {
        DICT,
        WORKS,
        dictMap,
        morphIndex,
        irregMap,
        Morph,
        vocabSet: state.vocab,
        getFilteredDict: () => searchDictionary(state.dictQuery, state.dictPos, state.dictLetter).results
      };
    }

    function syncStudySheetControls() {
      $$('#ssSourceTabs [data-ss-source]').forEach((b) => b.classList.toggle('active', b.dataset.ssSource === ssState.source));
      $('#ssWorkWrap').hidden = ssState.source !== 'work';
      $('#ssPresetWrap').hidden = ssState.source !== 'preset';
      $('#ssCustomTextWrap').hidden = ssState.source !== 'customText';

      $$('#ssTemplateTabs [data-ss-template]').forEach((b) => b.classList.toggle('active', b.dataset.ssTemplate === ssState.template));
      $('#ssOptFoldable').hidden = ssState.template !== 'foldable';
      $('#ssOptFlashcards').hidden = ssState.template !== 'flashcards';
      $('#ssOptParadigms').hidden = ssState.template !== 'paradigms';
      $('#ssOptQuiz').hidden = ssState.template !== 'quiz';

      $('#ssWorkSelect').value = ssState.workId;
      $('#ssPresetSelect').value = ssState.presetId;
      $('#ssFoldCols').value = String(ssState.columns);
      $('#ssFoldMask').value = ssState.maskMode;
      $('#ssDuplexMirror').checked = ssState.duplexMirror;
      $('#ssParadigmMode').value = ssState.paradigmMode;
      $('#ssQuizDir').value = ssState.quizDirection;
      $('#ssSortBy').value = ssState.sortBy;
      $('#ssMaxWords').value = String(ssState.maxWords);
      $('#ssShowMacrons').checked = ssState.showMacrons;
      $('#ssShowParts').checked = ssState.showParts;
      $('#ssShowEn').checked = ssState.showEn;
      $('#ssShowIrreg').checked = ssState.showIrreg;
      $('#ssShowIpaClass').checked = ssState.showIpaClass;
      $('#ssShowIpaEccl').checked = ssState.showIpaEccl;
      $('#ssShowGreek').checked = ssState.showGreek;
      $('#ssShowDeriv').checked = ssState.showDeriv;
      $('#ssShowNote').checked = ssState.showNote;
      $('#ssExcludeFunc').checked = ssState.excludeFunctionWords;
    }

    function refreshStudySheetPreview() {
      if (!StudySheet) return;
      syncStudySheetControls();
      const built = StudySheet.buildStudySheet(ssState, getStudySheetDeps());
      lastBuiltSheet = built;

      const isCoreCheat = ssState.template === 'paradigms' && ssState.paradigmMode === 'core';
      const statusEl = $('#ssSourceStatus');
      if (isCoreCheat) {
        statusEl.textContent = '当前为「古典拉丁语核心语法范式总表」（五大变格 + 四大变位 + 十大不规则动词，无需依赖上方词源）';
      } else {
        const extra = built.totalAvailable > built.items.length ? `（已按上限截取前 ${built.items.length} / ${built.totalAvailable} 词）` : '';
        statusEl.textContent = `已就绪：共 ${built.items.length} 个古典词条${extra}`;
      }

      const unkEl = $('#ssUnknownHint');
      if (ssState.source === 'customText' && built.meta.unknownTokens && built.meta.unknownTokens.length) {
        unkEl.hidden = false;
        unkEl.textContent = `未匹配专名/罕见词 (${built.meta.unknownTokens.length})：${built.meta.unknownTokens.slice(0, 12).join(', ')}`;
      } else {
        unkEl.hidden = true;
      }

      const metaEl = $('#ssPreviewMeta');
      const tplNames = { foldable: '双栏对折记忆表', flashcards: '双面裁剪卡片 (2×4)', paradigms: '变格变位速查表', quiz: '空白默写卷+答案页' };
      metaEl.textContent = `实时 A4 预览 · ${tplNames[ssState.template] || ''}${isCoreCheat ? '' : ` · ${built.items.length} 词`}`;

      const addAllBtn = $('#ssAddAllToVocabBtn');
      if (addAllBtn) {
        addAllBtn.hidden = isCoreCheat || ssState.source === 'vocab' || built.items.length === 0;
      }

      const frame = $('#ssPreviewFrame');
      if (frame) {
        // Hide the standalone top print bar inside the live Studio preview iframe
        frame.srcdoc = built.standaloneHtml.replace(
          '<div class="ss-topbar-print">',
          '<div class="ss-topbar-print" style="display:none;">'
        );
      }
    }

    function openStudySheet(presetOpts) {
      if (!StudySheet) return;
      if (presetOpts) {
        Object.assign(ssState, presetOpts);
      }
      if (ssState.source === 'vocab' && state.vocab.size === 0 && !(ssState.template === 'paradigms' && ssState.paradigmMode === 'core')) {
        ssState.source = 'preset';
        ssState.presetId = 'core-50';
        showToast('生词本目前为空，已为您自动加载「原著高频核心 50 实词」，也可在左侧自由切换词源！');
      }
      $('#studySheetModal').hidden = false;
      refreshStudySheetPreview();
    }

    function closeStudySheet() {
      $('#studySheetModal').hidden = true;
    }

    // Populate works dropdown in Study Sheet Studio
    const ssWorkSel = $('#ssWorkSelect');
    if (ssWorkSel) {
      ssWorkSel.innerHTML = WORKS.map((w) => `<option value="${escHtml(w.id)}">[${escHtml(w.eraLabel)}] ${escHtml(w.title)} — ${escHtml(w.titleZh)}</option>`).join('');
    }

    // Contextual entry buttons across Header, Notebook, Classics Reader, Dictionary & Grammar
    const btnHdr = $('#openStudySheetHeader');
    if (btnHdr) {
      btnHdr.addEventListener('click', () => {
        if (state.view === 'classics') openStudySheet({ source: 'work', workId: state.activeWorkId, template: 'foldable', sortBy: 'order' });
        else if (state.view === 'grammar') openStudySheet({ template: 'paradigms', paradigmMode: 'core' });
        else if (state.view === 'dictionary') openStudySheet({ source: 'dictFilter', template: 'foldable', sortBy: 'alpha' });
        else openStudySheet({ source: 'vocab', template: 'foldable' });
      });
    }
    const btnNb = $('#openStudySheetFromNotebook');
    if (btnNb) btnNb.addEventListener('click', () => openStudySheet({ source: 'vocab', template: 'foldable' }));
    const btnWork = $('#openStudySheetFromWork');
    if (btnWork) btnWork.addEventListener('click', () => openStudySheet({ source: 'work', workId: state.activeWorkId, template: 'foldable', sortBy: 'order' }));
    const btnDict = $('#openStudySheetFromDict');
    if (btnDict) btnDict.addEventListener('click', () => openStudySheet({ source: 'dictFilter', template: 'foldable', sortBy: 'alpha' }));
    const btnGram = $('#openStudySheetFromGrammar');
    if (btnGram) btnGram.addEventListener('click', () => openStudySheet({ template: 'paradigms', paradigmMode: 'core' }));

    $('#closeStudySheetBtn').addEventListener('click', closeStudySheet);
    $('#studySheetModal').addEventListener('click', (e) => {
      if (e.target.id === 'studySheetModal') closeStudySheet();
    });

    $('#ssSourceTabs').addEventListener('click', (e) => {
      const b = e.target.closest('[data-ss-source]');
      if (!b) return;
      ssState.source = b.dataset.ssSource;
      refreshStudySheetPreview();
    });
    $('#ssTemplateTabs').addEventListener('click', (e) => {
      const b = e.target.closest('[data-ss-template]');
      if (!b) return;
      ssState.template = b.dataset.ssTemplate;
      refreshStudySheetPreview();
    });

    $('#ssWorkSelect').addEventListener('change', (e) => { ssState.workId = e.target.value; refreshStudySheetPreview(); });
    $('#ssPresetSelect').addEventListener('change', (e) => { ssState.presetId = e.target.value; refreshStudySheetPreview(); });
    $('#ssCustomText').addEventListener('input', (e) => { ssState.customText = e.target.value; refreshStudySheetPreview(); });
    $('#ssFoldCols').addEventListener('change', (e) => { ssState.columns = Number(e.target.value); refreshStudySheetPreview(); });
    $('#ssFoldMask').addEventListener('change', (e) => { ssState.maskMode = e.target.value; refreshStudySheetPreview(); });
    $('#ssDuplexMirror').addEventListener('change', (e) => { ssState.duplexMirror = e.target.checked; refreshStudySheetPreview(); });
    $('#ssParadigmMode').addEventListener('change', (e) => { ssState.paradigmMode = e.target.value; refreshStudySheetPreview(); });
    $('#ssQuizDir').addEventListener('change', (e) => { ssState.quizDirection = e.target.value; refreshStudySheetPreview(); });
    $('#ssSortBy').addEventListener('change', (e) => { ssState.sortBy = e.target.value; refreshStudySheetPreview(); });
    $('#ssMaxWords').addEventListener('change', (e) => { ssState.maxWords = Number(e.target.value); refreshStudySheetPreview(); });
    $('#ssShowMacrons').addEventListener('change', (e) => { ssState.showMacrons = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowParts').addEventListener('change', (e) => { ssState.showParts = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowEn').addEventListener('change', (e) => { ssState.showEn = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowIrreg').addEventListener('change', (e) => { ssState.showIrreg = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowIpaClass').addEventListener('change', (e) => { ssState.showIpaClass = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowIpaEccl').addEventListener('change', (e) => { ssState.showIpaEccl = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowGreek').addEventListener('change', (e) => { ssState.showGreek = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowDeriv').addEventListener('change', (e) => { ssState.showDeriv = e.target.checked; refreshStudySheetPreview(); });
    $('#ssShowNote').addEventListener('change', (e) => { ssState.showNote = e.target.checked; refreshStudySheetPreview(); });
    $('#ssExcludeFunc').addEventListener('change', (e) => { ssState.excludeFunctionWords = e.target.checked; refreshStudySheetPreview(); });
    $('#ssCustomTitle').addEventListener('input', (e) => { ssState.customTitle = e.target.value; refreshStudySheetPreview(); });

    $('#ssAddAllToVocabBtn').addEventListener('click', () => {
      if (!lastBuiltSheet || !lastBuiltSheet.items.length) return;
      let added = 0;
      lastBuiltSheet.items.forEach((it) => {
        if (!state.vocab.has(it.entry.id)) {
          state.vocab.add(it.entry.id);
          added++;
        }
      });
      saveSet(LS_VOCAB, state.vocab);
      updateVocabBadge();
      if (state.view === 'notebook') renderNotebookView();
      showToast(added > 0 ? `已将 ${added} 个新词批量收入生词本！` : '这些词条均已在您的生词本中。');
    });

    function safeExportFilename(ext) {
      const slug = (ssState.source === 'work' ? ssState.workId : (ssState.source === 'preset' ? ssState.presetId : ssState.source))
        .replace(/[^a-z0-9_-]/gi, '-');
      return `latina-classica-${ssState.template}-${slug}.${ext}`;
    }

    $('#ssBtnPrint').addEventListener('click', () => {
      if (!lastBuiltSheet) refreshStudySheetPreview();
      StudySheet.openPrintDialog(lastBuiltSheet.standaloneHtml);
    });
    $('#ssBtnHtml').addEventListener('click', () => {
      if (!lastBuiltSheet) refreshStudySheetPreview();
      downloadTextFile(safeExportFilename('html'), lastBuiltSheet.standaloneHtml, 'text/html;charset=utf-8');
      showToast('已导出离线 HTML 记忆表，双击即可离线浏览或打印成 PDF！');
    });
    $('#ssBtnCsv').addEventListener('click', () => {
      if (!lastBuiltSheet || !lastBuiltSheet.items.length) {
        showToast('当前模板无词汇列表可导出 CSV（若在“核心语法总表”，请改用打印/PDF 或离线 HTML）。');
        return;
      }
      const csv = StudySheet.buildCsvExport(lastBuiltSheet.items, ssState, getStudySheetDeps());
      downloadTextFile(safeExportFilename('csv'), csv, 'text/csv;charset=utf-8');
      showToast(`已导出 ${lastBuiltSheet.items.length} 条记录的 Excel CSV 表格！`);
    });
    $('#ssBtnMd').addEventListener('click', () => {
      if (!lastBuiltSheet || !lastBuiltSheet.items.length) {
        showToast('当前模板无词汇列表可导出 Markdown（若在“核心语法总表”，请改用打印/PDF 或离线 HTML）。');
        return;
      }
      const md = StudySheet.buildMarkdownExport(lastBuiltSheet.items, lastBuiltSheet.meta, ssState, getStudySheetDeps());
      downloadTextFile(safeExportFilename('md'), md, 'text/markdown;charset=utf-8');
      showToast(`已导出 ${lastBuiltSheet.items.length} 词的 Markdown 记忆表！`);
    });
    $('#ssBtnAnki').addEventListener('click', () => {
      if (!lastBuiltSheet || !lastBuiltSheet.items.length) {
        showToast('当前模板无词汇列表可导出 Anki 卡片。');
        return;
      }
      const tsv = StudySheet.buildAnkiTsvExport(lastBuiltSheet.items, ssState, getStudySheetDeps());
      downloadTextFile(safeExportFilename('tsv'), tsv, 'text/tab-separated-values;charset=utf-8');
      showToast(`已导出 ${lastBuiltSheet.items.length} 张 Anki 卡片包 (.tsv)！`);
    });

    document.addEventListener('keydown', (e) => {
      const ssOpen = !$('#studySheetModal').hidden;
      if (e.key === 'Escape' && ssOpen) {
        closeStudySheet();
        return;
      }
      const modalOpen = !$('#quickSearchModal').hidden;
      if (e.key === 'Escape' && modalOpen) {
        closeQuickModal();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openQuickModal();
        return;
      }
      if (e.key === '/' && !modalOpen && !ssOpen && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        openQuickModal();
      }
    });

    window.addEventListener('resize', () => {
      const tb = $('.reader-toolbar');
      if (tb && tb.offsetHeight > 0) {
        document.documentElement.style.setProperty('--reader-toolbar-h', tb.offsetHeight + 'px');
      }
    });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  function init() {
    initTheme();
    initHome();
    initDictionaryControls();
    bindEvents();
    updateVocabBadge();
    startQuiz('全部');
    if (window.location.hash) {
      applyHashRoute();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

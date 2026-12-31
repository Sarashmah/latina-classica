/* ==========================================================================
   LATĪNA CLASSICA — Study Sheet & Printable Flashcard Studio (Tabula Memoriae)
   Inspired by The Latin Lexicon (LatLex) Word Study & Flashcard Printing tools:
   - Multi-source extraction: Vocab Notebook, any of 22 Classics Works,
     Curated Irregular Presets, Current Lexicon Filters, or Custom Latin Text
   - 4 Printable Templates: Foldable Study Sheet, A4 2x4 Duplex-Mirrored Flashcards,
     Grammar & Word Paradigm Cheat Sheets, and Blank Practice Quiz + Answer Key
   - 5 Instant Exports: Print / Save PDF, Standalone HTML, Excel CSV, Markdown, Anki TSV
   ========================================================================== */

(function (global) {
  'use strict';

  const FUNCTION_WORDS = new Set([
    'et', 'ac', 'atque', 'que', 'sed', 'aut', 'vel', 'nec', 'neque', 'nam', 'enim',
    'in', 'ad', 'ab', 'a', 'ex', 'e', 'de', 'cum', 'per', 'pro', 'sub', 'inter',
    'non', 'ne', 'ut', 'si', 'nisi', 'quod', 'quia', 'quam', 'dum', 'ubi', 'tamen',
    'sum', 'qui', 'is', 'hic', 'ille', 'ipse', 'ego', 'tu', 'nos', 'vos', 'sui',
    'meus', 'tuus', 'suus', 'noster', 'vester', 'omnis', 'iam', 'nunc', 'tum', 'etiam'
  ]);

  const POS_ORDER = {
    'n.': 1, 'v.': 2, 'adj.': 3, 'pron.': 4, 'adv.': 5,
    'prep.': 6, 'conj.': 7, 'num.': 8, 'interj.': 9
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtLat(str, showMacrons, Morph) {
    if (!str) return '';
    return showMacrons ? str : Morph.stripMacrons(str);
  }

  /* ========================================================================
     1. MULTI-SOURCE WORD EXTRACTION & SORTING
     ======================================================================== */
  function extractFromText(rawText, deps, excludeFunc) {
    const { morphIndex, dictMap, Morph } = deps;
    const tokens = String(rawText || '').split(/[^A-Za-zāēīōūȳĀĒĪŌŪȲ]+/).filter(Boolean);
    const seen = new Map();
    const unknown = new Set();
    let order = 0;

    for (const tok of tokens) {
      const analysis = Morph.analyzeWord(tok, morphIndex, dictMap);
      if (!analysis.matches || analysis.matches.length === 0) {
        if (tok.length > 1) unknown.add(tok);
        continue;
      }
      const entry = analysis.matches[0].entry;
      const normLem = Morph.normalizeQuery(entry.lemma);
      if (excludeFunc && FUNCTION_WORDS.has(normLem)) continue;

      if (!seen.has(entry.id)) {
        seen.set(entry.id, {
          entry,
          order: order++,
          freq: 1,
          sampleForm: tok
        });
      } else {
        seen.get(entry.id).freq++;
      }
    }

    return {
      items: Array.from(seen.values()),
      totalTokens: tokens.length,
      unknownTokens: Array.from(unknown)
    };
  }

  function computeCorpusFrequencies(deps) {
    const { WORKS, morphIndex, dictMap, Morph } = deps;
    const freqMap = new Map();
    for (const work of WORKS) {
      for (const s of work.sentences) {
        const tokens = s.latin.split(/[^A-Za-zāēīōūȳĀĒĪŌŪȲ]+/).filter(Boolean);
        for (const tok of tokens) {
          const res = Morph.analyzeWord(tok, morphIndex, dictMap);
          if (res.matches && res.matches.length > 0) {
            const id = res.matches[0].entry.id;
            freqMap.set(id, (freqMap.get(id) || 0) + 1);
          }
        }
      }
    }
    return freqMap;
  }

  let cachedCorpusFreq = null;

  function extractEntries(opts, deps) {
    const { DICT, WORKS, dictMap, irregMap, Morph, vocabSet, getFilteredDict } = deps;
    const excludeFunc = !!opts.excludeFunctionWords;
    let items = [];
    let meta = { title: '古典拉丁语词汇记忆表', subtitle: '', unknownTokens: [], totalTokens: 0 };

    if (opts.source === 'vocab') {
      const entries = Array.from(vocabSet || []).map((id) => dictMap.get(id)).filter(Boolean);
      items = entries.map((entry, idx) => ({ entry, order: idx, freq: 0, sampleForm: '' }));
      meta.title = '我的古典拉丁语生词本 · 记忆表';
      meta.subtitle = `Libellus Vocābulōrum · 共 ${items.length} 词`;
    } else if (opts.source === 'work') {
      const work = WORKS.find((w) => w.id === opts.workId) || WORKS[0];
      if (work) {
        const joined = work.sentences.map((s) => s.latin).join(' ');
        const extracted = extractFromText(joined, deps, excludeFunc);
        items = extracted.items;
        meta.title = `${work.title}（${work.titleZh}）· 原著词汇记忆表`;
        meta.subtitle = `${work.authorZh} · ${work.eraLabel} · 提取 ${items.length} 个词条（原文 ${extracted.totalTokens} 词次）`;
        meta.totalTokens = extracted.totalTokens;
        meta.unknownTokens = extracted.unknownTokens;
      }
    } else if (opts.source === 'dictFilter') {
      const filtered = typeof getFilteredDict === 'function' ? getFilteredDict() : DICT;
      const list = excludeFunc
        ? filtered.filter((e) => !FUNCTION_WORDS.has(Morph.normalizeQuery(e.lemma)))
        : filtered;
      items = list.map((entry, idx) => ({ entry, order: idx, freq: 0, sampleForm: '' }));
      meta.title = '词典当前筛选结果 · 词汇记忆表';
      meta.subtitle = `Lexicon Classicum · 筛选词条共 ${items.length} 词`;
    } else if (opts.source === 'preset') {
      const p = opts.presetId || 'irreg-verbs';
      if (p === 'irreg-verbs') {
        const list = DICT.filter((e) => e.pos === 'v.' && irregMap.has(e.id) && irregMap.get(e.id).tier === 'irregular');
        items = list.map((entry, idx) => ({ entry, order: idx, freq: 0, sampleForm: '' }));
        meta.title = '古典拉丁语核心不规则与缺陷动词 · 专题记忆表';
        meta.subtitle = `Verba Irrēgulāria et Dēfectīva · 共 ${items.length} 词`;
      } else if (p === 'irreg-nouns') {
        const list = DICT.filter((e) => e.pos === 'n.' && irregMap.has(e.id));
        items = list.map((entry, idx) => ({ entry, order: idx, freq: 0, sampleForm: '' }));
        meta.title = '不规则与特殊名词（-ābus / -ubus / 希腊变格等）记忆表';
        meta.subtitle = `Nōmina Irrēgulāria et Speciālia · 共 ${items.length} 词`;
      } else if (p === 'irreg-adjs') {
        const list = DICT.filter((e) => e.pos === 'adj.' && irregMap.has(e.id));
        items = list.map((entry, idx) => ({ entry, order: idx, freq: 0, sampleForm: '' }));
        meta.title = '不规则形容词、ŪNUS NAUTA 与特殊比较级记忆表';
        meta.subtitle = `Adiectīva Irrēgulāria · 共 ${items.length} 词`;
      } else if (p === 'deponents') {
        const list = DICT.filter((e) => e.pos === 'v.' && irregMap.has(e.id) && irregMap.get(e.id).tier === 'deponent');
        items = list.map((entry, idx) => ({ entry, order: idx, freq: 0, sampleForm: '' }));
        meta.title = '异态与半异态动词大全 · 专题记忆表';
        meta.subtitle = `Verba Dēpōnentia et Sēmidēpōnentia · 共 ${items.length} 词`;
      } else if (p === 'greek-etym') {
        const list = DICT.filter((e) => !!e.greek);
        items = list.map((entry, idx) => ({ entry, order: idx, freq: 0, sampleForm: '' }));
        meta.title = '拉丁语古希腊语词源词汇大全（借词与印欧同源）';
        meta.subtitle = `Etymologia Graeca · 共 ${items.length} 词`;
      } else if (p === 'core-50') {
        if (!cachedCorpusFreq) cachedCorpusFreq = computeCorpusFrequencies(deps);
        const ranked = DICT
          .filter((e) => !FUNCTION_WORDS.has(Morph.normalizeQuery(e.lemma)) && cachedCorpusFreq.has(e.id))
          .map((entry) => ({ entry, freq: cachedCorpusFreq.get(entry.id) || 0 }))
          .sort((a, b) => b.freq - a.freq)
          .slice(0, 50)
          .map((x, idx) => ({ entry: x.entry, order: idx, freq: x.freq, sampleForm: '' }));
        items = ranked;
        meta.title = '古典原著高频核心 50 实词 · 记忆表';
        meta.subtitle = `Vocābula Frequentissima · 统计自站内全部 22 部原著文献`;
      }
    } else if (opts.source === 'customText') {
      const extracted = extractFromText(opts.customText || '', deps, excludeFunc);
      items = extracted.items;
      meta.title = '自定义拉丁文本 · 词形提取记忆表';
      meta.subtitle = `Word Study Tool · 解析原文 ${extracted.totalTokens} 词次，提取 ${items.length} 个独立词条`;
      meta.totalTokens = extracted.totalTokens;
      meta.unknownTokens = extracted.unknownTokens;
    }

    // Apply maxLimit if user wants a compact subset
    const sorted = sortItems(items, opts.sortBy || 'order', Morph);
    const limit = Number(opts.maxWords) || 0;
    const finalItems = (limit > 0 && sorted.length > limit) ? sorted.slice(0, limit) : sorted;

    return { items: finalItems, totalAvailable: sorted.length, meta };
  }

  function sortItems(items, sortBy, Morph) {
    const arr = items.slice();
    if (sortBy === 'alpha') {
      arr.sort((a, b) => Morph.normalizeQuery(a.entry.lemma).localeCompare(Morph.normalizeQuery(b.entry.lemma)));
    } else if (sortBy === 'pos') {
      arr.sort((a, b) => {
        const pa = POS_ORDER[a.entry.pos] || 99;
        const pb = POS_ORDER[b.entry.pos] || 99;
        return pa - pb || Morph.normalizeQuery(a.entry.lemma).localeCompare(Morph.normalizeQuery(b.entry.lemma));
      });
    } else if (sortBy === 'freq') {
      arr.sort((a, b) => (b.freq || 0) - (a.freq || 0) || a.order - b.order);
    } else if (sortBy === 'random') {
      // Deterministic Fisher-Yates shuffle
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    } else {
      arr.sort((a, b) => a.order - b.order);
    }
    return arr;
  }

  /* ========================================================================
     2. TEMPLATE RENDERERS (Foldable, Duplex Flashcards, Paradigms, Quiz)
     ======================================================================== */
  function badgeHtml(entry, irregMap, showIrreg) {
    if (!showIrreg) return '';
    const ir = irregMap.get(entry.id);
    if (!ir) return '';
    const icon = ir.tier === 'irregular' ? '⚠' : (ir.tier === 'deponent' ? '◆' : '★');
    return `<span class="ss-badge ss-tier-${esc(ir.tier)}">${icon} ${esc(ir.shortBadge)}</span>`;
  }

  function metaExtrasHtml(entry, opts, irregMap) {
    const lines = [];
    if (opts.showIrreg && irregMap.has(entry.id)) {
      const ir = irregMap.get(entry.id);
      lines.push(`<div class="ss-extra ss-extra-irreg"><strong>${esc(ir.badge)}：</strong>${esc(ir.summary)}</div>`);
    }
    if (opts.showGreek && entry.greek) {
      lines.push(`<div class="ss-extra ss-extra-greek"><strong>希腊词源（${esc(entry.greek.type)}）：</strong><span class="ss-grk">${esc(entry.greek.form)}</span> <em>${esc(entry.greek.roman)}</em> — ${esc(entry.greek.gloss)}</div>`);
    }
    if (opts.showDeriv && entry.derivatives && entry.derivatives.en && entry.derivatives.en.length) {
      lines.push(`<div class="ss-extra ss-extra-deriv"><strong>英语衍生：</strong>${esc(entry.derivatives.en.slice(0, 6).join(', '))}${entry.derivatives.romance ? ` · ${esc(entry.derivatives.romance)}` : ''}</div>`);
    }
    if (opts.showNote && entry.note) {
      lines.push(`<div class="ss-extra ss-extra-note">注：${esc(entry.note)}</div>`);
    }
    return lines.join('');
  }

  function ipaLineHtml(entry, opts, Morph) {
    const bits = [];
    if (opts.showIpaClass) bits.push(`<span class="ss-ipa-cl">古典 ${esc(Morph.wordToClassicalIPA(entry.lemma))}</span>`);
    if (opts.showIpaEccl) bits.push(`<span class="ss-ipa-ec">教会 ${esc(Morph.wordToEcclesiasticalIPA(entry.lemma))}</span>`);
    return bits.length ? `<div class="ss-ipa-line">${bits.join(' &nbsp;·&nbsp; ')}</div>` : '';
  }

  // ---- TEMPLATE 1: Foldable Study Sheet (双栏对折记忆表) ----
  function renderFoldableTemplate(items, meta, opts, deps) {
    const { Morph, irregMap } = deps;
    const twoCol = opts.columns === 2;
    const mask = opts.maskMode || 'none'; // 'none' | 'hideZh' | 'hideLatin'

    const rowsHtml = items.map((item, idx) => {
      const e = item.entry;
      const latWord = fmtLat(e.lemma, opts.showMacrons, Morph);
      const latParts = fmtLat(e.parts, opts.showMacrons, Morph);
      const leftContent = mask === 'hideLatin'
        ? `<div class="ss-blank-line"></div><div class="ss-blank-hint">（${esc(e.pos)}）</div>`
        : `<div class="ss-lat-head">
             <span class="ss-idx">${idx + 1}.</span>
             <span class="ss-lemma">${esc(latWord)}</span>
             <span class="ss-pos">${esc(e.pos)}</span>
             ${badgeHtml(e, irregMap, opts.showIrreg)}
             ${(opts.showFreq && item.freq > 0) ? `<span class="ss-freq">×${item.freq}</span>` : ''}
           </div>
           ${opts.showParts ? `<div class="ss-parts">${esc(latParts)}</div>` : ''}
           ${ipaLineHtml(e, opts, Morph)}`;

      const rightContent = mask === 'hideZh'
        ? `<div class="ss-blank-line"></div>`
        : `<div class="ss-zh">${esc(e.zh)}</div>${(opts.showEn !== false && e.en) ? `<div class="ss-en"><span class="ss-en-tag">EN</span> ${esc(e.en)}</div>` : ''}${metaExtrasHtml(e, opts, irregMap)}`;

      return `
        <div class="ss-fold-row">
          <div class="ss-fold-left">${leftContent}</div>
          <div class="ss-fold-right">${rightContent}</div>
        </div>
      `;
    }).join('');

    return `
      <header class="ss-doc-header">
        <div class="ss-brand">LATĪNA CLASSICA · TABULA MEMORIAE</div>
        <h1>${esc(opts.customTitle || meta.title)}</h1>
        <div class="ss-doc-sub">
          <span>${esc(meta.subtitle)}</span>
          <span>共 ${items.length} 词 · ${opts.showMacrons ? '古典全长元音无 J' : '已隐去长元音（自测模式）'}</span>
        </div>
        ${!twoCol && mask === 'none' ? `<div class="ss-fold-tip">✂ 提示：沿中间虚线纵向对折，即可遮挡右侧中文释义进行背诵自测（LatinLexicon 经典折页记忆法）。</div>` : ''}
      </header>
      <div class="ss-fold-grid ${twoCol ? 'is-two-col' : 'is-one-col'}">
        ${rowsHtml}
      </div>
    `;
  }

  // ---- TEMPLATE 2: Duplex-Mirrored Printable Flashcards (A4 2x4 = 8 cards/page) ----
  function renderFlashcardsTemplate(items, meta, opts, deps) {
    const { Morph, irregMap } = deps;
    const perPage = 8;
    const mirror = opts.duplexMirror !== false;
    const pages = [];

    for (let p = 0; p < items.length; p += perPage) {
      const slice = items.slice(p, p + perPage);
      // Pad to full 8 slots so duplex mirroring aligns every single card strictly!
      const padded = slice.map((it, i) => ({ item: it, num: p + i + 1 }));
      while (padded.length < perPage) padded.push(null);

      // Front Page (Latin side): row-major 2x4
      const frontCards = padded.map((slot) => {
        if (!slot) return `<div class="ss-fc-cell ss-fc-empty"></div>`;
        const e = slot.item.entry;
        const latWord = fmtLat(e.lemma, opts.showMacrons, Morph);
        return `
          <div class="ss-fc-cell ss-fc-front">
            <div class="ss-fc-top">
              <span class="ss-fc-num">#${slot.num}</span>
              <span class="ss-pos">${esc(e.pos)}</span>
            </div>
            <div class="ss-fc-center">
              <div class="ss-fc-lemma">${esc(latWord)}</div>
              ${badgeHtml(e, irregMap, opts.showIrreg)}
              ${ipaLineHtml(e, opts, Morph)}
            </div>
            <div class="ss-fc-foot">LATĪNA CLASSICA · FRŌNS</div>
          </div>
        `;
      }).join('');

      // Back Page (Meaning & Principal Parts side): mirror left/right columns per row for long-edge duplex!
      const backOrdered = [];
      for (let r = 0; r < perPage; r += 2) {
        if (mirror) {
          backOrdered.push(padded[r + 1], padded[r]);
        } else {
          backOrdered.push(padded[r], padded[r + 1]);
        }
      }
      const backCards = backOrdered.map((slot) => {
        if (!slot) return `<div class="ss-fc-cell ss-fc-empty"></div>`;
        const e = slot.item.entry;
        const latParts = fmtLat(e.parts, opts.showMacrons, Morph);
        return `
          <div class="ss-fc-cell ss-fc-back">
            <div class="ss-fc-top">
              <span class="ss-fc-num">#${slot.num}</span>
              <span class="ss-fc-back-lem">${esc(fmtLat(e.lemma, opts.showMacrons, Morph))}</span>
            </div>
            <div class="ss-fc-back-body">
              ${opts.showParts ? `<div class="ss-parts">${esc(latParts)}</div>` : ''}
              <div class="ss-zh">${esc(e.zh)}</div>
              ${(opts.showEn !== false && e.en) ? `<div class="ss-en"><span class="ss-en-tag">EN</span> ${esc(e.en)}</div>` : ''}
              ${metaExtrasHtml(e, opts, irregMap)}
            </div>
            <div class="ss-fc-foot">TERGUM · #${slot.num}</div>
          </div>
        `;
      }).join('');

      const pageNum = Math.floor(p / perPage) + 1;
      const totalPages = Math.ceil(items.length / perPage);
      pages.push(`
        <section class="ss-fc-sheet">
          <div class="ss-fc-sheet-bar">正面（拉丁词面）· 第 ${pageNum}/${totalPages} 组 · ${esc(opts.customTitle || meta.title)}</div>
          <div class="ss-fc-grid">${frontCards}</div>
        </section>
        <section class="ss-fc-sheet ss-page-break">
          <div class="ss-fc-sheet-bar">背面（释义面${mirror ? ' · 已自动左右镜像对齐长边双面打印' : ' · 未镜像顺序'}）· 第 ${pageNum}/${totalPages} 组</div>
          <div class="ss-fc-grid">${backCards}</div>
        </section>
      `);
    }

    return `
      <div class="ss-duplex-guide no-print-compact">
        <strong>🖨 双面闪卡打印指引（LatinLexicon 标准 2×4 布局 · 每张 A4 可裁 8 卡）：</strong>
        在打印对话框中选择 <strong>A4 纸张、缩放 100%、取消“页眉和页脚”、开启“双面打印（沿长边翻转）”</strong>；
        若使用单面打印机，请先打印奇数页（正面），将纸张沿长边翻面重新放入进纸盒，再打印偶数页（背面），沿虚线裁剪后正反面编号 <code>#1–#8</code> 将严丝合缝对齐！
      </div>
      ${pages.join('')}
    `;
  }

  // ---- TEMPLATE 3: Grammar & Word Paradigm Cheat Sheet (变格/变位范式速查表) ----
  function renderCoreGrammarCheatSheet(opts, deps) {
    const { Morph, dictMap } = deps;
    const m = (s) => fmtLat(s, opts.showMacrons, Morph);
    const getN = (id) => {
      const e = dictMap.get(id);
      return e ? Morph.declineNoun(e) : null;
    };
    const cases = ['主格', '属格', '与格', '宾格', '夺格', '呼格'];
    const nounIds = [
      ['puella', 'I (f.)'], ['dominus', 'II (m.)'], ['bellum', 'II (n.)'],
      ['rex', 'III 辅 (m.)'], ['corpus', 'III 辅 (n.)'], ['civis', 'III i-干'],
      ['fructus', 'IV (m.)'], ['dies', 'V (m./f.)']
    ];
    const decs = nounIds.map(([id, tag]) => ({ id, tag, d: getN(id) })).filter((x) => x.d);

    const nounTable = (numKey, heading) => `
      <div class="ss-cheat-block">
        <h3>${heading}</h3>
        <table class="ss-tbl">
          <thead><tr><th>格</th>${decs.map((x) => `<th>${esc(x.tag)}</th>`).join('')}</tr></thead>
          <tbody>
            ${cases.map((c, ci) => `
              <tr>
                <td class="ss-lbl">${c}</td>
                ${decs.map((x) => `<td class="ss-lat-td">${esc(m(x.d[numKey][ci].text))}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    const irregVerbList = ['sum', 'possum', 'volo', 'nolo', 'malo', 'fero', 'eo', 'fio', 'do', 'edo']
      .map((id) => dictMap.get(id)).filter(Boolean);
    const irregVerbRows = irregVerbList.map((e) => {
      const c = Morph.conjugateVerb(e);
      if (!c) return '';
      return `
        <tr>
          <td class="ss-lbl ss-lat-td">${esc(m(e.lemma))}</td>
          <td class="ss-lat-td">${esc(m((c.indAct.pres || []).join(', ')))}</td>
          <td class="ss-lat-td">${esc(m((c.indAct.impf && c.indAct.impf[0]) || '—'))} / ${esc(m((c.indAct.fut && c.indAct.fut[0]) || '—'))}</td>
          <td class="ss-lat-td">${esc(m((c.subjAct.pres && c.subjAct.pres[0]) || '—'))} / ${esc(m((c.subjAct.impf && c.subjAct.impf[0]) || '—'))}</td>
          <td class="ss-lat-td">${esc(m((c.inf && c.inf.presAct) || '—'))}</td>
        </tr>
      `;
    }).join('');

    const regVerbs = [
      ['amo', 'I (-āre)'], ['moneo', 'II (-ēre)'], ['rego', 'III (-ere)'],
      ['capio', 'III-iō'], ['audio', 'IV (-īre)']
    ].map(([id, tag]) => ({ tag, e: dictMap.get(id), c: dictMap.get(id) && Morph.conjugateVerb(dictMap.get(id)) })).filter((x) => x.c);

    const regVerbTable = `
      <div class="ss-cheat-block">
        <h3>四大动词变位（陈述现在主动 · 未完成 · 将来 · 虚拟现在 · 命令式 · 不定式）</h3>
        <table class="ss-tbl">
          <thead><tr><th>类别</th><th>现在陈述主动 (1s–3p)</th><th>未完成 / 将来 (1s)</th><th>现在虚拟 (1s)</th><th>命令 (2s/2p)</th><th>主/被动不定式</th></tr></thead>
          <tbody>
            ${regVerbs.map((x) => `
              <tr>
                <td class="ss-lbl">${esc(x.tag)}</td>
                <td class="ss-lat-td">${esc(m(x.c.indAct.pres.join(', ')))}</td>
                <td class="ss-lat-td">${esc(m(x.c.indAct.impf[0]))} / ${esc(m(x.c.indAct.fut[0]))}</td>
                <td class="ss-lat-td">${esc(m(x.c.subjAct.pres[0]))}</td>
                <td class="ss-lat-td">${esc(m(x.c.imp.sg))} / ${esc(m(x.c.imp.pl))}</td>
                <td class="ss-lat-td">${esc(m(x.c.inf.presAct))} / ${esc(m(x.c.inf.presPass || '—'))}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    const irregNounsNote = `
      <div class="ss-cheat-block">
        <h3>高频不规则名词 &amp; 形容词比较级警示速查</h3>
        <div class="ss-two-mini">
          <table class="ss-tbl">
            <thead><tr><th>不规则名词</th><th>核心必背例外形态</th></tr></thead>
            <tbody>
              <tr><td class="ss-lbl ss-lat-td">${m('fīlia / dea')}</td><td class="ss-lat-td ss-hl">${m('复与/夺 fīliābus, deābus（非 -īs！）')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('vīs (f.)')}</td><td class="ss-lat-td ss-hl">${m('单宾 vim, 单夺 vī；复数 vīrēs, vīrium, vīribus')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('domus (f.)')}</td><td class="ss-lat-td ss-hl">${m('单夺 domō, 复宾 domōs, 方位格 domī')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('deus (m.)')}</td><td class="ss-lat-td ss-hl">${m('单呼 deus；复主 dī, 复与/夺 dīs')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('bōs (m./f.)')}</td><td class="ss-lat-td ss-hl">${m('属 bovis；复属 boum, 复与/夺 būbus / bōbus')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('iter / senex')}</td><td class="ss-lat-td ss-hl">${m('iter, itineris, itinera；senex, senis, senum')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('lacus / arcus')}</td><td class="ss-lat-td ss-hl">${m('IV 变格复与/夺 lacubus, arcubus, quercubus')}</td></tr>
            </tbody>
          </table>
          <table class="ss-tbl">
            <thead><tr><th>原级</th><th>比较级</th><th>最高级</th></tr></thead>
            <tbody>
              <tr><td class="ss-lbl ss-lat-td">${m('bonus (好)')}</td><td class="ss-lat-td ss-hl">${m('melior, melius')}</td><td class="ss-lat-td ss-hl">${m('optimus')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('malus (坏)')}</td><td class="ss-lat-td ss-hl">${m('peior, peius')}</td><td class="ss-lat-td ss-hl">${m('pessimus')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('magnus (大)')}</td><td class="ss-lat-td ss-hl">${m('maior, maius')}</td><td class="ss-lat-td ss-hl">${m('maximus')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('parvus (小)')}</td><td class="ss-lat-td ss-hl">${m('minor, minus')}</td><td class="ss-lat-td ss-hl">${m('minimus')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('multus (多)')}</td><td class="ss-lat-td ss-hl">${m('plūs (n.) / plūrēs')}</td><td class="ss-lat-td ss-hl">${m('plūrimus')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('facilis (易)')}</td><td class="ss-lat-td">${m('facilior')}</td><td class="ss-lat-td ss-hl">${m('facillimus (-limus)')}</td></tr>
              <tr><td class="ss-lbl ss-lat-td">${m('ŪNUS NAUTA')}</td><td colspan="2" class="ss-lat-td ss-hl">${m('单属一律 -īus，单与一律 -ī（alius 中性 aliud）')}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    return `
      <header class="ss-doc-header">
        <div class="ss-brand">LATĪNA CLASSICA · SYNOPSIS GRAMMATICA</div>
        <h1>古典拉丁语核心变格与变位速查记忆总表</h1>
        <div class="ss-doc-sub">
          <span>五大名词变格 · 四大动词变位 · 十大不规则动词 · 高频不规则警示</span>
          <span>${opts.showMacrons ? '完整自然长元音 · 纯正无 J' : '无长元音自测版'}</span>
        </div>
      </header>
      ${nounTable('sg', '五大名词变格总表 · 单数 (Singulāris)')}
      ${nounTable('pl', '五大名词变格总表 · 复数 (Plūrālis)')}
      ${regVerbTable}
      <div class="ss-cheat-block ss-page-break">
        <h3>十大核心不规则动词速查总表</h3>
        <table class="ss-tbl">
          <thead><tr><th>动词</th><th>现在陈述 (1s–3p)</th><th>未完成 / 将来 (1s)</th><th>现虚 / 未完虚 (1s)</th><th>不定式</th></tr></thead>
          <tbody>${irregVerbRows}</tbody>
        </table>
      </div>
      ${irregNounsNote}
    `;
  }

  function renderSelectedParadigmsSheet(items, meta, opts, deps) {
    const { Morph, irregMap } = deps;
    const m = (s) => fmtLat(s, opts.showMacrons, Morph);
    const maxCards = 36;
    const subset = items.slice(0, maxCards);

    const cards = subset.map((it, idx) => {
      const e = it.entry;
      const ir = irregMap.get(e.id);
      let tableHtml = '';

      if (e.pos === 'n.') {
        const dec = Morph.declineNoun(e);
        if (dec) {
          const nc = (ir && ir.nounCells) || { sg: {}, pl: {} };
          tableHtml = `
            <table class="ss-tbl ss-tbl-compact">
              <thead><tr><th>格</th><th>单数</th><th>复数</th></tr></thead>
              <tbody>
                ${dec.cases.map((c, ci) => `
                  <tr>
                    <td class="ss-lbl">${esc(c.split(' ')[0])}</td>
                    <td class="ss-lat-td ${nc.sg && nc.sg[ci] ? 'ss-hl' : ''}">${esc(m(dec.sg[ci].text))}</td>
                    <td class="ss-lat-td ${nc.pl && nc.pl[ci] ? 'ss-hl' : ''}">${esc(m(dec.pl[ci].text))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
        }
      } else if (e.pos === 'adj.') {
        const dec = Morph.declineAdjective(e);
        if (dec) {
          const ac = (ir && ir.adjCells) || {};
          tableHtml = `
            <table class="ss-tbl ss-tbl-compact">
              <thead><tr><th>格 (单)</th><th>阳</th><th>阴</th><th>中</th></tr></thead>
              <tbody>
                ${dec.cases.map((c, ci) => `
                  <tr>
                    <td class="ss-lbl">${esc(c.split(' ')[0])}</td>
                    <td class="ss-lat-td ${ac.sg && ac.sg.m && ac.sg.m[ci] ? 'ss-hl' : ''}">${esc(m(dec.sg.m[ci].text))}</td>
                    <td class="ss-lat-td ${ac.sg && ac.sg.f && ac.sg.f[ci] ? 'ss-hl' : ''}">${esc(m(dec.sg.f[ci].text))}</td>
                    <td class="ss-lat-td ${ac.sg && ac.sg.n && ac.sg.n[ci] ? 'ss-hl' : ''}">${esc(m(dec.sg.n[ci].text))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            ${(dec.comp || dec.sup || dec.adv) ? `<div class="ss-para-foot">比较：${esc(m(dec.comp || '—'))} · 最高：${esc(m(dec.sup || '—'))}${dec.adv ? ` · 副词：${esc(m(dec.adv))}` : ''}</div>` : ''}
          `;
        }
      } else if (e.pos === 'v.') {
        const conj = Morph.conjugateVerb(e);
        if (conj && conj.indAct) {
          const vc = (ir && ir.verbCells && ir.verbCells.indAct) || {};
          const tenses = Object.keys(conj.indAct).filter((t) => Array.isArray(conj.indAct[t])).slice(0, 4);
          const tNames = { pres: '现在', impf: '未完', fut: '将来', perf: '完成', plup: '过完', futp: '将完' };
          const pers = ['1s', '2s', '3s', '1p', '2p', '3p'];
          tableHtml = `
            <table class="ss-tbl ss-tbl-compact">
              <thead><tr><th>人称</th>${tenses.map((t) => `<th>${tNames[t] || t}</th>`).join('')}</tr></thead>
              <tbody>
                ${pers.map((p, pi) => `
                  <tr>
                    <td class="ss-lbl">${p}</td>
                    ${tenses.map((t) => `<td class="ss-lat-td ${vc[t] && vc[t][pi] ? 'ss-hl' : ''}">${esc(m(conj.indAct[t][pi] || '—'))}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="ss-para-foot">不定式：${esc(m((conj.inf && conj.inf.presAct) || (conj.inf && conj.inf.perfAct) || '—'))}${conj.imp && conj.imp.sg ? ` · 命令式：${esc(m(conj.imp.sg))}/${esc(m(conj.imp.pl || '—'))}` : ''}</div>
          `;
        }
      } else if (e.forms && Object.keys(e.forms).length) {
        const pairs = Object.entries(e.forms).slice(0, 10);
        tableHtml = `<div class="ss-para-forms">${pairs.map(([f, lbl]) => `<span><strong>${esc(m(f))}</strong>（${esc(lbl)}）</span>`).join(' · ')}</div>`;
      }

      return `
        <div class="ss-para-card">
          <div class="ss-para-head">
            <span><strong>${idx + 1}. ${esc(m(e.lemma))}</strong> <span class="ss-pos">${esc(e.pos)}</span> ${badgeHtml(e, irregMap, opts.showIrreg)}</span>
            <span class="ss-para-zh">${esc(e.zh)}${(opts.showEn !== false && e.en) ? `<br/><span class="ss-en-inline">${esc(e.en)}</span>` : ''}</span>
          </div>
          <div class="ss-parts">${esc(m(e.parts))}</div>
          ${tableHtml || '<div class="ss-para-foot">（无变格/变位表）</div>'}
        </div>
      `;
    }).join('');

    return `
      <header class="ss-doc-header">
        <div class="ss-brand">LATĪNA CLASSICA · TABULA ĪNFLEXIŌNIS</div>
        <h1>${esc(opts.customTitle || meta.title)}（完整词形变化手册）</h1>
        <div class="ss-doc-sub">
          <span>${esc(meta.subtitle)}</span>
          <span>展示 ${subset.length} 词${items.length > maxCards ? `（已截取前 ${maxCards} 词以利 A4 排版）` : ''} · 暖金底色 = 不规则/特殊形态</span>
        </div>
      </header>
      <div class="ss-para-grid">${cards}</div>
    `;
  }

  // ---- TEMPLATE 4: Blank Practice Quiz + Answer Key (空白默写测试卷 + 答案页) ----
  function renderQuizSheetTemplate(items, meta, opts, deps) {
    const { Morph, irregMap } = deps;
    const dir = opts.quizDirection || 'latToZh'; // 'latToZh' | 'zhToLat' | 'markMacrons'

    const dirLabels = {
      latToZh: '看拉丁原形，默写完整主式与中文释义',
      zhToLat: '看中文释义，默写古典拉丁原形（含长元音）与主式',
      markMacrons: '古典长元音标音专项卷：请为下列无长音拉丁词标出自然长元音（ā ē ī ō ū）'
    };

    const testRows = items.map((it, idx) => {
      const e = it.entry;
      if (dir === 'zhToLat') {
        return `
          <tr>
            <td class="ss-lbl">${idx + 1}</td>
            <td>${esc(e.zh)} <span class="ss-pos">${esc(e.pos)}</span> ${badgeHtml(e, irregMap, opts.showIrreg)}${(opts.showEn !== false && e.en) ? `<div class="ss-en"><span class="ss-en-tag">EN</span> ${esc(e.en)}</div>` : ''}</td>
            <td class="ss-write-cell"></td>
          </tr>
        `;
      }
      if (dir === 'markMacrons') {
        return `
          <tr>
            <td class="ss-lbl">${idx + 1}</td>
            <td class="ss-lat-td" style="font-size:1.12em;">${esc(Morph.stripMacrons(e.parts))}</td>
            <td class="ss-write-cell"></td>
          </tr>
        `;
      }
      return `
        <tr>
          <td class="ss-lbl">${idx + 1}</td>
          <td class="ss-lat-td"><strong>${esc(fmtLat(e.lemma, opts.showMacrons, Morph))}</strong> <span class="ss-pos">${esc(e.pos)}</span> ${badgeHtml(e, irregMap, opts.showIrreg)}</td>
          <td class="ss-write-cell"></td>
        </tr>
      `;
    }).join('');

    const keyRows = items.map((it, idx) => {
      const e = it.entry;
      return `
        <div class="ss-key-item">
          <span class="ss-idx">${idx + 1}.</span>
          <strong class="ss-lat-inline">${esc(e.lemma)}</strong>
          <span class="ss-key-parts">(${esc(e.parts)})</span>
          — ${esc(e.zh)}${(opts.showEn !== false && e.en) ? ` <span class="ss-en-inline">/ ${esc(e.en)}</span>` : ''}
        </div>
      `;
    }).join('');

    return `
      <header class="ss-doc-header">
        <div class="ss-brand">LATĪNA CLASSICA · PROBATIŌ SCRIPTA</div>
        <h1>${esc(opts.customTitle || meta.title)} · 默写自测卷</h1>
        <div class="ss-doc-sub">
          <span>${esc(dirLabels[dir])}</span>
          <span>共 ${items.length} 题</span>
        </div>
        <div class="ss-student-bar">
          <span>姓名 Nōmen：____________________</span>
          <span>日期 Diēs：______________</span>
          <span>得分 Puncta：______ / ${items.length}</span>
        </div>
      </header>
      <table class="ss-tbl ss-quiz-tbl">
        <thead>
          <tr>
            <th style="width:36px;">#</th>
            <th style="width:44%;">${dir === 'zhToLat' ? '中文释义（提示词性）' : (dir === 'markMacrons' ? '无长元音原文主式' : '拉丁词条')}</th>
            <th>手写默写区</th>
          </tr>
        </thead>
        <tbody>${testRows}</tbody>
      </table>
      <section class="ss-page-break">
        <header class="ss-doc-header" style="margin-bottom:10px;">
          <div class="ss-brand">CLĀVIS RĒSPŌNSŌRUM · 标准答案对照页</div>
          <h2 style="margin:4px 0 0;font-size:1.15rem;">${esc(opts.customTitle || meta.title)} · 参考答案（全古典长元音）</h2>
        </header>
        <div class="ss-key-grid">${keyRows}</div>
      </section>
    `;
  }

  /* ========================================================================
     3. STANDALONE PRINTABLE HTML DOCUMENT CSS & WRAPPER
     ======================================================================== */
  const PRINT_CSS = `
    @page { size: A4 portrait; margin: 11mm 11mm 13mm 11mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0; padding: 18px 22px; background: #faf6ee; color: #1f1a16;
      font-family: 'Noto Sans SC', 'Microsoft YaHei', -apple-system, sans-serif;
      font-size: 13px; line-height: 1.5;
      -webkit-print-color-adjust: exact; print-color-adjust: exact;
    }
    .ss-page-wrap { max-width: 820px; margin: 0 auto; background: #fffdf9; padding: 20px 24px; border: 1px solid #dfd5c5; border-radius: 8px; }
    .ss-topbar-print {
      max-width: 820px; margin: 0 auto 12px; display: flex; justify-content: space-between; align-items: center;
      padding: 8px 14px; background: #211c17; color: #faf6ee; border-radius: 8px; font-size: 13px;
    }
    .ss-topbar-print button {
      background: #8c231f; color: #fff; border: none; padding: 6px 14px; border-radius: 6px;
      cursor: pointer; font-weight: 600; font-size: 13px;
    }
    .ss-topbar-print button:hover { background: #a82b26; }
    .ss-doc-header { border-bottom: 2px solid #8c231f; padding-bottom: 8px; margin-bottom: 12px; }
    .ss-brand { font-family: Georgia, serif; font-size: 10px; letter-spacing: 0.16em; color: #8c231f; font-weight: 700; }
    .ss-doc-header h1 { margin: 3px 0 4px; font-size: 18px; font-family: 'Noto Serif SC', Georgia, serif; color: #1f1a16; }
    .ss-doc-sub { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; font-size: 11px; color: #584e43; }
    .ss-fold-tip, .ss-duplex-guide {
      margin: 8px 0 10px; padding: 7px 10px; background: #faf3e1; border: 1px solid #e5d2a4;
      border-radius: 5px; font-size: 11px; color: #5b3d08;
    }
    .ss-fold-grid.is-one-col { display: block; }
    .ss-fold-grid.is-two-col { column-count: 2; column-gap: 14px; }
    .ss-fold-row {
      display: grid; grid-template-columns: 47% 53%; border-bottom: 1px solid #e2d8c8;
      break-inside: avoid; page-break-inside: avoid;
    }
    .ss-fold-grid.is-two-col .ss-fold-row { grid-template-columns: 48% 52%; font-size: 11.5px; }
    .ss-fold-left { padding: 6px 8px 6px 2px; border-right: 1.5px dashed #b9aa94; }
    .ss-fold-right { padding: 6px 2px 6px 9px; }
    .ss-lat-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px; }
    .ss-idx { color: #8c231f; font-weight: 700; font-size: 0.85em; }
    .ss-lemma { font-family: 'EB Garamond', Georgia, serif; font-size: 1.24em; font-weight: 700; color: #1f1a16; }
    .ss-pos { font-size: 0.78em; padding: 0 4px; border-radius: 3px; background: #f3ece0; color: #584e43; font-weight: 600; }
    .ss-freq { font-size: 0.75em; color: #385742; font-weight: 600; }
    .ss-parts { font-family: 'EB Garamond', Georgia, serif; font-size: 0.96em; color: #6d1815; margin-top: 1px; }
    .ss-ipa-line { font-family: Consolas, monospace; font-size: 0.78em; color: #385742; margin-top: 1px; }
    .ss-ipa-ec { color: #5b3463; }
    .ss-zh { font-family: 'Noto Serif SC', serif; color: #1f1a16; font-size: 0.96em; }
    .ss-en { font-family: 'EB Garamond', Georgia, serif; color: #2b4b68; font-size: 0.94em; margin-top: 2px; line-height: 1.38; }
    .ss-en-inline { font-family: 'EB Garamond', Georgia, serif; color: #2b4b68; font-style: italic; }
    .ss-en-tag { display: inline-block; font-family: 'Noto Sans SC', sans-serif; font-size: 0.68em; font-weight: 700; padding: 0 3.5px; border-radius: 3px; background: #e6f0f8; color: #1d4e75; border: 1px solid #bfd6e8; vertical-align: 1px; margin-right: 2px; }
    .ss-extra { font-size: 0.8em; margin-top: 2px; color: #584e43; }
    .ss-extra-irreg { color: #8f1d10; }
    .ss-extra-greek { color: #1d4e75; }
    .ss-grk { font-family: 'EB Garamond', Georgia, serif; font-weight: 700; }
    .ss-extra-deriv { color: #2e4f38; }
    .ss-badge { display: inline-block; font-size: 0.7em; padding: 0 4px; border-radius: 4px; font-weight: 700; border: 1px solid #dd7c3e; background: #ffefd9; color: #9e220f; }
    .ss-tier-deponent { border-color: #b584cb; background: #f5eafb; color: #63247a; }
    .ss-tier-special { border-color: #d4a63f; background: #fdf6dc; color: #7d4e08; }
    .ss-blank-line { height: 20px; border-bottom: 1px solid #998c7a; margin: 4px 6px 2px 0; }
    .ss-blank-hint { font-size: 0.78em; color: #7c7062; }

    /* Duplex Flashcards (2 x 4 = 8 cards per A4 page) */
    .ss-fc-sheet { margin-bottom: 16px; }
    .ss-fc-sheet-bar { font-size: 10.5px; color: #7c7062; text-align: center; margin-bottom: 4px; letter-spacing: 0.04em; }
    .ss-fc-grid {
      display: grid; grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(4, 62mm);
      border-top: 1px dashed #9e907e; border-left: 1px dashed #9e907e;
    }
    .ss-fc-cell {
      border-right: 1px dashed #9e907e; border-bottom: 1px dashed #9e907e;
      padding: 8px 12px; display: flex; flex-direction: column; justify-content: space-between;
      overflow: hidden; background: #fffdf9;
    }
    .ss-fc-empty { background: #faf6ee; }
    .ss-fc-top { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #7c7062; }
    .ss-fc-num { font-family: Georgia, serif; font-weight: 700; color: #8c231f; }
    .ss-fc-center { text-align: center; margin: auto 0; }
    .ss-fc-lemma { font-family: 'EB Garamond', Georgia, serif; font-size: 24px; font-weight: 700; color: #1f1a16; line-height: 1.2; margin-bottom: 4px; }
    .ss-fc-back-lem { font-family: 'EB Garamond', Georgia, serif; font-weight: 700; color: #8c231f; font-size: 12px; }
    .ss-fc-back-body { margin: auto 0; font-size: 11.5px; }
    .ss-fc-foot { font-size: 8.5px; letter-spacing: 0.12em; color: #a39582; text-align: center; }

    /* Paradigm Cheat Sheet & Tables */
    .ss-cheat-block { margin-bottom: 12px; break-inside: avoid; page-break-inside: avoid; }
    .ss-cheat-block h3 { margin: 0 0 5px; font-size: 12.5px; color: #8c231f; border-left: 3px solid #8c231f; padding-left: 6px; }
    .ss-tbl { width: 100%; border-collapse: collapse; font-size: 11px; }
    .ss-tbl th, .ss-tbl td { border: 1px solid #d4c8b4; padding: 3.5px 5px; text-align: left; }
    .ss-tbl th { background: #f3ece0; color: #1f1a16; font-weight: 700; }
    .ss-lbl { font-weight: 700; color: #584e43; background: #faf6ee; white-space: nowrap; }
    .ss-lat-td, .ss-lat-inline { font-family: 'EB Garamond', Georgia, serif; font-size: 1.08em; }
    .ss-hl { background: #fff3d4 !important; color: #8f1d10 !important; font-weight: 700; }
    .ss-two-mini { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .ss-para-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .ss-para-card { border: 1px solid #d4c8b4; border-radius: 5px; padding: 7px 8px; break-inside: avoid; page-break-inside: avoid; background: #fffdf9; }
    .ss-para-head { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; font-size: 12px; }
    .ss-para-zh { font-size: 11px; color: #584e43; text-align: right; }
    .ss-tbl-compact { font-size: 10.5px; margin-top: 4px; }
    .ss-para-foot { font-size: 10px; color: #584e43; margin-top: 4px; }
    .ss-para-forms { font-size: 10.5px; margin-top: 4px; line-height: 1.5; }

    /* Quiz & Answer Key */
    .ss-student-bar { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-top: 8px; font-size: 11.5px; color: #1f1a16; }
    .ss-quiz-tbl td { padding: 7px 6px; }
    .ss-write-cell { border-bottom: 1px solid #8a7e6c; }
    .ss-key-grid { column-count: 2; column-gap: 14px; font-size: 11px; }
    .ss-key-item { padding: 3px 0; border-bottom: 1px dotted #d8cbb8; break-inside: avoid; }
    .ss-key-parts { font-family: 'EB Garamond', Georgia, serif; color: #6d1815; font-size: 0.96em; }

    .ss-page-break { page-break-before: always; break-before: page; }

    @media print {
      body { background: #fff; padding: 0; }
      .ss-topbar-print, .no-print-compact { display: none !important; }
      .ss-page-wrap { max-width: none; border: none; padding: 0; border-radius: 0; }
      .ss-fc-sheet { margin-bottom: 0; }
      .ss-fc-sheet + .ss-fc-sheet { page-break-before: always; break-before: page; }
    }
  `;

  function buildStudySheet(opts, deps) {
    const template = opts.template || 'foldable';
    const isCoreCheat = template === 'paradigms' && (opts.paradigmMode || 'core') === 'core';
    const extracted = isCoreCheat
      ? { items: [], totalAvailable: 0, meta: { title: '古典拉丁语核心变格与变位速查记忆总表', subtitle: 'Synopsis Grammatica', unknownTokens: [], totalTokens: 0 } }
      : extractEntries(opts, deps);

    const { items, meta } = extracted;
    let bodyHtml = '';

    if (template === 'paradigms' && (opts.paradigmMode || 'core') === 'core') {
      bodyHtml = renderCoreGrammarCheatSheet(opts, deps);
    } else if (!items.length) {
      bodyHtml = `<div style="padding:2.5rem 1rem;text-align:center;color:#7c7062;">当前词源暂无词条，请先在上方切换词源（如选择一部原著、不规则词专题或粘贴拉丁文）。</div>`;
    } else if (template === 'foldable') {
      bodyHtml = renderFoldableTemplate(items, meta, opts, deps);
    } else if (template === 'flashcards') {
      bodyHtml = renderFlashcardsTemplate(items, meta, opts, deps);
    } else if (template === 'paradigms') {
      bodyHtml = renderSelectedParadigmsSheet(items, meta, opts, deps);
    } else if (template === 'quiz') {
      bodyHtml = renderQuizSheetTemplate(items, meta, opts, deps);
    }

    const docTitle = opts.customTitle || meta.title;
    const standaloneHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(docTitle)} — LATĪNA CLASSICA</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Sans+SC:wght@400;600;700&family=Noto+Serif+SC:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>${PRINT_CSS}</style>
</head>
<body>
  <div class="ss-topbar-print">
    <span><strong>LATĪNA CLASSICA</strong> · 可直接打印或选择「另存为 PDF」</span>
    <button type="button" onclick="window.print()">🖨 打印 / 另存为 PDF</button>
  </div>
  <div class="ss-page-wrap">
    ${bodyHtml}
  </div>
</body>
</html>`;

    return {
      items,
      totalAvailable: extracted.totalAvailable,
      meta,
      bodyHtml,
      standaloneHtml,
      printCss: PRINT_CSS
    };
  }

  /* ========================================================================
     4. STRUCTURED FORMAT EXPORTERS (CSV / Markdown / Anki TSV)
     ======================================================================== */
  function csvCell(val) {
    const s = String(val == null ? '' : val);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function buildCsvExport(items, opts, deps) {
    const { Morph, irregMap } = deps;
    const headers = ['序号', '拉丁词条', '完整主式', '词性', '不规则/特殊标记', '古典IPA', '教会IPA', '中文释义', '英文释义', '希腊词源', '英语衍生词', '语法注记'];
    const rows = [headers.map(csvCell).join(',')];
    items.forEach((it, idx) => {
      const e = it.entry;
      const ir = irregMap.get(e.id);
      const grk = e.greek ? `${e.greek.form} (${e.greek.roman}) ${e.greek.gloss}` : '';
      const deriv = e.derivatives && e.derivatives.en ? e.derivatives.en.join('; ') : '';
      rows.push([
        idx + 1,
        fmtLat(e.lemma, opts.showMacrons, Morph),
        fmtLat(e.parts, opts.showMacrons, Morph),
        e.pos,
        ir ? `${ir.badge}：${ir.summary}` : '',
        Morph.wordToClassicalIPA(e.lemma),
        Morph.wordToEcclesiasticalIPA(e.lemma),
        e.zh,
        e.en || '',
        grk,
        deriv,
        e.note || ''
      ].map(csvCell).join(','));
    });
    return '\uFEFF' + rows.join('\r\n');
  }

  function buildMarkdownExport(items, meta, opts, deps) {
    const { Morph, irregMap } = deps;
    const mdEsc = (s) => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
    const lines = [
      `# ${opts.customTitle || meta.title}`,
      '',
      `> ${meta.subtitle} · 由 **LATĪNA CLASSICA** 生成`,
      '',
      '| # | 拉丁词条 | 主式 (Principal Parts) | 词性 | 古典 IPA | 中文释义 | 英文释义 (EN) | 备注 / 词源 |',
      '|---:|---|---|---|---|---|---|---|'
    ];
    items.forEach((it, idx) => {
      const e = it.entry;
      const ir = irregMap.get(e.id);
      const extras = [];
      if (ir) extras.push(`⚠ ${ir.badge}`);
      if (opts.showGreek && e.greek) extras.push(`希 ${e.greek.form}`);
      if (opts.showDeriv && e.derivatives && e.derivatives.en) extras.push(`衍 ${e.derivatives.en.slice(0, 4).join(', ')}`);
      if (opts.showNote && e.note) extras.push(e.note);
      lines.push(`| ${idx + 1} | **${mdEsc(fmtLat(e.lemma, opts.showMacrons, Morph))}** | ${mdEsc(fmtLat(e.parts, opts.showMacrons, Morph))} | ${mdEsc(e.pos)} | \`${mdEsc(Morph.wordToClassicalIPA(e.lemma))}\` | ${mdEsc(e.zh)} | ${mdEsc(e.en || '')} | ${mdEsc(extras.join('；'))} |`);
    });
    return lines.join('\n');
  }

  function buildAnkiTsvExport(items, opts, deps) {
    const { Morph, irregMap } = deps;
    const tsvEsc = (s) => String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' ');
    const lines = items.map((it) => {
      const e = it.entry;
      const ir = irregMap.get(e.id);
      const front = tsvEsc(`${fmtLat(e.lemma, opts.showMacrons, Morph)} [${e.pos}]`);
      const backParts = [
        `<b>${esc(fmtLat(e.parts, opts.showMacrons, Morph))}</b>`,
        `古典 ${esc(Morph.wordToClassicalIPA(e.lemma))} · 教会 ${esc(Morph.wordToEcclesiasticalIPA(e.lemma))}`,
        esc(e.zh)
      ];
      if (opts.showEn !== false && e.en) backParts.push(`<i>EN: ${esc(e.en)}</i>`);
      if (ir) backParts.push(`⚠ ${esc(ir.badge)}：${esc(ir.summary)}`);
      if (opts.showGreek && e.greek) backParts.push(`希腊词源：${esc(e.greek.form)} (${esc(e.greek.roman)}) — ${esc(e.greek.gloss)}`);
      if (opts.showDeriv && e.derivatives && e.derivatives.en) backParts.push(`英语衍生：${esc(e.derivatives.en.slice(0, 6).join(', '))}`);
      if (opts.showNote && e.note) backParts.push(`注：${esc(e.note)}`);
      const tags = ['latina-classica', e.pos.replace(/\./g, ''), ir ? 'irregular' : ''].filter(Boolean).join(' ');
      return `${front}\t${tsvEsc(backParts.join('<br>'))}\t${tags}`;
    });
    return '\uFEFF' + lines.join('\n');
  }

  function openPrintDialog(standaloneHtml) {
    // Primary: dedicated clean print window (best browser Print-to-PDF UX)
    try {
      const win = window.open('', '_blank', 'width=940,height=780');
      if (win) {
        win.document.open();
        win.document.write(standaloneHtml);
        win.document.close();
        win.focus();
        setTimeout(() => {
          try { win.print(); } catch (_) {}
        }, 320);
        return true;
      }
    } catch (_) {}

    // Fallback when popups are blocked: isolated hidden iframe print
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const idoc = iframe.contentWindow.document;
    idoc.open();
    idoc.write(standaloneHtml);
    idoc.close();
    setTimeout(() => {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } finally {
        setTimeout(() => iframe.remove(), 1500);
      }
    }, 350);
    return true;
  }

  global.LatinStudySheet = {
    extractEntries,
    extractFromText,
    buildStudySheet,
    buildCsvExport,
    buildMarkdownExport,
    buildAnkiTsvExport,
    openPrintDialog,
    PRINT_CSS
  };
})(window);

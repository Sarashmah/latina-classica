/* ==========================================================================
   LATĪNA CLASSICA — Liturgical, Marian, Eucharistic & Canticle Lexicon
   Merges into window.LATIN_DICTIONARY; strictly Classical lemmas (macrons, no j)
   Post-classical / Ecclesiastical / Biblical terms explicitly tagged with `era`.
   ========================================================================== */

(function (global) {
  'use strict';

  const existingIds = new Set((global.LATIN_DICTIONARY || []).map((e) => e.id));
  function makeId(lemma, pos) {
    let base = global.LatinMorph.normalizeQuery(lemma).replace(/[^a-z0-9]/g, '');
    if (!base) base = 'entry';
    let id = base;
    if (existingIds.has(id)) id = base + '_' + pos.replace(/\./g, '');
    let n = 2;
    while (existingIds.has(id)) { id = base + '_' + n++; }
    existingIds.add(id);
    return id;
  }

  function N(lemma, parts, decl, stem, zh, note, extra) {
    return Object.assign({ id: makeId(lemma, 'n.'), lemma, parts, pos: 'n.', decl, stem, zh, note: note || '' }, extra || {});
  }
  function V(lemma, parts, conj, presStem, perfStem, supStem, zh, note, extra) {
    return Object.assign({ id: makeId(lemma, 'v.'), lemma, parts, pos: 'v.', conj, presStem, perfStem, supStem, zh, note: note || '' }, extra || {});
  }
  function A(lemma, parts, adjType, stem, zh, note, extra) {
    return Object.assign({ id: makeId(lemma, 'adj.'), lemma, parts, pos: 'adj.', adjType, stem, zh, note: note || '' }, extra || {});
  }
  function O(lemma, parts, pos, zh, note, forms, extra) {
    return Object.assign({ id: makeId(lemma, pos), lemma, parts, pos, zh, note: note || '', forms: forms || {} }, extra || {});
  }

  const LEXT = [
    // ================= A =================
    O('Ābraham', 'Ābraham (不变格，m.)', 'n.', '亚伯拉罕（希伯来民族先祖）', '源自希伯来语 אַבְרָהָם，经希腊语 Ἀβραάμ 传入武加大', {
      'Ābraham': '不变格专名（主/属/与/宾/夺格）', 'Ābrahae': '变格单属/与格'
    }, { era: '晚期/圣经', sgOnly: true }),
    N('advocāta', 'advocāta, advocātae (f.)', '1', 'advocāt', '女辩护人、代祷中保（《又圣母经》advocāta nostra）', '由 advocātus 阴性派生', { era: '晚期/教会' }),
    N('advocātus', 'advocātus, advocātī (m.)', '2', 'advocāt', '辩护人、律师、中保（ad + vocō，召来相助者）', '第二变格'),
    V('afflīgō', 'afflīgō, afflīgere, afflīxī, afflīctum', '3', 'afflīg', 'afflīx', 'afflīct', '击倒、打击、折磨；分词 afflīctus 备受折磨的', 'ad + flīgō'),
    N('agnus', 'agnus, agnī (m.)', '2', 'agn', '羔羊、小羊；Agnus Deī 天主的羔羊（弥撒《羔羊经》）', '古典读 /ˈaŋ.nʊs/，教会读 /ˈa.ɲus/'),
    A('apostolicus', 'apostolicus, -a, -um', '12', 'apostolic', '使徒的、宗徒传下来的（Ecclēsia apostolica）', '借自古希腊语 ἀποστολικός', { era: '晚期/教会', noComp: true }),
    V('ascendō', 'ascendō, ascendere, ascendī, ascēnsum', '3', 'ascend', 'ascend', 'ascēns', '攀登、上升、登临、升天', 'ad + scandō；教会读 /aˈʃen.do/'),

    // ================= B & C =================
    N('baptisma', 'baptisma, baptismatis (n.)', '3n', 'baptismat', '洗礼、浸礼（《信经》ūnum baptisma）', '借自古希腊语 βάπτισμα，第三变格中性', { era: '晚期/教会' }),
    N('benedictiō', 'benedictiō, benedictiōnis (f.)', '3', 'benedictiōn', '祝福、祝祷、赞颂', '由 benedīcō 派生', { era: '晚期/教会' }),
    N('brāchium', 'brāchium, brāchiī (n.)', '2n', 'brāchi', '手臂、臂膀；力量象征（《圣母赞主曲》in brāchiō suō）', '借自古希腊语 βραχίων（亦作 bracchium）'),
    A('catholicus', 'catholicus, -a, -um', '12', 'catholic', '普世的、大公的、天主教的（Ecclēsia catholica）', '借自古希腊语 καθολικός（κατά + ὅλος 全体的）', { era: '晚期/教会', noComp: true }),
    A('cernuus', 'cernuus, -a, -um', '12', 'cernu', '俯首的、低头屈膝的、面朝大地的', '《皇皇圣体》venerēmur cernuī', { noComp: true }),
    A('compār', 'compār, compār, compār (属格 comparis)', '3-1', 'compar', '同等的、相配的、齐肩并立的', 'com- + pār；《皇皇圣体》compār sit laudātiō', { noComp: true }),
    V('conglōrificō', 'conglōrificō, conglōrificāre, conglōrificāvī, conglōrificātum', '1', 'conglōrific', 'conglōrificāv', 'conglōrificāt', '共同显扬、同受荣耀', '译借希腊语 συνδοξάζω（《尼西亚信经》）', { era: '晚期/教会' }),
    A('cōnsubstantiālis', 'cōnsubstantiālis, -is, -e', '3-2', 'cōnsubstantiāl', '同性同体的、同质的（+ 与格）', '逐素译借古希腊神学术语 ὁμοούσιος（《尼西亚信经》）', { era: '晚期/教会', noComp: true }),
    V('contrīstō', 'contrīstō, contrīstāre, contrīstāvī, contrīstātum', '1', 'contrīst', 'contrīstāv', 'contrīstāt', '使悲伤、使哀痛沉郁', 'con- + trīstis'),
    V('crucifīgō', 'crucifīgō, crucifīgere, crucifīxī, crucifīxum', '3', 'crucifīg', 'crucifīx', 'crucifīx', '钉在十字架上、处以十字架刑', 'crux + fīgō', { era: '晚期/圣经' }),

    // ================= D & E =================
    N('dēprecātiō', 'dēprecātiō, dēprecātiōnis (f.)', '3', 'dēprecātiōn', '恳切祈祷、哀求、求情（《大荣耀颂》dēprecātiōnem nostram）', '由 dēprecor 派生'),
    V('dēscendō', 'dēscendō, dēscendere, dēscendī, dēscēnsum', '3', 'dēscend', 'dēscend', 'dēscēns', '下降、走下、降临', 'dē + scandō；教会读 /deˈʃen.do/'),
    V('dispergō', 'dispergō, dispergere, dispersī, dispersum', '3', 'disperg', 'dispers', 'dispers', '驱散、播撒、四散', 'dis- + spargō'),
    A('dolōrōsus', 'dolōrōsus, -a, -um', '12', 'dolōrōs', '哀痛欲绝的、满怀悲苦的（Stābat Māter dolōrōsa）', '由 dolor 派生', { era: '晚期/中世纪' }),
    N('dulcēdō', 'dulcēdō, dulcēdinis (f.)', '3', 'dulcēdin', '甘甜、甜美、温润之乐（《又圣母经》vīta, dulcēdō et spēs nostra）', '由 dulcis 派生'),
    O('eia', 'eia', 'interj.', '来吧！喂！请啊！（劝勉呼告叹词，如 Eia ergō）', '古典与教会共用叹词（亦作 heia）', { 'eia': '感叹词', 'heia': '变体形' }),
    O('eleīson', 'eleīson (古希腊语 ἐλέησον)', 'v.', '求你垂怜！（罗马弥撒直接保留的古希腊语祈求词）', '古希腊语 ἐλεέω 不定过去命令式 2s，用于 Kȳrie eleīson', {
      'eleīson': '希腊语不定过去命令式 2s（求你垂怜！）'
    }, { era: '晚期/教会' }),
    V('exaltō', 'exaltō, exaltāre, exaltāvī, exaltātum', '1', 'exalt', 'exaltāv', 'exaltāt', '高举、抬升、扶举、尊崇', 'ex + altus（《圣母赞主曲》exaltāvit humilēs）'),
    N('exāmen', 'exāmen, exāminis (n.)', '3n', 'exāmin', '天平指针、称量、考验、审判；蜂群', 'ex + agō（《敬礼真圣体》in mortis exāmine）'),
    A('excelsus', 'excelsus, -a, -um', '12', 'excels', '至高的、高耸的；in excelsīs 于至高之处', '教会读 /ekˈʃel.sus/'),
    N('exsilium', 'exsilium, exsiliī (n.)', '2n', 'exsili', '流放、流亡、放逐之地（亦作 exilium）', '与 exsul 同根'),
    V('exspectō', 'exspectō, exspectāre, exspectāvī, exspectātum', '1', 'exspect', 'exspectāv', 'exspectāt', '期待、等待、盼望、守候', 'ex + spectō'),
    V('exsultō', 'exsultō, exsultāre, exsultāvī, exsultātum', '1', 'exsult', 'exsultāv', 'exsultāt', '欢跃、雀跃欢呼、欣喜若狂', 'ex + saliō 反复态（亦作 exultō）', { intrans: true }),

    // ================= F, G, H =================
    N('factor', 'factor, factōris (m.)', '3', 'factōr', '创造者、制造者、行事者（《信经》factōrem caelī et terrae）', '由 faciō 派生'),
    N('frūctus', 'frūctus, frūctūs (m.)', '4', 'frūct', '果实、收获、成果、享用之益（《圣母经》frūctus ventris tuī）', '第四变格阳性，与 fruor 同根'),
    V('gemō', 'gemō, gemere, gemuī, gemitum', '3', 'gem', 'gemu', 'gemit', '呻吟、哀叹、低吟悲鸣', '第三变位'),
    N('generātiō', 'generātiō, generātiōnis (f.)', '3', 'generātiōn', '世代、生育、宗族谱系', '由 generō 派生'),
    V('gignō', 'gignō, gignere, genuī, genitum', '3', 'gign', 'genu', 'genit', '生育、产生、孕育（完成分词 genitus 受生的）', '重叠加词根 *gi-gn-ō（与希腊 γίγνομαι 同源）'),
    V('glōrificō', 'glōrificō, glōrificāre, glōrificāvī, glōrificātum', '1', 'glōrific', 'glōrificāv', 'glōrificāt', '显扬、归荣耀于、赞美荣耀', 'glōria + faciō，译借希腊语 δοξάζω', { era: '晚期/教会' }),
    N('Hēva', 'Hēva, Hēvae (f.)', '1', 'Hēv', '厄娃、夏娃（人类之母；《又圣母经》exsulēs fīliī Hēvae）', '希伯来语 חַוָּה 经希腊语传入，亦作 Ēva', {
      era: '晚期/圣经', sgOnly: true, forms: { 'Ēva': '单主格 (变体)', 'Ēvae': '单属/与格 (变体)' }
    }),
    O('Hōsanna', 'Hōsanna (不变格)', 'interj.', '和散那！欢呼颂赞！（原义“求你拯救”）', '源自希伯来语 הוֹשִׁיעָה נָּא，经希腊语 ὡσαννά 传入《圣哉经》', {
      'Hōsanna': '礼仪欢呼颂词（不变格）'
    }, { era: '晚期/圣经' }),
    N('humilitās', 'humilitās, humilitātis (f.)', '3', 'humilitāt', '卑微、谦卑、低微地位', '由 humilis 派生'),

    // ================= I, K, L =================
    V('immolō', 'immolō, immolāre, immolāvī, immolātum', '1', 'immol', 'immolāv', 'immolāt', '献祭、宰杀作祭牲（原指在祭牲头上撒祭粉 mola）', 'in + mola'),
    V('incarnō', 'incarnō, incarnāre, incarnāvī, incarnātum', '1', 'incarn', 'incarnāv', 'incarnāt', '使成肉身；被动 incarnātus est 降生成人、取得肉身', 'in + carō（《尼西亚信经》）', { era: '晚期/教会' }),
    A('inclutus', 'inclutus, -a, -um (亦作 inclytus)', '12', 'inclut', '著名的、高贵的、显赫荣耀的', '古典正字 inclutus，中世纪常拼作 inclytus', {
      forms: {
        'inclytus': '阳单主格 (后世变体)', 'inclyta': '阴单主/中复主宾 (后世变体)',
        'inclytum': '中单主宾/阳单宾 (后世变体)', 'inclytī': '阳/中单属 / 阳复主 (后世变体)',
        'inclytō': '阳/中单与/夺格 (后世变体)'
      }
    }),
    A('invīsibilis', 'invīsibilis, -is, -e', '3-2', 'invīsibil', '无形的、肉眼不可见的', 'in- + vīsibilis'),
    O('Isrāēl', 'Isrāēl (不变格，m.)', 'n.', '以色列（雅各或其子民与民族之名）', '希伯来语 יִשְׂרָאֵל 经希腊语 Ἰσραήλ 传入', {
      'Isrāēl': '不变格专名（主/属/与/宾/夺格）', 'Isrāēlis': '变格单属格'
    }, { era: '晚期/圣经', sgOnly: true }),
    O('iterum', 'iterum', 'adv.', '再次、再度、第二次', '时间副词'),
    N('iūbilātiō', 'iūbilātiō, iūbilātiōnis (f.)', '3', 'iūbilātiōn', '欢呼、喜乐颂扬（古典无 j，中世纪常作 jubilatio）', '由 iūbilō 派生', { era: '晚期/教会' }),
    O('Kȳrie', 'Kȳrie (古希腊语 Κύριε)', 'n.', '上主啊！（古希腊语 κύριος“主”之单数呼格）', '保留于罗马弥撒开篇《垂怜经》Kȳrie eleīson', {
      'Kȳrie': '希腊语单数呼格（上主啊！）'
    }, { era: '晚期/教会', sgOnly: true }),
    N('lacrima', 'lacrima, lacrimae (f.)', '1', 'lacrim', '眼泪、泪水（复数 lacrimae 哭泣、泪流）', '古拉丁作 dacruma，与希腊 δάκρυ 同源'),
    N('laudātiō', 'laudātiō, laudātiōnis (f.)', '3', 'laudātiōn', '赞颂、颂辞、赞美词（《皇皇圣体》compār sit laudātiō）', '由 laudō 派生'),

    // ================= M, O, P =================
    V('maereō', 'maereō, maerēre, —, —', '2', 'maer', null, null, '哀伤、悲泣、沉痛悼念', '第二变位不及物，仅用现在时系统', { intrans: true }),
    V('magnificō', 'magnificō, magnificāre, magnificāvī, magnificātum', '1', 'magnific', 'magnificāv', 'magnificāt', '颂扬、尊大、高度赞美（《圣母赞主曲》首词 Magnificat）', 'magnus + faciō，译借希腊语 μεγαλύνω'),
    A('omnipotēns', 'omnipotēns, omnipotentis', '3-1', 'omnipotent', '全能的、无所不能的（Deus Pater omnipotēns）', 'omnis + potēns'),
    N('paradīsus', 'paradīsus, paradīsī (m.)', '2', 'paradīs', '乐园、伊甸园、天堂', '借自古希腊语 παράδεισος（远源古波斯语“围墙园林”）', { era: '晚期/圣经' }),
    N('peccātor', 'peccātor, peccātōris (m.)', '3', 'peccātōr', '罪人、过犯者（《圣母经》ōrā prō nōbīs peccātōribus）', '由 peccō 派生', { era: '晚期/圣经' }),
    V('perforō', 'perforō, perforāre, perforāvī, perforātum', '1', 'perfor', 'perforāv', 'perforāt', '刺穿、穿透、钻孔', 'per + forō'),
    V('pertrānseō', 'pertrānseō, pertrānsīre, pertrānsiī / pertrānsīvī, pertrānsitum', null, null, null, null, '穿透、刺透、径直穿过（《圣母悼歌》pertrānsīvit gladius）', 'per + trānseō 复合不规则动词', {
      irrBase: 'eo', irrPrefix: 'pertrāns',
      forms: {
        'pertrānsīvī': '完成陈述 1s (长形)',
        'pertrānsīvit': '完成陈述 3s (武加大/中世纪长形)'
      }
    }),
    N('Pīlātus', 'Pīlātus, Pīlātī (m.)', '2', 'Pīlāt', '彼拉多（Pontius Pīlātus，公元 26–36 年罗马驻犹太行省总督）', '专有名词', { sgOnly: true }),
    N('plēbs', 'plēbs, plēbis (f.)', '3', 'plēb', '平民、百姓、民众、子民（《西默盎赞歌》plēbis tuae Isrāēl）', '罗马公民两大阶层之一（对照 patriciī；集合单数）', { sgOnly: true }),
    N('Pontius', 'Pontius, Pontiī (m.)', '2', 'Ponti', '本丢（罗马氏族名，如总督 Pontius Pīlātus）', '专有名词', { sgOnly: true }),
    N('potentia', 'potentia, potentiae (f.)', '1', 'potenti', '力量、大能、权势、影响力', '由 potēns 派生'),
    V('praegustō', 'praegustō, praegustāre, praegustāvī, praegustātum', '1', 'praegust', 'praegustāv', 'praegustāt', '预先品尝、先尝（《敬礼真圣体》estō nōbīs praegustātum）', 'prae + gustō'),
    V('prōcēdō', 'prōcēdō, prōcēdere, prōcessī, prōcessum', '3', 'prōcēd', 'prōcess', 'prōcess', '前进、行进、发出、源自（《信经》ex Patre Fīliōque prōcēdit）', 'prō + cēdō', { intrans: true }),

    // ================= R, S =================
    V('respiciō', 'respiciō, respicere, respexī, respectum', '3io', 'respic', 'respex', 'respect', '回望、垂顾、眷顾、体察（《圣母赞主曲》respexit humilitātem）', 're- + speciō'),
    N('resurrēctiō', 'resurrēctiō, resurrēctiōnis (f.)', '3', 'resurrēctiōn', '复活、死而复生（《信经》resurrēctiōnem mortuōrum）', '由 resurgō 派生，译借希腊语 ἀνάστασις', { era: '晚期/教会' }),
    N('revēlātiō', 'revēlātiō, revēlātiōnis (f.)', '3', 'revēlātiōn', '启示、揭示、揭开面纱（《西默盎赞歌》ad revēlātiōnem gentium）', 're- + vēlum，译借希腊语 ἀποκάλυψις', { era: '晚期/圣经' }),
    N('rītus', 'rītus, rītūs (m.)', '4', 'rīt', '礼仪、宗教仪式、惯例；夺格 rītū 依……之礼', '第四变格阳性'),
    N('sacrāmentum', 'sacrāmentum, sacrāmentī (n.)', '2n', 'sacrāment', '军誓、神圣誓约；（教会）圣事、圣礼', '由 sacer 派生；教会中对译希腊语 μυστήριον'),
    A('salūtāris', 'salūtāris, salūtāris, salūtāre', '3-2', 'salūtār', '拯救的、有益身心的；名词化 salūtāre (n.) 救恩、救主', '由 salūs 派生（《圣母赞主曲》《西默盎赞歌》核心词）'),
    V('salveō', 'salveō, salvēre, —, —', '2', 'salv', null, null, '安康、健康；命令式 salvē / salvēte 你好！万福！致敬！', '古罗马日常问候与《又圣母经》首词 Salve, Rēgīna', { intrans: true }),
    V('sepeliō', 'sepeliō, sepelīre, sepelīvī, sepultum', '4', 'sepel', 'sepelīv', 'sepult', '埋葬、安葬；完成分词 sepultus 被安葬的', '第四变位'),
    O('simul', 'simul', 'adv.', '同时、一同、一起；simul atque 一……就……', '时间副词'),
    V('stō', 'stō, stāre, stetī, statum', '1', 'st', 'stet', 'stat', '站立、伫立、矗立、坚定不移（《圣母悼歌》Stābat Māter）', '第一变位，完成时重叠词干 stetī', { intrans: true }),
    N('supplēmentum', 'supplēmentum, supplēmentī (n.)', '2n', 'supplēment', '补充、补足、增援（《皇皇圣体》praestet fidēs supplēmentum）', '由 suppleō 派生'),
    V('suspīrō', 'suspīrō, suspīrāre, suspīrāvī, suspīrātum', '1', 'suspīr', 'suspīrāv', 'suspīrāt', '长叹、叹息、深切渴慕', 'sub + spīrō'),

    // ================= U, V =================
    O('uterque', 'uterque, utraque, utrumque', 'pron.', '二者、双方、两者都（uter + -que，仅前部变格）', '《皇皇圣体》prōcēdentī ab utrōque', {
      'uterque': '阳单主格', 'utraque': '阴单主/夺格', 'utrumque': '中单主宾/阳单宾格',
      'utrīusque': '单属格 (三性)', 'utrīque': '单与格 (三性) / 阳复主格', 'utramque': '阴单宾格',
      'utrōque': '阳/中单夺格', 'utrōsque': '阳复宾格',
      'utrāsque': '阴复宾格', 'utrīsque': '复与/夺格'
    }),
    N('vallēs', 'vallēs, vallis (f.)', '3i', 'vall', '山谷、溪谷、幽谷（亦作 vallis；《又圣母经》lacrimārum valle）', '第三变格 i-干阴性', {
      forms: { 'vallis': '单数主格 (常见变体)' }
    }),
    N('venter', 'venter, ventris (m.)', '3', 'ventr', '腹、子宫、母胎（《圣母经》frūctus ventris tuī）', '第三变格阳性'),
    A('vīsibilis', 'vīsibilis, -is, -e', '3-2', 'vīsibil', '有形的、肉眼可见的（《信经》vīsibilium omnium et invīsibilium）', '由 videō 派生'),
    V('vīvificō', 'vīvificō, vīvificāre, vīvificāvī, vīvificātum', '1', 'vīvific', 'vīvificāv', 'vīvificāt', '赐予生命、使复活（《信经》Dominum et vīvificantem）', 'vīvus + faciō，译借希腊语 ζῳοποιέω', { era: '晚期/教会' })
  ];

  if (!Array.isArray(global.LATIN_DICTIONARY)) global.LATIN_DICTIONARY = [];
  global.LATIN_DICTIONARY.push(...LEXT);
})(window);

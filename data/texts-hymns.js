/* ==========================================================================
   LATĪNA CLASSICA — Complete Sacred Hymns (Hymni Sacri, Full Texts)
   Strictly preserves original liturgical/medieval orthography (NOT classicalized)
   Every Chinese translation is freshly authored directly from the Latin text.
   ========================================================================== */

window.EXTRA_WORKS_HYMNS = [
  {
    id: 'hymn-dies-irae',
    era: 'hymn',
    eraLabel: '拉丁圣颂',
    periodBadge: '中世纪教会拉丁语 · 13 世纪（传托马斯·切拉诺作 · 全 19 节完整继抒咏原文，适用教会拉丁读音）',
    preserveOriginal: true,
    defaultPron: 'ecclesiastical',
    author: 'Thomas de Celano (attr.)',
    authorZh: '托马斯·切拉诺（传）· 方济各会拉丁圣颂',
    title: 'Dies Irae (Sequentia Integra, I–XIX)',
    titleZh: '《震怒之日》完整全文（第 1–19 节）',
    date: '约 13 世纪（中世纪教会拉丁语）',
    genre: '中世纪教会继抒咏 · 全文',
    difficulty: '初级–中级',
    isPoetry: true,
    meterName: '三行联韵扬抑四音步（Trochaic Tetrameter, AAA 尾韵）',
    intro: '西方礼仪诗歌与安魂弥撒乐史上最恢弘的末日审判继抒咏。此处收录全部 19 节完整原文，忠实保留传统教会礼仪拼写（如 saeclum、judex、majestatis、Jesu），不改写为古典长音体。前 17 节均为三行通韵，末两节转为祈求宽赦与安息的哀咏。',
    sentences: [
      {
        num: 'I',
        latin: 'Dies irae, dies illa,\nsolvet saeclum in favilla,\nteste David cum Sibylla.',
        scansion: '扬抑四步三连韵：ílla / favílla / Sibýlla',
        zh: '震怒之日，那一日，\n天地尘世将于灰烬中消解，\n大卫与西比尔女先知皆为见证。',
        note: 'saeclum 为 saeculum 缩合形；teste David 为无分词独立夺格；Sibylla 源自古希腊语 Σίβυλλα。',
        grammarId: 'syntax-aci-ablabs',
        grammarLabel: '独立夺格'
      },
      {
        num: 'II',
        latin: 'Quantus tremor est futurus,\nquando judex est venturus,\ncuncta stricte discussurus!',
        scansion: '三连韵：futúrus / ventúrus / discussúrus',
        zh: '届时将有何等战栗降临，\n当审判者即将来到，\n严密审察万物之际！',
        note: '连用三个将来主动分词（futurus, venturus, discussurus）构成主动迂回式；保留礼仪拼写 judex。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '将来主动分词'
      },
      {
        num: 'III',
        latin: 'Tuba mirum spargens sonum\nper sepulcra regionum,\ncoget omnes ante thronum.',
        scansion: '三连韵：sónum / regiónum / thrónum',
        zh: '号角四散惊人轰鸣，\n穿透各邦坟冢之间，\n驱使众人齐聚宝座之前。',
        note: 'spargens 现在主动分词；thronum 借自古希腊语 θρόνος；教会读音 regionum 中 g 腭化为 /dʒ/。',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: '教会读音对比'
      },
      {
        num: 'IV',
        latin: 'Mors stupebit et natura,\ncum resurget creatura,\njudicanti responsura.',
        scansion: '三连韵：natúra / creatúra / responsúra',
        zh: '死亡与自然皆将惊愕，\n当受造生灵再度起身，\n准备向审判者答辩之际。',
        note: 'judicanti 为现在分词单数与格（作 responsura 的间接对象）。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '现在与将来分词'
      },
      {
        num: 'V',
        latin: 'Liber scriptus proferetur,\nin quo totum continetur,\nunde mundus judicetur.',
        scansion: '三连韵：proferétur / continétur / judicétur',
        zh: '写就的典籍将被呈出，\n其内包罗世间全部记录，\n普世将凭此接受审断。',
        note: 'proferetur 为不规则复合动词 prōferō 将来被动 3s；unde judicetur 为目的关系从句（现在虚拟被动 3s）。',
        grammarId: 'verb-indicative',
        grammarLabel: '将来被动语态'
      },
      {
        num: 'VI',
        latin: 'Judex ergo cum sedebit,\nquidquid latet apparebit:\nnil inultum remanebit.',
        scansion: '三连韵：sedébit / apparébit / remanébit',
        zh: '因此当审判者端坐审判席，\n一切隐秘皆将显露无遗：\n绝无一桩罪行得以逃脱惩报。',
        note: '三个第二变位将来陈述 3s（sedebit, apparebit, remanebit）工整押韵；nil 为 nihil 诗歌缩合形。',
        grammarId: 'verb-indicative',
        grammarLabel: '第二变位将来时'
      },
      {
        num: 'VII',
        latin: 'Quid sum miser tunc dicturus?\nQuem patronum rogaturus,\ncum vix justus sit securus?',
        scansion: '三连韵：dictúrus / rogatúrus / secúrus',
        zh: '可怜的我届时能说些什么？\n又该祈请哪位护佑者为我辩护，\n既然连义人都几乎难以安稳无虞？',
        note: 'sum dicturus / (sum) rogaturus 为主动迂回式；cum sit 为原因/让步 cum 从句（现在虚拟式）；保留拼写 justus。',
        grammarId: 'syntax-subordinate',
        grammarLabel: 'cum 从句虚拟式'
      },
      {
        num: 'VIII',
        latin: 'Rex tremendae majestatis,\nqui salvandos salvas gratis,\nsalva me, fons pietatis.',
        scansion: '三连韵：majestátis / grátis / pietátis',
        zh: '怀有可畏威严的君王啊，\n你白白拯救当得救赎之人，\n慈悲的泉源啊，请拯救我！',
        note: 'salvandōs 动形词名词化；salva 命令式单数；gratis 由 grātiīs 缩合而来，意为“凭白恩、免费”。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '动形词名词化'
      },
      {
        num: 'IX',
        latin: 'Recordare, Jesu pie,\nquod sum causa tuae viae:\nne me perdas illa die.',
        scansion: '三连韵：píe / víae / díe',
        zh: '慈悲的耶稣啊，请铭记于心：\n我正是你降世行旅的缘由；\n在那一日，切莫任我沦丧。',
        note: 'Recordare 为异态动词 recordor 命令式 2s；quod sum 体现晚期/中世纪用 quod 替代 AcI；ne perdas 否定愿望/禁止虚拟；illa die 依传统将 diēs 作阴性（指特定大日）。',
        grammarId: 'phonology-historical-evolution',
        grammarLabel: 'quod 替代 AcI'
      },
      {
        num: 'X',
        latin: 'Quaerens me, sedisti lassus:\nredemisti crucem passus:\ntantus labor non sit cassus.',
        scansion: '三连韵：lássus / pássus / cássus',
        zh: '为寻觅我，你疲惫坐下；\n你身受十架之苦而赎回了我：\n愿如此沉重的劳苦不致落空！',
        note: 'Quaerens 现在主动分词；passus 为异态动词 patior 完成分词（主动义“承受了”）；non sit 祈愿虚拟（中世纪诗中偶以 non 代 ne）。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '异态完成分词'
      },
      {
        num: 'XI',
        latin: 'Juste judex ultionis,\ndonum fac remissionis\nante diem rationis.',
        scansion: '三连韵：ultiónis / remissiónis / ratiónis',
        zh: '施行报应的公正审判者啊，\n请在算账结算之日到来以前，\n赐予赦免的恩礼吧。',
        note: 'fac 为 faciō 不规则脱落 -e 命令式；教会读音中三个 -tiōnis 均读 /-tsiˈo.nis/。',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: 'ti 教会读音 /tsi/'
      },
      {
        num: 'XII',
        latin: 'Ingemisco, tamquam reus:\nculpa rubet vultus meus:\nsupplicanti parce, Deus.',
        scansion: '三连韵：réus / méus / Déus',
        zh: '我宛如罪犯般深沉叹息，\n我的面容因罪责而泛红发烫：\n天主啊，请宽恕哀声恳求之人。',
        note: 'culpa 原因夺格；supplicanti 现在分词单数与格，作 parcō 的与格宾语。',
        grammarId: 'noun-cases',
        grammarLabel: '与格动词 parcō'
      },
      {
        num: 'XIII',
        latin: 'Qui Mariam absolvisti,\net latronem exaudisti,\nmihi quoque spem dedisti.',
        scansion: '三连韵：absolvísti / exaudísti / dedísti',
        zh: '你曾赦免玛利亚的过犯，\n也曾垂听那强盗临终的呼求，\n如今同样赋予了我盼望。',
        note: '三个完成时陈述主动 2s（-istī）呼应押韵；教会读音中 mihi 习惯读作 /ˈmi.ki/。',
        grammarId: 'verb-indicative',
        grammarLabel: '完成时第二人称'
      },
      {
        num: 'XIV',
        latin: 'Preces meae non sunt dignae:\nsed tu bonus fac benigne,\nne perenni cremer igne.',
        scansion: '三连韵：dígnae / benígne / ígne',
        zh: '我的祈祷本不配蒙垂允，\n但至善的你啊，请怀慈心行事，\n免得我在永不熄灭的烈火中焚烧。',
        note: 'ne cremer 否定目的从句（现在虚拟被动 1s）；perenni igne 为第三类形容词夺格 -i 与名词夺格 -e 搭配；教会读音中 gn 读腭鼻音 /ɲ/。',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: 'gn 教会腭化 /ɲ/'
      },
      {
        num: 'XV',
        latin: 'Inter oves locum praesta,\net ab haedis me sequestra,\nstatuens in parte dextra.',
        scansion: '三连韵：praésta / sequéstra / déxtra',
        zh: '请在绵羊群中为我预留一席，\n将我从山羊群中分隔开来，\n安置于你的右侧一方。',
        note: '典出《马太福音》25:33 末日分绵羊与山羊的比喻；praesta 与 sequestra 均为第一变位命令式单数。',
        grammarId: 'verb-subjunctive',
        grammarLabel: '第一变位命令式'
      },
      {
        num: 'XVI',
        latin: 'Confutatis maledictis,\nflammis acribus addictis,\nvoca me cum benedictis.',
        scansion: '三连韵：maledíctis / addíctis / benedíctis',
        zh: '当受诅咒者已被驳倒压制、\n被判交付于炽烈火焰之后，\n请召唤我与蒙福者同列。',
        note: 'Confutatis maledictis… addictis 为精炼的复数独立夺格结构；flammis acribus 为与格（接 addictis）。',
        grammarId: 'syntax-aci-ablabs',
        grammarLabel: '独立夺格'
      },
      {
        num: 'XVII',
        latin: 'Oro supplex et acclinis,\ncor contritum quasi cinis:\ngere curam mei finis.',
        scansion: '三连韵：acclínis / cínis / fínis',
        zh: '我俯首屈膝谦卑恳祷，\n破碎痛悔之心几如灰烬：\n请照看我生命终局的归宿。',
        note: 'cor contritum (est) 省略系动词，直译自《诗篇》50:19；gere 为 gerō 命令式单数。',
        grammarId: 'noun-decl3',
        grammarLabel: '第三变格名词'
      },
      {
        num: 'XVIII',
        latin: 'Lacrimosa dies illa,\nqua resurget ex favilla\njudicandus homo reus:\nhuic ergo parce, Deus.',
        scansion: '悲咏对韵：ílla / favílla · réus / Déus',
        zh: '多么令人落泪的那一日，\n在那一日，背负罪责、必受审断的世人\n将自灰烬中再度复活：\n天主啊，因此请宽恕此人吧！',
        note: 'judicandus 动形词（应当受审的）；qua 为时间夺格关系代词（承阴性 dies illa）。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '动形词 Gerundīvum'
      },
      {
        num: 'XIX',
        latin: 'Pie Jesu Domine,\ndona eis requiem. Amen.',
        scansion: '礼仪终结祈祷句（安魂弥撒结语）',
        zh: '慈悲的主耶稣啊，\n请赐给他们安息。阿们。',
        note: 'dona 命令式单数；eis 复数与格；requiem 第五/三混合变格宾格；Amen 为希伯来语礼仪结语。',
        grammarId: 'noun-decl4-5',
        grammarLabel: '第五变格'
      }
    ]
  },
  {
    id: 'hymn-veni-creator',
    era: 'hymn',
    eraLabel: '拉丁圣颂',
    periodBadge: '加洛林中世纪拉丁语 · 9 世纪（拉巴努斯·毛鲁斯作 · 全 7 节完整圣颂原文，适用教会拉丁读音）',
    preserveOriginal: true,
    defaultPron: 'ecclesiastical',
    author: 'Hrabanus Maurus (c. 780–856)',
    authorZh: '拉巴努斯·毛鲁斯 · 加洛林中世纪圣颂',
    title: 'Veni Creator Spiritus (Hymnus Integer, I–VII)',
    titleZh: '《伏求造物圣神降临》完整全文（第 1–7 节）',
    date: '公元 9 世纪（加洛林中世纪教会拉丁语）',
    genre: '加洛林教会圣颂 · 全文',
    difficulty: '初级–中级',
    isPoetry: true,
    meterName: '抑扬四音步圣颂格（Iambic Dimeter，每行八音节）',
    intro: '公元 9 世纪加洛林文艺复兴代表人物、美因茨大主教拉巴努斯·毛鲁斯所作的五旬节圣颂，也是马勒《第八交响曲》第一乐章的全部拉丁唱词。此处收录全部 7 节完整原文（含末节圣三光荣颂），保留教会礼仪传统正字。',
    sentences: [
      {
        num: 'I',
        latin: 'Veni, Creator Spiritus,\nmentes tuorum visita,\nimple superna gratia\nquae tu creasti pectora.',
        scansion: '抑扬四步八音节：Ve-ní, Cre-á-tor Spí-ri-tus / men-tés tu-ó-rum ví-si-ta',
        zh: '降临吧，造物之圣神，\n请眷顾属你之人的心智；\n以源自上界的恩宠，\n充盈你亲手造就的胸怀。',
        note: 'creasti = creavisti（完成时 2s 缩合形）；先行词 pectora 移至关系从句末尾，承袭古典诗歌语序美感。',
        grammarId: 'verb-subjunctive',
        grammarLabel: '命令式单数'
      },
      {
        num: 'II',
        latin: 'Qui diceris Paraclitus,\naltissimi donum Dei,\nfons vivus, ignis, caritas,\net spiritalis unctio.',
        scansion: '抑扬四步八音节：Qui dí-ce-ris Pa-rá-cli-tus / al-tís-si-mi dó-num Dé-i',
        zh: '你被称为护慰者，\n至高天主的赏赐，\n涌动活泉、圣火、仁爱，\n以及属灵的膏油。',
        note: 'Paraclitus 借自古希腊语 Παράκλητος；diceris 被动现在 2s；unctio 教会读作 /ˈuŋk.tsi.o/。',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: '教会读音对比'
      },
      {
        num: 'III',
        latin: 'Tu septiformis munere,\ndigitus paternae dexterae,\ntu rite promissum Patris,\nsermone ditans guttura.',
        scansion: '抑扬四步八音节：Tu sép-ti-fór-mis mú-ne-re / dí-gi-tus pa-tér-nae déx-te-rae',
        zh: '你的恩赐呈现七重形态，\n你是圣父右手之指；\n你是圣父按约所许的应许，\n以言语丰厚滋润众人口舌。',
        note: 'munere 方面夺格（在恩赐上具七重形态，典出《以赛亚书》七恩）；ditans 为 dītō（使丰裕）现在主动分词。',
        grammarId: 'noun-cases',
        grammarLabel: '方面夺格'
      },
      {
        num: 'IV',
        latin: 'Accende lumen sensibus,\ninfunde amorem cordibus,\ninfirma nostri corporis\nvirtute firmans perpeti.',
        scansion: '抑扬四步八音节：Ac-cén-de lú-men sén-si-bus / in-fún-de a-mó-rem cór-di-bus',
        zh: '请在感官之中燃起光亮，\n将爱倾注于众人心里；\n以永恒常存的力量，\n坚固我们肉身的柔弱之处。',
        note: 'sensibus 与 cordibus 复数与格自然押韵；infirma 中性复数名词化；perpeti 为 perpes 单数夺格。',
        grammarId: 'noun-decl3',
        grammarLabel: '第三/四变格与格'
      },
      {
        num: 'V',
        latin: 'Hostem repellas longius,\npacemque dones protinus:\nductore sic te praevio\nvitemus omne noxium.',
        scansion: '抑扬四步八音节：Hós-tem re-pél-las lón-gi-us / pá-cem-que dó-nes pró-ti-nus',
        zh: '愿你将仇敌远远击退，\n并立刻赐下和平；\n如此有你作前导引路，\n我们便能避开一切有害之物。',
        note: 'repellas, dones 为祈愿现在虚拟 2s；ductore te praevio 为无分词独立夺格；vitemus 虚拟式表结果/愿望。',
        grammarId: 'syntax-independent-subj',
        grammarLabel: '祈愿虚拟式'
      },
      {
        num: 'VI',
        latin: 'Per te sciamus da Patrem,\nnoscamus atque Filium,\nteque utriusque Spiritum\ncredamus omni tempore.',
        scansion: '抑扬四步八音节：Per te sci-á-mus da Pá-trem / nos-cá-mus át-que Fí-li-um',
        zh: '请恩准我们借你认识圣父，\n也得以认清圣子，\n并且在任何时日都笃信你\n乃源自二者共同的圣神。',
        note: 'da (ut) sciamus / noscamus / credamus 省略 ut 的间接祈愿虚拟式；utriusque 为 uterque（两者）的 ŪNUS NAUTA 属格 -ius。',
        grammarId: 'adj-declension',
        grammarLabel: 'ŪNUS NAUTA 属格'
      },
      {
        num: 'VII',
        latin: 'Deo Patri sit gloria,\net Filio, qui a mortuis\nsurrexit, ac Paraclito,\nin saeculorum saecula. Amen.',
        scansion: '圣三光荣终颂（Doxologia）',
        zh: '愿荣耀归于圣父天主，\n归于自死者中复活的圣子，\n并归于护慰者圣神，\n直到世世代代。阿们。',
        note: 'sit 祈愿虚拟 3s；in saeculorum saecula 直译希伯来/希腊语叠词最高级“世代中之世代（永永远远）”。',
        grammarId: 'phonology-historical-evolution',
        grammarLabel: '教会拉丁习语'
      }
    ]
  },
  {
    id: 'hymn-te-deum',
    era: 'hymn',
    eraLabel: '拉丁圣颂',
    periodBadge: '晚期拉丁语 · 公元 4 世纪末（传统归于圣安布罗斯 / 尼刻塔斯 · 全 29 节完整礼仪感恩赞原文，适用教会拉丁读音）',
    preserveOriginal: true,
    defaultPron: 'ecclesiastical',
    author: 'Hymnus Ambrosianus / Nicetas Remesianus (4th c.)',
    authorZh: '安布罗斯传统 / 尼刻塔斯 · 4 世纪末礼仪大赞美诗',
    title: 'Te Deum Laudamus (Textus Integer, 1–29)',
    titleZh: '《感恩赞》（《天主，我们赞美你》）完整全文（第 1–29 节）',
    date: '公元 4 世纪末（晚期教会拉丁语）',
    genre: '晚期拉丁礼仪大赞美诗 · 全文',
    difficulty: '初级–中级',
    isPoetry: false,
    intro: '西方基督教礼仪传统中最庄严古老的谢恩大赞美诗，自 4 世纪末流传至今，亦为海顿、莫扎特、布鲁克纳、威尔第与柏辽兹反复谱曲。全篇 29 节完整收录，保留原始晚期拉丁礼仪正字，呈现拉丁语、希腊语与希伯来语在早期教会礼仪中的庄严交融。',
    sentences: [
      {
        num: '1–2',
        latin: 'Te Deum laudamus: te Dominum confitemur.\nTe aeternum Patrem omnis terra veneratur.',
        zh: '天主，我们颂赞你；上主，我们宣认你。\n永恒的父啊，普世大地皆敬拜你。',
        note: 'confitemur 与 veneratur 皆为异态动词（被动形表主动义）；宾格 Te 前置表敬拜聚焦。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '异态动词'
      },
      {
        num: '3–4',
        latin: 'Tibi omnes Angeli, tibi caeli et universae potestates:\ntibi Cherubim et Seraphim incessabili voce proclamant:',
        zh: '众天使向你，诸天与一切掌权者向你，\n革鲁宾与色辣芬均以永不止息的歌声向你高呼：',
        note: 'Angeli 借自希腊 ἄγγελος；Cherubim 与 Seraphim 为希伯来语音译复数；incessabili voce 方式夺格。',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: '教会读音实战'
      },
      {
        num: '5–6',
        latin: 'Sanctus, Sanctus, Sanctus, Dominus Deus Sabaoth.\nPleni sunt caeli et terra majestatis gloriae tuae.',
        zh: '圣哉，圣哉，圣哉，万军之主天主！\n诸天与大地皆盈满你威严的荣耀。',
        note: 'Sabaoth 希伯来语“万军”音译；Pleni 接属格 majestatis；保留礼仪拼写 majestatis。',
        grammarId: 'noun-cases',
        grammarLabel: '丰饶属格'
      },
      {
        num: '7–9',
        latin: 'Te gloriosus Apostolorum chorus,\nte Prophetarum laudabilis numerus,\nte Martyrum candidatus laudat exercitus.',
        zh: '光荣的使徒合唱团颂赞你，\n堪受称扬的先知行列颂赞你，\n身着素白袍服的殉道者大军颂赞你。',
        note: '三连希腊借词齐聚：Apostolorum (ἀπόστολος)、chorus (χορός)、Prophetarum (προφήτης)、Martyrum (μάρτυς)；candidatus 原指古罗马穿白袍竞选者，此喻殉道者的洁白荣耀。',
        grammarId: 'phonology-historical-evolution',
        grammarLabel: '教会希腊借词'
      },
      {
        num: '10–13',
        latin: 'Te per orbem terrarum sancta confitetur Ecclesia:\nPatrem immensae majestatis;\nvenerandum tuum verum et unicum Filium;\nSanctum quoque Paraclitum Spiritum.',
        zh: '遍及寰宇的圣洁教会皆宣认你：\n拥有无限威严的圣父，\n理当受敬拜的你那真实独一的圣子，\n以及圣洁的护慰者圣神。',
        note: 'Ecclesia 借自古希腊语 ἐκκλησία（公民大会→教会）；immensae majestatis 性质属格；venerandum 动形词“理当受敬拜的”。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '动形词定语'
      },
      {
        num: '14–16',
        latin: 'Tu Rex gloriae, Christe.\nTu Patris sempiternus es Filius.\nTu ad liberandum suscepturus hominem, non horruisti Virginis uterum.',
        zh: '基督啊，你是荣耀之君王。\n你是圣父永存之圣子。\n你为施行救赎而将要承荷人性之时，并未嫌弃童贞女的胎腹。',
        note: 'Christe（呼格）借自希腊 Χριστός（受傅者）；ad liberandum 为「ad + 动名词宾格」表目的；suscepturus 将来主动分词表意图。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '动名词表目的'
      },
      {
        num: '17–19',
        latin: 'Tu, devicto mortis aculeo, aperuisti credentibus regna caelorum.\nTu ad dexteram Dei sedes, in gloria Patris.\nJudex crederis esse venturus.',
        zh: '你既彻底折断死亡的毒刺，便向信靠者敞开天国之境。\n你端坐于圣父荣耀中、天主的右侧。\n我们深信你将以审判者之身再度降临。',
        note: 'devicto mortis aculeo 独立夺格；credentibus 现在分词复数与格；Judex crederis esse venturus 为典雅的“人称被动不定式”（NcI，类似古典 Cicerō dīcitur vēnisse）！',
        grammarId: 'syntax-aci-ablabs',
        grammarLabel: '独立夺格与不定式'
      },
      {
        num: '20–21',
        latin: 'Te ergo quaesumus, tuis famulis subveni, quos pretioso sanguine redemisti.\nAeterna fac cum Sanctis tuis in gloria numerari.',
        zh: '因此我们恳求你，扶助你那以宝血赎回的仆众；\n求使他们在永恒荣耀中得以列身你的圣徒行列。',
        note: 'subveni（扶助）命令式接与格 tuis famulis；fac + 被动不定式 numerari 为晚期拉丁常见祈使句式。',
        grammarId: 'noun-cases',
        grammarLabel: '复合动词接与格'
      },
      {
        num: '22–25',
        latin: 'Salvum fac populum tuum, Domine, et benedic hereditati tuae.\nEt rege eos, et extolle illos usque in aeternum.\nPer singulos dies benedicimus te;\net laudamus nomen tuum in saeculum, et in saeculum saeculi.',
        zh: '上主啊，请拯救你的子民，降福你的产业；\n请牧养统治他们，并扶举他们直到永远。\n我们日复一日称颂你，\n赞美你的名直到万世，永无穷尽。',
        note: 'benedic 脱落 -e 命令式（同 dīc），在教会拉丁语中接与格（hereditati）或宾格（te）；in saeculum saeculi 为圣经体永恒表达。',
        grammarId: 'verb-subjunctive',
        grammarLabel: '脱落 -e 命令式'
      },
      {
        num: '26–29',
        latin: 'Dignare, Domine, die isto sine peccato nos custodire.\nMiserere nostri, Domine, miserere nostri.\nFiat misericordia tua, Domine, super nos, quemadmodum speravimus in te.\nIn te, Domine, speravi: non confundar in aeternum.',
        zh: '上主啊，愿你垂允今日护守我们不陷于罪过。\n上主，求你怜悯我们，求你怜悯我们！\n上主，愿你的慈悲临于我们，正如我们向来仰望于你。\n上主，我既信赖了你，便永不至于蒙羞！',
        note: 'Dignare 异态动词命令式；die isto 晚期拉丁中 iste 已转为一般近指“这一天”；Miserere（异态命令式）接客观属格 nostri；confundar 将来被动 1s。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '异态命令式与属格'
      }
    ]
  }
];

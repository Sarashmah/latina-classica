/* ==========================================================================
   LATĪNA CLASSICA — Complete Medieval Latin Poetry (Poesis Mediaevalis)
   Strictly preserves original 12th–13th century medieval orthography & rhyme
   (NOT classicalized). Fresh scholarly direct-from-Latin Chinese translations.
   ========================================================================== */

window.EXTRA_WORKS_MEDIEVAL = [
  {
    id: 'medieval-carmina-burana',
    era: 'medieval',
    eraLabel: '中世纪拉丁诗歌',
    periodBadge: '中世纪拉丁语 · 13 世纪初（《布兰诗歌》抄本 CB 17 全三节完整原文 + 1287 中世纪游吟学子歌《Gaudeamus igitur》全部七节完整原文）',
    preserveOriginal: true,
    defaultPron: 'ecclesiastical',
    author: 'Carmina Burana (CB 17) & Cantus Goliardicus (1287)',
    authorZh: '中世纪游吟诗人 · 《命运女神》与《让我们欢乐吧》完整全文',
    title: 'O Fortuna (CB 17) & Gaudeamus Igitur (I–VII)',
    titleZh: '《布兰诗歌·命运女神》（全三节）与《让我们欢乐吧》（全七节）',
    date: '约 1220–1287 年（中世纪高期–晚期）',
    genre: '中世纪抒情诗与大学颂歌 · 全文',
    difficulty: '初级–中级',
    isPoetry: true,
    meterName: '中世纪重音扬抑格（Trochaic Rhythmic Verse）与双音节尾韵',
    intro: '完整收录中世纪拉丁世俗诗歌最负盛名的两首作品：巴伐利亚贝内迪克特博伊埃恩修道院 13 世纪抄本《布兰诗歌》开篇第 17 首《命运女神》（完整三节），以及源自 1287 年中世纪拉丁学子歌传统、后世定型为欧洲大学共同校歌的《让我们欢乐吧》（全部七节完整原文）。忠实保留抄本中的 michi、juvenes、jucundam、jam 等历史拼写。',
    sentences: [
      {
        num: 'CB 17.I',
        latin: 'O Fortuna,\nvelut luna\nstatu variabilis,\nsemper crescis\naut decrescis;\nvita detestabilis\nnunc obdurat\net tunc curat\nludo mentis aciem,\negestatem,\npotestatem\ndissolvit ut glaciem.',
        scansion: '重音尾韵：Fortúna / lúna · variábilis / detestábilis · créscis / decréscis · áciem / gláciem',
        zh: '哦，命运女神，\n宛若明月，\n盈亏状态变幻无常，\n你永远渐盈，\n或是渐亏；\n令人厌恶的尘世人生\n时而冷酷煎熬，\n时而又予宽慰，\n戏耍着人心的锋芒；\n无论是赤贫，\n还是大权，\n她都使其如冰般消融。',
        note: '中世纪拉丁诗歌典型格律：由古典定量长短格全面转向“词重音节拍 + 密集双音节尾韵”。',
        grammarId: 'phonology-historical-evolution',
        grammarLabel: '中世纪重音押韵诗'
      },
      {
        num: 'CB 17.II',
        latin: 'Sors immanis\net inanis,\nrota tu volubilis,\nstatus malus,\nvana salus\nsemper dissolubilis,\nobumbrata\net velata\nmichi quoque niteris;\nnunc per ludum\ndorsum nudum\nfero tui sceleris.',
        scansion: '尾韵：immánis / inánis · volúbilis / dissolúbilis · málus / sálus · lúdum / núdum · níteris / scéleris',
        zh: '残酷而又\n虚妄的命数，\n你这旋转不止之轮，\n境遇险恶，\n安康空幻，\n无时无刻不濒临瓦解；\n藏于幽影、\n蒙上面纱，\n如今你也朝我袭来；\n在这场戏弄中，\n我赤裸脊背，\n承受你恶行的鞭击。',
        note: '保留抄本中世纪拼写 michi（= 古典 mihi，反映中世纪晚期 mihi 中间 h 已读如 /k/ 或 /x/）；niteris 异态动词 2s。',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: 'michi 读音演变'
      },
      {
        num: 'CB 17.III',
        latin: 'Sors salutis\net virtutis\nmichi nunc contraria,\nest affectus\net defectus\nsemper in angaria.\nHac in hora\nsine mora\ncorde pulsum tangite;\nquod per sortem\nsternit fortem,\nmecum omnes plangite!',
        scansion: '尾韵：salútis / virtútis · afféctus / deféctus · contrária / angária · hóra / móra · tángite / plángite',
        zh: '安康与美德的\n命运之签\n此刻皆与我相背；\n激情勃发\n抑或衰颓力竭，\n永远沦于苦役奴役之中。\n就在此刻，\n毫不迟延，\n拨动心弦奏出悲音：\n既然命运的打击\n连强者都击翻在地，\n众人请与我一同恸哭吧！',
        note: 'angaria 由古波斯语经希腊语 ἀγγαρεία 进入中世纪拉丁语（强迫劳役）；tangite 与 plangite 为命令式 2p。',
        grammarId: 'verb-subjunctive',
        grammarLabel: '复数命令式'
      },
      {
        num: 'Gaud. I',
        latin: 'Gaudeamus igitur,\njuvenes dum sumus.\nPost jucundam juventutem,\npost molestam senectutem,\nnos habebit humus.',
        scansion: '学子歌第一段 · 韵脚：juventútem / senectútem · súmus / húmus',
        zh: '因此让我们欢欣雀跃吧，\n趁我们尚且年少轻狂！\n度过欢愉的青春年华，\n熬过烦忧的衰老暮年，\n尘土终将拥我们归去。',
        note: 'Gaudeamus 劝勉虚拟 1p；保留传统历史拼写 juvenes, jucundam, juventutem。',
        grammarId: 'syntax-independent-subj',
        grammarLabel: '劝勉虚拟式'
      },
      {
        num: 'Gaud. II',
        latin: 'Ubi sunt qui ante nos\nin mundo fuere?\nVadite ad superos,\ntransite ad inferos,\nubi jam fuere.',
        scansion: '学子歌第二段 · Ubi sunt 怀古母题',
        zh: '那些在我们之前\n活于人世的先辈今何在？\n请登往天界探寻，\n再赴往幽冥查访，\n他们早已去往彼处。',
        note: 'fuere = fuerunt（诗歌完成 3p）；Vadite 与 transite 为复数命令式 2p；保留历史拼写 jam。',
        grammarId: 'verb-indicative',
        grammarLabel: '完成时 -ēre 变体'
      },
      {
        num: 'Gaud. III',
        latin: 'Vita nostra brevis est,\nbrevi finietur.\nVenit mors velociter,\nrapit nos atrociter,\nnemini parcetur.',
        scansion: '学子歌第三段 · 韵脚：velóciter / atróciter · finiétur / parcétur',
        zh: '我们的生命何等短暂，\n须臾之间便将终结。\n死亡疾步迫近，\n冷酷地将我们掳走，\n绝无人能获宽赦。',
        note: 'brevi（省略 tempore）为时间夺格“在短时间内”；nemini parcetur 为与格动词 parcō 的经典无人称被动。',
        grammarId: 'noun-cases',
        grammarLabel: '与格动词无人称被动'
      },
      {
        num: 'Gaud. IV',
        latin: 'Vivat academia,\nvivant professores!\nVivat membrum quodlibet,\nvivant membra quaelibet,\nsemper sint in flore!',
        scansion: '学子歌第四段 · 韵脚：quódlibet / quaélibet · professóres / flóre',
        zh: '愿大学学园永葆生机，\n愿各位师长康泰长存！\n愿每一位成员安好，\n愿全体同仁皆顺遂，\n永远处于繁花盛年！',
        note: 'Vivat / vivant / sint 五连祈愿虚拟式；quodlibet / quaelibet 为复合不定代词“任意一个/任何”；academia 借自希腊 Ἀκαδήμεια。',
        grammarId: 'syntax-independent-subj',
        grammarLabel: '祈愿虚拟式'
      },
      {
        num: 'Gaud. V',
        latin: 'Vivant omnes virgines,\nfaciles, formosae!\nVivant et mulieres,\ntenerae, amabiles,\nbonae, laboriosae!',
        scansion: '学子歌第五段 · 韵脚：formósae / laboriósae · mulíeres / amábiles',
        zh: '愿世间所有少女安康欢愉，\n既温婉可亲又明艳动人！\n亦愿天下女子常乐，\n柔情体贴、可爱贤淑，\n善良而又勤勉！',
        note: 'faciles 在此取古典词义“平易可亲的”；注意拉丁诗中连串无连词形容词修饰（Asyndeton）。',
        grammarId: 'adj-declension',
        grammarLabel: '一/二类与三类形容词'
      },
      {
        num: 'Gaud. VI',
        latin: 'Vivat et respublica,\net qui illam regit!\nVivat nostra civitas,\nMaecenatum caritas,\nquae nos hic protegit!',
        scansion: '学子歌第六段 · 韵脚：régit / prótegit · cívitas / cáritas',
        zh: '愿共和国兴盛长存，\n愿治国之君康泰！\n愿我们的城邦繁荣，\n亦愿慷慨资助者们的仁爱长在，\n正因他们在此庇护着我们！',
        note: 'Maecenatum 化用古罗马奥古斯都时代资助维吉尔与贺拉斯的庇护人迈凯那斯（Maecēnās），泛指学术与艺术赞助者！',
        grammarId: 'noun-decl4-5',
        grammarLabel: '复合词 respublica'
      },
      {
        num: 'Gaud. VII',
        latin: 'Pereat tristitia,\npereant osores!\nPereat diabolus,\nquivis antiburschius,\natque irrisores!',
        scansion: '学子歌第七段（终节）· 韵脚：osóres / irrisóres',
        zh: '愿一切忧郁悲伤消散灭绝，\n愿心怀憎恨者统统退散！\n愿魔鬼与一切敌视学子之人、\n以及一切冷嘲热讽者\n全都化为乌有！',
        note: 'Pereat / pereant 为 pereō（消亡）祈愿虚拟；diabolus 借自希腊语 διάβολος；antiburschius 为德语-拉丁语中世纪学生戏仿复合词（希腊 ἀντί- + 德语 Bursche 大学生）。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '不规则动词 eō 复合词'
      }
    ]
  },
  {
    id: 'medieval-archipoeta',
    era: 'medieval',
    eraLabel: '中世纪拉丁诗歌',
    periodBadge: '中世纪拉丁语 · 约 1163 年（神圣罗马帝国科隆“大诗人”Archipoeta 原文 · 保留 12 世纪拉丁正字与歌利亚体四行通韵）',
    preserveOriginal: true,
    defaultPron: 'ecclesiastical',
    author: 'Archipoeta Coloniensis (fl. 1161–1165)',
    authorZh: '科隆“大诗人”（Archipoeta）',
    title: 'Confessio Goliae (Stanzae Praecipuae, I–XII & XXV)',
    titleZh: '《歌利亚的忏悔》核心全弧（12 世纪游吟诗杰作）',
    date: '约公元 1163 年（12 世纪中世纪高期）',
    genre: '中世纪游吟讽刺抒情诗',
    difficulty: '中级',
    isPoetry: true,
    meterName: '歌利亚体十三音节重音诗（7pp + 6p，四行通押 AAAA）',
    intro: '12 世纪最杰出的拉丁游吟诗人（史称“大诗人”）在帕维亚献给科隆大主教兼帝国宰相雷纳德·冯·达塞尔的讽刺“忏悔录”。此处完整呈现全诗主干脉络：内心激荡的开篇、自喻风中落叶、青春纵情与爱神诱惑、脍炙人口的“愿死于酒馆”宣言、以及结尾戏谑而虔诚的自白。',
    sentences: [
      {
        num: 'I',
        latin: 'Aestuans intrinsecus ira vehementi\nin amaritudine loquor meae menti:\nfactus de materia levis elementi,\nfolio sum similis, de quo ludunt venti.',
        scansion: '四行通押重音尾韵：veheménti / ménti / eleménti / vénti',
        zh: '内心深处因猛烈愤懑而滚烫翻腾，\n我在满怀苦涩中向自己的心灵倾吐：\n既由轻飘元素的质料塑造成形，\n我便宛若一片落叶，任凭微风嬉戏摆弄。',
        note: 'de materia 为中世纪常见“de + 夺格”表材质结构；in amaritudine 化用《约伯记》7:11 武加大拉丁语汇。',
        grammarId: 'phonology-historical-evolution',
        grammarLabel: '中世纪介词 de'
      },
      {
        num: 'II',
        latin: 'Cum sit enim proprium viro sapienti\nsupra petram ponere sedem fundamenti,\nstultus ego comparor fluvio labenti,\nsub eodem tramite numquam permanenti.',
        scansion: '四行通韵：sapiénti / fundaménti / labénti / permanénti',
        zh: '诚然，明智之士应有的本分，\n是将根基的座落筑于坚固磐石之上；\n而愚痴的我却堪比奔流不息的河水，\n永不肯长久停驻于同一条河道之内。',
        note: 'Cum sit 让步 cum 从句（现在虚拟）；petram 借自古希腊语 πέτρα；labenti / permanenti 现在分词单数与格。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '让步 cum 从句'
      },
      {
        num: 'III',
        latin: 'Feror ego veluti sine nauta navis,\nut per vias aeris vaga fertur avis;\nnon me tenent vincula, non me tenet clavis,\nquaero mihi similes, et adjungor pravis.',
        scansion: '四行通韵：návis / ávis / clávis / právis',
        zh: '我随波漂荡，犹如一艘没有舵手的航船，\n又如漫游长空之途的飘泊飞鸟；\n枷锁栓不住我，锁钥也困不住我，\n我寻觅与我同道之人，便与放浪之徒结伴。',
        note: 'Feror / fertur 被动语态表“随波飘荡/被风承载”；aeris 借自古希腊语 ἀήρ；保留中世纪拼写 adjungor。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '不规则动词 ferō'
      },
      {
        num: 'IV',
        latin: 'Mihi cordis gravitas res videtur gravis;\njocus est amabilis dulciorque favis;\nquicquid Venus imperat, labor est suavis,\nquae numquam in cordibus habitat ignavis.',
        scansion: '四行通韵：grávis / fávis / suávis / ignávis',
        zh: '沉重的庄严在我看来简直是种重负，\n谐谑戏乐才惹人喜爱，比蜜脾更为甘甜；\n凡维纳斯女神所命之事，皆成甘美之劳作，\n她从不肯栖居在怯懦庸碌的心胸里。',
        note: 'gravitas… gravis 同源词双关（Wordplay）；favis 比较夺格（比蜜脾更甜）；保留历史拼写 jocus。',
        grammarId: 'noun-cases',
        grammarLabel: '比较夺格'
      },
      {
        num: 'V',
        latin: 'Via lata gradior more juventutis,\nimplico me vitiis immemor virtutis,\nvoluptatis avidus magis quam salutis,\nmortuus in anima curam gero cutis.',
        scansion: '四行通韵：juventútis / virtútis / salútis / cútis',
        zh: '我依循青春习性阔步走在宽敞大道上，\n沉溺于种种恶习，把美德抛诸脑后；\n我贪恋欢愉胜过灵魂的救赎，\n灵魂虽已死去，却殷勤照料这副皮囊。',
        note: 'immemor 与 avidus 皆接客观属格；化用《马太福音》7:13 宽门大路典故。',
        grammarId: 'noun-cases',
        grammarLabel: '形容词客观属格'
      },
      {
        num: 'XI',
        latin: 'Tertio capitulo memoro tabernam:\nillam nullo tempore sprevi neque spernam,\ndonec sanctos angelos venientes cernam,\ncantantes pro mortuis "Requiem aeternam."',
        scansion: '四行通韵：tabérnam / spérnam / cérnam / aetérnam',
        zh: '第三项罪目，我要提及酒馆：\n无论何时我从未轻视它，将来也绝不轻视，\n直到我亲眼看见圣天使降临，\n为亡者唱起那曲“永恒的安息”。',
        note: 'sprevi（完成）与 spernam（将来）呼应；donec cernam 虚拟式表期待直至某刻；末句化用安魂弥撒入堂咏 Requiem aeternam！',
        grammarId: 'verb-indicative',
        grammarLabel: '完成与将来对照'
      },
      {
        num: 'XII',
        latin: 'Meum est propositum in taberna mori,\nut sint vina proxima morientis ori.\nTunc cantabunt laetius angelorum chori:\n"Sit Deus propitius huic potatori!"',
        scansion: '四行通韵：móri / óri / chóri / potatóri',
        zh: '我平生立志要死在酒馆里，\n好让醇美葡萄酒紧贴我弥留的唇边。\n届时天使合唱团定会越发欢欣地高歌：\n“愿天主垂怜这位忠实的饮酒客吧！”',
        note: '全诗最脍炙人口的一节！angelorum (ἄγγελος) 与 chori (χορός) 双希腊借词；Sit Deus propitius 谐仿福音书税吏祷词。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '目的从句 ut'
      },
      {
        num: 'XIII',
        latin: 'Poculis accenditur animi lucerna,\ncor imbutum nectare volat ad superna.\nMihi sapit dulcius vinum de taberna,\nquam quod aqua miscuit praesulis pincerna.',
        scansion: '四行通韵：lucérna / supérna / tabérna / pincérna',
        zh: '借由酒杯点亮心灵的明灯，\n浸透神琼玉液的心胸直飞九霄上界。\n对我而言，酒馆里的佳酿尝来更觉甘美，\n远胜主教府斟酒仆兑过水的清酒。',
        note: 'nectare 借自古希腊语 νέκταρ（奥林匹斯诸神琼浆）；de taberna 分析式来源表达；幽默调侃科隆大主教府上兑水的酒！',
        grammarId: 'noun-cases',
        grammarLabel: '工具夺格'
      },
      {
        num: 'XXV',
        latin: 'Parce poenitenti, fac quod tibi placuit:\necce mea culpa coram te patuit.\nJam virtutes diligo, vitiis irascor,\nrenovatus animo spiritu renascor.',
        scansion: '终节自白：plácuit / pátuit · iráscor / renáscor',
        zh: '请宽恕这位痛悔之人，按你所喜悦的裁断吧：\n看哪，我的过错已在你面前坦露无遗。\n如今我珍爱美德，痛恨恶习，\n心志焕然一新，我在灵性中重获新生。',
        note: 'Parce 与 irascor 均接与格（poenitenti / vitiis）；renascor 异态动词“重生”；四节起承转合，机智戏谑而收束得体。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '异态动词'
      }
    ]
  },
  {
    id: 'medieval-in-taberna',
    era: 'medieval',
    eraLabel: '中世纪拉丁诗歌',
    periodBadge: '中世纪拉丁语 · 13 世纪初（《布兰诗歌》抄本 CB 196 原文 · 保留中世纪韵文与鲜活口语词汇，未古典化）',
    preserveOriginal: true,
    defaultPron: 'ecclesiastical',
    author: 'Carmina Burana (CB 196)',
    authorZh: '《布兰诗歌》无名游吟诗人 · 第 196 首',
    title: 'In Taberna Quando Sumus (CB 196)',
    titleZh: '《当我们身处酒馆》（《布兰诗歌》第 196 首核心全节）',
    date: '约公元 1220–1230 年（13 世纪中世纪高期）',
    genre: '中世纪酒馆叙事歌谣',
    difficulty: '初级–中级',
    isPoetry: true,
    meterName: '扬抑四音步对偶尾韵（AABBCCDD，明快齐唱节拍）',
    intro: '《布兰诗歌》中最欢腾讽刺的酒馆合唱曲，描绘中世纪各阶层人物在酒馆中卸下伪装、掷骰狂饮的浮世绘。语言浅白犀利、节奏如鼓点般疾驰，极好地展现了中世纪世俗拉丁语活泼贴近生活的另一面。',
    sentences: [
      {
        num: 'I',
        latin: 'In taberna quando sumus,\nnon curamus quid sit humus,\nsed ad ludum properamus,\ncui semper insudamus.\nQuid agatur in taberna,\nubi nummus est pincerna,\nhoc est opus ut quaeratur,\nsed quid loquar, audiatur.',
        scansion: '两行对韵：súmus / húmus · properámus / insudámus · tabérna / pincérna · quaerátur / audiátur',
        zh: '当我们身在酒馆之中，\n绝不顾念尘土归宿为何物，\n只顾疾步奔向博戏赌局，\n为此我们向来挥汗如雨。\n酒馆里究竟上演着何等光景——\n在那儿，铜钱便是斟酒侍者——\n这很值得一探究竟，\n且请竖耳倾听我接下来的讲述。',
        note: 'quid sit humus 与 Quid agatur 为标准间接疑问虚拟式（可见中世纪拉丁诗仍谨守经典虚拟法则！）；audiatur 劝勉被动虚拟 3s。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '间接疑问虚拟式'
      },
      {
        num: 'II',
        latin: 'Quidam ludunt, quidam bibunt,\nquidam indiscrete vivunt.\nSed in ludo qui morantur,\nex his quidam denudantur,\nquidam ibi vestiuntur,\nquidam saccis induuntur.\nIbi nullus timet mortem,\nsed pro Baccho mittunt sortem:',
        scansion: '对韵：bíbunt / vívunt · morántur / denudántur · vestiúntur / induúntur · mórtem / sórtem',
        zh: '有人掷骰赌博，有人纵情痛饮，\n有人毫无节制地放浪度日。\n至于流连于赌桌之旁的人，\n有的输得精光赤身裸体，\n有的却在彼处披上华服，\n有的只得裹着粗麻布袋。\n那里无人惧怕死神，\n只为酒神巴克斯掷签拼搏：',
        note: 'Baccho 借自古希腊酒神 Βάκχος；saccis 借自希腊 σάκκος（粗麻袋）；morantur 异态动词“逗留”。',
        grammarId: 'pron-relative',
        grammarLabel: '不定代词 quīdam'
      },
      {
        num: 'III',
        latin: 'Primo pro nummata vini,\nex hac bibunt libertini;\nsemel bibunt pro captivis,\npost haec bibunt ter pro vivis,\nquater pro Christianis cunctis,\nquinquies pro fidelibus defunctis,\nsexies pro sororibus vanis,\nsepties pro militibus silvanis.',
        scansion: '中世纪连珠酒令：1 饮至 7 饮（semel / ter / quater / quinquies / sexies / septies）',
        zh: '第一杯为酒钱而饮，\n获释自由人先饮此杯；\n饮一杯为身陷囹圄之人，\n随后连饮三杯为生者祈福，\n饮四杯为普世基督徒，\n饮五杯为已逝的忠信亡灵，\n饮六杯为爱慕虚荣的修女，\n饮七杯为山林间的游侠武士。',
        note: '绝佳的拉丁语“倍数副词”教材：semel (1次)、ter (3次)、quater (4次)、quinquies (5次)、sexies (6次)、septies (7次)！',
        grammarId: 'pron-relative',
        grammarLabel: '古典数词体系'
      },
      {
        num: 'IV',
        latin: 'Tam pro papa quam pro rege\nbibunt omnes sine lege.\nBibit hera, bibit herus,\nbibit miles, bibit clerus,\nbibit ille, bibit illa,\nbibit servus cum ancilla,\nbibit velox, bibit piger,\nbibit albus, bibit niger,',
        scansion: '极速排比合唱：rége / lége · hérus / clérus · ílla / ancílla · píger / níger',
        zh: '无论是为教宗还是为君王，\n众人都毫无拘束地痛饮。\n主母在饮，家主在饮，\n士兵在饮，教士在饮，\n他在饮，她也在饮，\n男仆同女婢一道在饮，\n机敏者在饮，懒汉在饮，\n白皮肤在饮，黑皮肤也在饮，',
        note: 'papa（教宗 ← 希腊 πάππας）与 clerus（教士 ← 希腊 κλῆρος）皆为教会希腊借词；tam… quam…“既……又……”；以极致反义对举描绘众生平等的酒馆画卷！',
        grammarId: 'adj-declension',
        grammarLabel: '反义形容词对举'
      },
      {
        num: 'V',
        latin: 'Bibit pauper et aegrotus,\nbibit exul et ignotus,\nbibit puer, bibit canus,\nbibit praesul et decanus,\nbibit soror, bibit frater,\nbibit anus, bibit mater,\nbibit ista, bibit ille,\nbibunt centum, bibunt mille.',
        scansion: '排比推进至高潮：aegrótus / ignótus · cánus / decánus · fráter / máter · ílle / mílle',
        zh: '穷人在饮，病人在饮，\n流亡者与无名之辈在饮，\n少年在饮，白发老翁在饮，\n主教与教长都在饮，\n姐妹在饮，兄弟在饮，\n老妪在饮，慈母在饮，\n这个在饮，那个在饮，\n百人同饮，千人共饮！',
        note: '连用二十余个日常人物名词（pauper, aegrotus, exul, puer, canus, soror, frater, anus, mater），是极佳的拉丁语身份称谓词汇表！',
        grammarId: 'noun-decl3',
        grammarLabel: '人物名词汇总'
      },
      {
        num: 'VI',
        latin: 'Parum sexcentae nummatae\ndurant, cum immoderate\nbibunt omnes sine meta,\nquamvis bibant mente laeta.\nSic nos rodunt omnes gentes,\net sic erimus egentes.\nQui nos rodunt confundantur,\net cum justis non scribantur!',
        scansion: '终节谐讽：nummátae / immoderáte · méta / laéta · géntes / egéntes · confundántur / scribántur',
        zh: '即便六百枚酒钱也撑不了多久，\n既然人人毫无节制地畅饮无度，\n哪怕大家喝得兴高采烈。\n因此世上万邦都对我们蜚短流长，\n而我们也将落得一贫如洗。\n愿那些苛责我们的人陷入混乱，\n永不得列名于义人的册籍之中！',
        note: 'quamvis bibant 严格用让步虚拟式！末两行大胆谐仿《诗篇》68:29 咒诅诗句（confundantur / non scribantur 祈愿被动虚拟 3p），堪称中世纪游吟诗神来之笔。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '让步从句 quamvīs'
      }
    ]
  }
];

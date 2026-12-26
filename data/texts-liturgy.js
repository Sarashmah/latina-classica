/* ==========================================================================
   LATĪNA CLASSICA — Complete Latin Mass Ordinary (Ordinarium Missae)
   Kyrie Eleison, Gloria in Excelsis Deo, Credo, Sanctus & Agnus Dei
   Preserves traditional Ecclesiastical Latin orthography (NOT classicalized)
   ========================================================================== */

window.EXTRA_WORKS_LITURGY = [
  {
    id: 'hymn-missa-ordinarium',
    era: 'hymn',
    eraLabel: '拉丁圣颂',
    periodBadge: '晚期至中世纪早期教会拉丁语 · 公元 4–8 世纪（罗马礼仪弥撒常规五部曲完整原文 · 保留传统礼仪拼写，适用教会拉丁读音）',
    preserveOriginal: true,
    defaultPron: 'ecclesiastical',
    author: 'Liturgia Romana Antiqua (Ordinarium Missae)',
    authorZh: '罗马古代礼仪传统 · 弥撒常规五部曲完整原文',
    title: 'Ordinarium Missae (Kyrie, Gloria, Credo, Sanctus, Agnus Dei)',
    titleZh: '弥撒常规全套五部曲：《垂怜经》《大荣耀颂》《信经》《圣哉经》《羔羊经》',
    date: '公元 4–8 世纪（晚期/教会拉丁语）',
    genre: '罗马礼仪弥撒圣颂 · 全套',
    difficulty: '初级–中级',
    isPoetry: false,
    intro: '完整收录西方古典音乐（巴赫《b 小调弥撒》、莫扎特《c 小调弥撒》与《安魂曲》、贝多芬《庄严弥撒》、帕莱斯特里纳）最核心的五部拉丁弥撒常规经文：《垂怜经》《大荣耀颂》《尼西亚-君士坦丁堡信经》《圣哉经与降福颂》以及完整《羔羊经》（含安魂弥撒变体）。忠实保留教会礼仪传统正字，诵读宜用教会拉丁发音。',
    sentences: [
      {
        num: 'Kyrie',
        latin: 'Kyrie, eleison.\nChriste, eleison.\nKyrie, eleison.',
        zh: '上主，求你垂怜。\n基督，求你垂怜。\n上主，求你垂怜。',
        note: '罗马拉丁弥撒中唯一直接以古希腊语原文保留千年的祈祷（Κύριε ἐλέησον / Χριστὲ ἐλέησον），是希腊语与早期基督教礼仪深厚渊源的活化石！',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: '教会读音与希腊语'
      },
      {
        num: 'Gloria I',
        latin: 'Gloria in excelsis Deo,\net in terra pax hominibus bonae voluntatis.\nLaudamus te, benedicimus te, adoramus te, glorificamus te,\ngratias agimus tibi propter magnam gloriam tuam,',
        zh: '荣耀归于至高之处的天主，\n平安赐于大地之上怀抱善志的人们。\n我们赞美你，称颂你，敬拜你，显扬你，\n因你浩大的荣耀，我们向你致谢，',
        note: 'bonae voluntatis 性质属格；gratias agere 为从古典延续至教会的核心习语“致谢”；教会读音中 excelsis 读 /ekˈʃel.sis/，gratias 读 /ˈɡra.tsi.as/，magnam 读 /ˈma.ɲam/！',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: 'excelsis / gn / ti 教会音'
      },
      {
        num: 'Gloria II',
        latin: 'Domine Deus, Rex caelestis, Deus Pater omnipotens.\nDomine Fili unigenite, Jesu Christe.\nDomine Deus, Agnus Dei, Filius Patris,\nqui tollis peccata mundi, miserere nobis;\nqui tollis peccata mundi, suscipe deprecationem nostram.\nQui sedes ad dexteram Patris, miserere nobis.',
        zh: '主天主，天上之君王，全能之天主圣父；\n主独生圣子，耶稣基督；\n主天主，天主的羔羊，圣父之子：\n除免世罪者，求你怜悯我们；\n除免世罪者，求你俯听我们的祈祷；\n坐于圣父之右者，求你怜悯我们。',
        note: 'Fili 为第二变格 -ius 缩合呼格；Agnus 教会读作 /ˈa.ɲus/；tollis 取 tollō“担负/除去”义；miserere 在晚期/教会中可接与格 nobis（区别于古典接属格 nostri）。',
        grammarId: 'noun-decl1-2',
        grammarLabel: '缩合呼格 Fīlī'
      },
      {
        num: 'Gloria III',
        latin: 'Quoniam tu solus Sanctus, tu solus Dominus, tu solus Altissimus, Jesu Christe,\ncum Sancto Spiritu, in gloria Dei Patris. Amen.',
        zh: '耶稣基督啊，因为唯独你是神圣者，唯独你是上主，唯独你是至高者，\n你与圣神同在天主圣父的荣耀之中。阿们。',
        note: '三个最高/专有头衔层层递进，以简短庄严的圣三颂收束全曲。',
        grammarId: 'adj-comparison',
        grammarLabel: '最高级 altissimus'
      },
      {
        num: 'Credo I',
        latin: 'Credo in unum Deum, Patrem omnipotentem,\nfactorem caeli et terrae, visibilium omnium et invisibilium.\nEt in unum Dominum Jesum Christum, Filium Dei unigenitum,\net ex Patre natum ante omnia saecula.\nDeum de Deo, lumen de lumine, Deum verum de Deo vero,\ngenitum, non factum, consubstantialem Patri: per quem omnia facta sunt.',
        zh: '我信唯一的天主，全能的圣父，\n天地以及一切有形与无形万物的创造者。\n我信唯一的主耶稣基督，天主的独生圣子，\n在万世之前由圣父所生：\n出自天主的天主，出自光明的光明，出自真天主的真天主，\n是受生而非被造，与圣父同性同体，万物皆借他而造成。',
        note: '公元 325/381 年大公会议神学经典！consubstantialem 逐素译借古希腊神学术语 ὁμοούσιον（同性同体），接与格 Patri；保留礼仪拼写 Jesum。',
        grammarId: 'phonology-historical-evolution',
        grammarLabel: '希腊神学译借词'
      },
      {
        num: 'Credo II',
        latin: 'Qui propter nos homines et propter nostram salutem descendit de caelis.\nEt incarnatus est de Spiritu Sancto ex Maria Virgine, et homo factus est.\nCrucifixus etiam pro nobis sub Pontio Pilato, passus et sepultus est,\net resurrexit tertia die, secundum Scripturas,\net ascendit in caelum, sedet ad dexteram Patris.',
        zh: '他为了我们世人，也为了我们的救恩，自诸天降下；\n借着圣神由童贞玛利亚取得肉身，并成为人。\n他在本丢彼拉多任下也为我们被钉于十字架，受难且被安葬；\n照圣经所载，于第三日复活，\n升入天界，端坐于圣父之右。',
        note: 'incarnatus est（取得肉身，源于 in + carō）；tertia die 时间点夺格；descendit 教会读作 /deˈʃen.dit/；ascendit 读作 /aˈʃen.dit/！',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: 'sc 前元音读 /ʃ/'
      },
      {
        num: 'Credo III',
        latin: 'Et iterum venturus est cum gloria judicare vivos et mortuos, cujus regni non erit finis.\nEt in Spiritum Sanctum, Dominum et vivificantem, qui ex Patre Filioque procedit.\nQui cum Patre et Filio simul adoratur et conglorificatur: qui locutus est per Prophetas.',
        zh: '他必带着荣耀再度降临，审判生者与死者，他的国度永无终结。\n我也信圣神——赐予生命的主宰，发自圣父与圣子，\n与圣父圣子同受敬拜与显扬，并曾借先知发言。',
        note: 'venturus est judicare 体现晚期/圣经拉丁以不定式接运动动词表目的（古典散文多用 ut 从句或目的动名词 -um）；保留拼写 judicare, cujus；locutus est 异态动词完成时。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '将来分词与不定式'
      },
      {
        num: 'Credo IV',
        latin: 'Et unam, sanctam, catholicam et apostolicam Ecclesiam.\nConfiteor unum baptisma in remissionem peccatorum.\nEt exspecto resurrectionem mortuorum,\net vitam venturi saeculi. Amen.',
        zh: '我信唯一、至圣、公教且从使徒传下来的教会。\n我承认赦免罪过的唯一洗礼。\n我期待死者的复活，\n以及来世的生命。阿们。',
        note: '四连古希腊借词齐聚：catholicam (καθολικός 普世的)、apostolicam (ἀποστολικός)、Ecclesiam (ἐκκλησία)、baptisma (βάπτισμα 洗礼，中性第三变格)！',
        grammarId: 'phonology-historical-evolution',
        grammarLabel: '教会希腊借词'
      },
      {
        num: 'Sanctus',
        latin: 'Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth.\nPleni sunt caeli et terra gloria tua.\nHosanna in excelsis.\nBenedictus qui venit in nomine Domini.\nHosanna in excelsis.',
        zh: '圣哉，圣哉，圣哉，万军之主天主！\n诸天与大地皆盈满你的荣耀。\n欢呼和散那于至高之处！\n奉上主之名而来的，当受赞美！\n欢呼和散那于至高之处！',
        note: 'Sabaoth（万军）与 Hosanna（希伯来语“求你拯救”→欢呼颂辞）皆由希伯来语经希腊语传入拉丁礼仪；gloria tua 丰饶夺格。',
        grammarId: 'noun-cases',
        grammarLabel: '丰饶夺格'
      },
      {
        num: 'Agnus Dei',
        latin: 'Agnus Dei, qui tollis peccata mundi, miserere nobis.\nAgnus Dei, qui tollis peccata mundi, miserere nobis.\nAgnus Dei, qui tollis peccata mundi, dona nobis pacem.',
        zh: '天主的羔羊，除免世罪者，求你怜悯我们。\n天主的羔羊，除免世罪者，求你怜悯我们。\n天主的羔羊，除免世罪者，请赐给我们平安。',
        note: '《羔羊经》完整三呼原文！取自《约翰福音》1:29“看，天主的羔羊”；Agnus 教会读作 /ˈa.ɲus/（古典 /ˈaŋ.nʊs/）；pacem 教会读作 /ˈpa.tʃem/（古典 /ˈpaː.kɛm/），堪称对比两种读音体系的最佳教材！',
        grammarId: 'phonology-classical-vs-ecclesiastical',
        grammarLabel: 'Agnus / pacem 双音对比'
      },
      {
        num: 'Agnus (Requiem)',
        latin: 'Agnus Dei, qui tollis peccata mundi, dona eis requiem.\nAgnus Dei, qui tollis peccata mundi, dona eis requiem.\nAgnus Dei, qui tollis peccata mundi, dona eis requiem sempiternam.',
        zh: '【安魂弥撒变体】天主的羔羊，除免世罪者，请赐他们安息。\n天主的羔羊，除免世罪者，请赐他们安息。\n天主的羔羊，除免世罪者，请赐他们永恒的安息。',
        note: '莫扎特、福雷、威尔第等名家《安魂曲》中的《羔羊经》唱词，将 miserere nobis / dona nobis pacem 改为为亡灵祈求安息的 dona eis requiem (sempiternam)。',
        grammarId: 'noun-decl4-5',
        grammarLabel: '第五变格 requiem'
      }
    ]
  }
];

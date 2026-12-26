/* ==========================================================================
   LATĪNA CLASSICA — 7 Classical Latin Masterpieces (Sentence-by-Sentence Aligned)
   Strictly Classical orthography: full natural macrons (ā ē ī ō ū ȳ), ZERO 'j'
   ========================================================================== */

window.CLASSICAL_WORKS = [
  {
    id: 'caesar-bg',
    author: 'Gāius Iūlius Caesar',
    authorZh: '盖乌斯·尤利乌斯·恺撒',
    title: 'Dē Bellō Gallicō I.1–2',
    titleZh: '《高卢战记》卷一 1–2 章',
    date: '约公元前 58–51 年',
    genre: '历史战记散文',
    difficulty: '初级–中级',
    isPoetry: false,
    intro: '古典拉丁语散文清晰明快、精炼严谨的最高典范。开篇以全景地理视角勾勒高卢三部，随后引入赫尔维蒂贵族奥尔格托里克斯的宏图密谋。特别适合掌握第三变格、方面夺格、独立夺格与间接陈述（AcI）。',
    sentences: [
      {
        num: '1.1',
        latin: 'Gallia est omnis dīvīsa in partēs trēs, quārum ūnam incolunt Belgae, aliam Aquītānī, tertiam quī ipsōrum linguā Celtae, nostrā Gallī appellantur.',
        zh: '整个高卢分为三个部分：其中一部分由贝尔盖人居住，另一部分由阿奎塔尼亚人居住，第三部分由用他们自己语言称为凯尔特人、用我们语言称为高卢人的部族居住。',
        note: 'quārum 为部分属格（指代 partēs trēs）；ipsōrum linguā / nostrā (linguā) 为工具/方式夺格；appellantur 为被动称谓动词接双主格。',
        grammarId: 'noun-cases',
        grammarLabel: '格的句法'
      },
      {
        num: '1.2',
        latin: 'Hī omnēs linguā, īnstitūtīs, lēgibus inter sē differunt.',
        zh: '他们全体在语言、制度与法律方面彼此不同。',
        note: 'linguā, īnstitūtīs, lēgibus 为经典的无介词“方面/限定夺格”；inter sē 表相互关系“彼此之间”。',
        grammarId: 'noun-cases',
        grammarLabel: '方面夺格'
      },
      {
        num: '1.3',
        latin: 'Gallōs ab Aquītānīs Garumna flūmen, ā Belgīs Matrona et Sēquana dīvidit.',
        zh: '加龙河将高卢人与阿奎塔尼亚人分隔开，马恩河与塞纳河将他们与贝尔盖人分隔开。',
        note: '两个并列主语（Matrona et Sēquana）视作整体界线，故谓语 dīvidit 用单数。注意古典拉丁语主语可后置以突出宾语 Gallōs。',
        grammarId: 'noun-decl3',
        grammarLabel: '第三变格'
      },
      {
        num: '1.4',
        latin: 'Hōrum omnium fortissimī sunt Belgae, proptereā quod ā cultū atque hūmānitāte prōvinciae longissimē absunt, minimēque ad eōs mercātōrēs saepe commeant atque ea quae ad effēminandōs animōs pertinent important, proximīque sunt Germānīs, quī trāns Rhēnum incolunt, quibuscum continenter bellum gerunt.',
        zh: '在他们全体之中，贝尔盖人最为骁勇，因为他们距离罗马行省的教化与文明最为遥远，商人极少频繁往来于他们之间并输入那些足以柔化心志之物；而且他们紧邻居住在莱茵河对岸的日耳曼人，常年与后者交战不息。',
        note: 'fortissimī / longissimē / minimē 三个最高级层层递进；ad effēminandōs animōs 为「ad + 动形词宾格」表目的；proximī 接与格 Germānīs；quibuscum 为介词 cum 后置合写。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '动形词表目的'
      },
      {
        num: '1.5',
        latin: 'Quā dē causā Helvētiī quoque reliquōs Gallōs virtūte praecēdunt, quod ferē cotīdiānīs proeliīs cum Germānīs contendunt, cum aut suīs fīnibus eōs prohibent aut ipsī in eōrum fīnibus bellum gerunt.',
        zh: '由于这个原因，赫尔维蒂人在勇武方面也胜过其余高卢人：他们几乎每日与日耳曼人交锋，要么将对方阻挡在自己疆界之外，要么亲身进入对方领土作战。',
        note: 'Quā dē causā 为典型“连接性关系代词”开篇（= et eā dē causā）；virtūte 为方面夺格；suīs fīnibus 为分离夺格（接 prohibent）；cum 引导纯时间/反复事实从句，用陈述式。',
        grammarId: 'pron-relative',
        grammarLabel: '连接性关系代词'
      },
      {
        num: '1.6',
        latin: 'Eōrum ūna pars, quam Gallōs obtinēre dictum est, initium capit ā flūmine Rhodanō, continētur Garumnā flūmine, Ōceanō, fīnibus Belgārum, attingit etiam ab Sēquanīs et Helvētiīs flūmen Rhēnum, vergit ad septentriōnēs.',
        zh: '他们当中的那一部分——前文已述由高卢人占据——起自罗讷河，以加龙河、大洋与贝尔盖人疆界为限，在塞夸尼人与赫尔维蒂人一侧还触及莱茵河，整体朝向北方。',
        note: 'quam Gallōs obtinēre 为依托 dictum est 的宾格不定式（AcI）：“据称高卢人占据着它”；septentriōnēs 原指北斗七星（七头拉磨之牛），引申为北方。',
        grammarId: 'syntax-aci-ablabs',
        grammarLabel: '宾格不定式 AcI'
      },
      {
        num: '1.7',
        latin: 'Belgae ab extrēmīs Galliae fīnibus oriuntur, pertinent ad īnferiōrem partem flūminis Rhēnī, spectant in septentriōnem et orientem sōlem.',
        zh: '贝尔盖人起于高卢最北端的边疆，一直延伸至莱茵河下游，面朝北方与日出之方（东北）。',
        note: 'oriuntur 为异态动词 orior（兴起、发源）；orientem sōlem 为现在主动分词作定语“升起的太阳（即东方）”。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '异态动词'
      },
      {
        num: '1.8',
        latin: 'Aquītānia ā Garumnā flūmine ad Pȳrēnaeōs montēs et eam partem Ōceanī quae est ad Hispāniam pertinet; spectat inter occāsum sōlis et septentriōnēs.',
        zh: '阿奎塔尼亚自加龙河延伸至比利牛斯山脉及毗邻西班牙的那片大洋海域，面朝落日与北方之间（西北）。',
        note: 'Pȳrēnaeōs 含希腊借词长元音 ȳ；occāsum sōlis（日落处，即西方）与上句 orientem sōlem 形成工整对仗。',
        grammarId: 'phonology-alphabet',
        grammarLabel: '古典长元音'
      },
      {
        num: '2.1',
        latin: 'Apud Helvētiōs longē nōbilissimus fuit et dītissimus Orgetorīx.',
        zh: '在赫尔维蒂人当中，出身最为高贵且最为富足的是奥尔格托里克斯。',
        note: 'dītissimus 为形容词 dīves（富有的）的古典缩合最高级；主语人名 Orgetorīx 置于句末以制造聚焦效应。',
        grammarId: 'adj-comparison',
        grammarLabel: '最高级构成'
      },
      {
        num: '2.2',
        latin: 'Is, Mārcō Messālā et Mārcō Pīsōne cōnsulibus, rēgnī cupiditāte inductus coniūrātiōnem nōbilitātis fēcit et cīvitātī persuāsit ut dē fīnibus suīs cum omnibus cōpiīs exīrent:',
        zh: '在马库斯·梅萨拉与马库斯·皮索任执政官之年（公元前 61 年），此人受称王野心驱使，策动贵族密谋，并劝说部族携全部力量迁出故土：',
        note: 'Mārcō Messālā et Mārcō Pīsōne cōnsulibus 为著名的无分词“独立夺格”罗马执政官纪年法；coniūrātiōnem 严格无 j；persuāsit 接与格 cīvitātī + ut 虚拟式间接命令（exīrent 未完成虚拟）。',
        grammarId: 'syntax-aci-ablabs',
        grammarLabel: '独立夺格'
      },
      {
        num: '2.3',
        latin: 'perfacile esse, cum virtūte omnibus praestārent, tōtīus Galliae imperiō potīrī.',
        zh: '（他宣称）既然他们在勇武上胜过一切部族，夺取整个高卢的霸权实在是轻而易举之事。',
        note: '承接前句的间接引语（AcI）：主语是不定式短语 potīrī（PUFF-V 异态动词，接夺格 imperiō）；cum praestārent 为原因 cum 从句用未完成虚拟；tōtīus 为 ŪNUS NAUTA 特殊属格 -īus。',
        grammarId: 'adj-declension',
        grammarLabel: 'ŪNUS NAUTA'
      }
    ]
  },
  {
    id: 'cicero-catilina',
    author: 'Mārcus Tullius Cicerō',
    authorZh: '马库斯·图利乌斯·西塞罗',
    title: 'In Catilīnam Ōrātiō Prīma I.1–2',
    titleZh: '《反喀提林第一演说》第 1–2 节',
    date: '公元前 63 年 11 月 8 日',
    genre: '政治雄辩演说',
    difficulty: '中级–高级',
    isPoetry: false,
    intro: '西方雄辩术史上最振聋发聩的开场白。执政官西塞罗在朱庇特·斯塔托尔神庙召开的元老院紧急会议上，直面端坐席间的政变密谋者喀提林，以排山倒海的反问、排比与反讽展开当面斥责。',
    sentences: [
      {
        num: '1.1',
        latin: 'Quō usque tandem abūtēre, Catilīna, patientiā nostrā?',
        zh: '喀提林啊，你究竟还要滥用我们的忍耐到何时？',
        note: 'abūtēre = abūtēris（异态动词 abūtor 将来时陈述式 2s，采用古典优选 -re 词尾），属 PUFF-V 动词故接夺格宾语 patientiā nostrā；Catilīna 为呼格。',
        grammarId: 'verb-indicative',
        grammarLabel: '将来时与 -re 词尾'
      },
      {
        num: '1.2',
        latin: 'Quam diū etiam furor iste tuus nōs ēlūdet?',
        zh: '你那股狂妄暴行还要愚弄我们多久？',
        note: 'iste 为第二人称指示代词，在演说中充满鄙夷与斥责色彩（“你那个令人发指的……”）；ēlūdet 为第三变位将来时。',
        grammarId: 'pron-personal',
        grammarLabel: '指示代词 iste'
      },
      {
        num: '1.3',
        latin: 'Quem ad fīnem sēsē effrēnāta iactābit audācia?',
        zh: '你那肆无忌惮的狂胆还要张牙舞爪到什么地步？',
        note: 'sēsē 为反身代词 sē 的强调叠形；iactābit（古典无 j！）原义“投掷”，反身用法指“炫耀、肆意妄为”；名词 audācia 与修饰语 effrēnāta 隔词相望（超常语序 Hyperbaton）。',
        grammarId: 'phonology-alphabet',
        grammarLabel: '辅音 i（无 j）'
      },
      {
        num: '1.4',
        latin: 'Nihilne tē nocturnum praesidium Palātī, nihil urbis vigiliae, nihil timor populī, nihil concursus bonōrum omnium, nihil hic mūnītissimus habendī senātūs locus, nihil hōrum ōra vultūsque mōvērunt?',
        zh: '难道帕拉蒂尼山的夜间戍卫、全城的巡逻岗哨、人民的恐慌、所有正直公民的齐聚、这处戒备森严用以召开元老院的圣所、以及在座诸公的容色与目光，竟丝毫不能震动你吗？',
        note: '六连首语重复（Anaphora: nihil…）气势磅礴！-ne 为疑问附着词；habendī senātūs 为动形词属格“用以召开元老院的”；Palātī 为古典 -ium 名词单数属格缩合形 -ī。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '动形词结构'
      },
      {
        num: '1.5',
        latin: 'Patēre tua cōnsilia nōn sentīs, cōnstrictam iam hōrum omnium scientiā tenērī coniūrātiōnem tuam nōn vidēs?',
        zh: '你难道感觉不到你的阴谋已经暴露无遗，看不到你的密谋早已被在座众人的知情牢牢锁死了吗？',
        note: '两套并列 AcI：patēre tua cōnsilia（现在主动不定式）与 cōnstrictam… tenērī coniūrātiōnem tuam（现在被动不定式）；iam 与 coniūrātiōnem 皆严格古典无 j。',
        grammarId: 'syntax-aci-ablabs',
        grammarLabel: '宾格不定式 AcI'
      },
      {
        num: '1.6',
        latin: 'Quid proximā, quid superiōre nocte ēgeris, ubi fueris, quōs convocāveris, quid cōnsilī cēperis, quem nostrum ignōrāre arbitrāris?',
        zh: '你昨天夜里、前天夜里干了什么，去过何处，召集了哪些人，定下了什么计谋，你以为我们当中有谁不知道吗？',
        note: '四连间接疑问从句（ēgeris, fueris, convocāveris, cēperis 全部使用完成虚拟式！遵从第一序时态呼应）；quid cōnsilī 为部分属格；quem nostrum（我们中哪一个）亦为部分属格。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '间接疑问虚拟式'
      },
      {
        num: '2.1',
        latin: 'Ō tempora, ō mōrēs!',
        zh: '唉，世道如此！风气如此！',
        note: '全西方最著名的“惊叹宾格”（Accūsātīvus Exclāmātiōnis），仅有四词却痛彻肺腑。',
        grammarId: 'noun-cases',
        grammarLabel: '惊叹宾格'
      },
      {
        num: '2.2',
        latin: 'Senātus haec intellegit, cōnsul videt; hic tamen vīvit.',
        zh: '元老院洞悉这一切，执政官亲眼所见；然而此人依然活着！',
        note: '极简短句与无连词并列（Asyndeton），制造骤停般的戏剧冲击。',
        grammarId: 'verb-indicative',
        grammarLabel: '陈述式现在时'
      },
      {
        num: '2.3',
        latin: 'Vīvit? Immō vērō etiam in senātum venit, fit pūblicī cōnsilī particeps, notat et dēsignat oculīs ad caedem ūnum quemque nostrum.',
        zh: '岂止活着！他甚至公然步入元老院，参与国家大计的商议，用双目打量并暗自圈定我们当中的每一个人作为屠杀对象。',
        note: 'fit 为不规则动词 fīō（成为）3s；particeps（参与者）接客观属格 pūblicī cōnsilī；oculīs 工具夺格；ūnum quemque 为复合不定代词“每一个”。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '不规则动词 fīō'
      },
      {
        num: '2.4',
        latin: 'Nōs autem, fortēs virī, satis facere reī pūblicae vidēmur, sī istīus furōrem ac tēla vītāmus.',
        zh: '而我们这些所谓“英勇之士”，只要能躲开他那疯狂的凶器，便自以为已尽忠于共和国了！',
        note: 'fortēs virī 为犀利反讽；satis facere 接与格 reī pūblicae（尽责于……）；istīus 为 iste 单数属格；简单真实条件句。',
        grammarId: 'syntax-conditionals',
        grammarLabel: '条件句类型'
      },
      {
        num: '2.5',
        latin: 'Ad mortem tē, Catilīna, dūcī iussū cōnsulis iam prīdem oportēbat, in tē cōnferrī pestem quam tū in nōs omnēs iam diū māchināris.',
        zh: '喀提林啊，早在很久以前你就应当奉执政官之命被押赴刑场，你长久以来蓄意加诸我们全体的灾祸早该反噬到你自己头上！',
        note: '无人称动词 oportēbat（过去本应当，陈述未完成时表未履行的义务）接被动 AcI（tē dūcī / pestem cōnferrī）；iussū 为第四变格单数夺格（仅见于夺格，无 j！）；iam diū 配现在时 māchināris 表示“早已开始并延续至今”。',
        grammarId: 'noun-decl4-5',
        grammarLabel: '第四变格夺格'
      }
    ]
  },
  {
    id: 'vergil-aeneid',
    author: 'Pūblius Vergilius Marō',
    authorZh: '普布利乌斯·维吉尔·马罗',
    title: 'Aenēis I.1–33 (Prooemium)',
    titleZh: '《埃涅阿斯纪》卷一开篇（1–33 行）',
    date: '公元前 29–19 年',
    genre: '史诗 · 六步长短格',
    difficulty: '高级',
    isPoetry: true,
    meterName: 'Hexameter Dactylicus（史诗六步长短格）',
    intro: '拉丁文学至高无上的民族史诗序章。33 行六步长短格一气呵成，从特洛伊陷落、命运驱逐、朱诺的宿怨直贯至罗马帝国的建立。点击上方「韵律扫描」可对照每一行诗句的长短格节拍。',
    sentences: [
      {
        num: '1–4',
        latin: 'Arma virumque canō, Troiae quī prīmus ab ōrīs\nĪtaliam fātō profugus Lāvīniaque vēnit\nlītora, multum ille et terrīs iactātus et altō\nvī superum, saevae memorem Iūnōnis ob īram,',
        scansion: '— ∪ ∪ | — ∪ ∪ | — // — | — — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — ∪ ∪ | — — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // ∪ ∪ | — — | — ∪ ∪ | — —',
        zh: '我歌唱武功与那位英雄，他受命运驱使最早从特洛伊海岸逃亡，\n来到意大利与拉维尼乌姆的岸边；他在陆地与沧海之上历经颠沛，\n皆因众神之力与残酷的朱诺那铭心刻骨的怒火，',
        note: '古典无 j 典范：Troiae、iactātus、Iūnōnis！Ītaliam 首音节因格律需要（metrī causā）诗性读长；superum = superōrum（诗歌复数属格古体）；vī 为 vīs 的单数夺格；第 3 行 multum ille et 发生两次元音融合（mult(um) ill(e) et）。',
        grammarId: 'metrics-hexameter',
        grammarLabel: '六步长短格'
      },
      {
        num: '5–7',
        latin: 'multa quoque et bellō passus, dum conderet urbem\nīnferretque deōs Latiō; genus unde Latīnum\nAlbānīque patrēs atque altae moenia Rōmae.',
        scansion: '— ∪ ∪ | — — | — // — | — — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // ∪ ∪ | — — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — — | — ∪ ∪ | — —',
        zh: '在战火中也饱经磨难，直到他建立城邦，\n将家神迎入拉丁姆——由此诞生了拉丁部族、\n阿尔巴的先祖，以及巍峨罗马的城垣。',
        note: 'passus 为异态动词 patior 完成分词（主动义“承受了”）；dum conderet… īnferretque 用未完成虚拟表示“直至（怀着目的）”；Latiō 为诗歌方向与格（= in Latium）。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '异态完成分词'
      },
      {
        num: '8–11',
        latin: 'Mūsa, mihi causās memorā, quō nūmine laesō\nquidve dolēns rēgīna deum tot volvere cāsūs\nīnsignem pietāte virum, tot adīre labōrēs\nimpulerit. Tantaene animīs caelestibus īrae?',
        scansion: '— ∪ ∪ | — — | — ∪ ∪ | — — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — ∪ ∪ | — — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // ∪ ∪ | — — | — ∪ ∪ | — —\n— ∪ ∪ | — // — — | — ∪ ∪ | — ∪ ∪ | — —',
        zh: '缪斯啊，请向我诉说缘由：究竟是哪一神威受损，\n又为何事愤恨，致使众神之后驱使一位以虔敬著称的英雄\n历经如此多的劫难、面对如此多的艰辛？\n天上神灵的心胸竟也容得下这般烈怒吗？',
        note: 'quō nūmine laesō 独立夺格；deum = deōrum；impulerit 为间接疑问完成虚拟（3s）；末尾感叹句省略系动词 sunt，animīs caelestibus 为拥有与格。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '间接疑问从句'
      },
      {
        num: '12–14',
        latin: 'Urbs antīqua fuit (Tyriī tenuēre colōnī)\nKarthāgō, Ītaliam contrā Tiberīnaque longē\nōstia, dīves opum studiīsque asperrima bellī,',
        scansion: '— — | — ∪ ∪ | — // ∪ ∪ | — — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — ∪ ∪ | — —',
        zh: '昔有一座古城（由推罗移民所据），\n名曰迦太基，遥遥正对意大利与台伯河口，\n财富丰饶，且在尚武之风中极为彪悍，',
        note: 'tenuēre = tenuērunt（诗歌完成时 3p 经典词尾 -ēre）；contrā 后置于宾格 Ītaliam 之后（Anastrophe）；dīves opum 形容词接丰饶属格；asperrima 为 asper 的 -rimus 型最高级。',
        grammarId: 'adj-comparison',
        grammarLabel: '-rimus 最高级'
      },
      {
        num: '15–18',
        latin: 'quam Iūnō fertur terrīs magis omnibus ūnam\nposthabitā coluisse Samō: hīc illius arma,\nhīc currus fuit; hoc rēgnum dea gentibus esse,\nsī quā fāta sinant, iam tum tenditque fovetque.',
        scansion: '— — | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — ∪ ∪ | — ∪ ∪ | — —',
        zh: '相传朱诺对它的偏爱胜过普天之下一切土地，\n连萨摩斯岛也退居其次：这里存放着她的兵甲，\n这里停驻着她的战车；女神早在那时便立意筹谋、悉心护佑，\n倘若命运允可，要让此处成为统御万族的帝国。',
        note: 'posthabitā Samō 独立夺格；hīc（长 ī）为副词“在这里”；illius 中间 i 在诗中读短音；sī quā（= sī quā viā，若以任何方式）接现在虚拟 sinant 表未来委婉条件。',
        grammarId: 'syntax-conditionals',
        grammarLabel: '委婉条件句'
      },
      {
        num: '19–22',
        latin: 'Prōgeniem sed enim Troiānō ā sanguine dūcī\naudierat Tyriās ōlim quae verteret arcēs;\nhinc populum lātē rēgem bellōque superbum\nventūrum excidiō Libyae; sīc volvere Parcās.',
        scansion: '— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — ∪ ∪ | — —',
        zh: '然而她曾听闻，一支源自特洛伊血脉的后裔正在孕育，\n有朝一日将倾覆推罗人的堡垒；\n由此将兴起一个疆域辽阔的王者之民，以战功自豪，\n降临并覆灭利比亚：命运三女神正是如此纺定命数。',
        note: 'audierat = audīverat（缩合过去完成时），统领三个 AcI：dūcī（正被衍生）、ventūrum (esse)（将要到来）、volvere（正在纺转）；quae verteret 为目的/特性关系从句（未完成虚拟）；excidiō Libyae 为双与格“给利比亚带来毁灭”。',
        grammarId: 'noun-cases',
        grammarLabel: '双与格'
      },
      {
        num: '23–28',
        latin: 'Id metuēns veterisque memor Sāturnia bellī,\nprīma quod ad Troiam prō cārīs gesserat Argīs\n(necdum etiam causae īrārum saevīque dolōrēs\nexciderant animō; manet altā mente repostum\niūdicium Paridis sprētaeque iniūria fōrmae\net genus invīsum et raptī Ganymēdis honōrēs):',
        scansion: '— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —',
        zh: '萨图尔努斯之女（朱诺）深怀此惧，又铭记昔日那场战争——\n她曾率先在特洛伊城下为挚爱的阿耳戈斯人而战\n（往昔恼怒的缘由与剧烈的屈辱尚未从她心头消散；\n帕里斯的评判、容貌遭轻视的奇耻大辱、\n那可憎的血脉，以及被掳少年伽倪墨得斯的尊荣，仍深藏心底）：',
        note: 'memor 接客观属格 veteris bellī；repostum = repositum（诗歌省略短音节 Syncope）；iūdicium、iniūria 皆纯古典无 j。',
        grammarId: 'noun-cases',
        grammarLabel: '客观属格'
      },
      {
        num: '29–33',
        latin: 'hīs accēnsa super iactātōs aequore tōtō\nTrōas, rēliquiās Danaum atque immītis Achillī,\narcēbat longē Latiō, multōsque per annōs\nerrābant āctī fātīs maria omnia circum.\nTantae mōlis erat Rōmānam condere gentem.',
        scansion: '— — | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— — | — — | — // ∪ ∪ | — — | — ∪ ∪ | — —\n— — | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — ∪ ∪ | — —',
        zh: '更因这诸般怨恨怒火中烧，她将在辽阔海面颠簸漂泊的特洛伊人——\n希腊人与冷酷阿喀琉斯刀下的幸存余脉——\n远远阻隔在拉丁姆之外；漫长岁月里，他们受命运驱策，飘零于四海八荒。\n缔造罗马民族，竟是如此沉重艰巨之伟业！',
        note: 'Trōas 为希腊式复数宾格；Danaum = Danaōrum；Achillī 诗歌属格；末行千古绝唱：Tantae mōlis 为性质属格“属于如此巨大之分量”，主语为不定式短语 Rōmānam condere gentem。',
        grammarId: 'metrics-hexameter',
        grammarLabel: '史诗韵律效果'
      }
    ]
  },
  {
    id: 'catullus-carmina',
    author: 'Gāius Valerius Catullus',
    authorZh: '盖乌斯·瓦莱里乌斯·卡图卢斯',
    title: 'Carmina V, LXXXV et CI',
    titleZh: '《歌集》第 5、85、101 首（全诗）',
    date: '约公元前 60–54 年',
    genre: '抒情诗与挽歌',
    difficulty: '中级',
    isPoetry: true,
    meterName: 'Hendecasyllabus（十一音节）& Distichon Elegiacum（挽歌双行体）',
    intro: '罗马新诗派最炽烈真挚的抒情诗人。此处完整收录其三首传世绝唱：热烈礼赞爱情与生命的《致莱斯比亚》（第 5 首）、两行道尽爱恨煎熬的警句《我恨且爱》（第 85 首），以及在兄长墓前催人泪下的挽歌（第 101 首）。',
    sentences: [
      {
        num: 'V.1–3',
        latin: 'Vīvāmus, mea Lesbia, atque amēmus,\nrūmōrēsque senum sevēriōrum\nomnēs ūnīus aestimēmus assis!',
        scansion: '— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —',
        zh: '让我们活个痛快，我的莱斯比亚，让我们尽情相爱吧！\n至于那些刻板老朽的一切闲言碎语，\n我们只管把它们看得一文不值！',
        note: 'vīvāmus, amēmus, aestimēmus 三个一气呵成的“劝勉虚拟式”（1p 现虚）；ūnīus assis 为价值属格（一阿斯铜币的价钱，即“一文不值”）。',
        grammarId: 'syntax-independent-subj',
        grammarLabel: '劝勉虚拟式'
      },
      {
        num: 'V.4–6',
        latin: 'Sōlēs occidere et redīre possunt:\nnōbīs cum semel occidit brevis lūx,\nnox est perpetua ūna dormienda.',
        scansion: '— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —',
        zh: '太阳落山之后仍可再度升起；\n但对我们而言，一旦短暂的日光熄灭，\n便只剩一个永恒无尽的长夜必须沉睡。',
        note: '千古名句！est dormienda 为“被动迂回式”（动形词 + sum），nōbīs 为施事与格（“我们必须沉睡这唯一永恒之夜”）。',
        grammarId: 'syntax-conditionals',
        grammarLabel: '被动迂回式'
      },
      {
        num: 'V.7–10',
        latin: 'Dā mī bāsia mīlle, deinde centum,\ndein mīlle altera, dein secunda centum,\ndeinde usque altera mīlle, deinde centum.',
        scansion: '— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —',
        zh: '给我一千个吻，再来一百个，\n接着再一千个，再第二个一百，\n紧接着不停再来一千个，再来一百个。',
        note: 'dā 为 dō 的命令式单数；mī = mihi（口语/诗歌缩合与格）；bāsia 为卡图卢斯引入古典诗歌的深情词汇“吻”；mīlle 单数形容词不变格。',
        grammarId: 'pron-relative',
        grammarLabel: '古典数词'
      },
      {
        num: 'V.11–13',
        latin: 'Dein, cum mīlia multa fēcerīmus,\nconturbābimus illa, nē sciāmus,\naut nē quis malus invidēre possit,\ncum tantum sciat esse bāsiōrum.',
        scansion: '— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —\n— — | — ∪ ∪ | — ∪ | — ∪ | — —',
        zh: '然后，当我们吻够了千千万万个，\n就让我们把数目搅乱，免得我们自己知道，\n也免得哪个心怀恶意之人能投来嫉妒恶眼，\n一旦他知道我们的吻竟有如此之多。',
        note: 'fēcerīmus 将来完成时（ī 在诗中读长）；nē sciāmus / nē quis possit 否定目的从句（nē 后 aliquis 省去 ali- 作 quis！）；tantum bāsiōrum 部分属格 + AcI。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '目的从句 nē'
      },
      {
        num: 'LXXXV.1–2',
        latin: 'Ōdī et amō. Quārē id faciam, fortasse requīris.\nNesciō, sed fierī sentiō et excrucior.',
        scansion: '— ∪ ∪ | — — | — // ∪ ∪ | — — | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — || — ∪ ∪ | — ∪ ∪ | —',
        zh: '我恨，同时我爱。你或许要问我为何如此。\n我不知道，可我感到它正在发生，我正备受煎熬。',
        note: '全诗仅 14 词、8 个动词，无一名词与形容词！ōdī 为缺陷完成动词（表现在义“我恨”）；quārē id faciam 间接疑问（现在虚拟）；fierī sentiō 简省主语 id 的 AcI；excrucior 被动语态“受尽折磨”。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '缺陷动词 ōdī'
      },
      {
        num: 'CI.1–4',
        latin: 'Multās per gentēs et multa per aequora vectus\nadveniō hās miserās, frāter, ad īnferiās,\nut tē postrēmō dōnārem mūnere mortis\net mūtam nēquīquam alloquerer cinerem,',
        scansion: '— — | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — || — ∪ ∪ | — ∪ ∪ | —\n— — | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— — | — — | — || — ∪ ∪ | — ∪ ∪ | —',
        zh: '历经众多邦国、跨越辽阔沧海而来，\n兄长啊，我来到这悲伤的墓前祭礼，\n只为向你献上死亡最后的赠礼，\n并徒然地向你沉默的骨灰倾诉衷肠，',
        note: 'vectus（vehō 完成被动分词“被载行而来”）；ut dōnārem… alloquerer 目的从句，因主句 adveniō 带“历尽跋涉终于抵达”的历史感，故用未完成虚拟；cinis 在诗中罕作阴性（mūtam cinerem）。',
        grammarId: 'metrics-lyric',
        grammarLabel: '挽歌双行体'
      },
      {
        num: 'CI.5–10',
        latin: 'quandōquidem fortūna mihi tētē abstulit ipsum,\nheu miser indignē frāter adēmpte mihi.\nNunc tamen intereā haec, prīscō quae mōre parentum\ntrādita sunt trīstī mūnere ad īnferiās,\naccipe frāternō multum mānantia flētū,\natque in perpetuum, frāter, avē atque valē.',
        scansion: '— ∪ ∪ | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — — | — || — ∪ ∪ | — ∪ ∪ | —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — — | — || — ∪ ∪ | — ∪ ∪ | —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — || — ∪ ∪ | — ∪ ∪ | —',
        zh: '既然命运已将你本人从我身旁夺走——\n唉，我那无辜被夺去的可怜兄长！\n如今且将依循先人古礼传下的这些祭品，\n作为哀痛的奠仪供奉墓前，\n请接受吧，它们浸透了胞弟滚烫的泪水；\n从此直到永恒，兄长啊，安息，永别！',
        note: 'tētē 为 tē 叠形强调；mihi 两次均为分离与格（从我这里夺走）；adēmpte 完成被动分词呼格；mānantia 现在分词修饰中性复数 haec；末句 avē atque valē 成为千古哀悼绝唱。',
        grammarId: 'verb-subjunctive',
        grammarLabel: '命令式用法'
      }
    ]
  },
  {
    id: 'horace-carpe-diem',
    author: 'Quīntus Horātius Flaccus',
    authorZh: '昆图斯·贺拉斯·弗拉库斯',
    title: 'Carmina I.11 (Ad Leuconoēn)',
    titleZh: '《颂歌》卷一第 11 首《及时行乐》（全诗）',
    date: '公元前 23 年',
    genre: '抒情颂歌',
    difficulty: '中级–高级',
    isPoetry: true,
    meterName: 'Asclepiadeus Maior（大阿斯克勒庇亚德体）',
    intro: '拉丁世界传颂最广的哲学名言 “Carpe diem”（采撷今日 / 及时行乐）即出自这首仅八行的精湛颂歌。贺拉斯劝诫迷信占星术的友人琉科诺厄：勿忧不可知之未来，安然珍惜此刻流逝的光阴。',
    sentences: [
      {
        num: '1–3a',
        latin: 'Tū nē quaesieris, scīre nefās, quem mihi, quem tibi\nfīnem dī dederint, Leuconoē, nec Babylōniōs\ntemptārīs numerōs.',
        scansion: '— — | — ∪ ∪ — | — ∪ ∪ — | — ∪ ∪ — | ∪ —\n— — | — ∪ ∪ — | — ∪ ∪ — | — ∪ ∪ — | ∪ —\n— — | — ∪ ∪ —',
        zh: '琉科诺厄啊，你休要探问——知晓此事有违天命——众神为我、为你\n定下了怎样的终期，也不要去试算\n巴比伦人的占星术数。',
        note: 'nē quaesieris / nec temptārīs（= temptāverīs）为典雅的“nē + 完成虚拟式 2s”禁止命令式；dī 为 deus 古典复数主格；quem fīnem dī dederint 间接疑问（完成虚拟）。',
        grammarId: 'verb-subjunctive',
        grammarLabel: '古典禁止命令'
      },
      {
        num: '3b',
        latin: 'Ut melius, quidquid erit, patī!',
        scansion: '— ∪ ∪ — | — ∪ ∪ — | ∪ —',
        zh: '无论未来如何，坦然承受该有多好！',
        note: 'ut 表感叹“多么……”；melius (est) 比较级中性表语；patī 为异态动词 patior 的现在不定式，充当主语。',
        grammarId: 'adj-comparison',
        grammarLabel: '不规则比较级'
      },
      {
        num: '4–7a',
        latin: 'Seu plūrīs hiemēs seu tribuit Iuppiter ultimam,\nquae nunc oppositīs dēbilitat pūmicibus mare\nTyrrhēnum: sapiās, vīna liquēs, et spatiō brevī\nspem longam resecēs.',
        scansion: '— — | — ∪ ∪ — | — ∪ ∪ — | — ∪ ∪ — | ∪ —\n— — | — ∪ ∪ — | — ∪ ∪ — | — ∪ ∪ — | ∪ —\n— — | — ∪ ∪ — | — ∪ ∪ — | — ∪ ∪ — | ∪ —\n— — | — ∪ ∪ —',
        zh: '无论朱庇特赐予我们更多的寒冬，还是将眼前这最后一个冬日赐下——\n它此刻正驱使第勒尼安海浪撞击礁岩而力竭——\n愿你明智通达，滤清美酒，在这短暂人生之内，\n剪除过于漫长的奢望。',
        note: 'Iuppiter 严格古典无 j；plūrīs 为第三变格 i-干复数宾格古典形 -īs；sapiās, liquēs, resecēs 三个优雅的“委婉命令/劝勉虚拟式 2s”；spatiō brevī 与 spem longam 形成短长对举。',
        grammarId: 'syntax-independent-subj',
        grammarLabel: '劝勉虚拟式'
      },
      {
        num: '7b–8',
        latin: 'Dum loquimur, fūgerit invida\naetās: carpe diem, quam minimum crēdula posterō.',
        scansion: '— ∪ ∪ — | ∪ —\n— — | — ∪ ∪ — | — ∪ ∪ — | — ∪ ∪ — | ∪ —',
        zh: '就在我们交谈之间，善妒的时光便已悄然飞逝：\n采撷今日吧，对明天切莫轻信半分！',
        note: 'fūgerit 将来完成时表达时光飞逝之迅疾（“话音未落便已逃逸”）；carpe 原义“采摘（成熟果实）”；quam minimum“尽可能最少地”；crēdula 形容词接与格 posterō (diēī)。',
        grammarId: 'metrics-lyric',
        grammarLabel: '抒情格律'
      }
    ]
  },
  {
    id: 'ovid-metamorphoses',
    author: 'Pūblius Ovidius Nāsō',
    authorZh: '普布利乌斯·奥维德·纳索',
    title: 'Metamorphōsēs I.1–20 (Prōlogus et Chaos)',
    titleZh: '《变形记》卷一 1–20 行（序诗与原初混沌）',
    date: '公元 8 年',
    genre: '神话史诗 · 六步长短格',
    difficulty: '中级–高级',
    isPoetry: true,
    meterName: 'Hexameter Dactylicus（史诗六步长短格）',
    intro: '奥维德以流畅华美、极富画面感的六步长短格开启西方神话百科全书《变形记》。开篇四行宣示“万形流变”的主题，紧接着以极具哲学张力的笔触描绘开天辟地之前的混沌（Chaos）。',
    sentences: [
      {
        num: '1–4',
        latin: 'In nova fert animus mūtātās dīcere fōrmās\ncorpora; dī, coeptīs (nam vōs mūtāstis et illās)\nadspīrāte meīs prīmāque ab orīgine mundī\nad mea perpetuum dēdūcite tempora carmen.',
        scansion: '— ∪ ∪ | — ∪ ∪ | — // — | — — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — — | — ∪ ∪ | — —\n— — | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — ∪ ∪ | — —',
        zh: '我心驱使我去咏唱化作新躯体的流变形貌；\n诸神啊，请惠风轻拂我所开启的事业（因那诸般变形亦由你们促成），\n请引领一首绵延不绝的诗篇，从世界最初的起源\n一直纺延至我所在的时代。',
        note: '开篇构句精巧：in nova… corpora 与 mūtātās… fōrmās 交叉交错（Chiasmus / Synchesis）；mūtāstis = mūtāvistis（缩合完成时）；dēdūcite 原指纺纱拉丝，隐喻精致的亚历山大式诗艺。',
        grammarId: 'metrics-hexameter',
        grammarLabel: '六步长短格'
      },
      {
        num: '5–9',
        latin: 'Ante mare et terrās et, quod tegit omnia, caelum\nūnus erat tōtō nātūrae vultus in orbe,\nquem dīxēre Chaos: rudis indīgēstaque mōlēs\nnec quicquam nisi pondus iners congestaque eōdem\nnōn bene iūnctārum discordia sēmina rērum.',
        scansion: '— ∪ ∪ | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // ∪ ∪ | — — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // — | — — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — ∪ ∪ | — —',
        zh: '在海洋、大地以及覆盖万物的苍穹存在之前，\n整个宇宙中自然唯有单一的一副面貌，\n人们称之为“混沌”：一团粗陋未分化的巨块，\n除却沉滞无力的重物，以及堆积在同处、\n彼此失调而未能妥帖结合的万物种子之外，别无他物。',
        note: 'dīxēre = dīxērunt（完成时 3p 诗歌变体）；eōdem 为副词“到同一处”；iūnctārum（iungō 完成被动分词，严格无 j，且在 -nct- 前读隐性长元音 ū！）。',
        grammarId: 'phonology-alphabet',
        grammarLabel: '隐性长元音与无 j'
      },
      {
        num: '10–14',
        latin: 'Nūllus adhūc mundō praebēbat lūmina Tītān,\nnec nova crēscendō reparābat cornua Phoebē,\nnec circumfūsō pendēbat in āere tellūs\nponderibus lībrāta suīs, nec brācchia longō\nmargine terrārum porrēxerat Amphitrītē.',
        scansion: '— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— — | — — | — // ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —',
        zh: '彼时尚无太阳神泰坦向世界倾洒光芒，\n月神福柏也未曾借由盈满修复她的新月双角，\n大地尚未靠自身重量保持平衡而悬于环绕的苍气之中，\n海后安菲特里忒也尚未沿着绵长的陆地边缘伸展双臂。',
        note: '四次优雅的神话转喻（Metonymy）：Tītān 指太阳，Phoebē 指月亮，Amphitrītē 指海洋；crēscendō 为动名词单数夺格表方式“通过渐盈”；ponderibus suīs 工具夺格。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '动名词夺格'
      },
      {
        num: '15–20',
        latin: 'Utque erat et tellūs illīc et pontus et āēr,\nsīc erat īnstabilis tellūs, innābilis unda,\nlūcis egēns āēr; nūllī sua fōrma manēbat,\nobstābatque aliīs aliud, quia corpore in ūnō\nfrīgida pugnābant calidīs, ūmentia siccīs,\nmollia cum dūrīs, sine pondere habentia pondus.',
        scansion: '— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — ∪ ∪ | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— — | — ∪ ∪ | — // ∪ ∪ | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —\n— ∪ ∪ | — — | — // — | — ∪ ∪ | — —',
        zh: '纵然那里既有陆地、海洋与空气，\n那陆地却无处立足，海浪无法航游，\n空气缺乏光明；万物皆无固定形态，\n此物与彼物彼此抵牾，只因在同一个躯壳之内，\n寒冷与炎热相争，湿润与干燥相斗，\n柔软与坚硬相抗，失重之物与沉重之物交锋。',
        note: 'egēns 接缺乏属格 lūcis；nūllī 为 ŪNUS NAUTA 特殊与格 -ī；aliīs aliud 相互呼应“彼与己相碍”；frīgida, calidīs 等皆为中性复数形容词名词化，配与格表示相抗对象。',
        grammarId: 'adj-declension',
        grammarLabel: '形容词名词化'
      }
    ]
  },
  {
    id: 'seneca-epistula1',
    author: 'Lūcius Annaeus Seneca',
    authorZh: '卢基乌斯·安奈乌斯·塞涅卡',
    title: 'Epistulae Mōrālēs ad Lūcilium, Epistula I',
    titleZh: '《致卢基利乌斯道德书简》第一封（全篇 · 论光阴）',
    date: '约公元 63–65 年',
    genre: '斯多葛哲理书简',
    difficulty: '中级',
    isPoetry: false,
    intro: '白银时代最璀璨的哲理散文。斯多葛哲学家塞涅卡在《道德书简》开篇第一封信中，以警策隽永的短句剖析人类如何任由唯一真正属于自己的财富——时间——悄然流失。句式精练，最适合进阶精读。',
    sentences: [
      {
        num: '1.1',
        latin: 'Ita fac, mī Lūcilī: vindicā tē tibi, et tempus quod adhūc aut auferēbātur aut subripiēbātur aut excidēbat collige et servā.',
        zh: '就这样去做吧，我的卢基利乌斯：把你自己从奴役中赎回给自己；把迄今为止或被强夺、或被窃取、或白白溜走的时间收拢起来、妥善珍藏。',
        note: 'fac 为 faciō 不规则脱落 -e 命令式；mī Lūcilī 为第二变格 -ius 呼格缩合；vindicā tē tibi 借用罗马法“主张人身自由权”的法律隐喻；三个未完成时被动/主动动词精准刻画时间流失的三种形态。',
        grammarId: 'noun-decl1-2',
        grammarLabel: '呼格 mī Lūcilī'
      },
      {
        num: '1.2',
        latin: 'Persuādē tibi hoc sīc esse ut scrībō: quaedam tempora ēripiuntur nōbīs, quaedam subdūcuntur, quaedam effluunt.',
        zh: '请让自己深信，事情正如我所写的那样：有些光阴是从我们手中被硬生生抢走的，有些被暗暗抽走的，有些则悄然流逝了。',
        note: 'persuādē 接与格 tibi + AcI（hoc sīc esse）；nōbīs 为分离与格（与 ēripiuntur 连用表“从我们手中夺去”）。',
        grammarId: 'syntax-aci-ablabs',
        grammarLabel: 'AcI 间接陈述'
      },
      {
        num: '1.3',
        latin: 'Turpissima tamen est iactūra quae per neglegentiam fit.',
        zh: '然而最可耻的损失，乃是由于疏忽懈怠所造成的损失。',
        note: 'iactūra（损失，原指航海风暴中抛货入海，古典无 j！）；fit 为 fīō 3s。',
        grammarId: 'phonology-alphabet',
        grammarLabel: '古典无 j 正字'
      },
      {
        num: '1.4',
        latin: 'Et sī volueris attendere, maxima pars vītae ēlābitur male agentibus, magna nihil agentibus, tōta vīta aliud agentibus.',
        zh: '倘若你留心观察，人生最大的一部分是在作恶中虚度的，很大一部分是在无所事事中虚度的，而整个人生则是在忙于无关紧要之事中虚度的。',
        note: '三段排比警句！sī volueris（将来完成时）配现在陈述 ēlābitur；agentibus 三次均为现在主动分词复数与格（利害与格：“对于……的人们而言”）。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '现在主动分词'
      },
      {
        num: '2.1',
        latin: 'Quem mihi dabis quī aliquod pretium temporī pōnat, quī diem aestimet, quī intellegat sē cotīdiē morī?',
        zh: '你能给我找出哪一个人，懂得为时间赋予价值，懂得珍视每一天，懂得自己每日都在走向死亡？',
        note: 'quī pōnat / quī aestimet / quī intellegat 为典型的“特性关系从句”（现在虚拟式），描绘“那样一种具备此品格的人”；sē cotīdiē morī 为异态不定式 AcI。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '特性关系从句'
      },
      {
        num: '2.2',
        latin: 'In hōc enim fallimur, quod mortem prōspicimus: magna pars eius iam praeteriit; quidquid aetātis retrō est mors tenet.',
        zh: '我们错就错在把死亡看作远在前方之事：其实死亡的很大一部分已经过去；凡是留在身后的岁月，都已握在死神手中。',
        note: 'fallimur 被动表反身义“我们自欺/受骗”；eius（指 mortem）、iam 皆无 j；praeteriit（praetereō 完成 3s）；quidquid aetātis 部分属格。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '不规则动词复合词'
      },
      {
        num: '2.3',
        latin: 'Fac ergō, mī Lūcilī, quod facere tē scrībis, omnēs hōrās complectere; sīc fīet ut minus ex crāstinō pendeās, sī hodiernō manum iniēceris.',
        zh: '因此，我的卢基利乌斯，就照你信中写的那样去做，紧紧拥抱每一小时吧；只要你向今日伸手把握，明天便越发无法牵制你。',
        note: 'complectere 为异态动词 complector 的命令式单数（形似不定式！）；fīet ut pendeās 为结果/名词性 ut 虚拟从句；iniēceris（iniciō 将来完成 2s，无 j）借用罗马法“扣押物权（manum inicere）”术语。',
        grammarId: 'verb-subjunctive',
        grammarLabel: '异态命令式'
      },
      {
        num: '2.4',
        latin: 'Dum differtur vīta trānscurrit.',
        zh: '就在一再拖延之中，生命飞驰而过。',
        note: '仅四词的斯多葛箴言：dum + 现在时（differtur，differō 被动 3s）表“正当……之际”。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '不规则动词 ferō'
      },
      {
        num: '3.1',
        latin: 'Omnia, Lūcilī, aliēna sunt, tempus tantum nostrum est; in huius reī ūnīus fugācis ac lūbricae possessiōnem nātūra nōs mīsit, ex quā expellit quīcumque vult.',
        zh: '卢基利乌斯啊，世间万物皆为身外之物，唯有时间属于我们；自然只将这一件稍纵即逝、难以捉摸的产业交给我们掌管，而任何人都可随意将我们从中逐出。',
        note: 'huius reī ūnīus 连续三个特殊属格（hic、第五变格 rēs、ŪNUS NAUTA 的 ūnus）；vult 为不规则动词 volō 3s。',
        grammarId: 'pron-personal',
        grammarLabel: '指示代词 huius'
      },
      {
        num: '3.2',
        latin: 'Et tanta stultitia mortālium est ut quae minima et vīlissima sunt, certē reparābilia, imputārī sibi cum impetrāvēre patiantur, nēmō sē iūdicet quicquam dēbēre quī tempus accēpit, cum interim hoc ūnum est quod nē grātus quidem potest reddere.',
        zh: '世人的愚昧竟至于此：哪怕是最微末、最廉价、确能弥补的东西，一旦获赠便甘愿记在自己账下；而得到他人时间的人，却无人认为自己有所亏欠——殊不知这恰是连感恩之人也唯一无法归还的东西。',
        note: 'tanta… ut patiantur 结果从句；impetrāvēre = impetrāvērunt；iūdicet 无 j；nē… quidem“甚至连……也不”（被强调词 grātus 夹在中间！）。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '结果从句'
      },
      {
        num: '4.1',
        latin: 'Interrogābis fortasse quid ego faciam quī tibi ista praecipiō.',
        zh: '你或许会反问，向你讲授这些道理的我自己又是怎么做的。',
        note: 'quid ego faciam 间接疑问（现在虚拟式）；ista 中性复数“你听到的这些教诲”。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '间接疑问'
      },
      {
        num: '4.2',
        latin: 'Fatēbor ingenuē: quod apud lūxuriōsum sed dīligentem ēvenit, ratiō mihi cōnstat impēnsae.',
        zh: '我坦诚相告：就像一个挥霍却仍细心记账的人那样，我的开支账目一清二楚。',
        note: 'fatēbor 异态动词将来时 1s；ratiō cōnstat 罗马商贸会计惯用语“账目核对无误”。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '异态动词将来时'
      },
      {
        num: '4.3',
        latin: 'Nōn possum dīcere nihil mē perdere, sed quid perdam et quārē et quemadmodum dīcam; causās paupertātis meae reddam.',
        zh: '我不能说自己毫无浪费，但我说得出浪费了什么、为何浪费、怎样浪费；我能陈述自己清贫的缘由。',
        note: 'nihil mē perdere 为 AcI；quid perdam 为间接疑问（现在虚拟 1s）；dīcam 与 reddam 皆为第三变位将来陈述 1s。',
        grammarId: 'verb-indicative',
        grammarLabel: '第三变位将来时'
      },
      {
        num: '5.1',
        latin: 'Nōn putō pauperem cui quantulumcumque superest sat est; tū tamen mālō servēs tua, et bonō tempore incipiēs.',
        zh: '只要所剩哪怕微乎其微便觉知足的人，我不认为他贫穷；但对于你，我宁愿你妥善保全自己所拥有的一切，而且你应当趁着大好时机就开始。',
        note: 'sat = satis；mālō (ut) servēs 省略 ut 的间接意愿从句（servēs 现在虚拟 2s）；bonō tempore 时间夺格“在适当时机”。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '不规则动词 mālō'
      },
      {
        num: '5.2',
        latin: 'Nam ut vīsum est maiōribus nostrīs, sēra parsimōnia in fundō est; nōn enim tantum minimum in īmō sed pessimum remanet. Valē.',
        zh: '因为正如我们的先祖所见：“见底才节俭，为时已晚”；留在坛底的不但最少，而且最劣。珍重！',
        note: 'maiōribus（无 j！magnus 比较级复数名词化“先祖们”）；ut vīsum est 接与格“正如……所认为的”；īmō（īnferus 最高级“最底端”）与 pessimum（malus 最高级）呼应；Valē 为罗马书信标准结语。',
        grammarId: 'adj-comparison',
        grammarLabel: '不规则比较与最高级'
      }
    ]
  },
  {
    id: 'livy-praefatio',
    author: 'Titus Līvius',
    authorZh: '提图斯·李维',
    title: 'Ab Urbe Conditā, Praefātiō (Excerpta)',
    titleZh: '《罗马史》（《建城以来史》）自序精粹',
    date: '约公元前 27–25 年',
    genre: '古典史学散文',
    difficulty: '中级–高级',
    isPoetry: false,
    intro: '奥古斯都时代最宏伟的罗马通史《建城以来史》（全书 142 卷）开篇自序精选。李维以恢弘而饱含忧患意识的笔调，阐明“以史为鉴”的古典史学核心精神。',
    sentences: [
      {
        num: '1',
        latin: 'Factūrusne operae pretium sim sī ā prīmōrdiō urbis rēs populī Rōmānī perscrīpserim nec satis sciō nec, sī sciam, dīcere ausim.',
        zh: '如果我从建城之初写起，完整记述罗马人民的史事，这样做究竟是否值得，我既不甚确知，即便知道，也不敢贸然断言。',
        note: 'factūrus… sim 主动迂回式（将来主动分词 + 虚拟 sum）用于间接疑问；operae pretium 经典习语“值得付出的辛劳”；ausim 为半异态动词 audeō 的古雅虚拟式（= ausus sim，可能虚拟）。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '将来主动分词'
      },
      {
        num: '2',
        latin: 'Quippe quī cum veterem tum vulgātam esse rem videam, dum novī semper scrīptōrēs aut in rēbus certius aliquid allātūrōs sē aut scrībendī arte rudem vetustātem superātūrōs crēdunt.',
        zh: '因为我看得很清楚，这项事业既古老又常见，而新进的史家总自以为要么能在史实上提供更确凿的内容，要么能以文采胜过质朴的古人。',
        note: 'quippe quī videam 原因关系从句（虚拟式）；cum… tum…“既……又……”；allātūrōs (esse) / superātūrōs (esse) 两个将来主动不定式构成 AcI；scrībendī 动名词属格。',
        grammarId: 'syntax-subordinate',
        grammarLabel: '原因关系从句'
      },
      {
        num: '3',
        latin: 'Hoc illud est praecipuē in cognitiōne rērum salūbre ac frūgiferum, omnis tē exemplī documenta in illūstrī posita monumentō intuērī:',
        zh: '研习历史最有益也最丰硕之处，正在于此：你可以在一座光辉的丰碑之上，审视各类范例的明证：',
        note: 'tē… intuērī（异态动词不定式）作 hoc illud 的同位 AcI 解释；in illūstrī monumentō 暗喻史书本身即不朽丰碑。',
        grammarId: 'verb-deponent-irreg',
        grammarLabel: '异态动词不定式'
      },
      {
        num: '4',
        latin: 'inde tibi tuaeque reī pūblicae quod imitēre capiās, inde foedum inceptū, foedum exitū, quod vītēs.',
        zh: '从那里，你可以为自己和你的国家汲取值得效法之举，也可以辨识那些从开端到结局皆属丑恶、应当避戒之事。',
        note: 'imitēre = imitēris（异态动词现在虚拟 2s，古典 -re 变体）；inceptū / exitū 为罕见而极其典雅的“夺格目的动名词（Supīnum -ū）”，限定形容词 foedum（“在开端上丑恶，在结局上丑恶”）。',
        grammarId: 'verb-nonfinite',
        grammarLabel: '夺格目的动名词'
      },
      {
        num: '5',
        latin: 'Ad illa mihi prō sē quisque ācriter intendat animum, quae vīta, quī mōrēs fuerint, per quōs virōs quibusque artibus domī mīlitiaeque et partum et auctum imperium sit.',
        zh: '我希望每一位读者都各自凝神关注这些问题：昔日是怎样的生活、怎样的风俗，凭借哪些人物与哪些技艺，罗马的霸业才得以在和平与战争中开创并壮大。',
        note: 'intendat 劝勉/祈愿虚拟式 3s；mihi 伦理与格（“请为了我而……”）；domī mīlitiaeque 为最经典的“方位格成对惯用语”：“在和平（家中）与战时（军中）”；fuerint / partum et auctum sit 间接疑问完成虚拟。',
        grammarId: 'noun-cases',
        grammarLabel: '方位格 domī mīlitiaeque'
      }
    ]
  }
];

// Merge modular expanded Classical, Vulgate Bible, Medieval Poetry, Sacred Hymns & Liturgy
[
  window.EXTRA_WORKS_CLASSICAL,
  window.EXTRA_WORKS_BIBLE,
  window.EXTRA_WORKS_MEDIEVAL,
  window.EXTRA_WORKS_HYMNS,
  window.EXTRA_WORKS_LITURGY,
  window.EXTRA_WORKS_LITURGY_2
].forEach((list) => {
  if (Array.isArray(list)) window.CLASSICAL_WORKS.push(...list);
});

// Apply in-place Classical work extensions (Vergil, Cicero, Caesar, Ovid, Livy)
if (window.WORK_EXTENSIONS) {
  window.CLASSICAL_WORKS.forEach((w) => {
    const ext = window.WORK_EXTENSIONS[w.id];
    if (!ext) return;
    if (ext.title) w.title = ext.title;
    if (ext.titleZh) w.titleZh = ext.titleZh;
    if (ext.intro) w.intro = ext.intro;
    if (Array.isArray(ext.extraSentences)) w.sentences.push(...ext.extraSentences);
  });
}

// Normalize era metadata cleanly on all works so Classical vs Historical separation is explicit
window.CLASSICAL_WORKS.forEach((w) => {
  if (!w.era) {
    w.era = 'classical';
    w.eraLabel = '古典时期';
    w.periodBadge = '古典拉丁语 · 黄金/白银时代（标准长元音标注 · 严格无 j · 适用古典复原发音）';
    w.preserveOriginal = false;
    w.defaultPron = 'classical';
  }
});

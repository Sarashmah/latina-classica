/* ==========================================================================
   LATĪNA CLASSICA — Greek Etymology & Cross-Linguistic Derivatives Database
   Enriches window.LATIN_DICTIONARY entries with:
   - greek: { form, roman, gloss, type: '直接借词' | '印欧同源' | '文化译借' }
   - derivatives: { en: [...], romance: '...', latin: '...' }
   ========================================================================== */

(function (global) {
  'use strict';

  const ETYMOLOGY_DATA = {
    // ================= Direct Greek Loanwords & Cultural Calques =================
    abyssus: {
      greek: { form: 'ἄβυσσος', roman: 'ábyssos', gloss: '无底的、深渊（ἀ- 无 + βυσσός 底）', type: '直接借词' },
      derivatives: { en: ['abyss', 'abysmal'], romance: '法 abîme / 意 abisso / 西 abismo' }
    },
    academia: {
      greek: { form: 'Ἀκαδήμεια', roman: 'Akadḗmeia', gloss: '雅典郊外柏拉图学园', type: '直接借词' },
      derivatives: { en: ['academy', 'academic'], romance: '法 académie / 意 accademia' }
    },
    achilles: {
      greek: { form: 'Ἀχιλλεύς', roman: 'Achilleús', gloss: '荷马史诗《伊利亚特》主角阿喀琉斯', type: '直接借词' },
      derivatives: { en: ['Achilles heel', 'Achilles tendon'] }
    },
    aer: {
      greek: { form: 'ἀήρ', roman: 'aḗr', gloss: '低空空气、雾气', type: '直接借词' },
      derivatives: { en: ['air', 'aerial', 'aerobic', 'aerodynamics'], romance: '法 air / 意 aria / 西 aire' }
    },
    amphitrite: {
      greek: { form: 'Ἀμφιτρίτη', roman: 'Amphitrítē', gloss: '海神波塞冬之妻安菲特里忒', type: '直接借词' },
      derivatives: { en: ['Amphitrite'] }
    },
    angaria: {
      greek: { form: 'ἀγγαρεία', roman: 'angareía', gloss: '波斯帝国驿差强制征役', type: '直接借词' },
      derivatives: { en: ['angary'], romance: '意 angheria（苛虐）' }
    },
    angelus: {
      greek: { form: 'ἄγγελος', roman: 'ángelos', gloss: '信使、使者（七十士译本对译希伯来 malʾāk 天使）', type: '直接借词' },
      derivatives: { en: ['angel', 'angelic', 'archangel', 'evangelical'], romance: '法 ange / 意 angelo / 西 ángel' }
    },
    babylonius: {
      greek: { form: 'Βαβυλώνιος', roman: 'Babylṓnios', gloss: '巴比伦的', type: '直接借词' },
      derivatives: { en: ['Babylonian'] }
    },
    bracchium: {
      greek: { form: 'βραχίων', roman: 'brachíōn', gloss: '上臂、手臂', type: '直接借词' },
      derivatives: { en: ['brace', 'bracelet', 'embrace', 'brachial'], romance: '法 bras / 意 braccio / 西 brazo' }
    },
    caritas: {
      greek: { form: 'ἀγάπη', roman: 'agápē', gloss: '圣爱、无私大爱（武加大圣经对应译词）', type: '文化译借' },
      derivatives: { en: ['charity', 'charitable', 'cherish'], romance: '法 charité / 意 carità / 西 caridad', latin: 'cārus（亲爱的）' }
    },
    caro: {
      greek: { form: 'σάρξ', roman: 'sárx', gloss: '肉身（约翰福音语义对应）；与 κρέας（肉）印欧同源', type: '文化译借' },
      derivatives: { en: ['carnal', 'carnivore', 'carnival', 'incarnation'], romance: '法 chair / 意 carne / 西 carne' }
    },
    chaos: {
      greek: { form: 'Χάος', roman: 'Cháos', gloss: '原初虚空、裂隙、混沌（赫西俄德《神谱》）', type: '直接借词' },
      derivatives: { en: ['chaos', 'chaotic', 'gas（经荷兰语借鉴）'], romance: '法 chaos / 意 caos' }
    },
    chorus: {
      greek: { form: 'χορός', roman: 'chorós', gloss: '悲剧合唱队、轮舞班', type: '直接借词' },
      derivatives: { en: ['chorus', 'choir', 'choral', 'choreography'], romance: '法 chœur / 意 coro / 西 coro' }
    },
    epistula: {
      greek: { form: 'ἐπιστολή', roman: 'epistolḗ', gloss: '差遣之信、书简（ἐπί + στέλλω）', type: '直接借词' },
      derivatives: { en: ['epistle', 'epistolary'], romance: '法 épître / 意 epistola' }
    },
    ganymedes: {
      greek: { form: 'Γανυμήδης', roman: 'Ganymḗdēs', gloss: '特洛伊美少年伽倪墨得斯', type: '直接借词' },
      derivatives: { en: ['Ganymede（木卫三）'] }
    },
    historia: {
      greek: { form: 'ἱστορία', roman: 'historía', gloss: '探究、调查、历史记述（希罗多德开篇词）', type: '直接借词' },
      derivatives: { en: ['history', 'story', 'historian', 'historic'], romance: '法 histoire / 意 storia / 西 historia' }
    },
    hora: {
      greek: { form: 'ὥρα', roman: 'hṓra', gloss: '时令、季节、小时', type: '直接借词' },
      derivatives: { en: ['hour', 'horoscope', 'horology'], romance: '法 heure / 意 ora / 西 hora' }
    },
    iesus: {
      greek: { form: 'Ἰησοῦς', roman: 'Iēsoûs', gloss: '耶稣（转写希伯来语 Yēšūaʿ“耶和华拯救”）', type: '直接借词' },
      derivatives: { en: ['Jesus', 'Jesuit'], romance: '法 Jésus / 意 Gesù / 西 Jesús' }
    },
    lesbia: {
      greek: { form: 'Λεσβία', roman: 'Lesbía', gloss: '莱斯博斯岛女子（致敬女诗人萨福）', type: '直接借词' },
      derivatives: { en: ['Lesbian'] }
    },
    leuconoe: {
      greek: { form: 'Λευκονόη', roman: 'Leukonóē', gloss: '纯白心智（λευκός 明亮白净 + νόος 心智）', type: '直接借词' }
    },
    machinor: {
      greek: { form: 'μηχανή / μαχανά', roman: 'mēchanḗ (多利安方言 machaná)', gloss: '器械、机关、巧妙计谋', type: '直接借词' },
      derivatives: { en: ['machine', 'mechanic', 'machination'], romance: '法 machine / 意 macchina' }
    },
    musa: {
      greek: { form: 'Μοῦσα', roman: 'Moûsa', gloss: '司掌诗歌与艺文的缪斯女神', type: '直接借词' },
      derivatives: { en: ['muse', 'music', 'museum', 'amuse'], romance: '法 muse / 意 musa' }
    },
    oceanus: {
      greek: { form: 'Ὠκεανός', roman: 'Ōkeanós', gloss: '环绕大地的原初大洋河神', type: '直接借词' },
      derivatives: { en: ['ocean', 'oceanic', 'Oceania'], romance: '法 océan / 意 oceano' }
    },
    paraclitus: {
      greek: { form: 'Παράκλητος', roman: 'Paráklētos', gloss: '被召至身旁者、辩护者、护慰者', type: '直接借词' },
      derivatives: { en: ['Paraclete'], romance: '法 Paraclet / 意 Paraclito' }
    },
    paris: {
      greek: { form: 'Πάρις', roman: 'Páris', gloss: '特洛伊王子帕里斯', type: '直接借词' }
    },
    petra: {
      greek: { form: 'πέτρα', roman: 'pétra', gloss: '岩石、磐石、崖壁', type: '直接借词' },
      derivatives: { en: ['petrify', 'petroleum（石+油）', 'Peter', 'pier'], romance: '法 pierre / 意 pietra / 西 piedra' }
    },
    philosophia: {
      greek: { form: 'φιλοσοφία', roman: 'philosophía', gloss: '爱智之学（φίλος 爱 + σοφία 智慧）', type: '直接借词' },
      derivatives: { en: ['philosophy', 'philosopher', 'philosophical'], romance: '法 philosophie / 意 filosofia' }
    },
    phoebe: {
      greek: { form: 'Φοίβη', roman: 'Phoíbē', gloss: '明光洁净者（泰坦女神与月神诗称）', type: '直接借词' },
      derivatives: { en: ['Phoebe（土卫九）'] }
    },
    poeta: {
      greek: { form: 'ποιητής', roman: 'poiētḗs', gloss: '制作者、诗人（源于 ποιέω 创作）', type: '直接借词' },
      derivatives: { en: ['poet', 'poetry', 'poetic', 'poem'], romance: '法 poète / 意 poeta / 西 poeta' }
    },
    pontus: {
      greek: { form: 'πόντος', roman: 'póntos', gloss: '深海、海路（与拉丁 pōns 桥梁远源同根）', type: '直接借词' },
      derivatives: { en: ['Pontic', 'Hellespont'] }
    },
    pyrenaeus: {
      greek: { form: 'Πυρηναῖος', roman: 'Pyrēnaîos', gloss: '比利牛斯山脉的', type: '直接借词' },
      derivatives: { en: ['Pyrenees'] }
    },
    samos: {
      greek: { form: 'Σάμος', roman: 'Sámos', gloss: '爱琴海萨摩斯岛', type: '直接借词' }
    },
    sibylla: {
      greek: { form: 'Σίβυλλα', roman: 'Síbylla', gloss: '古地中海神谕女先知西比尔', type: '直接借词' },
      derivatives: { en: ['sibyl', 'sibylline'], romance: '法 sibylle / 意 sibilla' }
    },
    thronus: {
      greek: { form: 'θρόνος', roman: 'thrónos', gloss: '高背椅、王座、宝座', type: '直接借词' },
      derivatives: { en: ['throne', 'enthrone', 'dethrone'], romance: '法 trône / 意 trono / 西 trono' }
    },
    titan: {
      greek: { form: 'Τιτάν', roman: 'Titán', gloss: '古希腊前代巨神泰坦', type: '直接借词' },
      derivatives: { en: ['titan', 'titanic', 'titanium（钛）'] }
    },
    troia: {
      greek: { form: 'Τροία', roman: 'Troía', gloss: '小亚细亚古城特洛伊', type: '直接借词' },
      derivatives: { en: ['Troy', 'Trojan'] }
    },
    unigenitus: {
      greek: { form: 'μονογενής', roman: 'monogenḗs', gloss: '独生的、唯一的（拉丁按语素逐字译借 ūnus + genitus）', type: '文化译借' },
      derivatives: { en: ['unigeniture'], latin: 'ūnus + gignō' }
    },
    verbum: {
      greek: { form: 'Λόγος', roman: 'Lógos', gloss: '道、理性、言辞（约翰福音译借）；词源与 εἴρω（说）同根', type: '文化译借' },
      derivatives: { en: ['verb', 'verbal', 'verbatim', 'proverb', 'verbose', 'adverb'], romance: '法 verbe / 意 verbo' }
    },

    // ================= PIE Cognates with Ancient Greek + Rich Derivatives =================
    ager: {
      greek: { form: 'ἀγρός', roman: 'agrós', gloss: '田野、乡野', type: '印欧同源' },
      derivatives: { en: ['agriculture', 'agrarian', 'peregrine', 'pilgrim'], latin: 'agricola（农夫）' }
    },
    ago: {
      greek: { form: 'ἄγω', roman: 'ágō', gloss: '引领、驱策、行动', type: '印欧同源' },
      derivatives: { en: ['act', 'action', 'active', 'agent', 'agenda', 'agile', 'exact', 'navigate', 'transact'], latin: 'cōgō, agmen' }
    },
    alius: {
      greek: { form: 'ἄλλος', roman: 'állos', gloss: '另一个、别的', type: '印欧同源' },
      derivatives: { en: ['alias', 'alibi', 'alien', 'alienate'], latin: 'aliēnus, alter' }
    },
    amo: {
      derivatives: { en: ['amateur', 'amorous', 'amiable', 'amicable', 'enamored'], romance: '法 aimer / 意 amare / 西 amar', latin: 'amor, amīcus, amīcitia' }
    },
    anima: {
      greek: { form: 'ἄνεμος', roman: 'ánemos', gloss: '风、气流（原始印欧词根 *h₂enh₁-“呼吸”）', type: '印欧同源' },
      derivatives: { en: ['animate', 'animation', 'animal', 'inanimate'], romance: '法 âme / 意 anima / 西 alma', latin: 'animus, animal' }
    },
    animus: {
      greek: { form: 'ἄνεμος', roman: 'ánemos', gloss: '风、气息', type: '印欧同源' },
      derivatives: { en: ['animosity', 'magnanimous', 'unanimous', 'equanimity', 'pusillanimous'], latin: 'anima' }
    },
    ante: {
      greek: { form: 'ἀντί', roman: 'antí', gloss: '面对、相对、在前', type: '印欧同源' },
      derivatives: { en: ['ante- (prefix)', 'anterior', 'antiquity', 'antique', 'advance', 'advantage'], latin: 'antīquus' }
    },
    aqua: {
      derivatives: { en: ['aquatic', 'aquarium', 'aqueduct', 'aqueous'], romance: '法 eau / 意 acqua / 西 agua' }
    },
    arma: {
      greek: { form: 'ἁρμός', roman: 'harmós', gloss: '关节、契合（同根于 ἁρμονία 和谐）', type: '印欧同源' },
      derivatives: { en: ['arms', 'army', 'armor', 'alarm（all’arme 拿起武器！）', 'armada'], romance: '法 arme / 意 arma' }
    },
    ars: {
      greek: { form: 'ἀραρίσκω', roman: 'ararískō', gloss: '巧妙拼合、装配', type: '印欧同源' },
      derivatives: { en: ['art', 'artist', 'artificial', 'artisan', 'artifact', 'inert'], latin: 'iners（无艺/惰性）' }
    },
    audio: {
      greek: { form: 'αἰσθάνομαι', roman: 'aisthánomai', gloss: '感知、听闻（PIE *h₂ewis-）', type: '印欧同源' },
      derivatives: { en: ['audio', 'audible', 'audience', 'audit', 'auditorium', 'obey'], romance: '意 udire / 西 oír' }
    },
    augeo: {
      greek: { form: 'αὐξάνω', roman: 'auxánō', gloss: '增长、扩大', type: '印欧同源' },
      derivatives: { en: ['augment', 'auction', 'author', 'authority', 'august', 'auxiliary'], latin: 'auctor, auxilium' }
    },
    bellum: {
      derivatives: { en: ['belligerent', 'bellicose', 'rebel', 'rebellion', 'antebellum'], latin: 'rebellō' }
    },
    bonus: {
      derivatives: { en: ['bonus', 'boon', 'bonanza', 'bounty', 'benefit', 'benevolent'], romance: '法 bon / 意 buono / 西 bueno', latin: 'bene, melior, optimus' }
    },
    brevis: {
      greek: { form: 'βραχύς', roman: 'brachýs', gloss: '短的、简短的', type: '印欧同源' },
      derivatives: { en: ['brief', 'brevity', 'abbreviate', 'abridge'], romance: '法 bref / 意 breve' }
    },
    cano: {
      derivatives: { en: ['chant', 'cantata', 'canticle', 'accent', 'enchant', 'incantation', 'incentive'], romance: '法 chanter / 意 cantare', latin: 'cantō, carmen' }
    },
    capio: {
      derivatives: { en: ['capture', 'captive', 'capable', 'capacity', 'accept', 'concept', 'deceive', 'receive', 'recipe', 'participate', 'principle'], latin: 'accipiō, incipiō, praecipiō, prīncipium' }
    },
    caput: {
      derivatives: { en: ['capital', 'captain', 'chapter', 'cape', 'chief', 'chef', 'decapitate', 'recapitulate'], romance: '法 chef / 意 capo / 西 cabeza' }
    },
    carmen: {
      derivatives: { en: ['charm', 'charming'], romance: '法 charme', latin: 'canō' }
    },
    carpo: {
      greek: { form: 'καρπός', roman: 'karpós', gloss: '果实、收获', type: '印欧同源' },
      derivatives: { en: ['carp（挑剔）', 'excerpt', 'scarce'] }
    },
    causa: {
      derivatives: { en: ['cause', 'causal', 'accuse', 'excuse', 'because', 'recuse'], romance: '法 chose（事物！）/ 意 cosa / 西 cosa' }
    },
    centum: {
      greek: { form: 'ἑκατόν', roman: 'hekatón', gloss: '一百', type: '印欧同源' },
      derivatives: { en: ['cent', 'century', 'percent', 'centurion', 'centipede'], romance: '法 cent / 意 cento / 西 cien' }
    },
    civis: {
      derivatives: { en: ['civic', 'civil', 'civilian', 'civilization', 'city', 'citizen'], romance: '法 cité / 意 città / 西 ciudad', latin: 'cīvitās' }
    },
    cognosco: {
      greek: { form: 'γιγνώσκω', roman: 'gignṓskō', gloss: '认识、知晓', type: '印欧同源' },
      derivatives: { en: ['cognition', 'cognitive', 'recognize', 'incognito', 'noble', 'ignore'], latin: 'nōbilis, ignōrō, cognitiō' }
    },
    colo: {
      greek: { form: 'πέλομαι', roman: 'pélomai', gloss: '周行、居留', type: '印欧同源' },
      derivatives: { en: ['colony', 'culture', 'cult', 'cultivate', 'agriculture'], latin: 'colōnus, cultus, incolō' }
    },
    cor: {
      greek: { form: 'καρδία', roman: 'kardía', gloss: '心脏、内心', type: '印欧同源' },
      derivatives: { en: ['core', 'cordial', 'courage', 'accord', 'concord', 'discord', 'record'], romance: '法 cœur / 意 cuore / 西 corazón', latin: 'discors, misericordia' }
    },
    corpus: {
      derivatives: { en: ['corpse', 'corps', 'corporal', 'corporate', 'corporation', 'incorporate', 'corpus'], romance: '法 corps / 意 corpo / 西 cuerpo' }
    },
    credo: {
      derivatives: { en: ['credit', 'credible', 'creed', 'credential', 'credulous', 'grant'], romance: '法 croire / 意 credere / 西 creer', latin: 'crēdulus' }
    },
    creo: {
      derivatives: { en: ['create', 'creation', 'creative', 'creature', 'recreate', 'procreate'], romance: '法 créer / 意 creare', latin: 'creātor, creātūra' }
    },
    cresco: {
      derivatives: { en: ['crescent', 'create', 'increase', 'decrease', 'concrete', 'accrue'], romance: '法 croître / 意 crescere', latin: 'dēcrēscō' }
    },
    cura: {
      derivatives: { en: ['cure', 'curate', 'curious', 'accurate', 'secure', 'sure', 'procure'], romance: '法 cure / 意 cura', latin: 'cūrō' }
    },
    debeo: {
      derivatives: { en: ['debt', 'debit', 'duty', 'due', 'endeavor'], romance: '法 devoir / 意 dovere / 西 deber' }
    },
    decem: {
      greek: { form: 'δέκα', roman: 'déka', gloss: '十', type: '印欧同源' },
      derivatives: { en: ['decimal', 'decimate', 'December（古罗马历十月）', 'dean'], romance: '法 dix / 意 dieci / 西 diez' }
    },
    deus: {
      greek: { form: 'Ζεύς', roman: 'Zeús', gloss: '天父宙斯（同源于 PIE *dyḗws“光明苍穹”）', type: '印欧同源' },
      derivatives: { en: ['deity', 'deify', 'divine', 'adieu（托付给神）'], romance: '法 Dieu / 意 Dio / 西 Dios', latin: 'dea, dīvīnus, Iuppiter' }
    },
    dico: {
      greek: { form: 'δείκνυμι', roman: 'deíknymi', gloss: '指明、展示', type: '印欧同源' },
      derivatives: { en: ['dictate', 'diction', 'dictionary', 'predict', 'verdict', 'contradict', 'benediction', 'indicate', 'index'], romance: '法 dire / 意 dire / 西 decir' }
    },
    dies: {
      greek: { form: 'Ζεύς / δῖος', roman: 'dîos', gloss: '光明之天（PIE *dyḗws）', type: '印欧同源' },
      derivatives: { en: ['diary', 'dial', 'diurnal', 'journal', 'journey', 'meridian', 'dismal（diēs malī）'], romance: '法 jour / 意 giorno / 西 día', latin: 'cotīdiē, hodiernus' }
    },
    do: {
      greek: { form: 'δίδωμι', roman: 'dídōmi', gloss: '给、赐予', type: '印欧同源' },
      derivatives: { en: ['data', 'date', 'donate', 'donor', 'add', 'edit', 'tradition', 'render', 'pardon', 'die（骰子）'], romance: '法 donner / 意 dare / 西 dar', latin: 'dōnum, dōnō, reddō, trādō' }
    },
    doceo: {
      greek: { form: 'δοκέω', roman: 'dokéō', gloss: '认为、显现（PIE *dek-）', type: '印欧同源' },
      derivatives: { en: ['doctor', 'doctrine', 'document', 'docile', 'indoctrinate'], latin: 'documentum' }
    },
    dominus: {
      derivatives: { en: ['dominate', 'domain', 'dominion', 'dominant', 'danger', 'dungeon', 'madam（mea domina）'], romance: '意 donna / 西 dueño', latin: 'domus' }
    },
    domus: {
      greek: { form: 'δόμος', roman: 'dómos', gloss: '房屋、家宅', type: '印欧同源' },
      derivatives: { en: ['domestic', 'domicile', 'dome', 'major-domo'], romance: '意 duomo（主教堂）', latin: 'dominus' }
    },
    dormio: {
      greek: { form: 'δαρθάνω', roman: 'darthánō', gloss: '入睡', type: '印欧同源' },
      derivatives: { en: ['dormitory', 'dormant'], romance: '法 dormir / 意 dormire / 西 dormir' }
    },
    duco: {
      derivatives: { en: ['duke', 'duct', 'conduct', 'deduce', 'educate', 'induce', 'introduce', 'produce', 'reduce', 'seduce', 'aqueduct'], latin: 'dux, dēdūcō, indūcō, subdūcō' }
    },
    duo: {
      greek: { form: 'δύο', roman: 'dýo', gloss: '二', type: '印欧同源' },
      derivatives: { en: ['dual', 'duet', 'duo', 'double', 'doubt', 'duplex'], romance: '法 deux / 意 due / 西 dos' }
    },
    ego: {
      greek: { form: 'ἐγώ', roman: 'egṓ', gloss: '我', type: '印欧同源' },
      derivatives: { en: ['ego', 'egoism', 'egocentric', 'alter ego'], romance: '法 je / 意 io / 西 yo' }
    },
    eo: {
      greek: { form: 'εἶμι', roman: 'eîmi', gloss: '走、去', type: '印欧同源' },
      derivatives: { en: ['exit', 'transit', 'circuit', 'initial', 'ambition', 'perish', 'obituary', 'sudden'], latin: 'adeō, exeō, redeō, trānseō, initium, exitus' }
    },
    et: {
      greek: { form: 'ἔτι', roman: 'éti', gloss: '还、又、更', type: '印欧同源' },
      derivatives: { en: ['etc. (et cētera)', 'ampersand (&)'], romance: '法 et / 意 e / 西 y' }
    },
    e: {
      greek: { form: 'ἐκ / ἐξ', roman: 'ek / ex', gloss: '从……出来', type: '印欧同源' },
      derivatives: { en: ['ex- (prefix)', 'exit', 'extract', 'extreme', 'strange'] }
    },
    facio: {
      greek: { form: 'τίθημι', roman: 'títhēmi', gloss: '放置、制作（PIE *dʰeh₁-）', type: '印欧同源' },
      derivatives: { en: ['fact', 'factor', 'factory', 'faculty', 'affect', 'effect', 'defect', 'perfect', 'fiction', 'office', 'profit', 'sacrifice', 'surface'], romance: '法 faire / 意 fare / 西 hacer', latin: 'facilis, perfacilis, fīō' }
    },
    fama: {
      greek: { form: 'φήμη', roman: 'phḗmē', gloss: '传言、名声、话语', type: '印欧同源' },
      derivatives: { en: ['fame', 'famous', 'infamous', 'defame'], romance: '意/西 fama', latin: 'fātum' }
    },
    fatum: {
      greek: { form: 'φημί', roman: 'phēmí', gloss: '说出、宣称', type: '印欧同源' },
      derivatives: { en: ['fate', 'fatal', 'fairy', 'fey'], romance: '法 fée / 意 fato / 西 hado', latin: 'fāma, nefās' }
    },
    fero: {
      greek: { form: 'φέρω', roman: 'phérō', gloss: '承载、携带', type: '印欧同源' },
      derivatives: { en: ['fertile', 'confer', 'defer', 'differ', 'infer', 'offer', 'prefer', 'refer', 'suffer', 'transfer', 'translate（来自分词 lātus！）', 'relate', 'legislate'], latin: 'afferō, auferō, cōnferō, differō, īnferō, prōferō' }
    },
    fides: {
      greek: { form: 'πείθω', roman: 'peíthō', gloss: '说服、信赖（PIE *bʰeydʰ-）', type: '印欧同源' },
      derivatives: { en: ['fidelity', 'faith', 'confide', 'confident', 'defy', 'perfidy', 'bona fide', 'fiancé'], romance: '法 foi / 意 fede / 西 fe' }
    },
    finis: {
      derivatives: { en: ['final', 'finish', 'finite', 'infinite', 'define', 'confine', 'refine', 'finance'], romance: '法 fin / 意 fine / 西 fin', latin: 'fīniō' }
    },
    flos: {
      derivatives: { en: ['flower', 'flora', 'floral', 'flourish', 'florid', 'flour（面粉，原义谷物精华）'], romance: '法 fleur / 意 fiore / 西 flor' }
    },
    flumen: {
      derivatives: { en: ['fluid', 'fluent', 'fluctuate', 'influence', 'affluent', 'superfluous'], latin: 'fluvius, effluō' }
    },
    folium: {
      greek: { form: 'φύλλον', roman: 'phýllon', gloss: '叶片', type: '印欧同源' },
      derivatives: { en: ['foliage', 'folio', 'portfolio', 'foil', 'exfoliate'], romance: '法 feuille / 意 foglia / 西 hoja' }
    },
    fons: {
      derivatives: { en: ['font', 'fountain'], romance: '法 fontaine / 意 fonte / 西 fuente' }
    },
    forma: {
      derivatives: { en: ['form', 'formal', 'format', 'formula', 'inform', 'perform', 'reform', 'transform', 'uniform'], romance: '法 forme / 意/西 forma' }
    },
    fortis: {
      derivatives: { en: ['fort', 'fortress', 'fortify', 'fortitude', 'force', 'effort', 'comfort', 'forte'], romance: '法 fort / 意 forte / 西 fuerte' }
    },
    fortuna: {
      derivatives: { en: ['fortune', 'fortunate', 'misfortune'], romance: '法 fortune / 意/西 fortuna' }
    },
    frater: {
      greek: { form: 'φράτηρ', roman: 'phrā́tēr', gloss: '氏族成员、宗族兄弟', type: '印欧同源' },
      derivatives: { en: ['fraternal', 'fraternity', 'friar', 'fratricide'], romance: '法 frère / 意 fratello', latin: 'frāternus' }
    },
    fugio: {
      greek: { form: 'φεύγω', roman: 'pheúgō', gloss: '逃跑、逃避', type: '印欧同源' },
      derivatives: { en: ['fugitive', 'fugue（赋格曲）', 'refuge', 'refugee', 'centrifugal', 'subterfuge'], romance: '法 fuir / 意 fuggire / 西 huir', latin: 'fugāx, profugus' }
    },
    gens: {
      greek: { form: 'γένος', roman: 'génos', gloss: '氏族、出身', type: '印欧同源' },
      derivatives: { en: ['gentle', 'gentleman', 'genteel', 'gentile', 'gentry', 'jaunty'], romance: '法 gens / 意/西 gente', latin: 'genus, nāscor' }
    },
    genus: {
      greek: { form: 'γένος', roman: 'génos', gloss: '种属、血统、世代', type: '印欧同源' },
      derivatives: { en: ['genus', 'genre', 'gender', 'general', 'generous', 'generate', 'genuine', 'genius', 'engine'], latin: 'gēns, prōgeniēs, ingenuus' }
    },
    gero: {
      derivatives: { en: ['gesture', 'digest', 'ingest', 'suggest', 'register', 'belligerent', 'vicegerent'], latin: 'congerō' }
    },
    gloria: {
      derivatives: { en: ['glory', 'glorious', 'glorify', 'vainglory'], romance: '法 gloire / 意/西 gloria' }
    },
    gratia: {
      derivatives: { en: ['grace', 'gracious', 'grateful', 'gratitude', 'gratis', 'congratulate', 'ingratiate', 'agree'], romance: '法 grâce / 意 grazia / 西 gracia', latin: 'grātus' }
    },
    gravis: {
      greek: { form: 'βαρύς', roman: 'barýs', gloss: '沉重的', type: '印欧同源' },
      derivatives: { en: ['grave', 'gravity', 'aggravate', 'grief', 'grieve', 'grievous'], romance: '法/意/西 grave' }
    },
    habeo: {
      derivatives: { en: ['habit', 'habitat', 'inhabit', 'exhibit', 'inhibit', 'prohibit', 'able（habilis）', 'rehabilitate'], romance: '法 avoir / 意 avere / 西 haber', latin: 'dēbeō, habitō, prohibeō, praebeō' }
    },
    homo: {
      derivatives: { en: ['human', 'humane', 'humanity', 'homicide', 'homage', 'nemo'], romance: '法 homme / 意 uomo / 西 hombre', latin: 'hūmānitās, nēmō, humus' }
    },
    humus: {
      greek: { form: 'χαμαί', roman: 'chamaí', gloss: '在地上（同根于 χθών 大地）', type: '印欧同源' },
      derivatives: { en: ['humble', 'humility', 'humiliate', 'humus', 'exhume', 'inhume'], latin: 'homō（尘土所造之人）' }
    },
    iacio: {
      derivatives: { en: ['jet', 'abject', 'adjacent', 'adjective', 'conjecture', 'deject', 'eject', 'inject', 'object', 'project', 'reject', 'subject', 'trajectory'], latin: 'iactō, iactūra, iniciō' }
    },
    ignis: {
      derivatives: { en: ['ignite', 'ignition', 'igneous'] }
    },
    imperium: {
      derivatives: { en: ['empire', 'imperial', 'imperious', 'emperor（imperātor）', 'imperative'], romance: '法 empire / 意/西 imperio', latin: 'imperō, imperātor' }
    },
    in: {
      greek: { form: 'ἐν', roman: 'en', gloss: '在……里面', type: '印欧同源' },
      derivatives: { en: ['in- / im- / il- (prefix)', 'interior', 'internal', 'intimate'] }
    },
    iuppiter: {
      greek: { form: 'Ζεὺς πατήρ', roman: 'Zeùs patḗr', gloss: '天父宙斯（同为原始印欧主神 *Dyḗws ph₂tḗr）', type: '印欧同源' },
      derivatives: { en: ['Jupiter（木星）', 'jovial（源自词干 Iov-，意“木星般快活的”）'], romance: '法 jeudi / 意 giovedì / 西 jueves（周四，朱庇特之日）' }
    },
    iungo: {
      greek: { form: 'ζεύγνυμι', roman: 'zeúgnymi', gloss: '套轭、连接', type: '印欧同源' },
      derivatives: { en: ['join', 'joint', 'junction', 'conjunction', 'adjunct', 'junta', 'conjugal', 'subjugate'], romance: '法 joindre / 意 giungere' }
    },
    ius: {
      derivatives: { en: ['just', 'justice', 'jury', 'judge', 'judicial', 'jurisdiction', 'injure', 'injury', 'perjury', 'conjure', 'adjust'], latin: 'iūstus, iūstitia, iūdex, iūdicium, iniūria, coniūrātiō' }
    },
    iuvenis: {
      derivatives: { en: ['juvenile', 'junior', 'rejuvenate'], romance: '法 jeune / 意 giovane / 西 joven', latin: 'iuventūs' }
    },
    labor: {
      derivatives: { en: ['labor', 'laboratory', 'elaborate', 'collaborate', 'belabor'], romance: '法 labeur / 意 lavoro' }
    },
    lego: {
      greek: { form: 'λέγω', roman: 'légō', gloss: '收集、挑选、述说（Λόγος 之动词根）', type: '印欧同源' },
      derivatives: { en: ['lecture', 'legend', 'legible', 'collect', 'elect', 'select', 'neglect', 'intellect', 'intelligent', 'diligent', 'elegant', 'legion'], romance: '法 lire / 意 leggere / 西 leer', latin: 'colligō, intellegō, dīligēns, legiō' }
    },
    lex: {
      derivatives: { en: ['legal', 'legitimate', 'legislate', 'loyal', 'privilege'], romance: '法 loi / 意 legge / 西 ley' }
    },
    liber: {
      derivatives: { en: ['library', 'libretto', 'libel'], romance: '法 livre / 意/西 libro' }
    },
    liber_adj: {
      greek: { form: 'ἐλεύθερος', roman: 'eleútheros', gloss: '自由的', type: '印欧同源' },
      derivatives: { en: ['liberty', 'liberal', 'liberate', 'deliver'], romance: '法 libre / 意 libero / 西 libre', latin: 'lībertās' }
    },
    lingua: {
      derivatives: { en: ['language', 'linguist', 'linguistics', 'bilingual', 'lingo'], romance: '法 langue / 意 lingua / 西 lengua' }
    },
    locus: {
      derivatives: { en: ['local', 'locate', 'location', 'locomotive', 'allocate', 'collocate', 'dislocate', 'lieu', 'couch'], romance: '法 lieu / 意 luogo / 西 lugar', latin: 'collocō' }
    },
    longus: {
      derivatives: { en: ['long', 'longitude', 'prolong', 'elongate', 'longevity', 'oblong'], romance: '法 long / 意 lungo / 西 largo', latin: 'longitūdō' }
    },
    loquor: {
      derivatives: { en: ['eloquent', 'colloquial', 'loquacious', 'soliloquy', 'obloquy', 'ventriloquist'], latin: 'alloquor' }
    },
    ludo: {
      derivatives: { en: ['ludicrous', 'allude', 'collude', 'delude', 'elude', 'illusion', 'prelude', 'interlude'], latin: 'lūdus, ēlūdō' }
    },
    lumen: {
      derivatives: { en: ['luminous', 'illuminate', 'luminary', 'luminescence', 'lumen'], latin: 'lūx, lūceō, illūstris' }
    },
    luna: {
      derivatives: { en: ['lunar', 'lunatic', 'lunation'], romance: '法 lune / 意/西 luna（及法 lundi 周一）' }
    },
    lux: {
      greek: { form: 'λευκός', roman: 'leukós', gloss: '明亮的、白色的', type: '印欧同源' },
      derivatives: { en: ['lucid', 'translucent', 'elucidate', 'Lucifer（晨星/携光者）'], romance: '法 lumière / 意 luce / 西 luz', latin: 'lūmen, lūceō, lūna' }
    },
    magnus: {
      greek: { form: 'μέγας', roman: 'mégas', gloss: '大的、伟大的', type: '印欧同源' },
      derivatives: { en: ['magnify', 'magnitude', 'magnificent', 'magnate', 'major', 'majority', 'majesty', 'master', 'mayor', 'maximum'], latin: 'maior, maximus, maiestās' }
    },
    maneo: {
      greek: { form: 'μένω', roman: 'ménō', gloss: '停留、存留', type: '印欧同源' },
      derivatives: { en: ['remain', 'permanent', 'mansion', 'manor', 'immanent'], latin: 'permaneō, remaneō' }
    },
    manus: {
      derivatives: { en: ['manual', 'manuscript', 'manufacture', 'manipulate', 'manage', 'manner', 'maintain', 'emancipate', 'command'], romance: '法 main / 意/西 mano' }
    },
    mare: {
      derivatives: { en: ['marine', 'mariner', 'maritime', 'submarine', 'mermaid', 'rosemary（海之露）'], romance: '法 mer / 意 mare / 西 mar' }
    },
    mater: {
      greek: { form: 'μήτηρ / μάτηρ', roman: 'mḗtēr', gloss: '母亲', type: '印欧同源' },
      derivatives: { en: ['maternal', 'maternity', 'matriarch', 'matrix', 'matter', 'material', 'alma mater（母校）'], romance: '法 mère / 意/西 madre', latin: 'māteria' }
    },
    medius: {
      greek: { form: 'μέσος', roman: 'mésos', gloss: '中间的', type: '印欧同源' },
      derivatives: { en: ['medium', 'media', 'median', 'mediate', 'medieval（中世纪）', 'Mediterranean（地中海）', 'immediate', 'intermediate', 'mean'], romance: '法 moyen / 意 mezzo / 西 medio' }
    },
    memoria: {
      derivatives: { en: ['memory', 'memorial', 'memoir', 'memorize', 'commemorate', 'remember'], romance: '法 mémoire / 意/西 memoria', latin: 'memor, memorō' }
    },
    mens: {
      greek: { form: 'μένος', roman: 'ménos', gloss: '心智、志气、精神', type: '印欧同源' },
      derivatives: { en: ['mental', 'mention', 'mentor', 'demented', 'comment', 'vehement'], romance: '意/西 mente（及罗曼语副词后缀 -ment/-mente）' }
    },
    miles: {
      derivatives: { en: ['military', 'militia', 'militant', 'militate'], latin: 'mīlitia' }
    },
    mille: {
      derivatives: { en: ['mile（原为千步 mīlle passūs）', 'millennium', 'million', 'millimeter'], romance: '法 mille / 意 mille / 西 mil' }
    },
    mitto: {
      derivatives: { en: ['mission', 'missile', 'admit', 'commit', 'dismiss', 'emit', 'intermission', 'omit', 'permit', 'premise', 'promise', 'remit', 'submit', 'transmit', 'mass（弥撒，源自 Īte, missa est）'] }
    },
    moneo: {
      greek: { form: 'μιμνήσκω', roman: 'mimnḗskō', gloss: '提醒、使忆起（PIE *men-）', type: '印欧同源' },
      derivatives: { en: ['monitor', 'monument', 'admonish', 'monster', 'demonstrate', 'summon', 'money（来自朱诺·莫内塔神庙铸币厂！）'], latin: 'monumentum' }
    },
    mons: {
      derivatives: { en: ['mount', 'mountain', 'amount', 'paramount', 'promontory', 'surmount'], romance: '法 mont / 意/西 monte' }
    },
    morior: {
      greek: { form: 'βροτός', roman: 'brotós', gloss: '必死的凡人（PIE *mr̥tós）', type: '印欧同源' },
      derivatives: { en: ['mortal', 'immortal', 'mortgage', 'mortuary', 'moribund', 'murder', 'remorse'], romance: '法 mourir / 意 morire / 西 morir', latin: 'mors, mortālis' }
    },
    mors: {
      derivatives: { en: ['mortal', 'mortality', 'immortal', 'mortify', 'postmortem', 'rigor mortis'], romance: '法 mort / 意 morte / 西 muerte', latin: 'morior, mortālis' }
    },
    mos: {
      derivatives: { en: ['moral', 'morality', 'morale', 'mores', 'demoralize'], romance: '法 mœurs' }
    },
    moveo: {
      derivatives: { en: ['move', 'motion', 'motive', 'motor', 'mobile', 'moment', 'emotion', 'promote', 'remote', 'remove', 'commotion'], romance: '法 mouvoir / 意 muovere / 西 mover' }
    },
    multus: {
      derivatives: { en: ['multi- (prefix)', 'multiple', 'multiply', 'multitude', 'multimedia'], romance: '意 molto / 西 mucho' }
    },
    mundus: {
      greek: { form: 'κόσμος', roman: 'kósmos', gloss: '秩序、装饰、宇宙（语义完全对应！）', type: '文化译借' },
      derivatives: { en: ['mundane', 'extramundane'], romance: '法 monde / 意/西 mundo' }
    },
    muto: {
      derivatives: { en: ['mutate', 'mutation', 'mutual', 'commute', 'immutable', 'permute', 'transmute', 'molt'], romance: '意 mutare / 西 mudar' }
    },
    nascor: {
      greek: { form: 'γίγνομαι', roman: 'gígnomai', gloss: '诞生、成为（PIE *ǵenh₁-）', type: '印欧同源' },
      derivatives: { en: ['nascent', 'natal', 'nation', 'native', 'nature', 'natural', 'innate', 'naive', 'renaissance（文艺复兴）', 'cognate'], romance: '法 naître / 意 nascere / 西 nacer', latin: 'nātūra' }
    },
    natura: {
      greek: { form: 'φύσις', roman: 'phýsis', gloss: '生长、自然本性（语义对译）', type: '文化译借' },
      derivatives: { en: ['nature', 'natural', 'supernatural', 'denature'], romance: '法 nature / 意 natura', latin: 'nāscor' }
    },
    nomen: {
      greek: { form: 'ὄνομα', roman: 'ónoma', gloss: '名字、名称', type: '印欧同源' },
      derivatives: { en: ['noun', 'nominal', 'nominate', 'nomenclature', 'pronoun', 'renown', 'denominate', 'ignominy'], romance: '法 nom / 意 nome / 西 nombre' }
    },
    novem: {
      greek: { form: 'ἐννέα', roman: 'ennéa', gloss: '九', type: '印欧同源' },
      derivatives: { en: ['November（古罗马历九月）', 'noon（nōna hōra 第九时）', 'novena'], romance: '法 neuf / 意 nove / 西 nueve' }
    },
    novus: {
      greek: { form: 'νέος', roman: 'néos', gloss: '新的、年轻的', type: '印欧同源' },
      derivatives: { en: ['novel', 'novelty', 'novice', 'innovate', 'renovate', 'nova（新星）'], romance: '法 nouveau / 意 nuovo / 西 nuevo' }
    },
    nox: {
      greek: { form: 'νύξ', roman: 'nýx', gloss: '黑夜、夜神纽克斯', type: '印欧同源' },
      derivatives: { en: ['nocturnal', 'nocturne', 'equinox（昼夜平分点）'], romance: '法 nuit / 意 notte / 西 noche', latin: 'nocturnus' }
    },
    octo: {
      greek: { form: 'ὀκτώ', roman: 'oktṓ', gloss: '八', type: '印欧同源' },
      derivatives: { en: ['October（古罗马历八月）', 'octave', 'octet', 'octopus（经希腊）'], romance: '法 huit / 意 otto / 西 ocho' }
    },
    oculus: {
      greek: { form: 'ὄσσε / ὀφθαλμός', roman: 'ósse', gloss: '双眼（PIE *h₃ekʷ-）', type: '印欧同源' },
      derivatives: { en: ['ocular', 'binocular', 'monocle', 'inoculate', 'ogle'], romance: '法 œil / 意 occhio / 西 ojo' }
    },
    omnis: {
      derivatives: { en: ['omni- (prefix)', 'omnipotent', 'omniscient', 'omnivore', 'omnibus（公共汽车 bus 即其复数与格尾音！）'] }
    },
    orior: {
      greek: { form: 'ὄρνυμι', roman: 'órnymi', gloss: '兴起、升起', type: '印欧同源' },
      derivatives: { en: ['orient', 'orientation', 'origin', 'original', 'abort'], latin: 'orīgō' }
    },
    pars: {
      derivatives: { en: ['part', 'partial', 'particle', 'particular', 'party', 'partner', 'apart', 'depart', 'department', 'parse', 'participate'], romance: '法 part / 意/西 parte', latin: 'particeps' }
    },
    pater: {
      greek: { form: 'πατήρ', roman: 'patḗr', gloss: '父亲', type: '印欧同源' },
      derivatives: { en: ['paternal', 'paternity', 'patriot', 'patron', 'pattern', 'patrician', 'patrimony', 'expatriate', 'padre'], romance: '法 père / 意/西 padre', latin: 'patria' }
    },
    patior: {
      derivatives: { en: ['patient', 'patience', 'passive', 'passion', 'compassion', 'compatible'], latin: 'patientia' }
    },
    pax: {
      derivatives: { en: ['peace', 'pacific', 'pacify', 'pact', 'appease', 'pay（原义抚平债务！）'], romance: '法 paix / 意 pace / 西 paz' }
    },
    pendeo: {
      derivatives: { en: ['pending', 'pendulum', 'pendant', 'append', 'depend', 'impending', 'suspend', 'pension', 'expensive'], romance: '法 pendre / 意 pendere' }
    },
    per: {
      greek: { form: 'περί', roman: 'perí', gloss: '周围、穿过、极度', type: '印欧同源' },
      derivatives: { en: ['per', 'percent', 'perfect', 'permanent', 'permit', 'persuade'] }
    },
    peto: {
      greek: { form: 'πέτομαι', roman: 'pétomai', gloss: '飞奔、疾赴', type: '印欧同源' },
      derivatives: { en: ['petition', 'appetite', 'compete', 'competent', 'impetus', 'perpetual', 'repeat'], latin: 'perpetuus, impetrō' }
    },
    plenus: {
      greek: { form: 'πλήρης', roman: 'plḗrēs', gloss: '满的、充盈的', type: '印欧同源' },
      derivatives: { en: ['plenty', 'plenary', 'plenitude', 'complete', 'deplete', 'implement', 'replenish', 'supplement', 'supply'], romance: '法 plein / 意 pieno / 西 lleno', latin: 'impleō' }
    },
    pono: {
      derivatives: { en: ['position', 'post', 'posture', 'compose', 'deposit', 'dispose', 'expose', 'impose', 'oppose', 'propose', 'suppose', 'positive', 'compound'], romance: '法 pondre / 意 porre / 西 poner', latin: 'oppōnō, repōnō, prōpositum' }
    },
    populus: {
      derivatives: { en: ['people', 'popular', 'population', 'public', 'republic', 'publish'], romance: '法 peuple / 意 popolo / 西 pueblo', latin: 'pūblicus' }
    },
    possum: {
      derivatives: { en: ['possible', 'potent', 'potential', 'power', 'impotent', 'omnipotent', 'posse'], romance: '法 pouvoir / 意 potere / 西 poder', latin: 'potestās' }
    },
    pro: {
      greek: { form: 'πρό', roman: 'pró', gloss: '在……前面、为了', type: '印欧同源' },
      derivatives: { en: ['pro- (prefix)', 'proceed', 'produce', 'progress', 'promote', 'protect'] }
    },
    quaero: {
      derivatives: { en: ['query', 'quest', 'question', 'acquire', 'conquer', 'exquisite', 'inquire', 'require', 'request'], romance: '法 quérir / 西 querer', latin: 'requīrō' }
    },
    quattuor: {
      greek: { form: 'τέτταρες', roman: 'téttares', gloss: '四（PIE *kʷetwóres）', type: '印欧同源' },
      derivatives: { en: ['quarter', 'quartet', 'quadrangle', 'quadruple', 'square', 'squad'], romance: '法 quatre / 意 quattro / 西 cuatro' }
    },
    quinque: {
      greek: { form: 'πέντε', roman: 'pénte', gloss: '五（PIE *pénkʷe）', type: '印欧同源' },
      derivatives: { en: ['quintet', 'quintessence', 'quintuple'], romance: '法 cinq / 意 cinque / 西 cinco' }
    },
    rapio: {
      derivatives: { en: ['rapid', 'rapture', 'raptor', 'ravish', 'ravage', 'surreptitious'], latin: 'ēripiō, subripiō' }
    },
    ratio: {
      derivatives: { en: ['ratio', 'ration', 'rational', 'reason', 'rate', 'irrational'], romance: '法 raison / 意 ragione / 西 razón' }
    },
    rego: {
      greek: { form: 'ὀρέγω', roman: 'orégō', gloss: '伸直、引导', type: '印欧同源' },
      derivatives: { en: ['regal', 'regime', 'regiment', 'region', 'regular', 'reign', 'royal', 'direct', 'correct', 'erect', 'rectify', 'rectangle', 'rule'], latin: 'rēx, rēgīna, rēgnum, regiō, porrigō' }
    },
    res: {
      derivatives: { en: ['real', 'reality', 'realize', 'republic（rēs pūblica）', 'rebus'], romance: '法 rien（原义“事物”，演变作“无物”）' }
    },
    rex: {
      derivatives: { en: ['regal', 'regicide', 'royal', 'viceroy', 'realm'], romance: '法 roi / 意 re / 西 rey', latin: 'regō, rēgīna, rēgnum' }
    },
    rota: {
      derivatives: { en: ['rotate', 'rotation', 'rotor', 'rotary', 'rotund', 'round', 'roll', 'role', 'control'], romance: '法 roue / 意 ruota / 西 rueda' }
    },
    salus: {
      derivatives: { en: ['salute', 'salutation', 'salutary', 'salvation', 'save', 'safe', 'salvage'], romance: '法 salut / 意 salute / 西 salud', latin: 'salvō' }
    },
    sanctus: {
      derivatives: { en: ['saint', 'sanctuary', 'sanctify', 'sanction', 'sacrosanct'], romance: '法 saint / 意/西 santo' }
    },
    sapio: {
      derivatives: { en: ['sapient', 'Homo sapiens（智人）', 'sage', 'savant', 'savvy', 'savor', 'insipid'], romance: '法 savoir / 意 sapere / 西 saber', latin: 'sapiēns, sapientia' }
    },
    scio: {
      derivatives: { en: ['science', 'scientific', 'conscience', 'conscious', 'omniscient', 'prescient', 'nice（原义 nescius 无知！）'], latin: 'scientia, nesciō' }
    },
    scribo: {
      derivatives: { en: ['scribe', 'script', 'scripture', 'ascribe', 'describe', 'inscribe', 'manuscript', 'postscript (P.S.)', 'prescribe', 'subscribe', 'transcribe'], romance: '法 écrire / 意 scrivere / 西 escribir', latin: 'scrīptor, perscrībō' }
    },
    sedes: {
      greek: { form: 'ἕζομαι / ἕδρα', roman: 'hédra', gloss: '坐、座位', type: '印欧同源' },
      derivatives: { en: ['sedentary', 'sediment', 'session', 'preside', 'president', 'reside', 'subside', 'assess', 'possess', 'siege'] }
    },
    semen: {
      derivatives: { en: ['semen', 'seminal', 'seminar（原义苗圃！）', 'seminary', 'disseminate'], romance: '法 semer / 意 seme / 西 semilla' }
    },
    senex: {
      greek: { form: 'ἕνος', roman: 'hénos', gloss: '旧的、去年的', type: '印欧同源' },
      derivatives: { en: ['senate', 'senator', 'senior', 'senile', 'sir', 'sire', 'monsieur'], romance: '意 signore / 西 señor', latin: 'senātus, senectūs' }
    },
    sentio: {
      derivatives: { en: ['sense', 'sensation', 'sensible', 'sensitive', 'sentence', 'sentiment', 'assent', 'consent', 'dissent', 'resent', 'scent'], romance: '法 sentir / 意 sentire / 西 sentir', latin: 'sēnsus' }
    },
    septem: {
      greek: { form: 'ἑπτά', roman: 'heptá', gloss: '七', type: '印欧同源' },
      derivatives: { en: ['September（古罗马历七月）', 'septet', 'week（意 settimana）'], romance: '法 sept / 意 sette / 西 siete' }
    },
    sequor: {
      greek: { form: 'ἕπομαι', roman: 'hépomai', gloss: '跟随', type: '印欧同源' },
      derivatives: { en: ['sequence', 'sequel', 'consequence', 'subsequent', 'second', 'sect', 'execute', 'persecute', 'prosecute', 'pursue', 'sue', 'suite'], romance: '法 suivre / 意 seguire / 西 seguir', latin: 'secundus, subsequor' }
    },
    servo: {
      derivatives: { en: ['conserve', 'observe', 'preserve', 'reserve', 'reservoir'] }
    },
    sex: {
      greek: { form: 'ἕξ', roman: 'héx', gloss: '六', type: '印欧同源' },
      derivatives: { en: ['sextet', 'semester（六个月）', 'siesta（第六小时午休）'], romance: '法 six / 意 sei / 西 seis' }
    },
    similis: {
      greek: { form: 'ὁμαλός / ὁμός', roman: 'homós', gloss: '相同的、平稳的', type: '印欧同源' },
      derivatives: { en: ['similar', 'simile', 'simulate', 'simultaneous', 'assimilate', 'assemble', 'resemble', 'seem'], romance: '法 sembler / 意 simile' }
    },
    sol: {
      greek: { form: 'ἥλιος', roman: 'hḗlios', gloss: '太阳', type: '印欧同源' },
      derivatives: { en: ['solar', 'solstice（至日）', 'parasol（遮阳伞）'], romance: '法 soleil / 意 sole / 西 sol' }
    },
    solvo: {
      derivatives: { en: ['solve', 'solution', 'solvent', 'absolve', 'absolute', 'dissolve', 'resolve', 'resolute'], latin: 'dissolvō' }
    },
    specto: {
      greek: { form: 'σκέπτομαι', roman: 'sképtomai', gloss: '观察、审视', type: '印欧同源' },
      derivatives: { en: ['spectacle', 'spectator', 'aspect', 'expect', 'inspect', 'perspective', 'prospect', 'respect', 'suspect', 'species', 'specimen', 'scope'] }
    },
    adspiro: {
      derivatives: { en: ['aspire', 'conspire', 'expire', 'inspire', 'perspire', 'respire', 'spirit'], latin: 'spīritus' }
    },
    spiritus: {
      greek: { form: 'πνεῦμα', roman: 'pneûma', gloss: '风、气息、圣灵（圣经语境对译）', type: '文化译借' },
      derivatives: { en: ['spirit', 'spiritual', 'sprite', 'esprit'], romance: '法 esprit / 意 spirito / 西 espíritu', latin: 'spīritālis, adspīrō' }
    },
    stella: {
      greek: { form: 'ἀστήρ', roman: 'astḗr', gloss: '星辰', type: '印欧同源' },
      derivatives: { en: ['stellar', 'constellation', 'interstellar'], romance: '法 étoile / 意 stella / 西 estrella' }
    },
    sterno: {
      greek: { form: 'στόρνυμι', roman: 'stórnymi', gloss: '铺平、展开', type: '印欧同源' },
      derivatives: { en: ['stratum', 'stratify', 'street（via strāta 铺石之路）', 'prostrate', 'consternation'] }
    },
    sub: {
      greek: { form: 'ὑπό', roman: 'hypó', gloss: '在……之下', type: '印欧同源' },
      derivatives: { en: ['sub- (prefix)', 'submarine', 'subject', 'submit', 'suburb', 'subtle'] }
    },
    sum: {
      greek: { form: 'εἰμί', roman: 'eimí', gloss: '是、存在（PIE *h₁es-）', type: '印欧同源' },
      derivatives: { en: ['essence', 'essential', 'entity', 'absent', 'present', 'represent', 'future', 'interest'], romance: '法 être / 意 essere / 西 ser', latin: 'absum, dēsum, possum, supersum' }
    },
    super: {
      greek: { form: 'ὑπέρ', roman: 'hypér', gloss: '在……之上、超越', type: '印欧同源' },
      derivatives: { en: ['super', 'superior', 'supreme', 'superb', 'sovereign', 'soprano', 'summit', 'sum'], latin: 'superus, superbus, superō, supernus' }
    },
    tango: {
      derivatives: { en: ['tangent', 'tangible', 'tact', 'tactile', 'contact', 'contagion', 'intact', 'integer', 'entire', 'attain', 'contaminate'], latin: 'attingō' }
    },
    tego: {
      greek: { form: 'στέγω', roman: 'stégō', gloss: '覆盖、遮护', type: '印欧同源' },
      derivatives: { en: ['protect', 'detect', 'detective', 'toga', 'tile（tēgula）', 'integument'] }
    },
    tempus: {
      derivatives: { en: ['temporal', 'temporary', 'contemporary', 'tempo', 'tense（时态）', 'tempest', 'temper', 'extemporaneous'], romance: '法 temps / 意 tempo / 西 tiempo' }
    },
    tendo: {
      greek: { form: 'τείνω', roman: 'teínō', gloss: '拉紧、伸展', type: '印欧同源' },
      derivatives: { en: ['tend', 'tendency', 'tense', 'tension', 'tent', 'attend', 'contend', 'extend', 'intend', 'intense', 'pretend', 'ostensible'], latin: 'attendō, contendō, intendō, ostendō' }
    },
    teneo: {
      greek: { form: 'τείνω', roman: 'teínō', gloss: '拉住、持守（同根 PIE *ten-）', type: '印欧同源' },
      derivatives: { en: ['tenacious', 'tenant', 'tenet', 'tenor', 'tenure', 'abstain', 'contain', 'content', 'continue', 'detain', 'entertain', 'maintain', 'obtain', 'pertain', 'retain', 'sustain'], romance: '法 tenir / 意 tenere / 西 tener', latin: 'contineō, obtineō, pertineō' }
    },
    terra: {
      derivatives: { en: ['terrain', 'terrestrial', 'territory', 'terrace', 'Mediterranean', 'subterranean', 'inter（埋葬）'], romance: '法 terre / 意 terra / 西 tierra' }
    },
    testis: {
      derivatives: { en: ['testify', 'testimony', 'testament（新/旧约！）', 'attest', 'contest', 'detest', 'protest'], latin: 'dētestābilis' }
    },
    tres: {
      greek: { form: 'τρεῖς', roman: 'treîs', gloss: '三', type: '印欧同源' },
      derivatives: { en: ['tri- (prefix)', 'trio', 'triple', 'triangle', 'trinity', 'trivial（三岔路口的琐事！）'], romance: '法 trois / 意 tre / 西 tres', latin: 'tertius' }
    },
    tu: {
      greek: { form: 'σύ / τύ', roman: 'sý (多利安 tý)', gloss: '你', type: '印欧同源' },
      derivatives: { en: ['thou（日耳曼同源）'], romance: '法/意 tu / 西 tú' }
    },
    umbra: {
      derivatives: { en: ['umbrella（小遮阳伞）', 'umbrage', 'penumbra', 'somber'], romance: '法 ombre / 意 ombra / 西 sombra', latin: 'obumbrō' }
    },
    unus: {
      greek: { form: 'οἰνή', roman: 'oinḗ', gloss: '骰子一点（PIE *óynos）', type: '印欧同源' },
      derivatives: { en: ['unit', 'unite', 'union', 'unique', 'uniform', 'universe', 'university', 'unanimous', 'onion（原义单一球茎）'], romance: '法 un / 意 uno / 西 uno', latin: 'ūniversus, ūnigenitus' }
    },
    urbs: {
      derivatives: { en: ['urban', 'suburb', 'urbane', 'exurb'] }
    },
    utor: {
      derivatives: { en: ['use', 'useful', 'usual', 'abuse', 'usurp', 'utility', 'utilize', 'utensil'], latin: 'abūtor' }
    },
    valeo: {
      derivatives: { en: ['valid', 'value', 'valor', 'valiant', 'evaluate', 'available', 'prevail', 'equivalent', 'ambivalent', 'valedictorian（告别致词者）'] }
    },
    veho: {
      greek: { form: 'ὄχος', roman: 'óchos', gloss: '车乘（PIE *weǵʰ-）', type: '印欧同源' },
      derivatives: { en: ['vehicle', 'vector', 'convex', 'invective', 'vehement', 'weigh（日耳曼同源）'], latin: 'via' }
    },
    venio: {
      greek: { form: 'βαίνω', roman: 'baínō', gloss: '行走、迈步（PIE *gʷem-）', type: '印欧同源' },
      derivatives: { en: ['advent', 'adventure', 'avenue', 'convene', 'convention', 'convenient', 'event', 'intervene', 'invent', 'prevent', 'revenue', 'souvenir', 'venue'], romance: '法 venir / 意 venire / 西 venir', latin: 'adveniō, ēveniō' }
    },
    verto: {
      derivatives: { en: ['verse', 'version', 'versus', 'versatile', 'vertex', 'vertical', 'vertigo', 'adverse', 'advertise', 'anniversary', 'controversy', 'convert', 'diverse', 'divert', 'extrovert', 'introvert', 'invert', 'reverse', 'universe'], latin: 'convertō, ūniversus' }
    },
    verus: {
      derivatives: { en: ['very', 'verify', 'verdict（真言）', 'verity', 'verisimilitude', 'aver'], romance: '法 vrai / 意 vero', latin: 'vēritās, vērō' }
    },
    via: {
      derivatives: { en: ['via', 'viaduct', 'voyage', 'convoy', 'deviate', 'devious', 'envoy', 'obvious（挡在路上的→显而易见）', 'previous', 'trivial'], romance: '法 voie / 意/西 vía' }
    },
    video: {
      greek: { form: 'οἶδα / εἶδον', roman: 'oîda / eîdon', gloss: '看见、知晓（同源于 ἰδέα 理念！）', type: '印欧同源' },
      derivatives: { en: ['video', 'vision', 'visual', 'visit', 'advise', 'evident', 'envy', 'interview', 'provide', 'prudent', 'revise', 'review', 'supervise', 'survey', 'view'], romance: '法 voir / 意 vedere / 西 ver', latin: 'invideō, vīsitō' }
    },
    vinco: {
      derivatives: { en: ['victor', 'victory', 'convince', 'convict', 'evict', 'invincible', 'province', 'vanquish'], romance: '法 vaincre / 意 vincere / 西 vencer', latin: 'victōria, prōvincia' }
    },
    vinum: {
      greek: { form: 'οἶνος', roman: 'oînos', gloss: '葡萄酒', type: '印欧同源' },
      derivatives: { en: ['wine', 'vine', 'vineyard', 'vinegar（酸酒）', 'vintage'], romance: '法 vin / 意/西 vino' }
    },
    vir: {
      derivatives: { en: ['virile', 'virtue', 'virtual', 'virtuoso', 'triumvirate', 'werewolf（同源）'], latin: 'virtūs' }
    },
    virtus: {
      greek: { form: 'ἀρετή', roman: 'aretḗ', gloss: '卓越、美德、德行（古典伦理学对译）', type: '文化译借' },
      derivatives: { en: ['virtue', 'virtuous', 'virtual', 'virtuoso'], romance: '法 vertu / 意 virtù / 西 virtud', latin: 'vir' }
    },
    vis: {
      greek: { form: 'ἴς', roman: 'ís', gloss: '筋力、气力', type: '印欧同源' },
      derivatives: { en: ['vim（来自单数宾格 vim！）', 'violent', 'violate'] }
    },
    vita: {
      greek: { form: 'βίος', roman: 'bíos', gloss: '生命、生活（PIE *gʷíh₃wos）', type: '印欧同源' },
      derivatives: { en: ['vital', 'vitality', 'vitamin', 'curriculum vitae (CV)'], romance: '法 vie / 意 vita / 西 vida', latin: 'vīvō, vīvus' }
    },
    vivo: {
      greek: { form: 'βίος / ζάω', roman: 'bíos', gloss: '生命、活着', type: '印欧同源' },
      derivatives: { en: ['vivid', 'vivacious', 'revive', 'survive', 'convivial', 'viand'], romance: '法 vivre / 意 vivere / 西 vivir', latin: 'vīta, vīvus' }
    },
    volo: {
      derivatives: { en: ['voluntary', 'volunteer', 'volition', 'benevolent', 'malevolent'], romance: '法 vouloir / 意 volere', latin: 'nōlō, mālō, voluptās' }
    },
    volvo: {
      greek: { form: 'εἰλύω', roman: 'eilýō', gloss: '卷绕、滚动', type: '印欧同源' },
      derivatives: { en: ['volume（原义卷轴书卷！）', 'voluble', 'evolve', 'evolution', 'involve', 'revolve', 'revolution', 'revolt', 'vault'], latin: 'volūbilis' }
    },
    vox: {
      greek: { form: 'ἔπος', roman: 'épos', gloss: '言辞、史诗（PIE *wókʷs）', type: '印欧同源' },
      derivatives: { en: ['voice', 'vocal', 'vocabulary', 'vocation', 'vowel', 'advocate', 'convoke', 'evoke', 'invoke', 'provoke', 'revoke'], romance: '法 voix / 意 voce / 西 voz', latin: 'convocō, vocō' }
    },

    // ================= Additional Greek Loanwords, Cognates & Derivatives =================
    aeolius: { greek: { form: 'Αἰόλιος', roman: 'Aiólios', gloss: '埃奥利亚的（萨福与阿尔凯奥斯故土）', type: '直接借词' }, derivatives: { en: ['Aeolian'] } },
    aevum: { greek: { form: 'αἰών', roman: 'aiṓn', gloss: '时代、永恒（英语 eon 同源）', type: '印欧同源' }, derivatives: { en: ['eternal', 'medieval（medium aevum）', 'primeval', 'longevity'], latin: 'aeternus' } },
    apostolus: { greek: { form: 'ἀπόστολος', roman: 'apóstolos', gloss: '受差遣者、使者、使徒', type: '直接借词' }, derivatives: { en: ['apostle', 'apostolic'], romance: '法 apôtre / 意 apostolo' } },
    avis: { greek: { form: 'αἰετός / οἰωνός', roman: 'oiōnós', gloss: '猛禽、占卜之鸟', type: '印欧同源' }, derivatives: { en: ['aviation', 'aviary', 'auspicious（观鸟占卜！）', 'ostrich'], romance: '西 ave' } },
    bacchus: { greek: { form: 'Βάκχος', roman: 'Bákchos', gloss: '酒神狄俄尼索斯之狂喜尊号', type: '直接借词' }, derivatives: { en: ['Bacchanalia', 'bacchanal'] } },
    beatus: { derivatives: { en: ['beatitude', 'beatify', 'Beatrice'], romance: '意/西 beato' } },
    bibo: { greek: { form: 'πίνω', roman: 'pínō', gloss: '饮、喝（PIE *píph₃eti）', type: '印欧同源' }, derivatives: { en: ['imbibe', 'beverage', 'bibulous'], romance: '法 boire / 意 bere / 西 beber' } },
    calix: { greek: { form: 'κύλιξ', roman: 'kýlix', gloss: '双耳浅口酒杯', type: '直接借词' }, derivatives: { en: ['chalice', 'calyx（花萼）'], romance: '法 calice / 意 calice' } },
    cetus: { greek: { form: 'κῆτος', roman: 'kêtos', gloss: '海怪、巨鲸', type: '直接借词' }, derivatives: { en: ['cetacean（鲸类）'] } },
    charta: { greek: { form: 'χάρτης', roman: 'chártēs', gloss: '莎草纸卷、纸叶', type: '直接借词' }, derivatives: { en: ['chart', 'charter', 'card', 'cartoon', 'cartography', 'Magna Carta（大宪章）'], romance: '法 carte / 意/西 carta' } },
    christus: { greek: { form: 'Χριστός', roman: 'Christós', gloss: '受傅油者（译希伯来语“弥赛亚”）', type: '直接借词' }, derivatives: { en: ['Christ', 'Christian', 'Christmas', 'christen'], romance: '法 Christ / 意/西 Cristo' } },
    clavis: { greek: { form: 'κλείς', roman: 'kleís', gloss: '门闩、钥匙', type: '印欧同源' }, derivatives: { en: ['clavicle（锁骨）', 'conclave（上锁密室→枢机选举会！）', 'clef（谱号）', 'clavier'], romance: '法 clé / 意 chiave / 西 llave' } },
    clerus: { greek: { form: 'κλῆρος', roman: 'klêros', gloss: '抽签所得之份、圣职群体', type: '直接借词' }, derivatives: { en: ['clergy', 'cleric', 'clerk（书记员/职员，原指识字教士！）'], romance: '法 clergé / 意 clero' } },
    coma: { greek: { form: 'κόμη', roman: 'kómē', gloss: '长发、发丝', type: '直接借词' }, derivatives: { en: ['comet（长发之星→彗星！）'] } },
    crux: { derivatives: { en: ['cross', 'crucial（十字路口→关键的！）', 'crucify', 'crusade', 'excruciating'], romance: '法 croix / 意 croce / 西 cruz', latin: 'excruciō' } },
    culpa: { derivatives: { en: ['culprit', 'culpable', 'exculpate', 'inculpate', 'mea culpa'], romance: '意/西 culpa' } },
    delphicus: { greek: { form: 'Δελφικός', roman: 'Delphikós', gloss: '德尔斐（阿波罗神谕圣地）的', type: '直接借词' }, derivatives: { en: ['Delphic'] } },
    diabolus: { greek: { form: 'διάβολος', roman: 'diábolos', gloss: '诽谤者、离间者、魔鬼', type: '直接借词' }, derivatives: { en: ['devil', 'diabolical'], romance: '法 diable / 意 diavolo / 西 diablo' } },
    dignus: { derivatives: { en: ['dignity', 'dignify', 'indignant', 'deign', 'disdain', 'condign'], romance: '法 digne / 意 degno / 西 digno', latin: 'indignus, dignor' } },
    dulcis: { greek: { form: 'γλυκύς', roman: 'glykýs', gloss: '甜的（PIE *dl̥kús）', type: '印欧同源' }, derivatives: { en: ['dulcet', 'dolce（柔美地）', 'indulge'], romance: '法 doux / 意 dolce / 西 dulce' } },
    ecclesia: { greek: { form: 'ἐκκλησία', roman: 'ekklēsía', gloss: '公民大会、召聚之会众（ἐκ + καλέω）', type: '直接借词' }, derivatives: { en: ['ecclesiastical', 'Ecclesiastes'], romance: '法 église / 意 chiesa / 西 iglesia' } },
    flamma: { greek: { form: 'φλέγω / φλόξ', roman: 'phlóx', gloss: '燃烧、火焰（PIE *bʰleg-）', type: '印欧同源' }, derivatives: { en: ['flame', 'flammable', 'inflame', 'flamboyant', 'flamingo（火烈鸟！）'], romance: '法 flamme / 意 fiamma / 西 llama' } },
    imago: { derivatives: { en: ['image', 'imagine', 'imagination', 'imaginary'], romance: '法 image / 意 immagine / 西 imagen', latin: 'imitor' } },
    lapis: { derivatives: { en: ['lapidary', 'dilapidated（石块坍落→破败的！）'], romance: '意 lapide' } },
    laus: { derivatives: { en: ['laud', 'laudable', 'applaud', 'plausible', 'explode（原义喝倒彩赶下台！）'], latin: 'laudō, laudābilis' } },
    martyr: { greek: { form: 'μάρτυς', roman: 'mártys', gloss: '见证人、以生命作证的殉道者', type: '直接借词' }, derivatives: { en: ['martyr', 'martyrdom'], romance: '法 martyr / 意 martire' } },
    melpomene: { greek: { form: 'Μέλπομένη', roman: 'Melpoménē', gloss: '吟唱之缪斯（悲剧与庄严颂歌女神）', type: '直接借词' } },
    modus: { derivatives: { en: ['mode', 'model', 'modern', 'modest', 'modify', 'modulate', 'accommodate', 'commodity', 'mood'], romance: '法 mode / 意/西 modo' } },
    navis: { greek: { form: 'ναῦς', roman: 'naûs', gloss: '航船（PIE *néh₂us）', type: '印欧同源' }, derivatives: { en: ['navy', 'naval', 'navigate', 'nave（教堂中殿，喻如航船！）', 'nausea（经希腊：晕船！）'], romance: '意 nave / 西 nave', latin: 'nauta' } },
    nectar: { greek: { form: 'νέκταρ', roman: 'néktar', gloss: '众神饮用的不死琼浆', type: '直接借词' }, derivatives: { en: ['nectar', 'nectarine'], romance: '法 nectar / 意 nettare' } },
    nosco: { greek: { form: 'γιγνώσκω', roman: 'gignṓskō', gloss: '认识、知晓', type: '印欧同源' }, derivatives: { en: ['note', 'notice', 'notion', 'notorious', 'noble', 'ignore', 'recognize', 'quaint'], latin: 'cognōscō, ignōrō, nōbilis' } },
    oleum: { greek: { form: 'ἔλαιον', roman: 'élaion', gloss: '橄榄油', type: '直接借词' }, derivatives: { en: ['oil', 'olive', 'petroleum（石+油）', 'oleander'], romance: '法 huile / 意 olio / 西 óleo' } },
    opus: { derivatives: { en: ['opera（复数“诸作品”→歌剧！）', 'operate', 'cooperate', 'opus', 'maneuver（手+工）', 'manure'], romance: '法 œuvre / 意 opera / 西 obra', latin: 'opera' } },
    ovis: { greek: { form: 'ὄις', roman: 'óis', gloss: '绵羊', type: '印欧同源' }, derivatives: { en: ['ovine（绵羊的）', 'ewe（日耳曼同源）'] } },
    panis: { derivatives: { en: ['companion（同分面包之人→同伴！）', 'company', 'pantry', 'accompany'], romance: '法 pain / 意 pane / 西 pan' } },
    papa: { greek: { form: 'πάππας', roman: 'páppas', gloss: '父亲、慈父、主教尊称', type: '直接借词' }, derivatives: { en: ['pope', 'papal', 'papacy'], romance: '法 pape / 意/西 papa' } },
    piscis: { derivatives: { en: ['Pisces（双鱼座）', 'piscine', 'fish（日耳曼同源）'], romance: '法 poisson / 意 pesce / 西 pez' } },
    propheta: { greek: { form: 'προφήτης', roman: 'prophḗtēs', gloss: '代言者、先知（πρό + φημί）', type: '直接借词' }, derivatives: { en: ['prophet', 'prophecy', 'prophetic'], romance: '法 prophète / 意/西 profeta' } },
    pyramis: { greek: { form: 'πυραμίς', roman: 'pyramís', gloss: '埃及金字塔', type: '直接借词' }, derivatives: { en: ['pyramid', 'pyramidal'], romance: '法 pyramide / 意 piramide' } },
    saccus: { greek: { form: 'σάκκος', roman: 'sákkos', gloss: '粗毛布袋（远源于闪语）', type: '直接借词' }, derivatives: { en: ['sack', 'satchel'], romance: '法 sac / 意 sacco / 西 saco' } },
    scando: { derivatives: { en: ['scan（原指扫描诗律！）', 'ascend', 'descend', 'transcend', 'scale', 'escalator'] } },
    sedeo: { greek: { form: 'ἕζομαι', roman: 'hézomai', gloss: '坐下（PIE *sed-）', type: '印欧同源' }, derivatives: { en: ['sedentary', 'session', 'preside', 'president', 'reside', 'subside', 'possess', 'obsess', 'assess'], romance: '意 sedere', latin: 'sēdēs, possideō' } },
    signum: { derivatives: { en: ['sign', 'signal', 'signature', 'signify', 'assign', 'consign', 'design', 'resign', 'seal', 'insignia'], romance: '法 signe / 意 segno / 西 signo', latin: 'dēsignō, īnsignis' } },
    soror: { derivatives: { en: ['sorority', 'sororal', 'cousin（cōnsobrīnus）', 'sister（日耳曼同源）'], romance: '法 sœur / 意 sorella' } },
    sumo: { derivatives: { en: ['assume', 'consume', 'presume', 'resume', 'sumptuous', 'ransom'] } },
    taceo: { derivatives: { en: ['tacit', 'taciturn', 'reticent'], romance: '法 taire / 意 tacere' } },
    ventus: { derivatives: { en: ['vent', 'ventilate', 'wind（日耳曼同源）'], romance: '法 vent / 意 vento / 西 viento' } },
    virgo: { derivatives: { en: ['virgin', 'Virgo（室女座）'], romance: '法 vierge / 意 vergine / 西 virgen' } },
    voco: { greek: { form: 'ἔπος', roman: 'épos', gloss: '言辞（同根于 vōx）', type: '印欧同源' }, derivatives: { en: ['vocal', 'vocation', 'advocate', 'convoke', 'evoke', 'invoke', 'provoke', 'revoke', 'vouch'], latin: 'vōx, convocō' } },
    volo_v: { derivatives: { en: ['volatile（易挥发的，原义能飞的！）', 'volley'], romance: '法 voler / 意 volare / 西 volar', latin: 'volātilis, volucris' } },

    // ================= Additional Vergil / Cicero / Caesar / Ovid / Livy Etymologies =================
    aeneas: { greek: { form: 'Αἰνείας', roman: 'Aineías', gloss: '特洛伊英雄埃涅阿斯', type: '直接借词' }, derivatives: { en: ['Aeneid'] } },
    aeolus: { greek: { form: 'Αἴολος', roman: 'Aíolos', gloss: '风王埃俄罗斯', type: '直接借词' }, derivatives: { en: ['Aeolian harp'] } },
    aether: { greek: { form: 'αἰθήρ', roman: 'aithḗr', gloss: '高天晴空、以太', type: '直接借词' }, derivatives: { en: ['ether', 'ethereal'] } },
    aiax: { greek: { form: 'Αἴας', roman: 'Aías', gloss: '希腊英雄阿雅克斯', type: '直接借词' }, derivatives: { en: ['Ajax'] } },
    antrum: { greek: { form: 'ἄντρον', roman: 'ántron', gloss: '洞穴、岩洞', type: '直接借词' }, derivatives: { en: ['antrum'], romance: '意/西 antro' } },
    astrum: { greek: { form: 'ἄστρον', roman: 'ástron', gloss: '星辰、星座', type: '直接借词' }, derivatives: { en: ['astral', 'astronomy', 'disaster（恶星当头→灾难！）', 'asterisk'], romance: '法 astre / 意/西 astro' } },
    auris: { greek: { form: 'οὖς', roman: 'oûs', gloss: '耳朵（PIE *h₂ṓws）', type: '印欧同源' }, derivatives: { en: ['aural', 'auricle'], romance: '法 oreille / 意 orecchio / 西 oreja' } },
    cado: { derivatives: { en: ['cadence', 'case（语法之“格”即坠落/屈折！）', 'casual', 'accident', 'incident', 'coincide', 'decay', 'deciduous', 'occasion', 'chance'], latin: 'cāsus, excidō, occidō' } },
    cedo: { derivatives: { en: ['cede', 'accede', 'concede', 'exceed', 'intercede', 'precede', 'proceed', 'recede', 'succeed', 'success', 'access', 'process', 'ancestor'], latin: 'praecēdō, intercēdō, successus' } },
    equus: { greek: { form: 'ἵππος', roman: 'híppos', gloss: '马（PIE *h₁éḱwos）', type: '印欧同源' }, derivatives: { en: ['equine', 'equestrian'], latin: 'eques' } },
    eurus: { greek: { form: 'Εὖρος', roman: 'Eûros', gloss: '东风、东南风', type: '直接借词' } },
    hector: { greek: { form: 'Ἕκτωρ', roman: 'Héktōr', gloss: '特洛伊统帅赫克托耳（意“捍卫者”）', type: '直接借词' }, derivatives: { en: ['hector'] } },
    iapetus: { greek: { form: 'Ἰαπετός', roman: 'Iapetós', gloss: '泰坦巨神伊阿珀托斯', type: '直接借词' }, derivatives: { en: ['Iapetus（土卫八）'] } },
    ilium: { greek: { form: 'Ἴλιον', roman: 'Ílion', gloss: '伊利昂（特洛伊）', type: '直接借词' }, derivatives: { en: ['Iliad（《伊利亚特》）'] } },
    notus: { greek: { form: 'Νότος', roman: 'Nótos', gloss: '南风', type: '直接借词' } },
    nubes: { greek: { form: 'νέφος', roman: 'néphos', gloss: '云雾', type: '印欧同源' }, derivatives: { en: ['nuance（细微阴影差异）', 'obnubilate'], romance: '西 nube', latin: 'nūbō' } },
    nympha: { greek: { form: 'νύμφη', roman: 'nýmphē', gloss: '新娘、自然仙女宁芙', type: '直接借词' }, derivatives: { en: ['nymph'], romance: '法 nymphe / 意 ninfa' } },
    pallas: { greek: { form: 'Παλλάς', roman: 'Pallás', gloss: '帕拉斯·雅典娜', type: '直接借词' }, derivatives: { en: ['palladium（钯元素/护城神像）'] } },
    pelagus: { greek: { form: 'πέλαγος', roman: 'pélagos', gloss: '外海、辽阔大洋', type: '直接借词' }, derivatives: { en: ['pelagic', 'archipelago（群岛！）'] } },
    periculum: { derivatives: { en: ['peril', 'perilous', 'experience', 'experiment', 'expert'], romance: '法 péril / 意 pericolo / 西 peligro' } },
    poena: { greek: { form: 'ποινή', roman: 'poinḗ', gloss: '偿命金、惩罚', type: '直接借词' }, derivatives: { en: ['penalty', 'penal', 'pain', 'punish', 'subpoena（在罚金之下→传票！）'], romance: '法 peine / 意/西 pena' } },
    poeticus: { greek: { form: 'ποιητικός', roman: 'poiētikós', gloss: '诗的、创作的', type: '直接借词' }, derivatives: { en: ['poetic', 'poetics'] } },
    polus: { greek: { form: 'πόλος', roman: 'pólos', gloss: '天轴、极点', type: '直接借词' }, derivatives: { en: ['pole', 'polar', 'polarity'] } },
    porta: { derivatives: { en: ['portal', 'porch', 'porter', 'port', 'opportunity（顺风入港→机遇！）'], romance: '法 porte / 意 porta / 西 puerta' } },
    porto: { derivatives: { en: ['portable', 'export', 'import', 'report', 'support', 'transport', 'deport', 'portfolio'], romance: '法 porter / 意 portare / 西 portar', latin: 'importō' } },
    premo: { derivatives: { en: ['press', 'pressure', 'compress', 'depress', 'express', 'impress', 'oppress', 'repress', 'suppress', 'print'], latin: 'opprimō' } },
    sal: { greek: { form: 'ἅλς', roman: 'háls', gloss: '盐、大海', type: '印欧同源' }, derivatives: { en: ['salary（罗马士兵购盐津贴→薪水！）', 'salad（盐渍生菜）', 'saline', 'sauce', 'sausage'], romance: '法 sel / 意 sale / 西 sal' } },
    sarpedon: { greek: { form: 'Σαρπηδών', roman: 'Sarpēdṓn', gloss: '吕基亚英雄萨耳珀冬', type: '直接借词' } },
    sceptrum: { greek: { form: 'σκῆπτρον', roman: 'skêptron', gloss: '权杖、手杖', type: '直接借词' }, derivatives: { en: ['scepter'], romance: '法 sceptre / 意 scettro' } },
    scopulus: { greek: { form: 'σκόπελος', roman: 'skópelos', gloss: '瞭望崖、礁岩', type: '直接借词' }, derivatives: { romance: '意 scoglio（礁石）' } },
    sidus: { derivatives: { en: ['sidereal', 'consider（原义观测星象→深思熟虑！）', 'desire（dēsīderō 望星企盼→渴望！）'], latin: 'dēsīderō' } },
    simois: { greek: { form: 'Σιμόεις', roman: 'Simóeis', gloss: '特洛伊平原西摩伊斯河', type: '直接借词' } },
    teucer: { greek: { form: 'Τεῦκρος', roman: 'Teûkros', gloss: '特洛伊古王透克洛斯', type: '直接借词' } },
    tollo: { greek: { form: 'τλῆναι', roman: 'tlênai', gloss: '忍受、承荷（PIE *telh₂-）', type: '印欧同源' }, derivatives: { en: ['tolerate', 'tolerant', 'extol', 'elate（来自分词 lātus）'], latin: 'extollō' } },
    traho: { derivatives: { en: ['tractor', 'traction', 'attract', 'contract', 'detract', 'distract', 'extract', 'protract', 'retract', 'subtract', 'trace', 'track', 'train', 'trait', 'treat', 'portrait'] } },
    vulnus: { derivatives: { en: ['vulnerable', 'invulnerable'] } },
    zephyrus: { greek: { form: 'Ζέφυρος', roman: 'Zéphyros', gloss: '和煦西风之神', type: '直接借词' }, derivatives: { en: ['zephyr（和风）'] } },

    // ================= Liturgical, Marian, Eucharistic & Canticle Etymologies =================
    abraham: { greek: { form: 'Ἀβραάμ', roman: 'Abraám', gloss: '亚伯拉罕（转写希伯来语 אַבְרָהָם“多国之父”）', type: '直接借词' }, derivatives: { en: ['Abraham', 'Abrahamic'] } },
    advocatus: { derivatives: { en: ['advocate', 'advocacy', 'avocado（经误联想音译）', 'vouch'], romance: '法 avocat / 意 avvocato / 西 abogado', latin: 'advocāta, vocō' } },
    agnus: { derivatives: { en: ['Agnus Dei（音乐《羔羊经》）', 'agnate'], romance: '法 agneau / 意 agnello' } },
    apostolicus: { greek: { form: 'ἀποστολικός', roman: 'apostolikós', gloss: '使徒的、宗徒的', type: '直接借词' }, derivatives: { en: ['apostolic'], romance: '法 apostolique / 意 apostolico' } },
    ascendo: { derivatives: { en: ['ascend', 'ascent', 'ascension', 'ascendant'], latin: 'scandō, dēscendō' } },
    baptisma: { greek: { form: 'βάπτισμα', roman: 'báptisma', gloss: '浸没、洗礼（源自 βάπτω“浸入水中”）', type: '直接借词' }, derivatives: { en: ['baptism', 'baptize', 'Baptist'], romance: '法 baptême / 意 battesimo / 西 bautismo' } },
    brachium: { greek: { form: 'βραχίων', roman: 'brachíōn', gloss: '上臂、臂膀', type: '直接借词' }, derivatives: { en: ['brace', 'bracelet（手镯！）', 'embrace（拥抱）', 'bracket', 'brachial'], romance: '法 bras / 意 braccio / 西 brazo' } },
    catholicus: { greek: { form: 'καθολικός', roman: 'katholikós', gloss: '普世的、全体的（κατά + ὅλος）', type: '直接借词' }, derivatives: { en: ['catholic（普世的/博大的）', 'Catholicism'], romance: '法 catholique / 意 cattolico / 西 católico' } },
    consubstantialis: { greek: { form: 'ὁμοούσιος', roman: 'homo-oúsios', gloss: '同质同性的（尼西亚大公会议核心神学术语）', type: '文化译借' }, derivatives: { en: ['consubstantial', 'substance', 'substantial'] } },
    crucifigo: { derivatives: { en: ['crucify', 'crucifix', 'crucifixion'], romance: '法 crucifier / 意 crocifiggere', latin: 'crux' } },
    descendo: { derivatives: { en: ['descend', 'descent', 'descendant', 'condescend'], romance: '法 descendre / 意 discendere', latin: 'scandō, ascendō' } },
    dispergo: { derivatives: { en: ['disperse', 'dispersion', 'sparse'], latin: 'spargō' } },
    eleison: { greek: { form: 'ἐλέησον', roman: 'eléēson', gloss: '求你垂怜！（ἐλεέω 不定过去命令式）', type: '直接借词' }, derivatives: { en: ['eleemosynary（施舍救济的）', 'alms（经 ἐλεημοσύνη 慈悲施舍！）'] } },
    exalto: { derivatives: { en: ['exalt', 'exaltation'], romance: '法 exalter / 意 esaltare', latin: 'altus' } },
    examen: { derivatives: { en: ['exam', 'examine', 'examination'], romance: '法 examen / 意 esame / 西 examen', latin: 'agō' } },
    excelsus: { derivatives: { en: ['excel', 'excellent', 'excellence', 'Excelsior（精益求精！）'] } },
    exsilium: { derivatives: { en: ['exile'], romance: '法 exil / 意 esilio / 西 exilio', latin: 'exsul' } },
    exspecto: { derivatives: { en: ['expect', 'expectation', 'expectant'], latin: 'spectō' } },
    exsulto: { derivatives: { en: ['exult', 'exultant', 'exultation'] } },
    factor: { derivatives: { en: ['factor', 'factory', 'manufacture', 'benefactor', 'malefactor'], latin: 'faciō' } },
    fructus: { derivatives: { en: ['fruit', 'fruitful', 'fructose（果糖）', 'frugal', 'usufruct'], romance: '法 fruit / 意 frutto / 西 fruto', latin: 'fruor' } },
    gigno: { greek: { form: 'γίγνομαι', roman: 'gígnomai', gloss: '诞生、产生（PIE *ǵenh₁-）', type: '印欧同源' }, derivatives: { en: ['progeny', 'indigenous', 'ingenious', 'congenital', 'primogeniture', 'genital'], latin: 'genus, genitor, nāscor' } },
    glorifico: { greek: { form: 'δοξάζω', roman: 'doxázō', gloss: '荣耀、颂扬（圣经语境逐素对译）', type: '文化译借' }, derivatives: { en: ['glorify', 'glorification'], latin: 'glōria, conglōrificō' } },
    hosanna: { greek: { form: 'ὡσαννά', roman: 'hōsanná', gloss: '和散那（转写希伯来语 הוֹשִׁיעָה נָּא“求你拯救”）', type: '直接借词' }, derivatives: { en: ['hosanna'] } },
    humilitas: { derivatives: { en: ['humility', 'humiliate', 'humble'], romance: '法 humilité / 意 umiltà / 西 humildad', latin: 'humilis, humus' } },
    immolo: { derivatives: { en: ['immolate', 'immolation'] } },
    incarno: { derivatives: { en: ['incarnate', 'incarnation', 'reincarnation', 'carnival（原指封斋前“告别食肉”！）'], latin: 'carō' } },
    invisibilis: { derivatives: { en: ['invisible', 'invisibility'], latin: 'vīsibilis, videō' } },
    iubilatio: { derivatives: { en: ['jubilation', 'jubilant', 'jubilee'], romance: '法 jubilation / 意 giubilazione' } },
    kyrie: { greek: { form: 'Κύριε (κύριος)', roman: 'Kýrie', gloss: '上主啊！（呼格，源于 κύριος 主人/上主）', type: '直接借词' }, derivatives: { en: ['Kyrie', 'church（源自希腊 κυριακόν“主的殿”！）'] } },
    lacrima: { greek: { form: 'δάκρυ', roman: 'dákry', gloss: '泪水（古拉丁作 dacruma，后 d > l！）', type: '印欧同源' }, derivatives: { en: ['lachrymose', 'lacrimal', 'tear（日耳曼同源）'], romance: '法 larme / 意 lacrima / 西 lágrima' } },
    magnifico: { greek: { form: 'μεγαλύνω', roman: 'megalýnō', gloss: '使显大、颂扬（《路加福音》原词）', type: '文化译借' }, derivatives: { en: ['magnify', 'Magnificat', 'magnificent'], latin: 'magnus, faciō' } },
    omnipotens: { greek: { form: 'παντοκράτωρ', roman: 'pantokrátōr', gloss: '全能主宰', type: '文化译借' }, derivatives: { en: ['omnipotent', 'omnipotence'], latin: 'omnis, potēns' } },
    paradisus: { greek: { form: 'παράδεισος', roman: 'parádeisos', gloss: '围墙园林、乐园（远源古波斯语 *paridaiza）', type: '直接借词' }, derivatives: { en: ['paradise', 'paradisiacal'], romance: '法 paradis / 意 paradiso / 西 paraíso' } },
    plebs: { greek: { form: 'πλῆθος', roman: 'plêthos', gloss: '群众、大众（PIE *pleh₁-）', type: '印欧同源' }, derivatives: { en: ['plebeian（平民的）', 'plebiscite（全民公决！）'], romance: '法 plèbe / 意/西 plebe' } },
    resurrectio: { greek: { form: 'ἀνάστασις', roman: 'anástasis', gloss: '起立、复活（语义对译）', type: '文化译借' }, derivatives: { en: ['resurrection', 'resurrect', 'insurrection'], latin: 'surgō' } },
    revelatio: { greek: { form: 'ἀποκάλυψις', roman: 'apokálypsis', gloss: '揭开遮盖、启示（逐素对译 re- + vēlum）', type: '文化译借' }, derivatives: { en: ['revelation', 'reveal', 'veil'] } },
    ritus: { derivatives: { en: ['rite', 'ritual', 'ritualistic'], romance: '法 rite / 意/西 rito' } },
    sacramentum: { greek: { form: 'μυστήριον', roman: 'mystḗrion', gloss: '奥秘、圣事（早期教父以罗马军誓词译之）', type: '文化译借' }, derivatives: { en: ['sacrament', 'sacramental'], romance: '法 sacrement / 意/西 sacramento', latin: 'sacer' } },
    salveo: { derivatives: { en: ['salve', 'salvo（鸣礼炮致敬！）'], romance: '意 salve（您好）', latin: 'salvus, salūs' } },
    sepelio: { derivatives: { en: ['sepulcher', 'sepulchral'], romance: '法 sépulture / 意 seppellire' } },
    simul: { greek: { form: 'ἅμα', roman: 'háma', gloss: '同时、一同（PIE *sm̥-）', type: '印欧同源' }, derivatives: { en: ['simultaneous', 'assemble', 'ensemble'], latin: 'similis' } },
    sto: { greek: { form: 'ἵστημι', roman: 'hístēmi', gloss: '站立、竖立（PIE *stéh₂-）', type: '印欧同源' }, derivatives: { en: ['stand（日耳曼同源）', 'state', 'status', 'statue', 'station', 'stable', 'constant', 'distant', 'instant', 'substance', 'obstacle', 'circumstance', 'establish'], romance: '意 stare / 西 estar', latin: 'adstō, cōnstō, īnstō, praestō' } },
    supplementum: { derivatives: { en: ['supplement', 'supplementary', 'supply'], latin: 'plēnus' } },
    suspiro: { derivatives: { en: ['suspire', 'sigh'], romance: '法 soupirer / 意 sospirare / 西 suspirar', latin: 'spīritus' } },
    valles: { derivatives: { en: ['valley', 'vale', 'avalanche'], romance: '法 vallée / 意/西 valle' } },
    venter: { derivatives: { en: ['ventral', 'ventricle（心室/脑室！）', 'ventriloquist（腹语者！）'], romance: '法 ventre / 意 ventre / 西 vientre' } },
    visibilis: { derivatives: { en: ['visible', 'visibility', 'television'], latin: 'invīsibilis, videō' } },
    agricola: { derivatives: { en: ['agriculture', 'agricultural', 'agrarian'], latin: 'ager, colō' } },
    pirata: { greek: { form: 'πειρατής', roman: 'peirātḗs', gloss: '冒险者、袭击者、海盗（源于 πεῖρα 尝试/袭击）', type: '直接借词' }, derivatives: { en: ['pirate', 'piracy'], romance: '法 pirate / 意/西 pirata' } },
    genius: { greek: { form: 'γένος', roman: 'génos', gloss: '血统、诞生（PIE *ǵenh₁-）', type: '印欧同源' }, derivatives: { en: ['genius', 'genial', 'congenial', 'ingenious'], latin: 'gignō, genus' } },
    bos: { greek: { form: 'βοῦς', roman: 'boûs', gloss: '牛（PIE *gʷṓws）', type: '印欧同源' }, derivatives: { en: ['bovine', 'beef（经古法语 boef！）', 'bugle（原指牛角号）', 'bucolic（希腊同源牧歌）'], romance: '法 bœuf / 意 bue / 西 buey' } },
    os_bone: { greek: { form: 'ὀστέον', roman: 'ostéon', gloss: '骨骼（PIE *h₃ésth₁）', type: '印欧同源' }, derivatives: { en: ['ossify', 'osseous', 'ossuary', 'osteopathy（希腊同源）'], romance: '法 os / 意 osso / 西 hueso' } },
    genu: { greek: { form: 'γόνυ', roman: 'góny', gloss: '膝盖（PIE *ǵónu）', type: '印欧同源' }, derivatives: { en: ['genuflect（屈膝）', 'knee（日耳曼同源）', 'polygon（希腊同源“多角”）'], romance: '法 genou / 意 ginocchio' } },
    lacus: { greek: { form: 'λάκκος', roman: 'lákkos', gloss: '水池、蓄水坑', type: '印欧同源' }, derivatives: { en: ['lake', 'lacuna（文本缺漏/空隙）', 'lagoon'], romance: '法 lac / 意/西 lago' } },
    arcus: { derivatives: { en: ['arc', 'arch', 'archer', 'arcade', 'archery'], romance: '法 arc / 意/西 arco' } },
    gracilis: { derivatives: { en: ['gracile'], romance: '法 grêle' } },
    celer: { greek: { form: 'κέλης', roman: 'kélēs', gloss: '快马、快艇', type: '印欧同源' }, derivatives: { en: ['celerity', 'accelerate', 'decelerate'] } },
    edo: { greek: { form: 'ἔδω', roman: 'édō', gloss: '吃、吞噬（PIE *h₁édti）', type: '印欧同源' }, derivatives: { en: ['edible', 'obese（ob + edō 吃胖！）', 'esculent', 'eat（日耳曼同源）'], latin: 'comedō' } },
    fido: { greek: { form: 'πείθω', roman: 'peíthō', gloss: '说服、信赖（PIE *bʰeydʰ-）', type: '印欧同源' }, derivatives: { en: ['confide', 'confident', 'diffident', 'fidelity', 'infidel', 'perfidy'], latin: 'fidēs, fīdus, cōnfīdō' } },
    memini: { greek: { form: 'μέμονα', roman: 'mémona', gloss: '切望、铭记（PIE *men-）', type: '印欧同源' }, derivatives: { en: ['memento（纪念品，原为拉丁将来命令式“记住！”）', 'comment', 'reminisce'], latin: 'mēns, memoria, moneō' } }
  };

  // Merge etymology & derivatives onto window.LATIN_DICTIONARY entries
  if (Array.isArray(global.LATIN_DICTIONARY)) {
    for (const entry of global.LATIN_DICTIONARY) {
      const data = ETYMOLOGY_DATA[entry.id];
      if (data) {
        if (data.greek) entry.greek = data.greek;
        if (data.derivatives) entry.derivatives = data.derivatives;
      }
    }
  }
  global.LATIN_ETYMOLOGY = ETYMOLOGY_DATA;
})(window);

/* ==========================================================================
   LATĪNA CLASSICA — Systematic Classical Latin Grammar Module
   Strictly Classical orthography: full natural macrons (ā ē ī ō ū ȳ), NO 'j'
   ========================================================================== */

window.LATIN_GRAMMAR = [
  {
    id: 'ch1',
    roman: 'I',
    title: '语音与古典正字法',
    latinTitle: 'Phōnologia et Orthographia',
    lessons: [
      {
        id: 'phonology-alphabet',
        title: '古典字母表、无 j 原则与长元音',
        latinTitle: 'Alphabētum Classicum et Quantitās Vōcālium',
        lead: '古典拉丁语（公元前 1 世纪至公元 1 世纪，以西塞罗、恺撒、维吉尔为典范）仅有 23 个字母，没有字母 J、U（铭文中写作 V）与 W。现代古典学术排印保留 u/v 分写以便阅读，但严格弃用后世字母 j，并用长音符（macron）标示所有自然长元音。',
        sections: [
          {
            heading: '1. 古典拉丁字母表（23 字母）',
            html: `
              <p>古典时代罗马人使用的字母为：<strong>A B C D E F G H I K L M N O P Q R S T V X Y Z</strong>（其中 <code>Y</code>、<code>Z</code> 系公元前 1 世纪为转写希腊语借词而增补，<code>K</code> 仅见于极少数古语缩写如 <em>Kalendae</em>）。</p>
              <div class="callout callout-classical">
                <span class="callout-title">为何古典拉丁语没有 J？</span>
                字母 <code>J</code> 直到 16 世纪（文艺复兴后期，法国学者 Pierre de la Ramée 等人）才从 <code>I</code> 中分化出来。在古典拉丁语中，无论作为元音 /i/ 还是作为半元音辅音 /j/（位于词首元音前，或两个元音之间），一律写作 <strong>I / i</strong>：
                <br/>• <strong>词首元音前：</strong> <span class="lat">Iūlius</span>（非 Julius）、<span class="lat">Iuppiter</span>、<span class="lat">iam</span>（已经）、<span class="lat">iūs</span>（法律）、<span class="lat">iubeō</span>（命令）、<span class="lat">iuvenis</span>（青年）。
                <br/>• <strong>两元音之间（双辅音 /jj/）：</strong> <span class="lat">maior</span>（/ˈmaj.jor/ 更大的）、<span class="lat">peior</span>（更坏的）、<span class="lat">cuius</span>（谁的）、<span class="lat">eius</span>（他的）、<span class="lat">Troia</span>（特洛伊）。
                <br/>• <strong>复合词前缀后：</strong> <span class="lat">coniūrātiō</span>（阴谋）、<span class="lat">iniūria</span>（不义）、<span class="lat">adiuvō</span>（协助）。
              </div>
            `
          },
          {
            heading: '2. 元音音长（Quantitās）与长音符（Macron）',
            html: `
              <p>古典拉丁语的元音严格区分<strong>短元音</strong>（a, e, i, o, u, y）与<strong>自然长元音</strong>（<strong>ā, ē, ī, ō, ū, ȳ</strong>）。长元音的持续时间约为短元音的两倍，不仅决定诗歌格律，更直接决定<strong>词义</strong>与<strong>语法格/时态</strong>。</p>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>短元音形式</th><th>释义 / 语法</th><th>长元音形式</th><th>释义 / 语法</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="lat-cell">ros<span class="end">a</span></td><td>玫瑰（第一变格 单数主格）</td><td class="lat-cell">ros<span class="end">ā</span></td><td>以玫瑰（第一变格 单数夺格）</td></tr>
                    <tr><td class="lat-cell">venit</td><td>他来（现在时第三人称单数）</td><td class="lat-cell">vēnit</td><td>他来了（完成时第三人称单数）</td></tr>
                    <tr><td class="lat-cell">malum</td><td>恶、灾祸</td><td class="lat-cell">mālum</td><td>苹果</td></tr>
                    <tr><td class="lat-cell">populus</td><td>人民</td><td class="lat-cell">pōpulus</td><td>白杨树</td></tr>
                    <tr><td class="lat-cell">liber</td><td>书（名词）</td><td class="lat-cell">līber</td><td>自由的（形容词）</td></tr>
                    <tr><td class="lat-cell">senāt<span class="end">us</span></td><td>元老院（单数主格）</td><td class="lat-cell">senāt<span class="end">ūs</span></td><td>元老院的（单数属格 / 复数主宾格）</td></tr>
                    <tr><td class="lat-cell">hīc</td><td>在这里（副词）</td><td class="lat-cell">hic</td><td>这个（指示代词阳性单数主格）</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="callout callout-tip">
                <span class="callout-title">古典隐性长元音规律（Hidden Quantities）</span>
                古典拉丁语在 <code>-ns</code>、<code>-nf</code>、<code>-nct</code>、<code>-nx</code> 之前的元音<strong>一律自然读长</strong>，因此严格标作长音符：如 <span class="lat">cōnsul</span>（执政官）、<span class="lat">īnsula</span>（岛）、<span class="lat">cōnficiō</span>（完成）、<span class="lat">mēns</span>（心智）、<span class="lat">gēns</span>（部族）、<span class="lat">sānctus</span>（神圣的）、<span class="lat">amāns</span>（爱着的）。此外，元音位于另一元音前通常缩短（<em>vōcālis ante vōcālem corripitur</em>），如 <span class="lat">monēre → moneō</span>、<span class="lat">audīre → audiō</span>。
              </div>
            `
          }
        ]
      },
      {
        id: 'phonology-pronunciation',
        title: '古典复原发音、音节与重音法则',
        latinTitle: 'Prōnūntiātiō Restitūta et Accentus',
        lead: '现代古典学界通行“古典复原发音”（Prōnūntiātiō Restitūta），依据古代拉丁语法学家著作、铭文拼写变异、诗歌格律与罗曼语演变重建出公元前 1 世纪罗马受教育阶层的实际语音。',
        sections: [
          {
            heading: '1. 元音与双元音（Diphthongī）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>字母/组合</th><th>古典 IPA</th><th>发音要领</th><th>古典例词</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="lat-cell">ā / a</td><td>/aː/ /a/</td><td>长短开口“阿”</td><td class="lat-cell">pāx, pater</td></tr>
                    <tr><td class="lat-cell">ē / e</td><td>/eː/ /ɛ/</td><td>长音闭口 /eː/，短音开口 /ɛ/</td><td class="lat-cell">rēx, terra</td></tr>
                    <tr><td class="lat-cell">ī / i</td><td>/iː/ /ɪ/</td><td>长音“衣”，短音略松弛</td><td class="lat-cell">vīta, in</td></tr>
                    <tr><td class="lat-cell">ō / o</td><td>/oː/ /ɔ/</td><td>长音闭口 /oː/，短音开口 /ɔ/</td><td class="lat-cell">Rōma, bonus</td></tr>
                    <tr><td class="lat-cell">ū / u</td><td>/uː/ /ʊ/</td><td>长音“乌”，短音略松弛</td><td class="lat-cell">lūna, dux</td></tr>
                    <tr><td class="lat-cell">ȳ / y</td><td>/yː/ /ʏ/</td><td>希腊借词，撮口圆唇“迂”（如德语 ü）</td><td class="lat-cell">Lȳdia, tyrannus</td></tr>
                    <tr><td class="lat-cell">ae</td><td>/ae̯/</td><td>类似英语 high 中的 ai（<strong>非</strong>教会拉丁语的 e）</td><td class="lat-cell">Caesar /ˈkae̯.sar/</td></tr>
                    <tr><td class="lat-cell">oe</td><td>/oe̯/</td><td>类似英语 boy 中的 oi</td><td class="lat-cell">poena, proelium</td></tr>
                    <tr><td class="lat-cell">au</td><td>/au̯/</td><td>类似汉语“奥”或英语 house</td><td class="lat-cell">aurum, laus</td></tr>
                    <tr><td class="lat-cell">eu / ei / ui</td><td>/eu̯/ /ei̯/ /ui̯/</td><td>两元音自然滑动成一音节</td><td class="lat-cell">seu, deinde, cui, huic</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 关键辅音的古典读法',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>辅音</th><th>古典 IPA</th><th>关键说明（区别于教会拉丁语）</th><th>例词</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="lat-cell">c</td><td>/k/</td><td><strong>永远发硬音 /k/</strong>，在 e/i/ae 前也绝不腭化！</td><td class="lat-cell">Cicerō /ˈkɪ.kɛ.roː/、vīcī /ˈwiː.kiː/</td></tr>
                    <tr><td class="lat-cell">g</td><td>/ɡ/</td><td>永远发硬浊音 /ɡ/</td><td class="lat-cell">gēns /ɡeːns/、regō /ˈrɛ.ɡoː/</td></tr>
                    <tr><td class="lat-cell">v</td><td>/w/</td><td>半元音 /w/（如英语 wine），非唇齿音 /v/</td><td class="lat-cell">vēnī /ˈweː.niː/、vir /wɪr/</td></tr>
                    <tr><td class="lat-cell">i（辅音）</td><td>/j/ (或 /jj/)</td><td>词首元音前读 /j/（如英语 yes）；元音间读双辅音 /jj/</td><td class="lat-cell">iam /jam/、maior /ˈmaj.jɔr/</td></tr>
                    <tr><td class="lat-cell">r</td><td>/r/</td><td>清晰齿龈颤音（大舌音）</td><td class="lat-cell">Rōma, terra</td></tr>
                    <tr><td class="lat-cell">s</td><td>/s/</td><td>永远清音 /s/，不浊化成 /z/</td><td class="lat-cell">rosa /ˈrɔ.sa/、Caesar</td></tr>
                    <tr><td class="lat-cell">t</td><td>/t/</td><td>永远不腭化，ti 读 /tɪ/ 而非 /tsi/</td><td class="lat-cell">ōrātiō /oː.ˈraː.tɪ.oː/</td></tr>
                    <tr><td class="lat-cell">qu / gu</td><td>/kʷ/ /ɡʷ/</td><td>圆唇软腭音，u 不独立成音节</td><td class="lat-cell">quī, aqua, lingua</td></tr>
                    <tr><td class="lat-cell">ch, ph, th</td><td>/kʰ/ /pʰ/ /tʰ/</td><td>送气清塞音（希腊借词），ph 非 /f/</td><td class="lat-cell">philosophia, theātrum</td></tr>
                    <tr><td class="lat-cell">gn</td><td>/ŋn/</td><td>g 发软腭鼻音 /ŋ/（类似 hang-nail）</td><td class="lat-cell">magnus /ˈmaŋ.nʊs/、rēgnum</td></tr>
                    <tr><td class="lat-cell">bs / bt</td><td>/ps/ /pt/</td><td>清辅音 s/t 前的 b 发生清化同化</td><td class="lat-cell">urbs /ʊrps/、obtineō /ɔp.ˈtɪ.nɛ.oː/</td></tr>
                    <tr><td class="lat-cell">词尾 -m</td><td>鼻化元音</td><td>古典口语中词尾 -m 使前元音鼻化且在元音前可省略</td><td class="lat-cell">Rōmam /ˈroː.mã/</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="callout callout-tip" style="margin-top:0.75rem;"><strong>标音体例说明：</strong>本站古典音标引擎采用 W. Sidney Allen《<em>Vox Latīna</em>》严式记音，以 <code>/ɪ, ɛ, ɔ, ʊ/</code> 标示较松弛的短元音（如 <em>Cicerō</em> <code>/ˈkɪ.kɛ.roː/</code>），部分传统教材则简记作宽式 <code>/ˈki.ke.roː/</code>，两者指向同一古典发音。</p>
            `
          },
          {
            heading: '3. 倒数第二音节重音法则（Lēx Paenultimae）',
            html: `
              <p>古典拉丁语的重音完全规则，由<strong>倒数第二个音节（paenultima）的轻重</strong>决定（永远不在最后一个音节，除附着词影响外）：</p>
              <div class="callout callout-tip">
                <span class="callout-title">三步定重音</span>
                1. <strong>双音节词</strong>：重音恒在第一音节（如 <span class="lat">Rṓma</span>、<span class="lat">páter</span>、<span class="lat">amṓ → ámo</span>）。<br/>
                2. <strong>三音节及以上词</strong>：看<strong>倒数第二个音节</strong>是否“重”（长）：<br/>
                &nbsp;&nbsp;• 若倒数第二音节含<strong>长元音</strong>、<strong>双元音</strong>，或元音后接<strong>两个及以上辅音（或 x/z）</strong>（闭音节），则该音节为<strong>重音节</strong>，重音落在此处：如 <span class="lat">amī́cus</span>（ī 长）、<span class="lat">magíster</span>（i 后接 st）、<span class="lat">Rōmā́nus</span>。<br/>
                &nbsp;&nbsp;• 若倒数第二音节为短元音开音节（轻音节），则重音前移至<strong>倒数第三音节</strong>：如 <span class="lat">Cícerō</span>（ce 短）、<span class="lat">pópulus</span>、<span class="lat">fácere</span>、<span class="lat">tenébrae / ténebrae</span>（塞音+流音 r/l 不必闭合前音节）。<br/>
                3. <strong>附着词（-que, -ne, -ve）</strong>：附着在词尾时，重音移至附着词前一个音节，如 <span class="lat">armáque</span>、<span class="lat">virúmque</span>。
              </div>
            `
          }
        ]
      },
      {
        id: 'phonology-classical-vs-ecclesiastical',
        title: '古典复原发音 vs. 教会拉丁语读音对比教学',
        latinTitle: 'Prōnūntiātiō Restitūta et Ecclēsiastica Comparātae',
        lead: '拉丁语绵延两千余年，当今学界与乐界并存两大核心语音体系：学术界研读罗马古典文学采用「古典复原发音」（Restitūta），而罗马天主教会礼仪、格里高利圣咏、古典圣乐（莫扎特/威尔第《安魂曲》等）及中世纪圣颂普遍采用意大利化的「教会拉丁发音」（Ecclēsiastica）。两者各有历史理据，切忌混读！',
        sections: [
          {
            heading: '1. 十二大核心音位差异对照表',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>拼写 / 音位</th><th>古典复原发音 (Restitūta)</th><th>教会拉丁发音 (Ecclēsiastica)</th><th>经典例词对比（古典 vs. 教会）</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="row-label">c（在 e, i, y, ae, oe 前）</td>
                      <td>恒读硬塞音 <strong>/k/</strong></td>
                      <td>腭化塞擦音 <strong>/tʃ/</strong>（如“奇/切”）</td>
                      <td class="lat-cell">Cicerō：/ˈkɪ.kɛ.roː/ vs. /ˈtʃi.tʃe.ro/<br/>caelum：/ˈkae̯.lʊm/ vs. /ˈtʃe.lum/</td>
                    </tr>
                    <tr>
                      <td class="row-label">g（在 e, i, y, ae, oe 前）</td>
                      <td>恒读硬浊音 <strong>/ɡ/</strong></td>
                      <td>腭化浊塞擦 <strong>/dʒ/</strong>（如英语 gym）</td>
                      <td class="lat-cell">rēgīna：/reːˈɡiː.na/ vs. /reˈdʒi.na/<br/>angelus：/ˈaŋ.ɡɛ.lʊs/ vs. /ˈan.dʒe.lus/</td>
                    </tr>
                    <tr>
                      <td class="row-label">sc / xc（在前元音前）</td>
                      <td><strong>/sk/</strong>、<strong>/k.sk/</strong></td>
                      <td><strong>/ʃ/</strong>（如英语 sh）、<strong>/k.ʃ/</strong></td>
                      <td class="lat-cell">sciō：/ˈskɪ.oː/ vs. /ˈʃi.o/<br/>excelsīs：/ɛks.ˈkɛl.siːs/ vs. /ek.ˈʃel.sis/</td>
                    </tr>
                    <tr>
                      <td class="row-label">ae / oe</td>
                      <td>双元音 <strong>/ae̯/</strong>、<strong>/oe̯/</strong></td>
                      <td>合并为单元音 <strong>/e/</strong>（/ɛ/）</td>
                      <td class="lat-cell">Caesar：/ˈkae̯.sar/ vs. /ˈtʃe.zar/<br/>poena：/ˈpoe̯.na/ vs. /ˈpe.na/</td>
                    </tr>
                    <tr>
                      <td class="row-label">v</td>
                      <td>双唇半元音 <strong>/w/</strong>（如 wine）</td>
                      <td>唇齿浊擦音 <strong>/v/</strong>（如 vine）</td>
                      <td class="lat-cell">vēnī, vīdī, vīcī：/ˈweː.niː ˈwiː.diː ˈwiː.kiː/<br/>教会：/ˈve.ni ˈvi.di ˈvi.tʃi/</td>
                    </tr>
                    <tr>
                      <td class="row-label">ti + 元音（非 s/t/x 后）</td>
                      <td>保持硬音 <strong>/ti/</strong></td>
                      <td>塞擦化为 <strong>/tsi/</strong>（如“次”）</td>
                      <td class="lat-cell">grātia：/ˈɡraː.ti.a/ vs. /ˈɡra.tsi.a/<br/>ōrātiō：/oːˈraː.ti.oː/ vs. /oˈra.tsi.o/</td>
                    </tr>
                    <tr>
                      <td class="row-label">gn</td>
                      <td>软腭鼻音+n <strong>/ŋn/</strong></td>
                      <td>意大利式硬腭鼻音 <strong>/ɲ/</strong>（如 lasagna）</td>
                      <td class="lat-cell">Agnus：/ˈaŋ.nʊs/ vs. /ˈa.ɲus/<br/>magnus：/ˈmaŋ.nʊs/ vs. /ˈma.ɲus/</td>
                    </tr>
                    <tr>
                      <td class="row-label">h（及 mihi / nihil）</td>
                      <td>轻吐气 <strong>/h/</strong></td>
                      <td>通常完全静音；但 <strong>mihi / nihil</strong> 习惯读作 <strong>/k/</strong></td>
                      <td class="lat-cell">homō：/ˈho.moː/ vs. /ˈo.mo/<br/>mihi：/ˈmi.hi/ vs. /ˈmi.ki/</td>
                    </tr>
                    <tr>
                      <td class="row-label">ph / ch / th（希腊借词）</td>
                      <td>送气清塞音 <strong>/pʰ, kʰ, tʰ/</strong></td>
                      <td><strong>ph → /f/</strong>，ch → /k/，th → /t/</td>
                      <td class="lat-cell">philosophia：/pʰi.lo.soˈpʰi.a/ vs. /fi.lo.zoˈfi.a/</td>
                    </tr>
                    <tr>
                      <td class="row-label">元音间 s</td>
                      <td>永远清音 <strong>/s/</strong></td>
                      <td>多浊化为 <strong>/z/</strong></td>
                      <td class="lat-cell">rosa：/ˈro.sa/ vs. /ˈro.za/<br/>miserēre：/mi.sɛˈreː.rɛ/ vs. /mi.zeˈre.re/</td>
                    </tr>
                    <tr>
                      <td class="row-label">元音音长（ā ē ī ō ū）</td>
                      <td><strong>严格辨义辨格</strong>（长音约两拍）</td>
                      <td>基本消融，仅凭重音决定音质长短</td>
                      <td class="lat-cell">rosā（夺格）vs. rosa（主格）在古典泾渭分明</td>
                    </tr>
                    <tr>
                      <td class="row-label">字母 i / j 与拼写</td>
                      <td><strong>无字母 j</strong>，一律作 i（/i/ 或 /j/）</td>
                      <td>后世礼仪文本常见 j（如 Jesu, cujus），仍读半元音 <strong>/j/</strong></td>
                      <td class="lat-cell">Iūlius /ˈjuː.lɪ.ʊs/；Jesu /ˈje.zu/</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 名句双体系实战对比（何时该用哪种发音？）',
            html: `
              <div class="callout callout-tip">
                <span class="callout-title">实用选用原则</span>
                • 诵读<strong>罗马共和国至早期帝国经典</strong>（恺撒、西塞罗、维吉尔、贺拉斯、奥维德、卡图卢斯、塞涅卡、李维）及分析诗歌定量格律时，推荐<strong>古典复原发音</strong>。<br/>
                • 诵读或演唱<strong>武加大圣经、格里高利圣咏、中世纪圣颂</strong>（如《震怒之日》《感恩赞》《布兰诗歌》）及巴洛克/古典声乐作品时，推荐<strong>教会拉丁发音</strong>。
              </div>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>名句原文（标注时期）</th><th>古典复原读音 (Restitūta)</th><th>教会拉丁读音 (Ecclēsiastica)</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span class="lat">Vēnī, vīdī, vīcī.</span><br/><small>（恺撒 · 古典）</small></td>
                      <td><code>/ˈweː.niː ˈwiː.diː ˈwiː.kiː/</code></td>
                      <td><code>/ˈve.ni ˈvi.di ˈvi.tʃi/</code></td>
                    </tr>
                    <tr>
                      <td><span class="lat">In principio erat Verbum.</span><br/><small>（武加大《约翰福音》· 晚期）</small></td>
                      <td><code>/ɪn priːŋˈkɪ.pɪ.oː ˈɛ.rat ˈwɛr.bʊm/</code></td>
                      <td><code>/in prinˈtʃi.pi.o ˈe.rat ˈver.bum/</code></td>
                    </tr>
                    <tr>
                      <td><span class="lat">Gloria in excelsis Deo, et in terra pax.</span><br/><small>（礼仪大荣耀颂 · 教会）</small></td>
                      <td><code>/ˈɡloː.rɪ.a ɪn ɛkˈskɛl.siːs ˈdɛ.oː .../</code></td>
                      <td><code>/ˈɡlo.ri.a in ekˈʃel.sis ˈde.o et in ˈter.ra paks/</code></td>
                    </tr>
                    <tr>
                      <td><span class="lat">Agnus Dei, qui tollis peccata mundi.</span><br/><small>（弥撒羔羊颂 · 教会）</small></td>
                      <td><code>/ˈaŋ.nʊs ˈdɛ.iː kʷiː ˈtɔl.lɪs .../</code></td>
                      <td><code>/ˈa.ɲus ˈde.i kwi ˈtol.lis pekˈka.ta ˈmun.di/</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '3. 交互式古典 vs. 教会读音实时对比器',
            html: `
              <p>在下方输入任意拉丁语单词或句子（可带或不带长音符），即时对比两种读音体系并自动拆解触发的音变规则：</p>
              <div class="pron-comparator" id="inlinePronComparator">
                <div class="pron-comp-bar">
                  <input type="text" id="pronCompInput" class="lab-input" style="flex:1;" value="Cicerō, Caesar, Rēgīna caelī, Agnus Deī, scientia, grātia" placeholder="输入任意拉丁词或句子，如 Vēnī vīdī vīcī / Gloria in excelsis Deo…" />
                  <div class="pron-presets">
                    <button class="hint-chip" data-pron-preset="Vēnī, vīdī, vīcī">Vēnī, vīdī, vīcī</button>
                    <button class="hint-chip" data-pron-preset="Cicerō et Caesar">Cicerō et Caesar</button>
                    <button class="hint-chip" data-pron-preset="Gloria in excelsis Deo">Gloria in excelsis Deo</button>
                    <button class="hint-chip" data-pron-preset="Agnus Dei, miserere nobis">Agnus Dei</button>
                    <button class="hint-chip" data-pron-preset="Dies irae, rex tremendae majestatis">Dies irae</button>
                  </div>
                </div>
                <div class="pron-comp-output" id="pronCompOutput"></div>
              </div>
            `
          }
        ]
      },
      {
        id: 'phonology-historical-evolution',
        title: '历史拉丁语分期：古典、晚期圣经与中世纪演变',
        latinTitle: 'Aetātēs Linguae Latīnae',
        lead: '本站原著区除严格古典正字（长元音+无 j）的罗马经典外，亦忠实收录圣经武加大译本、中世纪诗歌与拉丁圣颂的原始历史文本。了解不同时期的语言演进，能让你自如跨越千年文献。',
        sections: [
          {
            heading: '拉丁语四大历史形态对照',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>历史时期</th><th>年代与代表文献</th><th>语音与正字特征</th><th>语法与韵律演进</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="row-label">古典拉丁语<br/>(Latīnitās Classica)</td>
                      <td>前 1 世纪 – 公元 1 世纪<br/>恺撒、西塞罗、维吉尔、贺拉斯、奥维德、塞涅卡</td>
                      <td>长短元音严格辨义；无字母 j；保留双元音 ae/oe；c/g 恒硬音。</td>
                      <td>AcI 间接陈述、精密虚拟式从句、定量长短格诗歌（六步长短格等）。</td>
                    </tr>
                    <tr>
                      <td class="row-label">晚期 / 圣经拉丁语<br/>(Latīnitās Sera / Vulgata)</td>
                      <td>公元 3 – 6 世纪<br/>圣哲罗姆《武加大圣经》、奥古斯丁、《感恩赞》</td>
                      <td>元音长短逐渐弱化；引入大量希腊与希伯来语借词（angelus, abyssus, Sabaoth）。</td>
                      <td>出现 <strong>dixit quod / quia</strong> 替代古典 AcI；介词用法扩展（de/in）；平行句式受希伯来圣经熏陶。</td>
                    </tr>
                    <tr>
                      <td class="row-label">中世纪拉丁语<br/>(Latīnitās Mediaevalis)</td>
                      <td>公元 6 – 14 世纪<br/>《布兰诗歌》《歌利亚忏悔》《震怒之日》《造物圣神》</td>
                      <td>常见 ae → e 单化拼写、michi=mihi、ci/ti 混写、后世传本普遍使用 j 区分辅音 i。</td>
                      <td>诗歌从古典定量长短格转向<strong>重音节拍 + 尾韵（押韵）</strong>，节奏铿锵宜歌！</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: 'ch2',
    roman: 'II',
    title: '名词变格法与格句法',
    latinTitle: 'Dēclīnātiō Nōminum et Cāsūs',
    lessons: [
      {
        id: 'noun-overview',
        title: '名词三要素与五大变格法总览',
        latinTitle: 'Genus, Numerus, Cāsus et Quīnque Dēclīnātiōnēs',
        lead: '拉丁语是高度屈折的综合语，语序灵活，句子成分不靠位置，而靠名词、代词与形容词词尾的“格”（Cāsus）来表达。掌握每个名词的字典登录项是学好拉丁语的第一把钥匙。',
        sections: [
          {
            heading: '1. 字典中如何记住一个拉丁名词？',
            html: `
              <p>记忆拉丁名词必须记住三项完整信息：<strong>单数主格 + 单数属格 + 词性（阳性 m. / 阴性 f. / 中性 n.）</strong>。例如：<span class="lat">rēx, rēgis (m.)</span>（国王）。</p>
              <div class="callout callout-classical">
                <span class="callout-title">黄金法则：单数属格（Genitīvus Singulāris）决定变格法与词干！</span>
                去掉单数属格词尾，即得该名词的<strong>真正词干（Stem）</strong>；单数属格词尾本身唯一标定了该词所属的变格法：
              </div>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>变格法</th><th>单数属格词尾</th><th>主格常见词尾</th><th>典型词性分布</th><th>典范词例</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">第一变格 (I)</td><td class="lat-cell">-<span class="end">ae</span></td><td class="lat-cell">-a</td><td>绝大多数为阴性（少数职业阳性：poēta, agricola, nauta）</td><td class="lat-cell">puella, puell<span class="end">ae</span> (f.)</td></tr>
                    <tr><td class="row-label">第二变格 (II)</td><td class="lat-cell">-<span class="end">ī</span></td><td class="lat-cell">-us, -er (m.); -um (n.)</td><td>阳性与中性为主（少数树名/地名为阴性）</td><td class="lat-cell">dominus, domin<span class="end">ī</span> (m.); bellum, bell<span class="end">ī</span> (n.)</td></tr>
                    <tr><td class="row-label">第三变格 (III)</td><td class="lat-cell">-<span class="end">is</span></td><td class="lat-cell">多样（辅音干 / i-干）</td><td>阳、阴、中三性皆极丰富</td><td class="lat-cell">rēx, rēg<span class="end">is</span> (m.); corpus, corpor<span class="end">is</span> (n.)</td></tr>
                    <tr><td class="row-label">第四变格 (IV)</td><td class="lat-cell">-<span class="end">ūs</span></td><td class="lat-cell">-us (m./f.); -ū (n.)</td><td>主要为阳性（manus, domus 为阴性；cornū, genū 为中性）</td><td class="lat-cell">senātus, senāt<span class="end">ūs</span> (m.); cornū, corn<span class="end">ūs</span> (n.)</td></tr>
                    <tr><td class="row-label">第五变格 (V)</td><td class="lat-cell">-<span class="end">ēī</span> / -<span class="end">eī</span></td><td class="lat-cell">-ēs</td><td>几乎全为阴性（diēs 通常为阳性，指特定日期可作阴性）</td><td class="lat-cell">rēs, r<span class="end">eī</span> (f.); diēs, di<span class="end">ēī</span> (m./f.)</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 贯穿全体系的两条万能铁律',
            html: `
              <div class="callout callout-tip">
                <span class="callout-title">万能铁律一：中性名词法则（所有变格法无一例外！）</span>
                1. 任何中性名词（及中性形容词、代词）的<strong>宾格永远等于主格</strong>（单复数皆然）。<br/>
                2. 任何中性名词的<strong>复数主格与复数宾格永远以 -a 结尾</strong>（如 <span class="lat">bella, corpora, maria, cornua</span>）。
              </div>
              <div class="callout callout-warn">
                <span class="callout-title">万能铁律二：复数与格 = 复数夺格</span>
                在全部五大变格法中，<strong>复数与格（Dat. Pl.）永远与复数夺格（Abl. Pl.）同形</strong>：第一/二变格为 <span class="lat">-īs</span>（少数阴性词如 <span class="lat">fīlia / dea</span> 作 <span class="lat">-ābus</span>），第三/四变格为 <span class="lat">-ibus</span>（少数第四变格词如 <span class="lat">arcus / lacus</span> 作 <span class="lat">-ubus</span>），第五变格为 <span class="lat">-ēbus</span>。
              </div>
            `
          }
        ]
      },
      {
        id: 'noun-decl1-2',
        title: '第一变格法与第二变格法',
        latinTitle: 'Dēclīnātiō Prīma et Secunda',
        lead: '第一变格法（ā-干）与第二变格法（o-干）构成了拉丁语名词与形容词最基础的骨架，规则清晰而工整。',
        sections: [
          {
            heading: '1. 第一变格法（ā-干）：puella, puellae (f. 少女)',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格 (Cāsus)</th><th>单数 (Singulāris)</th><th>复数 (Plūrālis)</th><th>核心辨析</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">主格 (Nom.)</td><td class="lat-cell">puell<span class="end">a</span></td><td class="lat-cell">puell<span class="end">ae</span></td><td>短 -a（区别于夺格长 -ā！）</td></tr>
                    <tr><td class="row-label">属格 (Gen.)</td><td class="lat-cell">puell<span class="end">ae</span></td><td class="lat-cell">puell<span class="end">ārum</span></td><td>-ae 兼充单属、单与、复主三格</td></tr>
                    <tr><td class="row-label">与格 (Dat.)</td><td class="lat-cell">puell<span class="end">ae</span></td><td class="lat-cell">puell<span class="end">īs</span></td><td><span class="lat">fīlia / dea</span> 等阴性词复数与/夺格作 <span class="lat">fīliābus, deābus</span> 以别于阳性 <span class="lat">fīliīs, dīs</span></td></tr>
                    <tr><td class="row-label">宾格 (Acc.)</td><td class="lat-cell">puell<span class="end">am</span></td><td class="lat-cell">puell<span class="end">ās</span></td><td>长 -ās</td></tr>
                    <tr><td class="row-label">夺格 (Abl.)</td><td class="lat-cell">puell<span class="end">ā</span></td><td class="lat-cell">puell<span class="end">īs</span></td><td><strong>必须标长音 -ā</strong></td></tr>
                    <tr><td class="row-label">呼格 (Voc.)</td><td class="lat-cell">puell<span class="end">a</span></td><td class="lat-cell">puell<span class="end">ae</span></td><td>与主格同形</td></tr>
                  </tbody>
                </table>
              </div>
              <p><strong>经典阳性例外（PAIN 助记）：</strong><span class="lat">poēta</span>（诗人）、<span class="lat">agricola</span>（农夫）、<span class="lat">incola</span>（居民）、<span class="lat">nauta</span>（水手）、<span class="lat">pīrāta</span>（海盗）虽属第一变格，但语法词性为<strong>阳性</strong>，搭配阳性形容词（如 <span class="lat">poēta bonus</span>）。</p>
            `
          },
          {
            heading: '2. 第二变格法（o-干）：-us, -er（阳性）与 -um（中性）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>dominus (m. 主人)</th><th>puer (m. 男孩)</th><th>ager (m. 田野)</th><th>bellum (n. 战争)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">单数主格</td><td class="lat-cell">domin<span class="end">us</span></td><td class="lat-cell">puer</td><td class="lat-cell">ager</td><td class="lat-cell">bell<span class="end">um</span></td></tr>
                    <tr><td class="row-label">单数属格</td><td class="lat-cell">domin<span class="end">ī</span></td><td class="lat-cell">puer<span class="end">ī</span></td><td class="lat-cell">agr<span class="end">ī</span></td><td class="lat-cell">bell<span class="end">ī</span></td></tr>
                    <tr><td class="row-label">单数与格</td><td class="lat-cell">domin<span class="end">ō</span></td><td class="lat-cell">puer<span class="end">ō</span></td><td class="lat-cell">agr<span class="end">ō</span></td><td class="lat-cell">bell<span class="end">ō</span></td></tr>
                    <tr><td class="row-label">单数宾格</td><td class="lat-cell">domin<span class="end">um</span></td><td class="lat-cell">puer<span class="end">um</span></td><td class="lat-cell">agr<span class="end">um</span></td><td class="lat-cell">bell<span class="end">um</span></td></tr>
                    <tr><td class="row-label">单数夺格</td><td class="lat-cell">domin<span class="end">ō</span></td><td class="lat-cell">puer<span class="end">ō</span></td><td class="lat-cell">agr<span class="end">ō</span></td><td class="lat-cell">bell<span class="end">ō</span></td></tr>
                    <tr><td class="row-label">单数呼格</td><td class="lat-cell">domin<span class="end">e</span></td><td class="lat-cell">puer</td><td class="lat-cell">ager</td><td class="lat-cell">bell<span class="end">um</span></td></tr>
                    <tr><td class="row-label">复数主格</td><td class="lat-cell">domin<span class="end">ī</span></td><td class="lat-cell">puer<span class="end">ī</span></td><td class="lat-cell">agr<span class="end">ī</span></td><td class="lat-cell">bell<span class="end">a</span></td></tr>
                    <tr><td class="row-label">复数属格</td><td class="lat-cell">domin<span class="end">ōrum</span></td><td class="lat-cell">puer<span class="end">ōrum</span></td><td class="lat-cell">agr<span class="end">ōrum</span></td><td class="lat-cell">bell<span class="end">ōrum</span></td></tr>
                    <tr><td class="row-label">复数与/夺</td><td class="lat-cell">domin<span class="end">īs</span></td><td class="lat-cell">puer<span class="end">īs</span></td><td class="lat-cell">agr<span class="end">īs</span></td><td class="lat-cell">bell<span class="end">īs</span></td></tr>
                    <tr><td class="row-label">复数宾格</td><td class="lat-cell">domin<span class="end">ōs</span></td><td class="lat-cell">puer<span class="end">ōs</span></td><td class="lat-cell">agr<span class="end">ōs</span></td><td class="lat-cell">bell<span class="end">a</span></td></tr>
                  </tbody>
                </table>
              </div>
              <div class="callout callout-tip">
                <span class="callout-title">第二变格特别注意：呼格 -e 与 -ī</span>
                1. 只有第二变格单数以 <code>-us</code> 结尾的词，呼格才异于主格，作 <strong>-e</strong>（如 <span class="lat">Mārce!</span>、<span class="lat">Brūte!</span>）。<br/>
                2. 以 <code>-ius</code> 结尾的罗马人名及 <span class="lat">fīlius</span>（儿子）、<span class="lat">genius</span>，其单数呼格缩合为 <strong>-ī</strong>（且重音不变）：<span class="lat">Iūlius → Iūlī!</span>、<span class="lat">Lūcilius → Lūcilī!</span>、<span class="lat">fīlius → fīlī!</span>（物主代词 <span class="lat">meus</span> 呼格作 <span class="lat">mī</span>，故塞涅卡信首写 <span class="lat">mī Lūcilī</span>）。<br/>
                3. <span class="lat">vir, virī</span>（男子、英雄）变格同 <span class="lat">puer</span>：<span class="lat">vir, virī, virō, virum, virō; virī, virōrum, virīs, virōs, virīs</span>。
              </div>
            `
          }
        ]
      },
      {
        id: 'noun-decl3',
        title: '第三变格法（辅音干与 i-干）',
        latinTitle: 'Dēclīnātiō Tertia',
        lead: '第三变格法是古典拉丁语词汇量最大、表现力最丰富的变格法，囊括大量核心抽象名词与历史政治词汇（rēx, cīvis, urbs, virtūs, tempus, corpus）。',
        sections: [
          {
            heading: '1. 标准辅音干变格（阳性/阴性 vs. 中性）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>rēx, rēgis (m. 国王)</th><th>virtūs, virtūtis (f. 美德)</th><th>corpus, corporis (n. 身体)</th><th>nōmen, nōminis (n. 名字)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">单数主格</td><td class="lat-cell">rēx</td><td class="lat-cell">virtūs</td><td class="lat-cell">corpus</td><td class="lat-cell">nōmen</td></tr>
                    <tr><td class="row-label">单数属格</td><td class="lat-cell">rēg<span class="end">is</span></td><td class="lat-cell">virtūt<span class="end">is</span></td><td class="lat-cell">corpor<span class="end">is</span></td><td class="lat-cell">nōmin<span class="end">is</span></td></tr>
                    <tr><td class="row-label">单数与格</td><td class="lat-cell">rēg<span class="end">ī</span></td><td class="lat-cell">virtūt<span class="end">ī</span></td><td class="lat-cell">corpor<span class="end">ī</span></td><td class="lat-cell">nōmin<span class="end">ī</span></td></tr>
                    <tr><td class="row-label">单数宾格</td><td class="lat-cell">rēg<span class="end">em</span></td><td class="lat-cell">virtūt<span class="end">em</span></td><td class="lat-cell">corpus</td><td class="lat-cell">nōmen</td></tr>
                    <tr><td class="row-label">单数夺格</td><td class="lat-cell">rēg<span class="end">e</span></td><td class="lat-cell">virtūt<span class="end">e</span></td><td class="lat-cell">corpor<span class="end">e</span></td><td class="lat-cell">nōmin<span class="end">e</span></td></tr>
                    <tr><td class="row-label">复数主格</td><td class="lat-cell">rēg<span class="end">ēs</span></td><td class="lat-cell">virtūt<span class="end">ēs</span></td><td class="lat-cell">corpor<span class="end">a</span></td><td class="lat-cell">nōmin<span class="end">a</span></td></tr>
                    <tr><td class="row-label">复数属格</td><td class="lat-cell">rēg<span class="end">um</span></td><td class="lat-cell">virtūt<span class="end">um</span></td><td class="lat-cell">corpor<span class="end">um</span></td><td class="lat-cell">nōmin<span class="end">um</span></td></tr>
                    <tr><td class="row-label">复数与/夺</td><td class="lat-cell">rēg<span class="end">ibus</span></td><td class="lat-cell">virtūt<span class="end">ibus</span></td><td class="lat-cell">corpor<span class="end">ibus</span></td><td class="lat-cell">nōmin<span class="end">ibus</span></td></tr>
                    <tr><td class="row-label">复数宾格</td><td class="lat-cell">rēg<span class="end">ēs</span></td><td class="lat-cell">virtūt<span class="end">ēs</span></td><td class="lat-cell">corpor<span class="end">a</span></td><td class="lat-cell">nōmin<span class="end">a</span></td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 第三变格 i-干（I-Stems）判别法与范式',
            html: `
              <p>第三变格中有一大类词属于历史上的 <strong>i-干</strong>，它们与辅音干的差别主要集中在<strong>复数属格 -ium</strong>（中性还涉及<strong>单数夺格 -ī</strong>、<strong>复数主宾格 -ia</strong>）。三大判别标准如下：</p>
              <div class="callout callout-warn">
                <span class="callout-title">如何快速识别第三变格 i-干？</span>
                1. <strong>等音节型（Parisyllabic）</strong>：阳/阴性名词，主格以 <code>-is</code> 或 <code>-ēs</code> 结尾，且主格与属格音节数相等（如 <span class="lat">cīvis, cīvis</span> 公民；<span class="lat">hostis, hostis</span> 敌人；<span class="lat">nūbēs, nūbis</span> 云）。<em>例外：pater, māter, frāter, iuvenis, senex, canis, pānis, sēdēs 为非 i-干（复属 -um）。</em><br/>
                2. <strong>双辅音单音节型</strong>：单音节主格以 <code>-s</code> 或 <code>-x</code> 结尾，且词干末有两个辅音（如 <span class="lat">urbs, urbis</span> 城市；<span class="lat">mōns, montis</span> 山；<span class="lat">gēns, gentis</span> 部族；<span class="lat">nox, noctis</span> 夜；<span class="lat">pars, partis</span> 部分）。<br/>
                3. <strong>纯中性 i-干</strong>：中性主格以 <code>-e</code>、<code>-al</code>、<code>-ar</code> 结尾（如 <span class="lat">mare, maris</span> 海；<span class="lat">animal, animālis</span> 动物；<span class="lat">exemplar, exemplāris</span> 范例）。
              </div>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>cīvis, cīvis (m./f. 公民)</th><th>urbs, urbis (f. 城市)</th><th>mare, maris (n. 海洋)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">单数主/属</td><td class="lat-cell">cīv<span class="end">is</span> / cīv<span class="end">is</span></td><td class="lat-cell">urbs / urb<span class="end">is</span></td><td class="lat-cell">mar<span class="end">e</span> / mar<span class="end">is</span></td></tr>
                    <tr><td class="row-label">单数与/宾</td><td class="lat-cell">cīv<span class="end">ī</span> / cīv<span class="end">em</span></td><td class="lat-cell">urb<span class="end">ī</span> / urb<span class="end">em</span></td><td class="lat-cell">mar<span class="end">ī</span> / mar<span class="end">e</span></td></tr>
                    <tr><td class="row-label">单数夺格</td><td class="lat-cell">cīv<span class="end">e</span> (偶作 -ī)</td><td class="lat-cell">urb<span class="end">e</span></td><td class="lat-cell">mar<span class="end">ī</span></td></tr>
                    <tr><td class="row-label">复数主格</td><td class="lat-cell">cīv<span class="end">ēs</span></td><td class="lat-cell">urb<span class="end">ēs</span></td><td class="lat-cell">mar<span class="end">ia</span></td></tr>
                    <tr><td class="row-label">复数属格</td><td class="lat-cell">cīv<span class="end">ium</span></td><td class="lat-cell">urb<span class="end">ium</span></td><td class="lat-cell">mar<span class="end">ium</span></td></tr>
                    <tr><td class="row-label">复数与/夺</td><td class="lat-cell">cīv<span class="end">ibus</span></td><td class="lat-cell">urb<span class="end">ibus</span></td><td class="lat-cell">mar<span class="end">ibus</span></td></tr>
                    <tr><td class="row-label">复数宾格</td><td class="lat-cell">cīv<span class="end">ēs</span> (古典亦见 cīv<span class="end">īs</span>)</td><td class="lat-cell">urb<span class="end">ēs</span> (亦见 urb<span class="end">īs</span>)</td><td class="lat-cell">mar<span class="end">ia</span></td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      },
      {
        id: 'noun-decl4-5',
        title: '第四、第五变格法与重要不规则名词',
        latinTitle: 'Dēclīnātiō Quārta, Quīnta et Irrēgulāria',
        lead: '第四变格法（u-干）与第五变格法（ē-干）词数较少，但包含大量极高频词（senātus, exercitus, manus, domus, rēs, diēs, fidēs, spēs）。',
        sections: [
          {
            heading: '1. 第四变格法（u-干）与第五变格法（ē-干）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>senātus (IV m. 元老院)</th><th>cornū (IV n. 角/军翼)</th><th>diēs (V m./f. 日)</th><th>rēs (V f. 事物/国家)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">单数主格</td><td class="lat-cell">senāt<span class="end">us</span></td><td class="lat-cell">corn<span class="end">ū</span></td><td class="lat-cell">di<span class="end">ēs</span></td><td class="lat-cell">r<span class="end">ēs</span></td></tr>
                    <tr><td class="row-label">单数属格</td><td class="lat-cell">senāt<span class="end">ūs</span></td><td class="lat-cell">corn<span class="end">ūs</span></td><td class="lat-cell">di<span class="end">ēī</span></td><td class="lat-cell">r<span class="end">eī</span></td></tr>
                    <tr><td class="row-label">单数与格</td><td class="lat-cell">senāt<span class="end">uī</span></td><td class="lat-cell">corn<span class="end">ū</span></td><td class="lat-cell">di<span class="end">ēī</span></td><td class="lat-cell">r<span class="end">eī</span></td></tr>
                    <tr><td class="row-label">单数宾格</td><td class="lat-cell">senāt<span class="end">um</span></td><td class="lat-cell">corn<span class="end">ū</span></td><td class="lat-cell">di<span class="end">em</span></td><td class="lat-cell">r<span class="end">em</span></td></tr>
                    <tr><td class="row-label">单数夺格</td><td class="lat-cell">senāt<span class="end">ū</span></td><td class="lat-cell">corn<span class="end">ū</span></td><td class="lat-cell">di<span class="end">ē</span></td><td class="lat-cell">r<span class="end">ē</span></td></tr>
                    <tr><td class="row-label">复数主格</td><td class="lat-cell">senāt<span class="end">ūs</span></td><td class="lat-cell">corn<span class="end">ua</span></td><td class="lat-cell">di<span class="end">ēs</span></td><td class="lat-cell">r<span class="end">ēs</span></td></tr>
                    <tr><td class="row-label">复数属格</td><td class="lat-cell">senāt<span class="end">uum</span></td><td class="lat-cell">corn<span class="end">uum</span></td><td class="lat-cell">di<span class="end">ērum</span></td><td class="lat-cell">r<span class="end">ērum</span></td></tr>
                    <tr><td class="row-label">复数与/夺</td><td class="lat-cell">senāt<span class="end">ibus</span></td><td class="lat-cell">corn<span class="end">ibus</span></td><td class="lat-cell">di<span class="end">ēbus</span></td><td class="lat-cell">r<span class="end">ēbus</span></td></tr>
                    <tr><td class="row-label">复数宾格</td><td class="lat-cell">senāt<span class="end">ūs</span></td><td class="lat-cell">corn<span class="end">ua</span></td><td class="lat-cell">di<span class="end">ēs</span></td><td class="lat-cell">r<span class="end">ēs</span></td></tr>
                  </tbody>
                </table>
              </div>
              <p><strong>第五变格音长精细规则：</strong>单数属/与格在<strong>元音后</strong>为长 <strong>-ēī</strong>（如 <span class="lat">diēī, aciēī</span>），在<strong>辅音后</strong>为短 <strong>-eī</strong>（如 <span class="lat">reī, fideī, speī</span>）。名言 <span class="lat">rēs pūblica</span>（共和国）由两个词组成，变格时两词同步变化（如 <span class="lat">reī pūblicae, rem pūblicam, rē pūblicā</span>）。</p>
            `
          },
          {
            heading: '2. 必背五大不规则名词',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>名词</th><th>单数（主/属/与/宾/夺）</th><th>复数（主/属/与夺/宾）</th><th>特别提示</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">vīs (f. 力量；复数 体力/军力)</td><td class="lat-cell">vīs, (vīs), (vī), vim, vī</td><td class="lat-cell">vīrēs, vīrium, vīribus, vīrēs</td><td>单数属/与格极罕用；切勿与 vir（男子）混淆</td></tr>
                    <tr><td class="row-label">domus (f. 家宅)</td><td class="lat-cell">domus, domūs, domuī, domum, domō</td><td class="lat-cell">domūs, domuum/domōrum, domibus, domōs/domūs</td><td>第二/四变格混合；方位格 <strong>domī</strong>（在家）</td></tr>
                    <tr><td class="row-label">deus (m. 神)</td><td class="lat-cell">deus, deī, deō, deum, deō</td><td class="lat-cell">dī (diī), deōrum/deum, dīs (diīs), deōs</td><td>古典散文复数主/与夺常作 dī, dīs</td></tr>
                    <tr><td class="row-label">Iuppiter (m. 朱庇特)</td><td class="lat-cell">Iuppiter, Iovis, Iovī, Iovem, Iove</td><td class="lat-cell">—</td><td>无 j！词干为 Iov-</td></tr>
                    <tr><td class="row-label">nēmō (m./f. 无人)</td><td class="lat-cell">nēmō, nūllīus, nēminī, nēminem, nūllō</td><td class="lat-cell">—</td><td>属格与夺格借用 nūllus 的形式</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      },
      {
        id: 'noun-cases',
        title: '六格与方位格的核心句法大全',
        latinTitle: 'Syntaxis Cāsuum',
        lead: '熟背词尾只是第一步，真正读懂恺撒、西塞罗与维吉尔，关键在于识别每个格在语境中的精确句法功能。',
        sections: [
          {
            heading: '1. 主格、属格、与格、宾格、呼格与方位格',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>核心用法分类</th><th>古典例句与解析</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="row-label">主格<br/>Nōminātīvus</td>
                      <td>① 句子主语<br/>② 系动词（sum, fīō, videor 等）后的表语</td>
                      <td><span class="lat">Gallia est omnis dīvīsa.</span>（高卢整体分为……）<br/><span class="lat">Cicerō cōnsul creātus est.</span>（西塞罗被选为执政官）</td>
                    </tr>
                    <tr>
                      <td class="row-label">属格<br/>Genitīvus</td>
                      <td>① 所有属格（……的）<br/>② 部分属格（……之中，常与 multum, satis, plūs, nihil 连用）<br/>③ 客观属格 / 主观属格（amor patriae 对祖国的爱）<br/>④ 性质/描述属格（vir magnae virtūtis 德行高尚之人）<br/>⑤ 价值属格（magnī aestimāre 高度看重）</td>
                      <td><span class="lat">Satis ēloquentiae, sapientiae parum.</span>（口才颇足，智慧甚寡 — 部分属格）<br/><span class="lat">Timor hostium</span>（主观：敌人的恐惧 / 客观：对敌人的恐惧）</td>
                    </tr>
                    <tr>
                      <td class="row-label">与格<br/>Datīvus</td>
                      <td>① 间接宾语（给、告诉、展示）<br/>② 特殊动词宾语（crēdō, pāreō, noceō, studeō, persuādeō, imperō, ignōscō, faveō, placeō）<br/>③ 复合动词与格（praesum, praeferō, occurrō）<br/>④ 拥有与格（Mihi est liber 我有书）<br/>⑤ 利害关系与格 & 双与格（目的+对象）<br/>⑥ 动形词施事与格（mihi faciendum est）</td>
                      <td><span class="lat">Lēgibus pārēmus.</span>（我们服从法律）<br/><span class="lat">Mihi nōmen est Mārcus.</span>（我名叫马库斯）<br/><span class="lat">Hoc mihi cūrae est.</span>（此事令我挂怀 — 双与格）</td>
                    </tr>
                    <tr>
                      <td class="row-label">宾格<br/>Accūsātīvus</td>
                      <td>① 及物动词直接宾语<br/>② 运动趋向（ad/in + 宾格；城镇与 domus/rūs 省介词）<br/>③ 时间延续与空间距离（无介词！trēs diēs 持续三天）<br/>④ 间接陈述 AcI 主语<br/>⑤ 惊叹宾格（Ō tempora! Ō mōrēs!）<br/>⑥ 方面/希腊式宾格（诗歌常见）</td>
                      <td><span class="lat">Rōmam vēnit.</span>（他来到罗马 — 城镇名省 ad）<br/><span class="lat">Multōs annōs vīxit.</span>（他活了许多年）<br/><span class="lat">Ō fortūnātam Rōmam!</span>（多么幸运的罗马啊！）</td>
                    </tr>
                    <tr>
                      <td class="row-label">呼格与方位格<br/>Voc. / Loc.</td>
                      <td>① 呼格用于直接称呼<br/>② 方位格（Locātīvus）专用于<strong>城镇、小岛</strong>及 <span class="lat">domus, rūs, humus</span>：一/二变格单数形似属格，其余形似夺格</td>
                      <td><span class="lat">Rōmae</span>（在罗马）、<span class="lat">Corinthī</span>（在科林斯）、<span class="lat">Athēnīs</span>（在雅典）、<span class="lat">Karthāginī/Karthāgine</span>、<span class="lat">domī</span>（在家）、<span class="lat">rūrī</span>（在乡间）、<span class="lat">humī</span>（在地上）</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 夺格（Ablātīvus）核心十大用法精要',
            html: `
              <p>夺格是拉丁语最具特色的格，由原始印欧语的<strong>离格（from）</strong>、<strong>工具格（with/by）</strong>与<strong>方位格（in/at）</strong>三格合流而成。判断是否带介词是掌握夺格的关键：</p>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>夺格类别</th><th>是否用介词</th><th>古典例词与译法</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">工具/手段夺格</td><td><strong>无介词</strong></td><td><span class="lat">gladiō pugnāre</span>（用剑战斗）、<span class="lat">oculīs vidēre</span>（亲眼所见）</td></tr>
                    <tr><td class="row-label">施事者夺格</td><td><strong>ā / ab + 人</strong>（配被动语态）</td><td><span class="lat">ā Caesare victus</span>（被恺撒击败）</td></tr>
                    <tr><td class="row-label">伴随夺格</td><td><strong>cum + 人</strong></td><td><span class="lat">cum amīcīs venīre</span>（与朋友同来）</td></tr>
                    <tr><td class="row-label">方式夺格</td><td>cum（若有形容词修饰可省略 cum）</td><td><span class="lat">cum cūrā / magnā (cum) cūrā</span>（极为细心地）</td></tr>
                    <tr><td class="row-label">分离/来源夺格</td><td>ā/ab, dē, ē/ex（表缺乏/免除动词常省）</td><td><span class="lat">metū līberāre</span>（使免于恐惧）、<span class="lat">ex urbe exīre</span></td></tr>
                    <tr><td class="row-label">时间点/时间段内</td><td><strong>无介词</strong></td><td><span class="lat">eō diē</span>（在那一天）、<span class="lat">tribus hōrīs</span>（在三小时之内）</td></tr>
                    <tr><td class="row-label">方面/限定夺格</td><td><strong>无介词</strong></td><td><span class="lat">linguā, īnstitūtīs, lēgibus differunt</span>（在语言、制度、法律方面不同）</td></tr>
                    <tr><td class="row-label">比较夺格</td><td><strong>无介词</strong>（替代 quam + 主/宾格）</td><td><span class="lat">lūce clāriōra</span>（比光明更清晰）</td></tr>
                    <tr><td class="row-label">差度夺格</td><td><strong>无介词</strong>（配比较级）</td><td><span class="lat">multō melior</span>（好得多）、<span class="lat">paulō post</span>（稍后）</td></tr>
                    <tr><td class="row-label">PUFF-V 动词夺格</td><td><strong>无介词</strong>（配 5 个异态动词）</td><td><span class="lat">potior, ūtor, fruor, fungor, vēscor</span> 接夺格宾语（如 <span class="lat">patientiā abūtēre</span>）</td></tr>
                    <tr><td class="row-label">独立夺格</td><td><strong>无介词</strong>（名词+分词独立结构）</td><td><span class="lat">urbe captā</span>（城陷之后）、<span class="lat">Caesare duce</span>（在恺撒统率下）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: 'ch3',
    roman: 'III',
    title: '形容词、副词与比较级',
    latinTitle: 'Adiectīva et Adverbia',
    lessons: [
      {
        id: 'adj-declension',
        title: '第一/二类与第三类形容词及 ŪNUS NAUTA',
        latinTitle: 'Dēclīnātiō Adiectīvōrum',
        lead: '拉丁语形容词必须与所修饰名词在性、数、格三方面完全一致（但变格法不必相同！例如 poēta bonus：名词第一变格阳性，形容词第二变格阳性）。',
        sections: [
          {
            heading: '1. 第一/二类形容词（-us, -a, -um 及 -er 型）',
            html: `
              <p>阳性按第二变格 <code>-us/-er</code>，阴性按第一变格 <code>-a</code>，中性按第二变格 <code>-um</code>：</p>
              <div class="example-list">
                <div class="example-item"><span class="example-lat">bonus, bona, bonum</span><span class="example-zh">好的（词干 bon-）</span></div>
                <div class="example-item"><span class="example-lat">līber, lībera, līberum</span><span class="example-zh">自由的（保留 e，同 puer）</span></div>
                <div class="example-item"><span class="example-lat">pulcher, pulchra, pulchrum</span><span class="example-zh">美丽的（脱落 e，同 ager）</span></div>
              </div>
            `
          },
          {
            heading: '2. 第三类形容词（纯 i-干特征！）',
            html: `
              <p>除比较级与极少数词（如 <span class="lat">vetus, pauper, dīves</span>）外，第三类形容词<strong>全属纯 i-干</strong>：单数夺格恒为 <strong>-ī</strong>，中性复数主宾格恒为 <strong>-ia</strong>，复数属格恒为 <strong>-ium</strong>。</p>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>类型</th><th>单数主格（阳/阴/中）</th><th>单数属格</th><th>单数夺格</th><th>复数主格（阳阴/中）</th><th>复数属格</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">三尾型</td><td class="lat-cell">ācer, ācris, ācre（锐利的）</td><td class="lat-cell">ācr<span class="end">is</span></td><td class="lat-cell">ācr<span class="end">ī</span></td><td class="lat-cell">ācr<span class="end">ēs</span> / ācr<span class="end">ia</span></td><td class="lat-cell">ācr<span class="end">ium</span></td></tr>
                    <tr><td class="row-label">二尾型（最常见）</td><td class="lat-cell">fortis, fortis, forte（勇敢的）</td><td class="lat-cell">fort<span class="end">is</span></td><td class="lat-cell">fort<span class="end">ī</span></td><td class="lat-cell">fort<span class="end">ēs</span> / fort<span class="end">ia</span></td><td class="lat-cell">fort<span class="end">ium</span></td></tr>
                    <tr><td class="row-label">一尾型</td><td class="lat-cell">fēlīx（幸运的）；ingēns（巨大的）</td><td class="lat-cell">fēlīc<span class="end">is</span>；ingent<span class="end">is</span></td><td class="lat-cell">fēlīc<span class="end">ī</span>；ingent<span class="end">ī</span></td><td class="lat-cell">fēlīc<span class="end">ēs</span> / fēlīc<span class="end">ia</span></td><td class="lat-cell">fēlīc<span class="end">ium</span></td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '3. 九个特殊代词性形容词（ŪNUS NAUTA）',
            html: `
              <p>以下 9 个极高频的第一/二类形容词，其<strong>单数属格一律作 -īus</strong>，<strong>单数与格一律作 -ī</strong>（三性同形），其余各格完全规则：</p>
              <div class="callout callout-classical">
                <span class="callout-title">ŪNUS NAUTA 助记口诀</span>
                <strong>Ū</strong>nus（一）、<strong>N</strong>ūllus（无）、<strong>Ū</strong>llus（任何）、<strong>S</strong>ōlus（独自）<br/>
                <strong>N</strong>euter（两者皆非）、<strong>A</strong>lius（另一，中性作 aliud，属格常代以 alterīus）、<strong>U</strong>ter（两者中哪一个）、<strong>T</strong>ōtus（整个）、<strong>A</strong>lter（两者中的另一个，属格 alterīus）。<br/>
                <em>例：</em><span class="lat">tōtīus Galliae</span>（全高卢的）、<span class="lat">ūnīus diēī</span>（一天的）、<span class="lat">nūllī cīvī</span>（不给任何公民）。
              </div>
            `
          }
        ]
      },
      {
        id: 'adj-comparison',
        title: '形容词与副词的比较级、最高级',
        latinTitle: 'Gradūs Comparātiōnis et Adverbia',
        lead: '拉丁语通过词尾规律派生副词与各级比较形式。注意：形容词比较级按第三变格辅音干（非 i-干！）变格。',
        sections: [
          {
            heading: '1. 规则构成法（形容词 & 副词）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>级别</th><th>形容词构成</th><th>形容词变格类型</th><th>副词构成</th><th>例词（clārus / fortis）</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">原级</td><td>词干 + 原词尾</td><td>I/II 类 或 III 类</td><td>I/II 类：词干 + <strong>-ē</strong><br/>III 类：词干 + <strong>-(i)ter</strong></td><td class="lat-cell">clār<span class="end">ē</span>；fort<span class="end">iter</span>；prūden<span class="end">ter</span></td></tr>
                    <tr><td class="row-label">比较级</td><td>词干 + <strong>-ior</strong> (m./f.), <strong>-ius</strong> (n.)</td><td>III 类<strong>辅音干</strong>（夺格 -e，复属 -um，中复 -a）</td><td>同中性比较级单数主格 <strong>-ius</strong></td><td class="lat-cell">clār<span class="end">ior</span>, clār<span class="end">ius</span>；fort<span class="end">ius</span></td></tr>
                    <tr><td class="row-label">最高级</td><td>常规：词干 + <strong>-issimus, -a, -um</strong><br/>-er 结尾：主格 + <strong>-rimus</strong><br/>6 个 -ilis 词：词干 + <strong>-limus</strong></td><td>I/II 类形容词</td><td>词干 + <strong>-issimē</strong> / <strong>-rimē</strong> / <strong>-limē</strong></td><td class="lat-cell">clār<span class="end">issimus</span>；pulcher<span class="end">rimus</span>；facil<span class="end">limus</span>；fort<span class="end">issimē</span></td></tr>
                  </tbody>
                </table>
              </div>
              <p><em>六个 -limus 最高级形容词：</em><span class="lat">facilis</span>（容易的）、<span class="lat">difficilis</span>（困难的）、<span class="lat">similis</span>（相似的）、<span class="lat">dissimilis</span>（不同的）、<span class="lat">gracilis</span>（纤细的）、<span class="lat">humilis</span>（低矮的）。词干以元音结尾的 <code>-eus / -ius / -uus</code> 形容词（如 <span class="lat">pius, idōneus, arduus</span>）不加词尾，改用迂回式 <span class="lat">magis / maximē</span>。另有 <span class="lat">quam + 最高级</span> 表“尽可能最……”，如 <span class="lat">quam maximum numerum</span>（尽可能大的数量）。</p>
            `
          },
          {
            heading: '2. 必背不规则比较级（注意：maior / peior 均无 j！）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>原级</th><th>比较级 (m./f., n.)</th><th>最高级</th><th>副词（原 / 比较 / 最高）</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="lat-cell">bonus（好）</td><td class="lat-cell">melior, melius</td><td class="lat-cell">optimus</td><td class="lat-cell">bene / melius / optimē</td></tr>
                    <tr><td class="lat-cell">malus（坏）</td><td class="lat-cell">peior, peius</td><td class="lat-cell">pessimus</td><td class="lat-cell">male / peius / pessimē</td></tr>
                    <tr><td class="lat-cell">magnus（大）</td><td class="lat-cell">maior, maius</td><td class="lat-cell">maximus</td><td class="lat-cell">magnopere / magis / maximē</td></tr>
                    <tr><td class="lat-cell">parvus（小）</td><td class="lat-cell">minor, minus</td><td class="lat-cell">minimus</td><td class="lat-cell">parum / minus / minimē</td></tr>
                    <tr><td class="lat-cell">multus（多）</td><td class="lat-cell">plūs (n. 单), plūrēs (复)</td><td class="lat-cell">plūrimus</td><td class="lat-cell">multum / plūs / plūrimum</td></tr>
                    <tr><td class="lat-cell">superus（上方的）</td><td class="lat-cell">superior</td><td class="lat-cell">summus / suprēmus</td><td class="lat-cell">suprā / superius / summē</td></tr>
                    <tr><td class="lat-cell">īnferus（下方的）</td><td class="lat-cell">īnferior</td><td class="lat-cell">īnfimus / īmus</td><td class="lat-cell">īnfrā / īnferius / —</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: 'ch4',
    roman: 'IV',
    title: '代词与数词体系',
    latinTitle: 'Prōnōmina et Numerālia',
    lessons: [
      {
        id: 'pron-personal',
        title: '人称、反身、物主与指示代词',
        latinTitle: 'Prōnōmina Persōnālia et Dēmōnstrātīva',
        lead: '代词在古典散文与演说中密度极高，尤其要注意反身代词 sē/suus 永远回指主语，以及 hic（近指“这”）、ille（远指“那/前者”）、iste（听者近旁，常带贬义“你那个”）的微妙修辞差异。',
        sections: [
          {
            heading: '1. 人称代词与第三人称反身代词',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>第一人称单 (我)</th><th>第二人称单 (你)</th><th>第一人称复 (我们)</th><th>第二人称复 (你们)</th><th>第三人称反身 (自己)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">主格</td><td class="lat-cell">ego</td><td class="lat-cell">tū</td><td class="lat-cell">nōs</td><td class="lat-cell">vōs</td><td class="lat-cell">—（无主格）</td></tr>
                    <tr><td class="row-label">属格</td><td class="lat-cell">meī</td><td class="lat-cell">tuī</td><td class="lat-cell">nostrum / nostrī</td><td class="lat-cell">vestrum / vestrī</td><td class="lat-cell">suī</td></tr>
                    <tr><td class="row-label">与格</td><td class="lat-cell">mihi</td><td class="lat-cell">tibi</td><td class="lat-cell">nōbīs</td><td class="lat-cell">vōbīs</td><td class="lat-cell">sibi</td></tr>
                    <tr><td class="row-label">宾格</td><td class="lat-cell">mē</td><td class="lat-cell">tē</td><td class="lat-cell">nōs</td><td class="lat-cell">vōs</td><td class="lat-cell">sē (sēsē)</td></tr>
                    <tr><td class="row-label">夺格</td><td class="lat-cell">mē (mēcum)</td><td class="lat-cell">tē (tēcum)</td><td class="lat-cell">nōbīs (nōbīscum)</td><td class="lat-cell">vōbīs (vōbīscum)</td><td class="lat-cell">sē (sēcum)</td></tr>
                  </tbody>
                </table>
              </div>
              <p><strong>注意介词后置：</strong>介词 <span class="lat">cum</span> 与人称/反身/关系代词连用时必须后置合写：<span class="lat">mēcum, tēcum, sēcum, nōbīscum, vōbīscum, quōcum, quibuscum</span>。另：<span class="lat">nostrum/vestrum</span> 表部分属格（如 <span class="lat">ūnus nostrum</span> 我们中一人），<span class="lat">nostrī/vestrī</span> 表客观属格（如 <span class="lat">amor nostrī</span> 对我们的爱）。</p>
            `
          },
          {
            heading: '2. 核心指示代词：hic（这）、ille（那）、is（他/该）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>hic, haec, hoc (这)</th><th>ille, illa, illud (那)</th><th>is, ea, id (他/该)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">单数主格</td><td class="lat-cell">hic, haec, hoc</td><td class="lat-cell">ille, illa, illud</td><td class="lat-cell">is, ea, id</td></tr>
                    <tr><td class="row-label">单数属格</td><td class="lat-cell">huius</td><td class="lat-cell">illīus</td><td class="lat-cell">eius</td></tr>
                    <tr><td class="row-label">单数与格</td><td class="lat-cell">huic</td><td class="lat-cell">illī</td><td class="lat-cell">eī</td></tr>
                    <tr><td class="row-label">单数宾格</td><td class="lat-cell">hunc, hanc, hoc</td><td class="lat-cell">illum, illam, illud</td><td class="lat-cell">eum, eam, id</td></tr>
                    <tr><td class="row-label">单数夺格</td><td class="lat-cell">hōc, hāc, hōc</td><td class="lat-cell">illō, illā, illō</td><td class="lat-cell">eō, eā, eō</td></tr>
                    <tr><td class="row-label">复数主格</td><td class="lat-cell">hī, hae, haec</td><td class="lat-cell">illī, illae, illa</td><td class="lat-cell">eī (iī), eae, ea</td></tr>
                    <tr><td class="row-label">复数属格</td><td class="lat-cell">hōrum, hārum, hōrum</td><td class="lat-cell">illōrum, illārum, illōrum</td><td class="lat-cell">eōrum, eārum, eōrum</td></tr>
                    <tr><td class="row-label">复数与/夺</td><td class="lat-cell">hīs</td><td class="lat-cell">illīs</td><td class="lat-cell">eīs (iīs)</td></tr>
                    <tr><td class="row-label">复数宾格</td><td class="lat-cell">hōs, hās, haec</td><td class="lat-cell">illōs, illās, illa</td><td class="lat-cell">eōs, eās, ea</td></tr>
                  </tbody>
                </table>
              </div>
              <p><strong>同系高频代词：</strong><span class="lat">iste, ista, istud</span>（你的那个，西塞罗演说中常用以斥责政敌）与 <span class="lat">ipse, ipsa, ipsum</span>（亲自、本身，注意中性作 ipsum）变格基本同 <span class="lat">ille</span>；<span class="lat">īdem, eadem, idem</span>（同一的，注意阳性长 ī、中性短 i）由 <span class="lat">is + -dem</span> 构成（如 <span class="lat">eiusdem, eundem, eōrundem</span>）。</p>
            `
          }
        ]
      },
      {
        id: 'pron-relative',
        title: '关系、疑问、不定代词与古典数词',
        latinTitle: 'Prōnōmina Relātīva, Interrogātīva et Numerālia',
        lead: '关系代词 quī, quae, quod 是构建西塞罗式雄浑长句的核心纽带：它的性与数取决于先行词，而它的格取决于它在关系从句中充当的成分。',
        sections: [
          {
            heading: '1. 关系代词 quī, quae, quod 与疑问代词 quis, quid',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格</th><th>单数（阳 / 阴 / 中）</th><th>复数（阳 / 阴 / 中）</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">主格</td><td class="lat-cell">quī, quae, quod（疑问代词：quis, quis, quid）</td><td class="lat-cell">quī, quae, quae</td></tr>
                    <tr><td class="row-label">属格</td><td class="lat-cell">cuius（无 j！）</td><td class="lat-cell">quōrum, quārum, quōrum</td></tr>
                    <tr><td class="row-label">与格</td><td class="lat-cell">cui</td><td class="lat-cell">quibus</td></tr>
                    <tr><td class="row-label">宾格</td><td class="lat-cell">quem, quam, quod（疑问：quem, quid）</td><td class="lat-cell">quōs, quās, quae</td></tr>
                    <tr><td class="row-label">夺格</td><td class="lat-cell">quō, quā, quō</td><td class="lat-cell">quibus</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="callout callout-tip">
                <span class="callout-title">古典散文绝技：连接性关系代词（Relātīvum Cōniūnctīvum）</span>
                拉丁散文极常在<strong>句首</strong>用关系代词承接前句，相当于“而这个…… / 因此”：如 <span class="lat">Quā dē causā</span>（由于这个原因）、<span class="lat">Quod cum audīvisset</span>（当他听到这件事时）、<span class="lat">Quī cum vēnissent</span>（当这些人来到时）。<br/>
                <strong>常用不定代词：</strong><span class="lat">aliquis, aliquid</span>（某人/某物，在 sī, nisi, num, nē 后常省 ali- 而仅作 quis, quid！）、<span class="lat">quīdam, quaedam, quiddam/quoddam</span>（某个特定的人/物）、<span class="lat">quisque</span>（每一个）、<span class="lat">quisquam</span>（任何，用于否定句）。
              </div>
            `
          },
          {
            heading: '2. 古典数词（基数词、序数词与变格数词）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>罗马数字</th><th>基数词 (Cardinālia)</th><th>序数词 (Ōrdinālia)</th><th>变格说明</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>I</td><td class="lat-cell">ūnus, -a, -um</td><td class="lat-cell">prīmus, -a, -um</td><td>ŪNUS NAUTA 型（属 ūnīus，与 ūnī）</td></tr>
                    <tr><td>II</td><td class="lat-cell">duo, duae, duo</td><td class="lat-cell">secundus / alter</td><td>duōrum/duārum, duōbus/duābus, duōs/duās/duo</td></tr>
                    <tr><td>III</td><td class="lat-cell">trēs, trēs, tria</td><td class="lat-cell">tertius</td><td>三变格 i-干复数：trium, tribus</td></tr>
                    <tr><td>IV – X</td><td class="lat-cell">quattuor, quīnque, sex, septem, octō, novem, decem</td><td class="lat-cell">quārtus, quīntus, sextus, septimus, octāvus, nōnus, decimus</td><td>4–100 的基数词均<strong>不变格</strong></td></tr>
                    <tr><td>XX, L, C</td><td class="lat-cell">vīgintī (20), quīnquāgintā (50), centum (100)</td><td class="lat-cell">vīcēsimus, quīnquāgēsimus, centēsimus</td><td>200–900（ducentī, -ae, -a 等）按复数形容词变格</td></tr>
                    <tr><td>M (1000)</td><td class="lat-cell">mīlle (单数形容词不变格)；mīlia, mīlium (复数中性名词)</td><td class="lat-cell">mīllēsimus</td><td><span class="lat">mīlle mīlitēs</span>（一千士兵），但 <span class="lat">duo mīlia mīlitum</span>（两千名士兵，后接<strong>部分属格</strong>！）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: 'ch5',
    roman: 'V',
    title: '动词变位体系',
    latinTitle: 'Coniugātiō Verbōrum',
    lessons: [
      {
        id: 'verb-system',
        title: '动词四主式、三大词干与四大变位法',
        latinTitle: 'Partēs Prīncipālēs et Quattuor Coniugātiōnēs',
        lead: '拉丁语动词的每一个形式都蕴含五维信息：人称（1/2/3）、数（单/复）、时态（6时）、语态（主/被动）、语气（陈述/虚拟/命令）。记牢每个动词的四个主要形式（Principal Parts），即可推导出全部上百个形态！',
        sections: [
          {
            heading: '1. 四主式（Partēs Prīncipālēs）与三大词干',
            html: `
              <p>词典中一个规则及物动词以四项形式登录，以 <span class="lat">amō, amāre, amāvī, amātum</span>（爱）为例：</p>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>主式</th><th>例形</th><th>语法名称</th><th>提取出的词干与用途</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">第一主式</td><td class="lat-cell">amō</td><td>现在时陈述式主动第一人称单数</td><td>判断第三变位 -iō 型（如 capiō vs. regō）</td></tr>
                    <tr><td class="row-label">第二主式</td><td class="lat-cell">amāre</td><td>现在时主动不定式</td><td><strong>去 -re 得现在词干 (amā-)</strong>：构成现在、未完成、将来三时（主/被动）及现在分词、动形词</td></tr>
                    <tr><td class="row-label">第三主式</td><td class="lat-cell">amāvī</td><td>完成时陈述式主动第一人称单数</td><td><strong>去 -ī 得完成主动词干 (amāv-)</strong>：构成完成、过去完成、将来完成三时（<strong>仅主动</strong>）</td></tr>
                    <tr><td class="row-label">第四主式</td><td class="lat-cell">amātum</td><td>目的动名词（或完成被动分词 amātus）</td><td><strong>去 -um 得目的/分词词干 (amāt-)</strong>：构成完成被动分词（及完成系全部<strong>被动</strong>复合时态）与将来主动分词 (-tūrus)</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 四大变位法（含第三变位 -iō 混合型）总览',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>变位法</th><th>特征主题元音</th><th>典范四主式</th><th>判别标志</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">第一变位 (I)</td><td class="lat-cell">-ā-</td><td class="lat-cell">am<span class="end">ō</span>, am<span class="end">āre</span>, amāvī, amātum（爱）</td><td>不定式长 <strong>-āre</strong></td></tr>
                    <tr><td class="row-label">第二变位 (II)</td><td class="lat-cell">-ē-</td><td class="lat-cell">mon<span class="end">eō</span>, mon<span class="end">ēre</span>, monuī, monitum（劝告）</td><td>第一主式 -eō + 不定式长 <strong>-ēre</strong></td></tr>
                    <tr><td class="row-label">第三变位 (III)</td><td class="lat-cell">-e- (短)</td><td class="lat-cell">reg<span class="end">ō</span>, reg<span class="end">ere</span>, rēxī, rēctum（统治）</td><td>第一主式 -ō + 不定式短 <strong>-ere</strong></td></tr>
                    <tr><td class="row-label">第三 -iō (III-iō)</td><td class="lat-cell">-i- / -e-</td><td class="lat-cell">cap<span class="end">iō</span>, cap<span class="end">ere</span>, cēpī, captum（夺取）</td><td>第一主式 <strong>-iō</strong> + 不定式短 <strong>-ere</strong></td></tr>
                    <tr><td class="row-label">第四变位 (IV)</td><td class="lat-cell">-ī-</td><td class="lat-cell">aud<span class="end">iō</span>, aud<span class="end">īre</span>, audīvī, audītum（听见）</td><td>第一主式 -iō + 不定式长 <strong>-īre</strong></td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      },
      {
        id: 'verb-indicative',
        title: '陈述式六大时态（主动与被动范式）',
        latinTitle: 'Modus Indicātīvus (Āctīvus et Passīvus)',
        lead: '陈述式表达客观事实。拉丁语时态分为两大系统：现在系统（现在、未完成、将来）与完成系统（完成、过去完成、将来完成）。尤为重要的是：第一/二变位将来时用 -bō/-bis/-bit，而第三/四变位将来时用 -am/-ēs/-et！',
        sections: [
          {
            heading: '1. 人称词尾总表（主动 vs. 被动 vs. 完成主动）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>人称/数</th><th>现在系主动词尾</th><th>现在系被动词尾</th><th>完成时陈述主动词尾</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">1. Sg. (ego)</td><td class="lat-cell">-<span class="end">ō</span> / -<span class="end">m</span></td><td class="lat-cell">-<span class="end">or</span> / -<span class="end">r</span></td><td class="lat-cell">-<span class="end">ī</span></td></tr>
                    <tr><td class="row-label">2. Sg. (tū)</td><td class="lat-cell">-<span class="end">s</span></td><td class="lat-cell">-<span class="end">ris</span> (-<span class="end">re</span>)</td><td class="lat-cell">-<span class="end">istī</span></td></tr>
                    <tr><td class="row-label">3. Sg. (is/ea/id)</td><td class="lat-cell">-<span class="end">t</span></td><td class="lat-cell">-<span class="end">tur</span></td><td class="lat-cell">-<span class="end">it</span></td></tr>
                    <tr><td class="row-label">1. Pl. (nōs)</td><td class="lat-cell">-<span class="end">mus</span></td><td class="lat-cell">-<span class="end">mur</span></td><td class="lat-cell">-<span class="end">imus</span></td></tr>
                    <tr><td class="row-label">2. Pl. (vōs)</td><td class="lat-cell">-<span class="end">tis</span></td><td class="lat-cell">-<span class="end">minī</span></td><td class="lat-cell">-<span class="end">istis</span></td></tr>
                    <tr><td class="row-label">3. Pl. (eī)</td><td class="lat-cell">-<span class="end">nt</span></td><td class="lat-cell">-<span class="end">ntur</span></td><td class="lat-cell">-<span class="end">ērunt</span> (诗歌/古体 -<span class="end">ēre</span>)</td></tr>
                  </tbody>
                </table>
              </div>
              <p><em>提示：</em>被动第二人称单数古典正统常见交替词尾 <code>-re</code>，尤其在未完成与将来时（如西塞罗名句 <span class="lat">abūtēre = abūtēris</span>“你还将滥用”）。</p>
            `
          },
          {
            heading: '2. 现在系统陈述式主动（I–IV 变位对照）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>时态 / 人称</th><th>I. amō (爱)</th><th>II. moneō (劝)</th><th>III. regō (治)</th><th>III-iō. capiō (取)</th><th>IV. audiō (听)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">现在 1s / 2s / 3s</td><td class="lat-cell">am<span class="end">ō</span>, am<span class="end">ās</span>, am<span class="end">at</span></td><td class="lat-cell">mon<span class="end">eō</span>, mon<span class="end">ēs</span>, mon<span class="end">et</span></td><td class="lat-cell">reg<span class="end">ō</span>, reg<span class="end">is</span>, reg<span class="end">it</span></td><td class="lat-cell">cap<span class="end">iō</span>, cap<span class="end">is</span>, cap<span class="end">it</span></td><td class="lat-cell">aud<span class="end">iō</span>, aud<span class="end">īs</span>, aud<span class="end">it</span></td></tr>
                    <tr><td class="row-label">现在 1p / 2p / 3p</td><td class="lat-cell">am<span class="end">āmus</span>, am<span class="end">ātis</span>, am<span class="end">ant</span></td><td class="lat-cell">mon<span class="end">ēmus</span>, mon<span class="end">ētis</span>, mon<span class="end">ent</span></td><td class="lat-cell">reg<span class="end">imus</span>, reg<span class="end">itis</span>, reg<span class="end">unt</span></td><td class="lat-cell">cap<span class="end">imus</span>, cap<span class="end">itis</span>, cap<span class="end">iunt</span></td><td class="lat-cell">aud<span class="end">īmus</span>, aud<span class="end">ītis</span>, aud<span class="end">iunt</span></td></tr>
                    <tr><td class="row-label">未完成 (1s/3s/3p)</td><td class="lat-cell">am<span class="end">ābam</span>, -<span class="end">ābat</span>, -<span class="end">ābant</span></td><td class="lat-cell">mon<span class="end">ēbam</span>, -<span class="end">ēbat</span>, -<span class="end">ēbant</span></td><td class="lat-cell">reg<span class="end">ēbam</span>, -<span class="end">ēbat</span>, -<span class="end">ēbant</span></td><td class="lat-cell">cap<span class="end">iēbam</span>, -<span class="end">iēbat</span>, -<span class="end">iēbant</span></td><td class="lat-cell">aud<span class="end">iēbam</span>, -<span class="end">iēbat</span>, -<span class="end">iēbant</span></td></tr>
                    <tr><td class="row-label">将来 (1s/2s/3s/3p)</td><td class="lat-cell">am<span class="end">ābō</span>, -<span class="end">ābis</span>, -<span class="end">ābit</span>, -<span class="end">ābunt</span></td><td class="lat-cell">mon<span class="end">ēbō</span>, -<span class="end">ēbis</span>, -<span class="end">ēbit</span>, -<span class="end">ēbunt</span></td><td class="lat-cell">reg<span class="end">am</span>, reg<span class="end">ēs</span>, reg<span class="end">et</span>, reg<span class="end">ent</span></td><td class="lat-cell">cap<span class="end">iam</span>, -<span class="end">iēs</span>, -<span class="end">iet</span>, -<span class="end">ient</span></td><td class="lat-cell">aud<span class="end">iam</span>, -<span class="end">iēs</span>, -<span class="end">iet</span>, -<span class="end">ient</span></td></tr>
                  </tbody>
                </table>
              </div>
              <div class="callout callout-warn">
                <span class="callout-title">关键辨析：将来时口诀“I、II 用 Bō-Bi-Bu；III、IV 用 A 和 五个 E”</span>
                第三变位现在时被动 2s 是短音 <span class="lat">reg<strong>e</strong>ris</span>，而将来时被动 2s 是长音 <span class="lat">reg<strong>ē</strong>ris</span>！长音符在此直接区分时态！
              </div>
            `
          },
          {
            heading: '3. 完成系统（主动单一词形 vs. 被动复合词形）',
            html: `
              <p><strong>所有四大变位法（含全部不规则动词！）的完成系统变化完全统一</strong>：</p>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>时态</th><th>主动（完成词干 amāv- + 词尾）</th><th>被动（完成被动分词 amātus, -a, -um + sum）</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">完成时 (Perf.)</td><td class="lat-cell">amāv<span class="end">ī</span>, -<span class="end">istī</span>, -<span class="end">it</span>, -<span class="end">imus</span>, -<span class="end">istis</span>, -<span class="end">ērunt</span></td><td class="lat-cell">amātus (-a, -um) <strong>sum, es, est</strong> / amātī (-ae, -a) <strong>sumus, estis, sunt</strong></td></tr>
                    <tr><td class="row-label">过去完成 (Pluperf.)</td><td class="lat-cell">amāv<span class="end">eram</span>, -<span class="end">erās</span>, -<span class="end">erat</span>, -<span class="end">erāmus</span>, -<span class="end">erātis</span>, -<span class="end">erant</span></td><td class="lat-cell">amātus (-a, -um) <strong>eram, erās, erat</strong> / amātī <strong>erāmus, erātis, erant</strong></td></tr>
                    <tr><td class="row-label">将来完成 (Fut. Perf.)</td><td class="lat-cell">amāv<span class="end">erō</span>, -<span class="end">eris</span>, -<span class="end">erit</span>, -<span class="end">erimus</span>, -<span class="end">eritis</span>, -<span class="end">erint</span></td><td class="lat-cell">amātus (-a, -um) <strong>erō, eris, erit</strong> / amātī <strong>erimus, eritis, erunt</strong></td></tr>
                  </tbody>
                </table>
              </div>
              <p>可在上方切换到<strong>「变格变位台」</strong>，查看任意动词完整的主动与被动全部 60 余种陈述/虚拟形式！</p>
            `
          }
        ]
      },
      {
        id: 'verb-subjunctive',
        title: '虚拟式四大时态与命令式',
        latinTitle: 'Modus Coniūnctīvus et Imperātīvus',
        lead: '虚拟式（Coniūnctīvus）只有四个时态（无将来与将来完成），广泛用于表达愿望、劝勉、目的、结果、条件与间接引语，是古典拉丁语语法皇冠上的明珠。',
        sections: [
          {
            heading: '1. 虚拟式四时构成总诀',
            html: `
              <div class="callout callout-classical">
                <span class="callout-title">现在时虚拟式助记：W<strong>e</strong> F<strong>ea</strong>r <strong>a</strong> L<strong>ia</strong>r（元音变色规律！）</span>
                • 第一变位：-ā- 变为 <strong>-ē-</strong>（<span class="lat">amem, amēs, amet, amēmus, amētis, ament</span>）<br/>
                • 第二变位：-ē- 变为 <strong>-eā-</strong>（<span class="lat">moneam, moneās, moneat…</span>）<br/>
                • 第三变位：-e- 变为 <strong>-ā-</strong>（<span class="lat">regam, regās, regat…</span>）<br/>
                • 第三 -iō 与 第四变位：变为 <strong>-iā-</strong>（<span class="lat">capiam, capiās…；audiam, audiās…</span>）
              </div>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>虚拟时态</th><th>主动构成公式</th><th>被动构成公式</th><th>例形 (amō / regō)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">现在虚拟</td><td>变色元音 + -m/-s/-t/-mus/-tis/-nt</td><td>变色元音 + -r/-ris/-tur/-mur/-minī/-ntur</td><td class="lat-cell">am<span class="end">em</span> / am<span class="end">er</span>；reg<span class="end">am</span> / reg<span class="end">ar</span></td></tr>
                    <tr><td class="row-label">未完成虚拟</td><td><strong>完整现在主动不定式</strong> + 人称词尾（无一例外！）</td><td>现在主动不定式 + 被动词尾</td><td class="lat-cell">amāre<span class="end">m</span> / amāre<span class="end">r</span>；regere<span class="end">m</span> / regere<span class="end">r</span></td></tr>
                    <tr><td class="row-label">完成虚拟</td><td>完成词干 + <strong>-erim, -erīs, -erit, -erīmus, -erītis, -erint</strong></td><td>完成被动分词 + <strong>sim, sīs, sit, sīmus, sītis, sint</strong></td><td class="lat-cell">amāv<span class="end">erim</span> / amātus <strong>sim</strong>；rēx<span class="end">erim</span></td></tr>
                    <tr><td class="row-label">过去完成虚拟</td><td><strong>完成主动不定式 (-isse)</strong> + 人称词尾</td><td>完成被动分词 + <strong>essem, essēs, esset…</strong></td><td class="lat-cell">amāvisse<span class="end">m</span> / amātus <strong>essem</strong>；rēxisse<span class="end">m</span></td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 命令式（Imperātīvus）与古典禁止命令',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>变位法</th><th>主动单数 (去不定式 -re)</th><th>主动复数 (+ -te)</th><th>被动/异态单数 (= 不定式)</th><th>被动/异态复数</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">I (amō)</td><td class="lat-cell">am<span class="end">ā</span></td><td class="lat-cell">am<span class="end">āte</span></td><td class="lat-cell">am<span class="end">āre</span></td><td class="lat-cell">am<span class="end">āminī</span></td></tr>
                    <tr><td class="row-label">II (moneō)</td><td class="lat-cell">mon<span class="end">ē</span></td><td class="lat-cell">mon<span class="end">ēte</span></td><td class="lat-cell">mon<span class="end">ēre</span></td><td class="lat-cell">mon<span class="end">ēminī</span></td></tr>
                    <tr><td class="row-label">III (regō)</td><td class="lat-cell">reg<span class="end">e</span></td><td class="lat-cell">reg<span class="end">ite</span></td><td class="lat-cell">reg<span class="end">ere</span></td><td class="lat-cell">reg<span class="end">iminī</span></td></tr>
                    <tr><td class="row-label">IV (audiō)</td><td class="lat-cell">aud<span class="end">ī</span></td><td class="lat-cell">aud<span class="end">īte</span></td><td class="lat-cell">aud<span class="end">īre</span></td><td class="lat-cell">aud<span class="end">īminī</span></td></tr>
                  </tbody>
                </table>
              </div>
              <p><strong>四大高频脱落 -e 的不规则命令式：</strong><span class="lat">dīcō → <strong>dīc</strong></span>（说！）、<span class="lat">dūcō → <strong>dūc</strong></span>（引领！）、<span class="lat">faciō → <strong>fac</strong></span>（做！塞涅卡信首 <em>Ita fac</em>）、<span class="lat">ferō → <strong>fer</strong></span>（携带！）。<br/>
              <strong>古典散文否定命令式：</strong>不用 nōn + 命令式，而用 <strong><span class="lat">nōlī</span>（单）/ <span class="lat">nōlīte</span>（复）+ 不定式</strong>（如 <span class="lat">Nōlī timēre!</span> 不要害怕！），或 <span class="lat">nē + 完成虚拟式</span>（<span class="lat">Nē quaesieris</span>，贺拉斯名句“休要探问”）。<br/>
              <strong>将来命令式（法律/格言常用）：</strong>单数 -tō（如 <span class="lat">estō, mementō, scītō</span>），复数 -tōte / -ntō。</p>
            `
          }
        ]
      },
      {
        id: 'verb-nonfinite',
        title: '不定式、分词、动名词、动形词与目的动名词',
        latinTitle: 'Īnfīnītīva, Participia, Gerundium, Gerundīvum, Supīnum',
        lead: '拉丁语非限定动词系统极其精炼，能够将整个时间状语、原因状语、定语乃至间接陈述压缩在短短一两个词中。',
        sections: [
          {
            heading: '1. 六大不定式（核心用于 AcI 间接陈述）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>时态</th><th>主动不定式</th><th>被动不定式</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">现在不定式（同时）</td><td class="lat-cell">am<span class="end">āre</span> / mon<span class="end">ēre</span> / reg<span class="end">ere</span> / aud<span class="end">īre</span></td><td class="lat-cell">am<span class="end">ārī</span> / mon<span class="end">ērī</span> / reg<span class="end">ī</span>（注意 III 变位作 -ī!）/ aud<span class="end">īrī</span></td></tr>
                    <tr><td class="row-label">完成不定式（先时）</td><td class="lat-cell">amāv<span class="end">isse</span> / rēx<span class="end">isse</span></td><td class="lat-cell">amātus (-a, -um) <strong>esse</strong></td></tr>
                    <tr><td class="row-label">将来不定式（后时）</td><td class="lat-cell">amāt<span class="end">ūrus</span> (-a, -um) <strong>esse</strong></td><td class="lat-cell">amāt<span class="end">um īrī</span>（罕用，常以 fore ut 替代）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 四大分词（Participia）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>分词类型</th><th>构成（以 amō / regō 为例）</th><th>变格方式</th><th>时间关系与含义</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">现在主动分词</td><td class="lat-cell">amā<span class="end">ns</span> (-ntis)；regē<span class="end">ns</span> (-ntis)；audiē<span class="end">ns</span></td><td>III 类一尾形容词（作定语夺格 -ī，作独立夺格用 -e）</td><td>与主句<strong>同时</strong>，主动：“正在……的”</td></tr>
                    <tr><td class="row-label">完成被动分词</td><td class="lat-cell">amāt<span class="end">us</span>, -a, -um；rēct<span class="end">us</span>, -a, -um</td><td>I/II 类形容词</td><td><strong>先于</strong>主句，被动（异态动词表主动！）：“已被……的”</td></tr>
                    <tr><td class="row-label">将来主动分词</td><td class="lat-cell">amāt<span class="end">ūrus</span>, -a, -um；rēct<span class="end">ūrus</span></td><td>I/II 类形容词</td><td><strong>后于</strong>主句，主动：“将要/意图……的”（<em>Moritūrī tē salūtant</em>）</td></tr>
                    <tr><td class="row-label">将来被动分词<br/>（动形词 Gerundīvum）</td><td class="lat-cell">ama<span class="end">ndus</span>, -a, -um；rege<span class="end">ndus</span>；audie<span class="end">ndus</span></td><td>I/II 类形容词</td><td>表<strong>必须/应当被……</strong>（<em>Carthāgō dēlenda est</em> 迦太基必须被毁灭）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '3. 动名词（Gerundium）、动形词（Gerundīvum）与目的动名词（Supīnum）',
            html: `
              <p><strong>动名词</strong>是中性单数动状名词（仅有属/与/宾/夺四格：<span class="lat">amandī, amandō, amandum, amandō</span>），主格由不定式充当。古典散文在动名词带直接宾语时，更偏爱转化为<strong>动形词结构</strong>（宾语取原格，动形词与之性数格一致）：</p>
              <div class="example-list">
                <div class="example-item"><span class="example-lat">ad pācem petendam</span><span class="example-zh">为了乞求和平（ad + 动形词宾格表目的，优美于 ad pācem petendum）</span></div>
                <div class="example-item"><span class="example-lat">pācis petendae causā / grātiā</span><span class="example-zh">为了乞求和平（属格 + causā/grātiā 后置表目的）</span></div>
                <div class="example-item"><span class="example-lat">mīrābile dictū / facile factū</span><span class="example-zh">说来惊人 / 易于实行（夺格目的动名词 -ū，限定形容词方面）</span></div>
                <div class="example-item"><span class="example-lat">lēgātōs pācem petītum mīsērunt</span><span class="example-zh">他们派使者前来乞和（宾格目的动名词 -um，接运动动词表目的）</span></div>
              </div>
            `
          }
        ]
      },
      {
        id: 'verb-deponent-irreg',
        title: '异态动词与七大核心不规则动词',
        latinTitle: 'Verba Dēpōnentia et Irrēgulāria',
        lead: '异态动词“形式被动，意义主动”，在古典散文中极高频（如 hortor, sequor, ūtor, loquor, morior）；不规则动词则仅在现在系统略有变化，完成系统一概规则！',
        sections: [
          {
            heading: '1. 异态动词（Dēpōnentia）与半异态动词',
            html: `
              <p>异态动词只有<strong>三个主式</strong>（例如 <span class="lat">sequor, sequī, secūtus sum</span> 跟随），除四个形式仍保留主动形态外，其余全按被动变位：</p>
              <div class="callout callout-tip">
                <span class="callout-title">异态动词保留主动形式的四处例外</span>
                ① 现在主动分词（<span class="lat">sequēns</span>）　② 将来主动分词（<span class="lat">secūtūrus</span>）　③ 将来主动不定式（<span class="lat">secūtūrus esse</span>）　④ 动名词与目的动名词（<span class="lat">sequendī, secūtum</span>）。<br/>
                <em>注意：</em>异态动词的<strong>动形词</strong>（<span class="lat">sequendus</span>）仍表被动意义“应当被跟随的”；而其<strong>完成分词</strong>（<span class="lat">secūtus</span>）表<strong>主动</strong>意义“已经跟随的”——极善用于独立句子！<br/>
                <strong>四大半异态动词</strong>（现在系主动，完成系被动形表主动义）：<span class="lat">audeō, audēre, ausus sum</span>（敢）；<span class="lat">gaudeō, gaudēre, gāvīsus sum</span>（喜悦）；<span class="lat">soleō, solēre, solitus sum</span>（习惯）；<span class="lat">fīdō, fīdere, fīsus sum</span>（信赖）。
              </div>
            `
          },
          {
            heading: '2. 核心不规则动词速查总表',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>动词（四主式）</th><th>现在陈述 (1s, 2s, 3s, 1p, 2p, 3p)</th><th>未完成 / 将来 (1s)</th><th>现在虚拟 (1s)</th><th>未完成虚拟 (1s)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">sum, esse, fuī, futūrus（是）</td><td class="lat-cell">sum, es, est, sumus, estis, sunt</td><td class="lat-cell">eram / erō</td><td class="lat-cell">sim</td><td class="lat-cell">essem</td></tr>
                    <tr><td class="row-label">possum, posse, potuī（能够）</td><td class="lat-cell">possum, potes, potest, possumus, potestis, possunt</td><td class="lat-cell">poteram / poterō</td><td class="lat-cell">possim</td><td class="lat-cell">possem</td></tr>
                    <tr><td class="row-label">volō, velle, voluī（愿意）</td><td class="lat-cell">volō, vīs, vult, volumus, vultis, volunt</td><td class="lat-cell">volēbam / volam</td><td class="lat-cell">velim</td><td class="lat-cell">vellem</td></tr>
                    <tr><td class="row-label">nōlō, nōlle, nōluī（不愿）</td><td class="lat-cell">nōlō, nōn vīs, nōn vult, nōlumus, nōn vultis, nōlunt</td><td class="lat-cell">nōlēbam / nōlam</td><td class="lat-cell">nōlim</td><td class="lat-cell">nōllem</td></tr>
                    <tr><td class="row-label">mālō, mālle, māluī（宁愿）</td><td class="lat-cell">mālō, māvīs, māvult, mālumus, māvultis, mālunt</td><td class="lat-cell">mālēbam / mālam</td><td class="lat-cell">mālim</td><td class="lat-cell">māllem</td></tr>
                    <tr><td class="row-label">ferō, ferre, tulī, lātum（承载）</td><td class="lat-cell">ferō, fers, fert, ferimus, fertis, ferunt（被动：feror, ferris, fertur…）</td><td class="lat-cell">ferēbam / feram</td><td class="lat-cell">feram</td><td class="lat-cell">ferrem</td></tr>
                    <tr><td class="row-label">eō, īre, iī (īvī), itum（去）</td><td class="lat-cell">eō, īs, it, īmus, ītis, eunt</td><td class="lat-cell">ībam / ībō</td><td class="lat-cell">eam</td><td class="lat-cell">īrem</td></tr>
                    <tr><td class="row-label">fīō, fierī, factus sum（成为；faciō 之被动）</td><td class="lat-cell">fīō, fīs, fit, (fīmus), (fītis), fīunt</td><td class="lat-cell">fīēbam / fīam</td><td class="lat-cell">fīam</td><td class="lat-cell">fierem</td></tr>
                    <tr><td class="row-label">dō, dare, dedī, datum（给；罕见短 a）</td><td class="lat-cell">dō, dās, dat, damus, datis, dant</td><td class="lat-cell">dabam / dabō</td><td class="lat-cell">dem</td><td class="lat-cell">darem</td></tr>
                  </tbody>
                </table>
              </div>
              <p><strong>缺陷完成时动词：</strong><span class="lat">ōdī</span>（恨，卡图卢斯 <em>Ōdī et amō</em>）、<span class="lat">meminī</span>（记得）、<span class="lat">coepī</span>（开始）仅有完成系形态，但 <span class="lat">ōdī</span> 与 <span class="lat">meminī</span> 的完成时表<strong>现在意义</strong>，过去完成时表过去意义。</p>
            `
          }
        ]
      }
    ]
  },
  {
    id: 'ch6',
    roman: 'VI',
    title: '高级句法与从句体系',
    latinTitle: 'Syntaxis Superior et Prōpositiōnēs',
    lessons: [
      {
        id: 'syntax-aci-ablabs',
        title: '宾格不定式（AcI）与独立夺格',
        latinTitle: 'Accūsātīvus cum Īnfīnītīvō & Ablātīvus Absolūtus',
        lead: 'AcI 与独立夺格是古典拉丁散文（尤其是恺撒、李维、西塞罗）中出现频率最高的两大标志性句法结构。掌握它们，长难句便迎刃而解。',
        sections: [
          {
            heading: '1. 宾格不定式（AcI — 间接陈述）',
            html: `
              <p>古典拉丁语表达“说、想、知、闻、见、相信……”之后的陈述从句，<strong>不用连词 that/quod</strong>，而是将从句主语变为<strong>宾格</strong>，从句谓语变为<strong>不定式</strong>。不定式的时态永远<strong>相对于主句动词</strong>：</p>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>不定式时态</th><th>相对时间</th><th>例句（主句现在 dīcit / 过去 dīxit）</th><th>精确中译</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">现在不定式</td><td>与主句<strong>同时</strong></td><td class="lat-cell">Dīcit / Dīxit Caesarem <strong>venīre</strong>.</td><td>他说恺撒<strong>正来</strong> / 他曾说恺撒<strong>当时正来</strong>。</td></tr>
                    <tr><td class="row-label">完成不定式</td><td><strong>先于</strong>主句</td><td class="lat-cell">Dīcit / Dīxit Caesarem <strong>vēnisse</strong>.</td><td>他说恺撒<strong>已来</strong> / 他曾说恺撒<strong>此前已来</strong>。</td></tr>
                    <tr><td class="row-label">将来不定式</td><td><strong>后于</strong>主句</td><td class="lat-cell">Dīcit / Dīxit Caesarem <strong>ventūrum esse</strong>.</td><td>他说恺撒<strong>将来</strong> / 他曾说恺撒<strong>将要来</strong>。</td></tr>
                  </tbody>
                </table>
              </div>
              <p><strong>反身规则：</strong>AcI 中若主语与主句主语为同一人，必用反身宾格 <span class="lat">sē</span>：<span class="lat">Caesar dīxit <strong>sē</strong> victūrum esse</span>（恺撒说<strong>他自己</strong>必胜），区别于 <span class="lat">eum</span>（另一个人）。</p>
            `
          },
          {
            heading: '2. 独立夺格（Ablātīvus Absolūtus）',
            html: `
              <p>由一个<strong>夺格名词/代词</strong>与一个性数格一致的<strong>夺格分词（或名词/形容词）</strong>构成，在语法上独立于主句主干，充当时间、原因、条件或让步状语：</p>
              <div class="example-list">
                <div class="example-item"><span class="example-lat">Hīs rēbus cognitīs, Caesar exercitum dūxit.</span><span class="example-zh">得知这些情况后，恺撒率军进发。（完成被动分词：动作先于主句）</span></div>
                <div class="example-item"><span class="example-lat">Sōle oriente, mīlitēs profectī sunt.</span><span class="example-zh">日出之际，士兵们启程了。（现在主动分词：与主句同时，夺格作 -e）</span></div>
                <div class="example-item"><span class="example-lat">M. Messālā et M. Pīsōne cōnsulibus</span><span class="example-zh">在梅萨拉与皮索任执政官之年（恺撒《高卢战记》1.2 纪年名式——因 sum 无现在分词，两名词直接并列夺格！）</span></div>
                <div class="example-item"><span class="example-lat">Dīs invītīs, nihil efficere possumus.</span><span class="example-zh">若诸神不允，我们一事无成。（名词 + 形容词夺格表条件/让步）</span></div>
              </div>
            `
          }
        ]
      },
      {
        id: 'syntax-independent-subj',
        title: '独立句虚拟式与时态呼应法则',
        latinTitle: 'Coniūnctīvus Indēpendēns et Cōnsecūtiō Temporum',
        lead: '独立句虚拟式赋予拉丁诗歌与演说炽烈的情感张力；时态呼应法则（Sequence of Tenses）则是统领一切虚拟式从句的精密钟表机制。',
        sections: [
          {
            heading: '1. 四大独立虚拟式（否定词多用 nē！）',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>类型</th><th>常用时态与否定词</th><th>古典名句实例</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">劝勉/命令虚拟<br/>(Hortātīvus / Iussīvus)</td><td>现在虚拟（1p 劝勉，3s/3p 命令），否定用 <strong>nē</strong></td><td><span class="lat"><strong>Vīvāmus</strong>, mea Lesbia, atque <strong>amēmus</strong>!</span>（让我们生活、让我们相爱吧！— 卡图卢斯）<br/><span class="lat"><strong>Fīat</strong> lūx!</span>（要有光！）</td></tr>
                    <tr><td class="row-label">祈愿虚拟<br/>(Optātīvus)</td><td>常带 <span class="lat">utinam</span>（但愿），否定用 <strong>nē</strong>：现虚表可实现，未完/过完虚表与事实相反</td><td><span class="lat">Utinam salvus <strong>sīs</strong>!</span>（愿你安康！）<br/><span class="lat">Utinam nē <strong>vēnisset</strong>!</span>（但愿他当时没来！）</td></tr>
                    <tr><td class="row-label">迟疑虚拟<br/>(Dēlīberātīvus)</td><td>疑问句，现在/未完成虚拟，否定用 <strong>nōn</strong></td><td><span class="lat">Quid <strong>faciam</strong>?</span>（我该怎么办？）<br/><span class="lat">Quō mē <strong>verterem</strong>?</span>（那时我能投向何方？）</td></tr>
                    <tr><td class="row-label">可能虚拟<br/>(Potentiālis)</td><td>现在/完成/未完成虚拟，否定用 <strong>nōn</strong></td><td><span class="lat">Quis <strong>crēdat</strong>?</span>（谁会相信呢？）<br/><span class="lat"><strong>Dīxerit</strong> quispiam...</span>（或许有人会说……）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 时态呼应法则（Cōnsecūtiō Temporum）',
            html: `
              <p>当主句统领一个虚拟式从句（如间接疑问、目的、cum 从句）时，主句时态决定从句虚拟式落入<strong>第一序（现在/将来）</strong>还是<strong>第二序（过去）</strong>：</p>
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>主句时态序列</th><th>从句与主句同时 / 后时</th><th>从句先于主句</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">第一序（主时态）<br/>现在、将来、将来完成、现在完成（已……）</td><td class="lat-cell"><strong>现在虚拟式</strong><br/>Rogat quid <strong>faciās</strong>.（他问你在做什么）</td><td class="lat-cell"><strong>完成虚拟式</strong><br/>Rogat quid <strong>fēceris</strong>.（他问你做过什么）</td></tr>
                    <tr><td class="row-label">第二序（历史时态）<br/>未完成、历史完成（曾……）、过去完成</td><td class="lat-cell"><strong>未完成虚拟式</strong><br/>Rogāvit quid <strong>facerēs</strong>.（他曾问你那时在做什么）</td><td class="lat-cell"><strong>过去完成虚拟式</strong><br/>Rogāvit quid <strong>fēcissēs</strong>.（他曾问你此前做过什么）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      },
      {
        id: 'syntax-subordinate',
        title: '古典核心从句全览（ut, cum, 间接疑问/命令等）',
        latinTitle: 'Prōpositiōnēs Subōrdinātae',
        lead: '识别引导词（ut, nē, cum, quī, quod）与从句语气（陈述 vs. 虚拟）的组合，就能一眼辨明任何拉丁从句的精确逻辑关系。',
        sections: [
          {
            heading: '八大高频从句速查矩阵',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>从句类型</th><th>引导词与否定</th><th>从句语气</th><th>经典例句</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">目的从句 (Fīnālis)</td><td><span class="lat">ut</span> / 否定 <strong><span class="lat">nē</span></strong>（含比较级用 <span class="lat">quō</span>）</td><td>现在 / 未完成虚拟</td><td><span class="lat">Edimus <strong>ut vīvāmus</strong>, nōn vīvimus ut edāmus.</span>（我们吃饭为了活，不为吃饭而活）</td></tr>
                    <tr><td class="row-label">结果从句 (Cōnsecūtīva)</td><td>主句常有 <span class="lat">tam, ita, sīc, tantus, tot</span> + <span class="lat">ut</span> / 否定 <strong><span class="lat">ut nōn</span></strong></td><td>虚拟式（视实际时间，不拘呼应）</td><td><span class="lat">Tanta erat tempēstās <strong>ut nāvēs perīrent</strong>.</span>（风暴如此之大，以致船只沉没）</td></tr>
                    <tr><td class="row-label">间接命令 (Iussīva)</td><td>接在 <span class="lat">imperō, ōrō, rogō, persuādeō, hortor</span> 后：<span class="lat">ut / nē</span></td><td>现在 / 未完成虚拟</td><td><span class="lat">Cīvitātī persuāsit <strong>ut exīrent</strong>.</span>（他劝说部族举族迁出 — 恺撒）</td></tr>
                    <tr><td class="row-label">恐惧从句 (Timōris)</td><td>接在 <span class="lat">timeō, metuō, vereor</span> 后：<strong><span class="lat">nē</span>（唯恐……发生）</strong> / <strong><span class="lat">ut</span>（唯恐不发生）</strong></td><td>虚拟式</td><td><span class="lat">Timeō <strong>nē veniat</strong></span>（我怕他来）；<span class="lat">Timeō <strong>ut veniat</strong></span>（我怕他不来）</td></tr>
                    <tr><td class="row-label">间接疑问</td><td>疑问词（<span class="lat">quis, quid, ubi, cūr, quōmodo, num, -ne, utrum…an</span>）</td><td><strong>必用虚拟式</strong>（遵时态呼应）</td><td><span class="lat">Sciō <strong>quid agās</strong>.</span>（我知道你在干什么 — 西塞罗）</td></tr>
                    <tr><td class="row-label">Cum 从句</td><td>① 纯时间（当……时）→ 陈述式<br/>② 情势/背景（当……之际）→ 未完/过完虚拟<br/>③ 原因（既然）→ 虚拟式<br/>④ 让步（虽然，主句常有 tamen）→ 虚拟式</td><td>陈述或虚拟（按义区分）</td><td><span class="lat"><strong>Cum</strong> Rōmae <strong>esset</strong>, scrīpsit.</span>（当他在罗马时写信）<br/><span class="lat"><strong>Cum</strong> haec ita <strong>sint</strong>...</span>（既然情况如此 — 西塞罗）</td></tr>
                    <tr><td class="row-label">特性关系从句</td><td><span class="lat">quī, quae, quod</span>（表“那样一种……的人”，常接 sunt quī, nēmō est quī, dignus quī）</td><td>虚拟式</td><td><span class="lat">Sunt quī <strong>putent</strong>...</span>（有些人认为……）</td></tr>
                    <tr><td class="row-label">原因与让步从句</td><td>原因：<span class="lat">quod, quia, quoniam</span>（己见用陈述，转述他人理由用虚拟）<br/>让步：<span class="lat">quamquam</span> (+陈述)，<span class="lat">quamvīs / licet</span> (+虚拟)</td><td>视连词与视角</td><td><span class="lat">Quamquam festīnās, nōn est mora longa.</span>（虽行色匆匆，亦不费久候）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      },
      {
        id: 'syntax-conditionals',
        title: '条件句四大类型与被动迂回式',
        latinTitle: 'Prōpositiōnēs Condicionālēs et Periphrastica Passīva',
        lead: '条件句由条件分句（Prōtasis，以 sī/nisi 引导）与主句（Apodosis）构成，其语气直接表达说话者对假设真实性的判断。',
        sections: [
          {
            heading: '1. 古典条件句四大典范',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>类型</th><th>公式（条件分句 + 主句）</th><th>古典例句</th><th>语义</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="row-label">真实/简单条件</td><td>陈述式 + 陈述式（现/过去）</td><td class="lat-cell">Sī valēs, bene est.</td><td>若你安好，甚善。（书信经典开篇）</td></tr>
                    <tr><td class="row-label">未来生动条件</td><td>将来（或将来完成）陈述 + 将来陈述</td><td class="lat-cell">Sī hoc fēceris, laudāberis.</td><td>若你做了此事，必受赞誉。（注意拉丁语极严密使用将来完成时！）</td></tr>
                    <tr><td class="row-label">未来委婉条件</td><td>现在虚拟 + 现在虚拟</td><td class="lat-cell">Sī hoc dīcās, errēs.</td><td>倘若你这么说，恐怕会错。</td></tr>
                    <tr><td class="row-label">与现在事实相反</td><td><strong>未完成虚拟 + 未完成虚拟</strong></td><td class="lat-cell">Sī adesset, laetī essēmus.</td><td>若他此刻在场，我们就会高兴。（实际不在）</td></tr>
                    <tr><td class="row-label">与过去事实相反</td><td><strong>过去完成虚拟 + 过去完成虚拟</strong></td><td class="lat-cell">Sī vēnisset, vīcissēmus.</td><td>若他当时来了，我们早就获胜了。（实际没来）</td></tr>
                  </tbody>
                </table>
              </div>
            `
          },
          {
            heading: '2. 被动迂回式（Periphrastica Passīva）',
            html: `
              <p>公式：<strong>动形词（-ndus, -a, -um）+ sum</strong>，表达“必须/应当被做”，施事者用<strong>施事与格（Datīvus Auctōris）</strong>而不用 ā/ab + 夺格：</p>
              <div class="example-list">
                <div class="example-item"><span class="example-lat">Cēterum cēnseō Carthāginem esse dēlendam.</span><span class="example-zh">此外我认为迦太基必须被毁灭。（老加图名言，AcI 中的被动迂回式）</span></div>
                <div class="example-item"><span class="example-lat">Hoc mihi faciendum est.</span><span class="example-zh">此事必须由我来做。（mihi 为施事与格）</span></div>
                <div class="example-item"><span class="example-lat">Nunc est bibendum!</span><span class="example-zh">此刻当痛饮！（不及物动词用中性单数无人称动形词 — 贺拉斯）</span></div>
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: 'ch7',
    roman: 'VII',
    title: '古典诗歌韵律导论',
    latinTitle: 'Metrica Classica',
    lead: '古典拉丁诗歌（维吉尔、奥维德、贺拉斯、卡图卢斯）不靠重音押韵，而靠音节长短（定量韵律 Quantitative Meter）的起伏交错。这正是为何学习古典拉丁语必须严格掌握长元音！',
    lessons: [
      {
        id: 'metrics-hexameter',
        title: '音节长短、元音融合与六步长短格',
        latinTitle: 'Hexameter Dactylicus',
        lead: '六步长短格（Dactylic Hexameter）是维吉尔《埃涅阿斯纪》与奥维德《变形记》所采用的史诗格律，节奏庄严如海涛拍岸。',
        sections: [
          {
            heading: '1. 音节长（—）短（∪）的判定法则',
            html: `
              <div class="callout callout-classical">
                <span class="callout-title">两种长音节（重音节）</span>
                1. <strong>自然长（Nātūrā Longa）</strong>：音节含长元音（ā ē ī ō ū ȳ）或双元音（ae oe au eu ei ui）。<br/>
                2. <strong>位置长（Positiōne Longa）</strong>：短元音后紧跟<strong>两个及以上辅音</strong>（可跨词界！包括 <code>x</code> = /ks/、<code>z</code> = /dz/ 及元音间的辅音 <code>i</code> = /jj/），但 <code>h</code> 不算辅音，<code>qu</code> 仅算单辅音，且“塞音 + r/l”（如 tr, pr, cr, br）在诗中可自由作长或作短。<br/>
                3. <strong>元音融合（Elīsiō）</strong>：前词以元音或 <code>-m</code> 结尾，后词以元音或 <code>h-</code> 开头时，前词尾音节在格律计算中<strong>融合消去</strong>（例如 <span class="lat">multum ille et</span> 读作 <span class="lat">mult(um) ill(e) et</span>）。
              </div>
            `
          },
          {
            heading: '2. 六步长短格结构与维吉尔首行扫描',
            html: `
              <p>每行由 <strong>6 个音步（Pedēs）</strong>组成：前四步可自由选用<strong>长短短格（Dactylus: — ∪ ∪）</strong>或<strong>长长格（Spondēus: — —）</strong>；第五步几乎恒为 <strong>— ∪ ∪</strong>；第六步为 <strong>— ×</strong>（末音节长短均可，称 anceps）。第三步（偶在第四步）通常有词界停顿（<strong>音步切分 Caesūra //</strong>）。</p>
              <div class="example-list">
                <div class="example-item">
                  <span class="example-lat">Ārma vi | rūmque ca | nō // Trō | iae quī | prīmus ab | ōrīs</span>
                  <span class="example-note">扫描：— ∪ ∪ | — ∪ ∪ | — // — | — — | — ∪ ∪ | — — （维吉尔《埃涅阿斯纪》I.1）</span>
                  <span class="example-zh">我歌唱武功与那位英雄，他最早从特洛伊海岸启程……（注意 Troiae 的 i 在两元音间为双辅音 /jj/，使前音节 Trō- 为重音节！）</span>
                </div>
                <div class="example-item">
                  <span class="example-lat">Tāntae | mōlis e | rāt // Rō | mānam | cōndere | gēntem.</span>
                  <span class="example-note">扫描：— — | — ∪ ∪ | — // — | — — | — ∪ ∪ | — — （《埃涅阿斯纪》I.33）</span>
                  <span class="example-zh">缔造罗马民族竟是如此艰巨之伟业！（开篇多用长长格，极尽沉重悲壮之感）</span>
                </div>
              </div>
            `
          }
        ]
      },
      {
        id: 'metrics-lyric',
        title: '挽歌双行体与古典抒情格律',
        latinTitle: 'Distichon Elegiacum et Metra Lyrica',
        lead: '除史诗六步格外，罗马抒情诗与警句诗演化出极为精致的格律，在本站「经典原著」板块均可开启韵律扫描直观体验。',
        sections: [
          {
            heading: '三大经典抒情格律',
            html: `
              <div class="table-wrap">
                <table class="grammar-table">
                  <thead>
                    <tr><th>格律名称</th><th>节奏模式</th><th>代表名篇（均收录于本站原著阅读器）</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="row-label">挽歌体双行诗<br/>(Elegiac Couplet)</td>
                      <td>奇数行：六步长短格<br/>偶数行：五步长短格（<code>— <u>∪∪</u> | — <u>∪∪</u> | — || — ∪ ∪ | — ∪ ∪ | ×</code>）</td>
                      <td>卡图卢斯《歌集》85（<em>Ōdī et amō</em>）、101（悼兄诗）</td>
                    </tr>
                    <tr>
                      <td class="row-label">法拉埃库斯十一音节<br/>(Hendecasyllabus)</td>
                      <td><code>× × | — ∪ ∪ | — ∪ | — ∪ | — ×</code>（轻快活泼、富于谈话感）</td>
                      <td>卡图卢斯《歌集》5（<em>Vīvāmus, mea Lesbia, atque amēmus</em>）</td>
                    </tr>
                    <tr>
                      <td class="row-label">大阿斯克勒庇亚德体<br/>(Asclepiadeus Maior)</td>
                      <td><code>— — | — ∪ ∪ — | — ∪ ∪ — | — ∪ ∪ — | ∪ ×</code>（三个抑扬顿挫的 choriambus）</td>
                      <td>贺拉斯《颂歌》I.11（<em>Tū nē quaesieris... carpe diem</em>）</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ]
      }
    ]
  }
];

/* Interactive Grammar Self-Test Quiz Bank */
window.GRAMMAR_QUIZ_BANK = [
  {
    id: 'q1',
    category: '语音与正字',
    prompt: '在纯正古典拉丁语正字与复原发音（Restitūta）中，下列哪一项拼写与读音完全正确？',
    options: [
      'Iūlius Cicerō — /ˈjuː.lɪ.ʊs ˈkɪ.kɛ.roː/',
      'Jūlius Cicerō — /ˈdʒuː.li.us ˈtʃi.tʃe.roː/',
      'Iulius Cicerō — /ˈju.li.us ˈsi.se.roː/',
      'Jūlius Caesar — /ˈjuː.li.us ˈseː.zar/'
    ],
    answer: 0,
    explanation: '古典拉丁语无字母 j（须作 Iūlius），且字母 c 在任何元音前一律发硬音 /k/，故 Cicerō 严式 IPA 读作 /ˈkɪ.kɛ.roː/（宽式常简记 /ˈki.ke.roː/）。'
  },
  {
    id: 'q2',
    category: '语音与正字',
    prompt: '依据“倒数第二音节重音法则”，拉丁词 «amīcus» 与 «Cicerō» 的重音分别落在哪个音节？',
    options: [
      'a-MĪ-cus；CI-ce-rō',
      'A-mī-cus；Ci-CE-rō',
      'a-MĪ-cus；Ci-CE-rō',
      'a-mī-CUS；Ci-ce-RŌ'
    ],
    answer: 0,
    explanation: 'amīcus 的倒数第二音节 -mī- 含长元音 ī（重音节），重音落于此；Cicerō 的倒数第二音节 -ce- 是短元音开音节（轻音节），重音前移至倒数第三音节 CI-。'
  },
  {
    id: 'q3',
    category: '名词变格',
    prompt: '第一变格名词 «rosa»（玫瑰）的单数主格与单数夺格如何区分？',
    options: [
      '单数主格为短音 rosă（写作 rosa），单数夺格为长音 rosā',
      '单数主格为 rosā，单数夺格为 rosa',
      '两者拼写与读音完全相同，仅靠语序区分',
      '单数夺格写作 rosae'
    ],
    answer: 0,
    explanation: '第一变格单数主格词尾为短 -a，单数夺格为长 -ā，这是长元音辨格最经典的例子之一。'
  },
  {
    id: 'q4',
    category: '名词变格',
    prompt: '第二变格名词 «fīlius»（儿子）与人名 «Lūcilius» 的单数呼格（Vocātīvus）分别是？',
    options: [
      'fīlī；Lūcilī',
      'fīlie；Lūcilie',
      'fīlius；Lūcilius',
      'fīliō；Lūciliō'
    ],
    answer: 0,
    explanation: '以 -ius 结尾的罗马人名及 fīlius、genius，其单数呼格缩合为长 -ī（而非 -ie），如塞涅卡书信中的 «mī Lūcilī»。'
  },
  {
    id: 'q5',
    category: '名词变格',
    prompt: '下列哪一组名词全部属于第三变格 i-干（复数属格作 -ium）？',
    options: [
      'cīvis（公民）, urbs（城市）, mare（海洋）',
      'rēx（国王）, pater（父亲）, corpus（身体）',
      'homō（人）, nōmen（名字）, virtūs（美德）',
      'dux（统帅）, tempus（时间）, lēx（法律）'
    ],
    answer: 0,
    explanation: 'cīvis 属等音节 -is/-is 型，urbs 属单音节双辅音干型，mare 属中性 -e/-al/-ar 纯 i-干，复数属格分别为 cīvium, urbium, marium。'
  },
  {
    id: 'q6',
    category: '名词变格',
    prompt: '第五变格名词 «diēs» 与 «rēs» 的单数属格长短音分别是？',
    options: [
      'diēī（元音后长 ē）；reī（辅音后短 e）',
      'dieī；rēī',
      'diēī；rēī',
      'diīs；rīs'
    ],
    answer: 0,
    explanation: '第五变格单数属/与格词尾在元音后作长 -ēī（diēī），在辅音后作短 -eī（reī, fideī, speī）。'
  },
  {
    id: 'q7',
    category: '格的句法',
    prompt: '句中 «Hī omnēs linguā, īnstitūtīs, lēgibus inter sē differunt.»（《高卢战记》1.1）中，三个夺格名词属于何种夺格？',
    options: [
      '方面/限定夺格（Ablātīvus Respectūs）',
      '施事者夺格（Ablātīvus Auctōris）',
      '独立夺格（Ablātīvus Absolūtus）',
      '比较夺格（Ablātīvus Comparātiōnis）'
    ],
    answer: 0,
    explanation: '无介词的 linguā, īnstitūtīs, lēgibus 限定动词 differunt 发生差异的“方面”：“在语言、制度和法律方面”。'
  },
  {
    id: 'q8',
    category: '格的句法',
    prompt: '表达“在罗马”与“去罗马”时，古典拉丁语（城镇名规律）应写作：',
    options: [
      'Rōmae（方位格）；Rōmam（宾格，不加 ad）',
      'in Rōmā；ad Rōmam',
      'Rōmā；Rōmae',
      'ad Rōmae；in Rōmam'
    ],
    answer: 0,
    explanation: '城镇、小岛名及 domus, rūs 表示“在某地”用方位格（Rōmae, domī），表示“去某地”直接用无介词宾格（Rōmam, domum）。'
  },
  {
    id: 'q9',
    category: '形容词与代词',
    prompt: '形容词 «magnus»（大）与 «malus»（坏）的古典比较级（无 j！）分别是？',
    options: [
      'maior, maius；peior, peius',
      'major, majus；pejor, pejus',
      'magnior, magnius；malior, malius',
      'maxior, maxius；pessior, pessius'
    ],
    answer: 0,
    explanation: 'magnus → maior/maius → maximus；malus → peior/peius → pessimus。古典拉丁语严禁用 j，两个元音间的 i 读作双辅音 /jj/。'
  },
  {
    id: 'q10',
    category: '形容词与代词',
    prompt: '“全高卢的”（tōtus, -a, -um + Gallia）的正确属格表达是？',
    options: [
      'tōtīus Galliae',
      'tōtae Galliae',
      'tōtī Galliae',
      'tōtārum Galliārum'
    ],
    answer: 0,
    explanation: 'tōtus 属于 ŪNUS NAUTA 九个代词性形容词之一，单数属格三性同形作 tōtīus，单数与格作 tōtī。'
  },
  {
    id: 'q11',
    category: '动词变位',
    prompt: '辨别词形 «regēris» 与 «regeris»（regō 统治，第三变位）：',
    options: [
      'regēris 是将来时陈述被动 2s；regeris 是现在时陈述被动 2s',
      'regēris 是现在时陈述被动 2s；regeris 是将来时陈述被动 2s',
      'regēris 是未完成虚拟被动；regeris 是完成陈述被动',
      '两者完全等价，长音符仅为修辞强调'
    ],
    answer: 0,
    explanation: '第三变位现在时被动 2s 用短 -e-（regeris“你被统治”），将来时用长 -ē-（regēris“你将被统治”）。'
  },
  {
    id: 'q12',
    category: '动词变位',
    prompt: '第三变位动词 «regō, regere» 的现在时被动不定式（“被统治”）是？',
    options: [
      'regī',
      'regerī',
      'rēctus esse',
      'regārī'
    ],
    answer: 0,
    explanation: '第一/二/四变位现在被动不定式将 -re 改为 -rī（amārī, monērī, audīrī），唯有第三变位将整个 -ere 替换为长 -ī（regī, capī）。'
  },
  {
    id: 'q13',
    category: '动词变位',
    prompt: '西塞罗《反喀提林第一演说》开篇 «Quō usque tandem abūtēre, Catilīna, patientiā nostrā?» 中的 abūtēre 是什么形式？',
    options: [
      '异态动词 abūtor 的将来时陈述式第二人称单数（= abūtēris），接夺格 patientiā',
      '现在时主动不定式，表感叹',
      '未完成时被动虚拟式第一人称单数',
      '完成时主动第三人称复数'
    ],
    answer: 0,
    explanation: 'abūtor（滥用，PUFF-V 动词之一，接夺格宾语）属第三变位异态动词，其将来时 2s 在古典拉丁语中常作 -ēre（= -ēris）。'
  },
  {
    id: 'q14',
    category: '高级句法',
    prompt: '在 «Caesar dīxit mīlitēs fortiter pugnāvisse.» 中，完成不定式 pugnāvisse 表达的时间关系是？',
    options: [
      '先于主句过去动作 dīxit（“恺撒说士兵们此前英勇作战了”）',
      '与主句 dīxit 同时发生',
      '将要发生在 dīxit 之后',
      '表示被动语态“士兵们被击败了”'
    ],
    answer: 0,
    explanation: 'AcI 间接陈述中的不定式表达相对时态：完成不定式永远表示动作发生于主句谓语之前。'
  },
  {
    id: 'q15',
    category: '高级句法',
    prompt: '恐惧动词后接从句 «Timeō nē hostēs veniant.» 的正确中文翻译是？',
    options: [
      '我担心敌人会来。',
      '我担心敌人不会来。',
      '我为了敌人不来而害怕。',
      '既然敌人来了，我就害怕。'
    ],
    answer: 0,
    explanation: '恐惧从句的引导词与直觉相反：nē 表示“唯恐……发生（但愿不要发生）”，ut 表示“唯恐……不发生”。'
  },
  {
    id: 'q16',
    category: '高级句法',
    prompt: '卡图卢斯名句 «Vīvāmus, mea Lesbia, atque amēmus!» 中的 vīvāmus 与 amēmus 属于何种虚拟式？',
    options: [
      '劝勉虚拟式（Coniūnctīvus Hortātīvus）',
      '与现在事实相反条件句',
      '间接疑问虚拟式',
      '结果从句虚拟式'
    ],
    answer: 0,
    explanation: '第一人称复数现在虚拟式用于独立句，构成劝勉虚拟式：“让我们生活、让我们相爱吧！”'
  },
  {
    id: 'q17',
    category: '高级句法',
    prompt: '下列哪一句表达的是“与过去事实相反”的虚拟条件句？',
    options: [
      'Sī Caesar vēnisset, hostēs vīcissēmus.',
      'Sī Caesar venīret, hostēs vincerēmus.',
      'Sī Caesar veniat, hostēs vincāmus.',
      'Sī Caesar vēnerit, hostēs vincēmus.'
    ],
    answer: 0,
    explanation: '与过去事实相反的条件句，条件分句与主句均使用过去完成时虚拟式（Pluperfect Subjunctive：vēnisset / vīcissēmus）。'
  },
  {
    id: 'q18',
    category: '古典韵律',
    prompt: '维吉尔《埃涅阿斯纪》首行 «Arma virumque canō, Troiae quī prīmus ab ōrīs» 的格律是？',
    options: [
      '史诗六步长短格（Hexameter Dactylicus）',
      '挽歌体双行诗（Distichon Elegiacum）',
      '法拉埃库斯十一音节诗（Hendecasyllabus）',
      '大阿斯克勒庇亚德体（Asclepiadeus Maior）'
    ],
    answer: 0,
    explanation: '罗马史诗（《埃涅阿斯纪》《变形记》）全部采用六步长短格：每行六步，前四步为长短短/长长格，第五步长短短格，第六步长+任意音节。'
  },
  {
    id: 'q19',
    category: '古典与教会读音',
    prompt: '短语 «Agnus Deī» 与 «excelsīs» 在教会拉丁发音（Ecclēsiastica）中分别应读作？',
    options: [
      '/ˈa.ɲus ˈde.i/；/ekˈʃel.sis/',
      '/ˈaŋ.nʊs ˈdɛ.iː/；/ɛkˈskɛl.siːs/',
      '/ˈaɡ.nus ˈde.i/；/ekˈtsel.sis/',
      '/ˈa.ɲus ˈde.i/；/ekˈskel.sis/'
    ],
    answer: 0,
    explanation: '教会拉丁语中 gn 腭化为意大利式 /ɲ/，xc 在前元音 e/i 前读 /kʃ/；而古典复原发音则分别读 /ŋn/ 与 /ksk/。'
  },
  {
    id: 'q20',
    category: '古典与教会读音',
    prompt: '在古典复原发音与教会拉丁发音中，«grātia» 与 «caelum» 的读音差别正确的是？',
    options: [
      '古典：/ˈɡraː.ti.a/、/ˈkae̯.lʊm/；教会：/ˈɡra.tsi.a/、/ˈtʃe.lum/',
      '古典：/ˈɡra.tsi.a/、/ˈtʃe.lum/；教会：/ˈɡraː.ti.a/、/ˈkae̯.lʊm/',
      '两体系都将 ti 读作 /tsi/，仅 caelum 读音不同',
      '两体系都将 ae 读作 /ae̯/，仅 c 读音不同'
    ],
    answer: 0,
    explanation: '古典拉丁语 ti 恒读硬音 /ti/、c 恒读 /k/、ae 为双元音 /ae̯/；教会拉丁语将元音前 ti 塞擦化为 /tsi/、前元音前 c 腭化为 /tʃ/、ae 单化为 /e/。'
  },
  {
    id: 'q21',
    category: '希腊词源与衍生',
    prompt: '下列哪一组拉丁词汇全部直接借自古希腊语（而非原生印欧同源词）？',
    options: [
      'philosophia (φιλοσοφία)、historia (ἱστορία)、angelus (ἄγγελος)',
      'pater、māter、frāter',
      'rēx、lēx、iūs',
      'aqua、terra、ignis'
    ],
    answer: 0,
    explanation: 'philosophia、historia、angelus 均由拉丁语直接借自古希腊语；pater/māter 等则是拉丁与希腊共有的原始印欧语同源词。'
  },
  {
    id: 'q22',
    category: '历史拉丁演变',
    prompt: '武加大圣经《创世记》1:4 «Et vidit Deus lucem quod esset bona» 与古典拉丁语最显著的句法差异是？',
    options: [
      '用 quod + 从句（类似现代罗曼语 que / 英语 that）替代了古典标准的宾格不定式（AcI）',
      '动词 vidit 改用了虚拟式',
      '名词 Deus 改用了第四变格法',
      '形容词 bona 未与 lucem 保持性数格一致'
    ],
    answer: 0,
    explanation: '古典散文此处会写作 «vīdit lūcem bonam esse»（AcI）；晚期与圣经拉丁语受口语及希腊语 ὅτι 影响，广泛采用 quod / quia 引导陈述从句，成为罗曼语从句的前身。'
  }
];

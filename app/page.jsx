export default function Home() {
  return <div dangerouslySetInnerHTML={{ __html: `<header class="wrap hero">
    <div class="hero-content">
      <span class="eyebrow">Neurosurgery Research Briefing</span>
      <h1>神经外科最新研究进展报告</h1>
      <p class="subtitle">基于截至 2026 年 6 月 9 日可公开核验的高影响力论文、临床试验与顶尖中心公告，聚焦胶质瘤、脑机接口、神经调控、脊髓损伤、血管神经外科与 AI 驱动决策的真实进展。</p>
      <div class="meta">
        <span class="pill">更新日期：2026-06-09</span>
        <span class="pill">核心来源：NEJM / Nature / Nature Medicine / JAMA Neurology</span>
        <span class="pill">新增专题：天坛神经外科进展跟踪</span>
      </div>
    </div>
    <div class="hero-stats">
      <div class="hero-stat"><strong>6</strong>执行摘要新闻板块，每条保留信息源链接</div>
      <div class="hero-stat"><strong>7</strong>重点方向：肿瘤、BCI、调控、卒中、脊髓、超声、AI</div>
      <div class="hero-stat"><strong>15+</strong>原始论文、权威期刊与机构报道来源</div>
      <div class="hero-stat"><strong>1</strong>单列天坛栏目，追踪中国顶尖中心转化动向</div>
    </div>
  </header>

  <main class="wrap">
    <section class="section">
      <div class="section-head">
        <div>
          <h2>执行摘要</h2>
        </div>
        <span class="section-kicker">Six briefs</span>
      </div>
      <div class="grid">
        <article class="card summary-card">
          <span class="tag coral">脑肿瘤</span>
          <span class="summary-date">2024-03 / 2024-04</span>
          <h3>复发胶质母细胞瘤 CAR-T 出现快速影像学响应</h3>
          <p>Mass General 与 Harvard 团队在 NEJM 报道脑室内 CARv3-TEAM-E 给药的早期病例；City of Hope 在 Nature Medicine 报道 IL-13Rα2 CAR-T I 期研究。方向上的关键信号不是“马上改写标准治疗”，而是 GBM 正从单靶点药物进入局部递送、多靶点、免疫微环境联合调控阶段。</p>
          <div class="source-link">信息源：<a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2314390" target="_blank" rel="noopener">NEJM</a> / <a href="https://www.nature.com/articles/s41591-024-02875-1" target="_blank" rel="noopener">Nature Medicine</a></div>
        </article>
        <article class="card summary-card">
          <span class="tag blue">脑机接口</span>
          <span class="summary-date">2025-2026</span>
          <h3>侵入式 BCI 从科研演示进入外科流程与监管竞争</h3>
          <p>Johns Hopkins 报道小型皮层 BCI 用于精准手术和沟通辅助；Nature Biomedical Engineering 与 Nature 专题持续跟踪微创高密度电极阵列和脑机接口研究。趋势已经从“能否解码”转向“如何安全植入、长期稳定、可规模化随访”。</p>
          <div class="source-link">信息源：<a href="https://www.hopkinsmedicine.org/news/articles/2026/05/investigators-test-new-brain-computer-interface" target="_blank" rel="noopener">Johns Hopkins</a> / <a href="https://www.nature.com/articles/s41551-025-01502-9.pdf" target="_blank" rel="noopener">Nature Biomedical Engineering</a> / <a href="https://www.nature.com/subjects/brain-machine-interface" target="_blank" rel="noopener">Nature Topic</a></div>
        </article>
        <article class="card summary-card">
          <span class="tag green">神经调控</span>
          <span class="summary-date">2025-04 / 2025-05</span>
          <h3>闭环刺激成为脊髓损伤与癫痫外科的共同语言</h3>
          <p>Nature 报道闭环迷走神经刺激联合康复训练促进脊髓损伤后功能恢复；Nature Communications 的丘脑网络研究显示，难治性癫痫治疗正在从固定靶点走向“网络读出 + 实时反馈 + 个体化参数”。</p>
          <div class="source-link">信息源：<a href="https://www.nature.com/articles/s41586-025-09028-5" target="_blank" rel="noopener">Nature</a> / <a href="https://www.nature.com/articles/s41467-025-60183-9" target="_blank" rel="noopener">Nature Communications</a> / <a href="https://www.nature.com/articles/s41467-025-64922-w" target="_blank" rel="noopener">Nature Communications 2</a></div>
        </article>
        <article class="card summary-card">
          <span class="tag gold">卒中介入</span>
          <span class="summary-date">2025-07</span>
          <h3>取栓后辅助治疗成为血管神经外科新问题</h3>
          <p>NEJM 报道大血管闭塞患者机械取栓前替奈普酶研究；北京天坛医院牵头的 ANGEL-TNK 结果发表于 JAMA Neurology，讨论取栓后动脉内替奈普酶能否改善功能结局。研究重心正在从“开通血管”延伸到“再通后的神经恢复质量”。</p>
          <div class="source-link">信息源：<a href="https://www.nejm.org/doi/abs/10.1056/NEJMoa2503867" target="_blank" rel="noopener">NEJM</a> / <a href="https://jamanetwork.com/journals/jamaneurology/fullarticle/2834758" target="_blank" rel="noopener">JAMA Neurology</a></div>
        </article>
        <article class="card summary-card">
          <span class="tag navy">网络肿瘤学</span>
          <span class="summary-date">2026-01</span>
          <h3>胶质瘤被重新理解为跨尺度神经网络疾病</h3>
          <p>Nature Reviews Neurology 将胶质瘤与神经元活动、白质连接、症状网络、生存结局和治疗反应放在同一框架下讨论。这会直接影响术前 connectome 规划、醒脑手术策略、功能区边界判断和术后认知随访。</p>
          <div class="source-link">信息源：<a href="https://www.nature.com/articles/s41582-025-01171-x.pdf" target="_blank" rel="noopener">Nature Reviews Neurology</a></div>
        </article>
        <article class="card summary-card">
          <span class="tag violet">中国进展</span>
          <span class="summary-date">2025-2026</span>
          <h3>天坛把 BCI、儿童脑干肿瘤和卒中介入连成转化平台</h3>
          <p>北京天坛医院建立国内首个脑机接口临床与转化病房，并持续发布儿童弥漫中线胶质瘤、卒中介入和中枢给药通路研究。它的意义不只是单项成果，而是中国顶尖神经中心正在形成“临床队列 + 外科技术 + 转化研究 + 数据平台”的组织能力。</p>
          <div class="source-link">信息源：<a href="https://www.bjtth.org.cn/Html/News/Articles/10171376.html" target="_blank" rel="noopener">天坛医院 BCI 病房</a> / <a href="https://www.bjtth.org.cn/Html/News/Articles/10171775.html" target="_blank" rel="noopener">天坛医院 DMG 研究</a></div>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>一页读懂：神经外科研究正在发生什么变化</h2>
          <p>把大量新闻和论文压缩成三个判断：技术平台化、治疗闭环化、神经网络化。</p>
        </div>
        <span class="section-kicker">Core thesis</span>
      </div>
      <div class="insight-strip">
        <div class="thesis">
          <strong>01</strong>
          <h3>神经外科正在从“手术技术”升级为“长期神经平台”</h3>
          <p>BCI、DBS/RNS、脊髓刺激和闭环 VNS 都不是一次手术结束，而是需要长期参数管理、数据回流和跨学科维护。</p>
        </div>
        <div class="bullet-list">
          <div class="bullet"><strong>最强临床确定性：</strong>卒中介入、DBS/RNS、部分聚焦超声适应证，已有较成熟路径。</div>
          <div class="bullet"><strong>最强想象空间：</strong>微创高密度 BCI、脑肿瘤局部递药、多靶点细胞治疗。</div>
          <div class="bullet"><strong>最需要谨慎：</strong>GBM CAR-T 和植入式 BCI 仍需长期随访，不能用早期阳性病例替代生存获益证据。</div>
        </div>
        <div class="bullet-list">
          <div class="bullet"><strong>机构竞争变化：</strong>领先中心不只拼外科量，还拼队列、试验、工程、伦理和数据能力。</div>
          <div class="bullet"><strong>中国窗口：</strong>天坛、宣武等中心正在把 BCI 和卒中大队列推向国际可见度。</div>
          <div class="bullet"><strong>汇报结论：</strong>未来三年最值得跟踪的是“可复制的临床流程”，不是单次突破新闻。</div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>研究热度雷达</h2>
          <p>综合近年发表质量、临床样本、监管进展和跨学科活跃度，给出报告性判断。</p>
        </div>
        <span class="section-kicker">Research radar</span>
      </div>
      <div class="radar">
        <div class="radar-card">
          <strong>卒中介入</strong>
          <div class="meter"><span style="width:88%"></span></div>
          <p>成熟度高，重点转向再通后优化和人群细分。</p>
        </div>
        <div class="radar-card">
          <strong>神经调控</strong>
          <div class="meter"><span style="width:80%"></span></div>
          <p>闭环、丘脑网络和康复联动是主线。</p>
        </div>
        <div class="radar-card">
          <strong>微创 BCI</strong>
          <div class="meter"><span style="width:66%"></span></div>
          <p>工程进展快，长期稳定性与监管仍是门槛。</p>
        </div>
        <div class="radar-card">
          <strong>网络胶质瘤</strong>
          <div class="meter"><span style="width:62%"></span></div>
          <p>理念快速升温，正影响功能保留切除策略。</p>
        </div>
        <div class="radar-card">
          <strong>GBM 细胞治疗</strong>
          <div class="meter"><span style="width:48%"></span></div>
          <p>早期信号强，但疗效耐久性仍待证明。</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>热点方向与代表成果</h2>
          <p>按时间线梳理最近两年半的关键论文、机构进展和临床转化信号。</p>
        </div>
        <span class="section-kicker">Timeline</span>
      </div>
      <div class="timeline">
        <article class="item">
          <div class="date">2026-06</div>
          <div>
            <h3>微创高分辨率 BCI 进入 Nature 系列持续追踪</h3>
            <p>高通量电极、微创植入、长期信号稳定性和可规模化神经外科流程，成为 2026 年 BCI 赛道最集中的研发关键词。<a href="https://www.nature.com/articles/s41551-025-01502-9.pdf" target="_blank" rel="noopener">查看论文</a></p>
          </div>
        </article>
        <article class="item">
          <div class="date">2026-01</div>
          <div>
            <h3>胶质瘤“网络疾病”框架影响术前规划</h3>
            <p>从肿瘤位置走向神经网络影响，意味着神经外科医生需要同时关注切除程度、功能连接、认知恢复和生存预测。<a href="https://www.nature.com/articles/s41582-025-01171-x.pdf" target="_blank" rel="noopener">查看来源</a></p>
          </div>
        </article>
        <article class="item">
          <div class="date">2025-07</div>
          <div>
            <h3>ANGEL-TNK 把中国卒中介入研究推向国际期刊</h3>
            <p>天坛牵头的研究提示，中国大中心在卒中神经介入领域已具备组织国际可见研究的能力。<a href="https://jamanetwork.com/journals/jamaneurology/fullarticle/2834758" target="_blank" rel="noopener">查看来源</a></p>
          </div>
        </article>
        <article class="item">
          <div class="date">2025-05</div>
          <div>
            <h3>国内首个脑机接口临床与转化病房落地天坛</h3>
            <p>该病房把植入、评估、康复、伦理、数据和转化研究放入同一流程，为 BCI 的临床试验和长期随访准备基础设施。<a href="https://www.bjtth.org.cn/Html/News/Articles/10171376.html" target="_blank" rel="noopener">查看来源</a></p>
          </div>
        </article>
        <article class="item">
          <div class="date">2025-05</div>
          <div>
            <h3>闭环 VNS 与康复训练联动，用于脊髓损伤后恢复</h3>
            <p>植入装置不再只是单次手术结果，而是长期功能重建平台的一部分。<a href="https://www.nature.com/articles/s41586-025-09028-5" target="_blank" rel="noopener">查看来源</a></p>
          </div>
        </article>
        <article class="item">
          <div class="date">2024-2025</div>
          <div>
            <h3>GBM CAR-T 出现早期响应，但长期生存仍是硬问题</h3>
            <p>CAR-T 研究释放积极信号，不过抗原逃逸、免疫抑制微环境、局部递送和复发控制仍会决定疗效上限。<a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2314390" target="_blank" rel="noopener">NEJM</a> / <a href="https://www.nature.com/articles/s41591-024-02875-1" target="_blank" rel="noopener">Nature Medicine</a></p>
          </div>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>天坛神经外科进展跟踪</h2>
          <p>单列北京天坛医院栏目，追踪中国顶尖神经外科中心在 BCI、神经肿瘤、卒中介入和转化基础研究上的公开进展。</p>
        </div>
        <span class="section-kicker">Tiantan watch</span>
      </div>
      <div class="tiantan-layout">
        <div class="tiantan-cards">
          <article class="card">
            <span class="tag coral">2026-01</span>
            <h3>儿童弥漫中线胶质瘤精准治疗研究</h3>
            <p>天坛医院张力伟团队发布 DIPG/DMG 系列研究进展，强调药敏筛选、综合治疗和精准分层。该方向的价值在于为儿童脑干恶性肿瘤建立从样本、模型到临床策略的转化链条。</p>
            <div class="source-link">信息源：<a href="https://www.bjtth.org.cn/Html/News/Articles/10171775.html" target="_blank" rel="noopener">北京天坛医院官方报道</a></div>
          </article>
          <article class="card">
            <span class="tag blue">2025-05</span>
            <h3>国内首个脑机接口临床与转化病房启用</h3>
            <p>病房把神经外科植入、术后评估、康复训练、伦理管理和科研转化放入同一平台。真正值得继续看的不是“病房启用”，而是后续真实入组、长期安全性和功能获益。</p>
            <div class="source-link">信息源：<a href="https://www.bjtth.org.cn/Html/News/Articles/10171376.html" target="_blank" rel="noopener">北京天坛医院官方报道</a></div>
          </article>
          <article class="card">
            <span class="tag gold">2025-07</span>
            <h3>ANGEL-TNK 进入 JAMA Neurology</h3>
            <p>天坛牵头研究机械取栓后动脉内替奈普酶辅助治疗，说明中国卒中介入研究已从病例量优势转向高质量临床试验组织能力。</p>
            <div class="source-link">信息源：<a href="https://jamanetwork.com/journals/jamaneurology/fullarticle/2834758" target="_blank" rel="noopener">JAMA Neurology</a></div>
          </article>
          <article class="card">
            <span class="tag green">2025-02</span>
            <h3>中枢神经系统给药新通路研究</h3>
            <p>天坛团队关注颅骨骨髓相关通路与中枢神经系统药物递送的潜在意义。虽然偏基础与转化层面，但对脑肿瘤、炎症性疾病和局部递药策略有启发。</p>
            <div class="source-link">信息源：<a href="https://www.bjtth.org.cn/Html/News/Articles/10170480.html" target="_blank" rel="noopener">天坛医院官方</a> / <a href="https://pubmed.ncbi.nlm.nih.gov/39973730/" target="_blank" rel="noopener">PubMed</a></div>
          </article>
        </div>
        <aside class="watch-list">
          <div class="watch-item">
            <strong>跟踪指标 1：BCI 真实临床入组</strong>
            <p>重点看植入病例数、通道数、随访时长、并发症、康复获益和数据治理。</p>
          </div>
          <div class="watch-item">
            <strong>跟踪指标 2：儿童脑肿瘤正式论文</strong>
            <p>院讯之外，还要看多中心队列、药敏平台、分子分型和生存结局是否形成连续论文。</p>
          </div>
          <div class="watch-item">
            <strong>跟踪指标 3：卒中介入标准变化</strong>
            <p>ANGEL-TNK 后续若出现更大样本验证，可能影响取栓后辅助治疗策略。</p>
          </div>
          <div class="watch-item">
            <strong>跟踪指标 4：AI 与手术平台结合</strong>
            <p>下一步更有价值的是 AI 影像、术中导航、功能保护和术后随访能否连成闭环。</p>
          </div>
        </aside>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>全球顶尖机构扫描</h2>
          <p>快速比较各地中心的优势方向、近期成果和临床转化意义。</p>
        </div>
        <span class="section-kicker">Institutions</span>
      </div>
      <div style="overflow-x:auto;">
        <table class="matrix">
          <thead>
            <tr>
              <th>机构 / 地区</th>
              <th>代表方向</th>
              <th>近期进展</th>
              <th>临床意义</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mass General / Harvard / Dana-Farber，美国</td>
              <td>GBM CARv3-TEAM-E</td>
              <td>脑室内给药、多靶点 EGFRvIII 与野生型 EGFR 设计，NEJM 报道首批病例。</td>
              <td>为复发 GBM 带来快速响应证据，但耐久性和复发控制仍是瓶颈。</td>
            </tr>
            <tr>
              <td>City of Hope，美国</td>
              <td>IL-13Rα2 CAR-T</td>
              <td>I 期研究探索局部递送、剂量和路径。</td>
              <td>支持局部免疫治疗进入更系统的早期临床开发。</td>
            </tr>
            <tr>
              <td>Johns Hopkins，美国</td>
              <td>小型皮层 BCI</td>
              <td>探索脑手术前后定位、沟通和恢复辅助。</td>
              <td>把 BCI 从康复辅助扩展到神经外科流程本身。</td>
            </tr>
            <tr>
              <td>EPFL / CHUV / NeuroRestore，瑞士</td>
              <td>脊髓刺激与脑脊接口</td>
              <td>个体化电刺激与植入式接口推动严重瘫痪后功能恢复。</td>
              <td>神经外科植入与康复工程深度融合。</td>
            </tr>
            <tr>
              <td>Sunnybrook / Toronto，加拿大</td>
              <td>聚焦超声</td>
              <td>在运动障碍、血脑屏障开放和疼痛控制方向持续扩展。</td>
              <td>兼具微创属性和平台化潜力。</td>
            </tr>
            <tr>
              <td>北京天坛医院，中国</td>
              <td>BCI、神经肿瘤、卒中介入</td>
              <td>BCI 临床平台落地，DMG 转化研究推进，ANGEL-TNK 进入国际期刊。</td>
              <td>从单项技术突破转向体系化科研组织。</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>风险、局限与临床解读</h2>
          <p>最新研究不等于立刻改变临床标准，尤其是早期器械、单臂试验和样本量很小的研究。</p>
        </div>
        <span class="section-kicker">Limits</span>
      </div>
      <div class="grid">
        <article class="card">
          <span class="tag gold">证据边界</span>
          <h3>早期阳性结果仍需长期结局支撑</h3>
          <p>CAR-T、BCI、闭环刺激等方向常有令人兴奋的病例，但指南级改变仍依赖前瞻性队列、随机研究或可复制的真实世界数据。</p>
        </article>
        <article class="card">
          <span class="tag blue">设备治理</span>
          <h3>植入式神经科技的难点不只在手术</h3>
          <p>长期稳定性、感染风险、数据隐私、退出机制、支付模式和术后维护决定技术能否推广。</p>
        </article>
        <article class="card">
          <span class="tag green">平台能力</span>
          <h3>顶尖中心的优势越来越像系统工程</h3>
          <p>未来领先机构不仅要会做手术，还要能组织试验、处理数据、建立伦理流程，并把基础转化与临床随访串起来。</p>
        </article>
      </div>
      <div class="callout">本报告用于科研汇报和学术交流，不构成个体诊疗建议。涉及未获批适应证、早期器械或跨境监管进展时，应以当地正式指南、伦理审查和监管机构信息为准。</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>主要参考来源</h2>
          <p>优先列出页面中直接使用的原始论文、权威新闻页面和机构报道。</p>
        </div>
        <span class="section-kicker">Sources</span>
      </div>
      <ol class="source-list">
        <li><a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2314390" target="_blank" rel="noopener">NEJM: Intraventricular CARv3-TEAM-E T Cells in Recurrent Glioblastoma</a></li>
        <li><a href="https://www.nature.com/articles/s41591-024-02875-1" target="_blank" rel="noopener">Nature Medicine: IL-13Rα2-targeting CAR-T cells in recurrent high-grade glioma</a></li>
        <li><a href="https://www.nature.com/articles/s41586-025-09028-5" target="_blank" rel="noopener">Nature: Closed-loop vagus nerve stimulation aids recovery from spinal cord injury</a></li>
        <li><a href="https://www.nature.com/articles/s41467-025-60183-9" target="_blank" rel="noopener">Nature Communications: Centromedian nucleus stimulation for generalized epilepsy</a></li>
        <li><a href="https://www.nature.com/articles/s41467-025-64922-w" target="_blank" rel="noopener">Nature Communications: Thalamocortical hodology for focal epilepsy stimulation</a></li>
        <li><a href="https://www.hopkinsmedicine.org/news/articles/2026/05/investigators-test-new-brain-computer-interface" target="_blank" rel="noopener">Johns Hopkins Medicine: New brain-computer interface for precision surgery</a></li>
        <li><a href="https://www.nature.com/articles/s41551-025-01502-9.pdf" target="_blank" rel="noopener">Nature Biomedical Engineering: High-resolution brain-computer interface with electrode scalability</a></li>
        <li><a href="https://www.nature.com/subjects/brain-machine-interface" target="_blank" rel="noopener">Nature Topic: Brain-machine interface</a></li>
        <li><a href="https://www.nature.com/articles/d41586-026-00849-6" target="_blank" rel="noopener">Nature News: China approves brain chip to treat paralysis</a></li>
        <li><a href="https://www.nature.com/articles/s41582-025-01171-x.pdf" target="_blank" rel="noopener">Nature Reviews Neurology: Multiscale network perspectives on glioma</a></li>
        <li><a href="https://jamanetwork.com/journals/jamaneurology/fullarticle/2834758" target="_blank" rel="noopener">JAMA Neurology: Intra-arterial tenecteplase after thrombectomy for acute ischemic stroke</a></li>
        <li><a href="https://www.nejm.org/doi/abs/10.1056/NEJMoa2503867" target="_blank" rel="noopener">NEJM: Tenecteplase before thrombectomy in large-vessel occlusion stroke</a></li>
        <li><a href="https://www.bjtth.org.cn/Html/News/Articles/10171376.html" target="_blank" rel="noopener">北京天坛医院：脑机接口临床与转化病房启用</a></li>
        <li><a href="https://www.bjtth.org.cn/Html/News/Articles/10171775.html" target="_blank" rel="noopener">北京天坛医院：儿童弥漫中线胶质瘤系列研究进展</a></li>
        <li><a href="https://www.bjtth.org.cn/Html/News/Articles/10170480.html" target="_blank" rel="noopener">北京天坛医院：中枢神经系统给药新通路研究</a></li>
        <li><a href="https://pubmed.ncbi.nlm.nih.gov/39973730/" target="_blank" rel="noopener">PubMed: Skull bone marrow pathways and CNS drug delivery research</a></li>
      </ol>
    </section>
  </main>

  <footer class="wrap">
    报告说明：页面内容按 2026 年 6 月 9 日前公开可检索资料整理；AI 头图文件为同目录下的 <code>neurosurgery_hero_ai.png</code>。
  </footer>` }} />;
}

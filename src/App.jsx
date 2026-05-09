import { useEffect, useState } from 'react';
import './App.css';

// 顶部导航数据：label 为菜单文字，id 对应模块锚点
const navItems = [
  { label: '实验室概览', id: 'overview' },
  { label: '核心能力', id: 'capability' },
  { label: '应用场景', id: 'scenarios' },
  { label: '资源投入', id: 'resources' },
  { label: '安全合规', id: 'security' },
  { label: '生态合作与开放共创', id: 'collaboration' },
];

// Hero 标签数据：用于首屏关键词展示
const heroTags = ['公共数据授权运营', '时空数据', '群态数据', '多源数据融合', '安全合规'];

// 实验室概况单位数据：用于展示三个主体单位
const profileUnits = [
  {
    title: '牵头单位',
    name: '上海市通信管理局',
    desc: '负责统筹指导实验室建设与运行方向，强化行业协同与安全治理。',
  },
  {
    title: '承建机构',
    name: '中国移动通信集团上海有限公司',
    desc: '负责实验室物理环境建设与运维，制定实验室运行规范，配合管局落实实验室日常管理及运行工作。',
  },
  {
    title: '开发主体',
    name: '中国移动通信集团上海有限公司',
    desc: '负责场景方案设计、数据加工建模、接口研发与产品孵化。',
  },
];

// 核心亮点指标：用于首页重点数字展示
const highlightStats = [
  { value: '2大', title: '首批标杆场景', desc: '大型活动人流预测、楼园企业地址校验与运行决策支持双场景。' },
  { value: '11万条', title: '预估数据体量', desc: '按 30 天特征周期沉淀场景结果数据规模。' },
  { value: '4类', title: '安全保障体系', desc: '制度、技术、运行、隐私保护四层协同。' },
];

// 能力矩阵数据：展示实验室能力建设方向
const capabilityCards = [
  {
    title: '数据标准与目录建设',
    desc: '形成统一的数据目录、口径与服务规范，提升跨部门复用效率。',
    tag: '标准体系',
  },
  {
    title: '公共数据融合合作',
    desc: '围绕公共数据授权运营机制，打通政企数据融合协同链路。',
    tag: '融合协同',
  },
  {
    title: '时空与群态数据建模',
    desc: '沉淀区域热力、客群结构、流动趋势等关键建模能力。',
    tag: '联合建模',
  },
  {
    title: '标准化 API 与数据产品',
    desc: '输出 API、数据表、数据报告等产品形态，支撑稳定交付。',
    tag: '产品化',
  },
  {
    title: '数据质量提升与追溯',
    desc: '建立质量评估、问题回溯与一致性校验机制，保障结果可信。',
    tag: '质量管理',
  },
  {
    title: '安全合规全生命周期',
    desc: '覆盖采集、存储、加工、共享与销毁全过程的合规管控。',
    tag: '安全可信',
  },
];

// 标杆场景数据：用于重点案例展示
const scenarioCards = [
  {
    title: '大型活动人流趋势分析及预测',
    desc: '面向临港烟花秀、外滩、乐高乐园等重点区域，融合运营商时空群态数据与文旅、气象等公共数据，实现客流规模、来源结构、热力分布和进出趋势预测。',
    source: '行业数据：运营商时空、群态数据\n公共数据：文旅、气象等',
    output: '准实时客流预测、风险预警、交通疏导建议与短信触达策略',
    users: '临港新片区、外滩、乐高乐园等区域管理单位',
  },
  {
    title: '楼园企业地址校验与运行决策支持',
    desc: '融合市场监管、商务、统计、人社等公共数据与楼宇驻留、园区人数、OD 出行等运营商数据，识别企业实际经营地址与注册地址一致性。',
    source: '实验室数据：移动网格经理实地走访采集数据、栅格化人数\n公共数据：商务委、监管局等委企业注册数据',
    output: '企业地址数据库、园区经营活跃度画像、监管与运营支撑报告',
    users: '园区运营单位如上海临港新片区数字基建投资发展有限公司',
  },
];

// 数据闭环流程：展示从场景到服务的全过程
const processSteps = [
  { title: '场景申请', desc: '由承建单位组织用数单位等编写场景设计方案，提出场景申请。' },
  { title: '场景评估', desc: '由牵头单位对场景设计方案进行评估，协调场景开发各相关资源。' },
  { title: '数据资源接入', desc: '牵头单位组织开发主体将外部数据资源接入实验室测试环境，对数据进行脱敏、清洗和处理，供场景使用。' },
  { title: '数据产品开发', desc: '实验室组织开发主体在实验室基础设施环境下开展数据产品开发，包括数据加工、联合建模、接口开发与迭代优化等环节。' },
  { title: '成果转化', desc: '由牵头单位组织开展产品评估与登记，符合要求的成果纳入数字化项目支持或公共数据授权运营体系，实现常态化服务与市场化推广。' },
];

// 实验室资源投入：展示物理载体与基础设施投入
const resourceCards = [
  {
    code: 'R1',
    title: '物理载体投入',
    summary: '规划两大办公场地，建立红区、黄区、绿区分级空间，形成安全与业务协同布局，整体面积约200平方米。',
    metrics: ['2 大办公场地', '红区 / 黄区 / 绿区', '工位分区配置'],
    blocks: [
      {
        name: '上海市大数据中心（红区）',
        text: '承担敏感生产数据演示交流及相关开发维护，设置工位 1-2 个。',
      },
      {
        name: '上海市大数据中心（黄区）',
        text: '用于非敏感生产数据演示与一般开发维护，设置工位 1-2 个。',
      },
      {
        name: '漕河泾园区（绿区）',
        text: '用于业务洽谈与合作交流，设置工位 3-4 个。',
      },
    ],
  },
  {
    code: 'R2',
    title: '数据基础设施投入',
    summary: '以上海市大数据资源平台为核心载体，通过离线安全接入与政务云资源配置支撑场景开发。',
    metrics: ['11 万条预估体量', '4 核 CPU', '16G 内存', '4T 存储'],
    blocks: [
      {
        name: '离线安全接入',
        text: '运营商数据以光盘等安全介质离线接入平台，满足安全合规要求。',
      },
      {
        name: '数据体量预估',
        text: '场景一每日约 1000 条、场景二每日约 2500 条，30 天累计约 11 万条。',
      },
      {
        name: '计算与存储资源',
        text: '规划政务云资源 4 核 CPU、16G 内存、4T 存储，支撑存储、计算与安全开发。',
      },
    ],
  },
];

// 安全合规体系数据：展示四类安全保障能力
const securityCards = [
  {
    title: '制度规范',
    desc: '建立分级分类制度与权责边界，形成可执行、可审计的制度体系。',
  },
  {
    title: '技术防护',
    desc: '落实采集最小化、传输加密、访问控制、操作留痕与脱敏机制。',
  },
  {
    title: '运行管理',
    desc: '常态化开展风险评估、日志审计、漏洞扫描与隐患整改。',
  },
  {
    title: '隐私保护',
    desc: '仅输出群体级、汇总级结果，严格控制个人信息可识别风险。',
  },
];

// 生态合作方向数据：用于合作方向标签展示
const collaborationDirections = ['城市治理', '公共安全', '文旅商贸', '园区运营', '交通规划', '行业数据产品孵化'];

function App() {
  // 顶部导航滚动状态：用于控制透明/毛玻璃效果
  const [isNavSolid, setIsNavSolid] = useState(false);

  useEffect(() => {
    // 监听页面滚动：滚动后给导航栏增加毛玻璃样式
    const handleScroll = () => {
      setIsNavSolid(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // 模块滚动进入动画：观察带 data-reveal 的模块，进入视口后添加 is-visible
    const revealElements = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // 显示一次后取消观察，避免重复触发
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  // 导航点击滚动：根据 id 平滑滚动并预留固定导航高度
  const handleNavClick = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const navOffset = 86;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      {/* 顶部导航栏模块 */}
      <header className={`top-nav ${isNavSolid ? 'top-nav-solid' : ''}`}>
        <div className="container nav-inner">
          <a
            href="#overview"
            className="brand-link"
            onClick={(event) => handleNavClick(event, 'overview')}
            aria-label="返回首页"
          >
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-text">
              <strong>数据创新实验室</strong>
              <em>Shanghai Data Lab</em>
            </span>
          </a>

          <nav className="nav-scroller" aria-label="页面导航">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  {/* 导航锚点说明：id 需与对应模块 section id 完全一致 */}
                  <a href={`#${item.id}`} onClick={(event) => handleNavClick(event, item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero 首页主视觉模块 */}
        <section id="overview" className="hero-section">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow hero-glow-left" aria-hidden="true" />
          <div className="hero-glow hero-glow-right" aria-hidden="true" />

          <div className="container hero-layout">
            <div className="hero-content">
              <p className="hero-kicker">行业级数据创新平台</p>
              <h1>
                <span className="hero-title-text">上海通信行业数据创新实验室（移动）</span>
              </h1>
              <p className="hero-desc">
                以通信行业时空数据与群态数据为基础，融合公共数据资源，探索多源数据应用场景。
              </p>

              <div className="hero-actions">
                <a
                  href="#capability"
                  className="btn btn-primary"
                  onClick={(event) => handleNavClick(event, 'capability')}
                >
                  了解核心能力
                </a>
                <a
                  href="#scenarios"
                  className="btn btn-outline"
                  onClick={(event) => handleNavClick(event, 'scenarios')}
                >
                  查看应用场景
                </a>
              </div>

              <div className="hero-tags">
                {heroTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 实验室概况模块 */}
        <section className="section section-white" data-reveal>
          <div className="container">
            <div className="section-head">
              <h2>实验室概况</h2>
              <p>聚焦通信行业数据要素融合创新，形成“能力建设、标准沉淀、场景孵化、成果转化”的长期运行体系。</p>
            </div>

            <div className="profile-layout">
              <article className="profile-brief">
                <h3>平台定位</h3>
                <p>
                  实验室立足通信行业战略性基础优势，围绕公共数据授权运营与行业数据融合应用，推动数据服务标准化、场景产品化与应用可复制推广。
                </p>
              </article>

              <div className="unit-grid">
                {profileUnits.map((item, index) => (
                  <article className="unit-card" key={item.title} style={{ '--delay': `${index * 0.05}s` }}>
                    <p className="unit-label">{item.title}</p>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 核心亮点指标模块 */}
        <section className="section section-tint" data-reveal>
          <div className="container">
            <div className="section-head">
              <h2>核心亮点指标</h2>
              <p>围绕场景建设、数据规模与安全保障，展示实验室建设基础与运行能力。</p>
            </div>
            <div className="stats-grid">
              {highlightStats.map((item, index) => (
                <article className="stat-item" key={item.title} style={{ '--delay': `${index * 0.04}s` }}>
                  <p className="stat-value">{item.value}</p>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 核心能力模块 */}
        <section id="capability" className="section section-white" data-reveal>
          <div className="container">
            <div className="section-head">
              <h2>核心能力与重点方向</h2>
              <p>面向标准建设、融合建模、产品输出与安全治理，形成面向长期运营的能力矩阵。</p>
            </div>

            <div className="capability-grid">
              {capabilityCards.map((item, index) => (
                <article className="capability-item" key={item.title} style={{ '--delay': `${index * 0.04}s` }}>
                  <div className="capability-meta">
                    <span>{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 标杆场景模块 */}
        <section id="scenarios" className="section section-tint" data-reveal>
          <div className="container">
            <div className="section-head">
              <h2>首批标杆应用场景</h2>
              <p>聚焦“城市治理 + 园区运营”两类高价值场景，形成可复用的数据产品化路径。</p>
            </div>

            <div className="scenario-list">
              {scenarioCards.map((item, index) => (
                <article className="scenario-item" key={item.title} style={{ '--delay': `${index * 0.06}s` }}>
                  <div className="scenario-main">
                    <h3>{item.title}</h3>
                    <p className="scenario-desc">{item.desc}</p>

                    <div className="scenario-facts">
                      <div>
                        <span>数据来源</span>
                        <p>{item.source}</p>
                      </div>
                      <div>
                        <span>预期输出</span>
                        <p>{item.output}</p>
                      </div>
                      <div>
                        <span>使用对象</span>
                        <p>{item.users}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 数据创新闭环流程模块 */}
        <section className="section section-white" data-reveal>
          <div className="container">
            <div className="section-head">
              <h2>从场景到产品的数据创新闭环</h2>
              <p>以流程化机制贯通需求提出、数据接入、产品开发与成果转化。</p>
            </div>

            <div className="process-flow">
              {processSteps.map((item, index) => (
                <article className="process-step" key={item.title} style={{ '--delay': `${index * 0.04}s` }}>
                  <span className="step-index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 实验室资源投入模块 */}
        <section id="resources" className="section section-tint" data-reveal>
          <div className="container">
            <div className="section-head">
              <h2>实验室资源投入</h2>
              <p>围绕物理载体与数据基础设施持续投入，夯实实验室建设、场景孵化与安全运行基础。</p>
            </div>

            <div className="resource-grid">
              {resourceCards.map((item, index) => (
                <article className="resource-item" key={item.title} style={{ '--delay': `${index * 0.05}s` }}>
                  <div className="resource-head">
                    <span className="resource-code">{item.code}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p className="resource-summary">{item.summary}</p>

                  <div className="resource-metrics">
                    {item.metrics.map((metric) => (
                      <span key={metric}>{metric}</span>
                    ))}
                  </div>

                  <div className="resource-blocks">
                    {item.blocks.map((block) => (
                      <article key={block.name} className="resource-block">
                        <h4>{block.name}</h4>
                        <p>{block.text}</p>
                      </article>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 安全合规模块 */}
        <section id="security" className="section section-dark" data-reveal>
          <div className="container">
            <div className="section-head section-head-dark">
              <h2>安全合规体系</h2>
              <p>构建制度、技术、运行、隐私四层保障，支撑数据要素合规流通与可持续应用。</p>
            </div>

            <div className="security-grid">
              {securityCards.map((item, index) => (
                <article className="security-item" key={item.title} style={{ '--delay': `${index * 0.05}s` }}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 生态合作模块 */}
        <section id="collaboration" className="section section-tint" data-reveal>
          <div className="container co-create-panel">
            <div className="section-head">
              <h2>生态合作与开放共创</h2>
              <p>
                面向政府部门、公共数据运营单位、园区运营机构、行业客户和生态合作伙伴，开放场景共创、数据融合、模型研究、产品孵化和成果转化合作。
              </p>
            </div>

            <div className="direction-grid">
              {collaborationDirections.map((item, index) => (
                <span className="direction-item" key={item} style={{ '--delay': `${index * 0.03}s` }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* 页脚模块 */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <h3>上海通信行业数据创新实验室（移动）</h3>
            <p>通信行业数据要素融合创新与标杆场景孵化平台</p>
          </div>
          <div>
            <p>牵头单位：上海市通信管理局</p>
            <p>承建机构：中国移动通信集团上海有限公司</p>
            <p>开发主体：中国移动通信集团上海有限公司</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

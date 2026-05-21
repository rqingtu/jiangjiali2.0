/** 站点内容数据 — 修改此处即可更新页面 */
export const SITE_DATA = {
  meta: {
    title: "lois · 蒋佳丽 · 产品经理",
    description: "蒋佳丽 — 产品经理，专注个护与日化爆品开发，5年全链路产品经验。",
  },
  brand: "lois™",
  portfolioUrl: "蒋佳丽作品集%202025.pdf",
  footerCopy: "2026 LOIS · 版权所有",
  labels: {
    contact: "联系",
    resume: "简历",
    portfolio: "作品集",
    next: "下一屏",
  },
  nav: [
    { id: "lois", label: "首页" },
    { id: "about", label: "自我介绍" },
    { id: "experience", label: "工作经历" },
    { id: "projects", label: "项目经历" },
    { id: "contact", label: "联系" },
  ],
  panels: {
    lois: {
      id: "lois",
      cursor: "hand",
      className: "panel--lois",
      cardClass: "panel-card--lois",
      headerMeta: "产品 · 爆品 · PM",
      heroTitle: "lois",
      meshHint: "点击任意处添加色彩与声音",
      scrollHint: "向下滚动继续",
    },
    about: {
      id: "about",
      cursor: "hand",
      meta: "关于",
      footerNext: "#experience",
    },
    experience: {
      id: "experience",
      cursor: "hand",
      meta: "经历",
      footerNext: "#projects",
    },
    projects: {
      id: "projects",
      cursor: "hand",
      meta: "项目",
      className: "panel--projects",
      bodyClass: "panel-body--projects",
      footerNext: "#contact",
    },
    contact: {
      id: "contact",
      cursor: "hand",
      meta: "杭州",
      className: "panel--contact",
      bodyClass: "panel-body--center",
    },
  },
  about: {
    heading: "hi，我是蒋佳丽",
    educationEyebrow: "教育",
    lead: "5 年产品开发经验，擅长融合市场趋势与用户情绪价值进行新品规划。深耕个护与日化，打造兼具市场竞争力与情感链接的全链路爆品。",
    lifePhotos: [
      { src: "photos/life-01.jpg", alt: "生活照 1" },
      { src: "photos/life-02.jpg", alt: "生活照 2" },
      { src: "photos/life-03.jpg", alt: "生活照 3" },
      { src: "photos/life-04.jpg", alt: "生活照 4" },
      { src: "photos/life-05.jpg", alt: "生活照 5" },
      { src: "photos/life-06.jpg", alt: "生活照 6" },
    ],
    skillsTitle: "核心能力",
    skills: [
      "产品研发",
      "市场洞察&分析",
      "产品营销策划",
      "数据复盘",
      "产品战略规划",
      "跨部门团队协作",
      "成本优化管理",
      "0-1 品牌孵化",
      "数据驱动决策",
    ],
    education: [
      { school: "中国计量大学", detail: "本科 · 工商管理 · 2021—2023" },
      { school: "武汉职业技术学院", detail: "专科 · 包装策划与设计 · 2016—2019" },
    ],
  },
  experience: {
    eyebrow: "经历",
    heading: "工作经历",
    items: [
      {
        company: "宁波伯通伟达生物医药有限公司",
        role: "产品经理",
        date: "2024.05 ~ 2025.10",
        open: true,
        bullets: [
          {
            tag: "产品开发",
            text: "根据公司发展需要，统筹「勒士」品牌个护产品线整体规划，负责市场调研、策略、定位与开发等产品全生命周期管理，完成 18 款美妆个护产品研发。",
          },
          {
            tag: "团队协作",
            text: "组织内部团队建设与培训，完善内部协作 SOP，促进内部人员的工作效率和专业能力的全面提升。",
          },
          {
            tag: "项目管理",
            text: "牵头跨部门新品开发全流程管理，高效协调研发、设计、生产等环节，确保从概念到成品落地全链条顺畅运转。",
          },
          {
            tag: "资源规划",
            text: "科学制定部门年度预算与工作计划，统筹内外部资源，定期督导计划完成情况，严格落实绩效考核，确保目标按时保质达成。",
          },
          {
            tag: "成本管理",
            text: "参与原料选型、包装结构与生产工艺评估，主导供应商比价、样品测试、成本核算等工作，最终实现成本压缩。",
          },
          {
            tag: "机会洞察",
            text: "收集并分析市场数据、消费者行为与竞品动态，深度洞察目标市场与用户需求以挖掘市场机会；成功主导发膜配方革新，升级版本上市后单月 GMV 超百万。",
          },
        ],
      },
      {
        company: "杭州维客泰美品牌管理有限公司",
        role: "产品经理",
        date: "2023.01 ~ 2024.01",
        bullets: [
          {
            tag: "产品规划",
            text: "主导车载/卫浴香薰产品线开发，基于市场调研确立「长效留香 + 便捷使用」为核心卖点，精准切入车载与家居消费场景，推动产品矩阵布局、核心专利申报及 ODM 供应商体系搭建。",
          },
          {
            tag: "市场洞察",
            text: "定期开展消费者需求调研与竞品分析，建立产品需求数据库，为新品开发方向与存量产品迭代提供指导。",
          },
          {
            tag: "香型开发",
            text: "主导品牌香型开发项目：基于品牌故事与目标人群分析完成香型提案，引进并与奇华顿、IFF、芬美意等头部供应商达成合作。",
          },
          {
            tag: "配方革新",
            text: "针对空气除臭剂配方体系的安全性问题进行优化并主导配方升级，产品上市后安全类客诉率降至 0。",
          },
          {
            tag: "成本优化",
            text: "通过配方改进使单件成本降低 0.3 元，在保证产品品质的前提下完成成本管控目标。",
          },
          {
            tag: "跨部门协作",
            text: "协调研发、生产、市场等部门资源，建立标准化产品开发流程，确保项目按时保质落地。",
          },
        ],
      },
      {
        company: "杭州美集品牌管理有限公司",
        role: "产品经理",
        date: "2022.05 ~ 2022.08",
        bullets: [
          {
            tag: "产品开发",
            text: "主导多款个护与美妆新品开发，覆盖清洁、护理、美容等品类，结合用户场景与需求打造兼具实用性与体验感的产品组合。",
          },
          {
            tag: "需求管理",
            text: "通过深度竞品调研与 Z 世代消费行为研究，结合精准用户画像挖掘核心消费需求，成功开发多款差异化创新产品，显著提升市场竞争优势。",
          },
          {
            tag: "供应商管理",
            text: "负责国内 OEM/ODM 及包材供应商全流程管理，严格把控产品评估、打样、成本优化、质量检测与功效验证，确保产品符合合规要求并顺利上市。",
          },
          {
            tag: "成本管理",
            text: "参与原料选型、包装结构与生产工艺评估，主导供应商比价、样品测试、成本核算等工作，最终实现成本压缩。",
          },
        ],
      },
      {
        company: "观止艺拍智能科技有限公司",
        role: "产品经理",
        date: "2020.03 ~ 2022.03",
        bullets: [
          {
            tag: "智能开发",
            text: "主导艺术拍卖小程序开发，应用智能推荐技术优化用户体验，通过迭代升级提升交互流畅度。",
          },
          {
            tag: "产品开发",
            text: "主导多品类产品从 0 到 1 孵化，完成跨境美妆品牌（OIOT）与功能性袋泡茶品牌（明茶暗补）的产品定位、配方/成分设计、包材选型及 ODM/OEM 工厂对接，推动产品合规上市并建立分销渠道。",
          },
          {
            tag: "团队协作",
            text: "组织内部团队建设与培训，完善内部协作 SOP，促进内部人员的工作效率和专业能力的全面提升。",
          },
          {
            tag: "成本管理",
            text: "参与原料选型、包装结构与生产工艺评估，主导供应商比价、样品测试、成本核算等工作，最终实现成本压缩。",
          },
          {
            tag: "资源整合",
            text: "统筹跨部门协作与市场推广，撰写产品需求文档（PRD），协调技术、设计与供应链资源推进项目落地；独立策划品牌文案与整合营销方案。",
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: "项目",
    heading: "代表项目",
    desc: "从0-1品牌建设，用可量化的结果说话。",
    hint: "拖动或滚轮浏览 · 点击项目卡片展开详情",
  },
  contact: {
    heading: "一起打造下一款爆品",
    lead: "欢迎品牌方、招聘方与合作方联系，期待与您聊聊产品与增长。",
    email: "rxx0804gr@163.com",
    phone: "17895793912",
    phoneDisplay: "178 9579 3912",
    wechatQr: "wechat-qr.png",
    wechatHint: "扫一扫，添加我为朋友",
    footer: "© 2025 蒋佳丽 · Product Manager · 杭州",
  },
  modals: [
    {
      id: "leshiModal",
      tag: "PROJECT 01",
      title: "Leshi Hair Color — Live Results",
      image: { src: "leshi-dye-showcase.png", alt: "勒士彩染系列真人漂染对比", width: 1200 },
    },
    {
      id: "eyemaskModal",
      tag: "PROJECT 03",
      title: "42°C Steam Eye Mask — Packaging",
      image: { src: "project03-steam-eyemask.png", alt: "蒸汽眼罩产品包装", width: 1200 },
    },
    {
      id: "xiangfenModal",
      tag: "PROJECT 02",
      title: "Car & Home Fragrance Collection",
      wide: true,
      gallery: [
        { caption: "维克泰美车品系列", src: "project02-weiketai.png", alt: "维克泰美车品系列" },
        { caption: "固特威车品香片系列", src: "project02-gutewei-cards.png", alt: "固特威香片系列" },
        { caption: "九品空气家居系列", src: "project02-nineair.png", alt: "九品空气家居系列" },
      ],
    },
    {
      id: "mingchaModal",
      tag: "PROJECT 05",
      title: "Mingcha Functional Tea — Packaging",
      image: { src: "project05-mingcha.png", alt: "明茶暗补袋泡茶包装", width: 1200 },
    },
    {
      id: "oiotModal",
      tag: "PROJECT 04",
      title: "OIOT Product Line",
      image: { src: "oiot-products-showcase.png", alt: "OIOT 跨境美妆产品", width: 1200 },
    },
  ],
};

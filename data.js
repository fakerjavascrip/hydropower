/** 图片加载失败时的本地兜底图（相对站点根目录） */
const FALLBACK_STATION_IMAGE = "images/fallback-dam.svg";

/** @type {import('./types').Station[]} */
const STATIONS = [
  {
    id: "three-gorges",
    name: "三峡水电站",
    region: "china",
    country: "中国",
    location: "湖北省宜昌市",
    river: "长江",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/ThreeGorgesDam-China2009.jpg/960px-ThreeGorgesDam-China2009.jpg",
    year: 2003,
    capacityMW: 22500,
    annualGWh: 88000,
    damHeightM: 181,
    reservoirKm3: 39.3,
    turbines: 34,
    type: "混凝土重力坝",
    summary: "世界装机容量最大的水电站之一，兼具防洪、航运、发电与补水等综合效益，是长江三峡水利枢纽的核心工程。",
    highlights: ["单机容量700MW", "五级船闸与升船机", "年发电量居全球前列"]
  },
  {
    id: "baihetan",
    name: "白鹤滩水电站",
    region: "china",
    country: "中国",
    location: "四川省宁南县 / 云南省巧家县",
    river: "金沙江",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Baihetan_Dam_on_Jinsha_River_in_2021.png/960px-Baihetan_Dam_on_Jinsha_River_in_2021.png",
    imageFallback: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Wudongde_Dam_01.jpg/960px-Wudongde_Dam_01.jpg",
    year: 2022,
    capacityMW: 16000,
    annualGWh: 62400,
    damHeightM: 289,
    reservoirKm3: 20.6,
    turbines: 16,
    type: "双曲拱坝",
    summary: "金沙江下游梯级开发的骨干电站，以300米级高拱坝与百万千瓦级机组著称，代表当代大型水电工程技术水平。",
    highlights: ["百万千瓦水轮发电机组", "世界第二大拱坝", "地下厂房规模巨大"]
  },
  {
    id: "xiluodu",
    name: "溪洛渡水电站",
    region: "china",
    country: "中国",
    location: "四川省雷波县 / 云南省永善县",
    river: "金沙江",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/%E6%BA%AA%E6%B4%9B%E6%B8%A1%E6%B0%B4%E7%94%B5%E7%AB%992011%E4%B8%8A%E6%B8%B8%E9%B8%9F%E7%9E%B0.jpg/960px-%E6%BA%AA%E6%B4%9B%E6%B8%A1%E6%B0%B4%E7%94%B5%E7%AB%992011%E4%B8%8A%E6%B8%B8%E9%B8%9F%E7%9E%B0.jpg",
    year: 2013,
    capacityMW: 13860,
    annualGWh: 57100,
    damHeightM: 285.5,
    reservoirKm3: 12.67,
    turbines: 18,
    type: "拱坝",
    summary: "金沙江中游重要控制性水库，拱坝高度居当时世界前列，与向家坝、白鹤滩等形成金沙江下游梯级群。",
    highlights: ["拱坝高度突出", "梯级联合调度", "移民与生态协同治理"]
  },
  {
    id: "wudongde",
    name: "乌东德水电站",
    region: "china",
    country: "中国",
    location: "云南省禄劝县 / 四川省会东县",
    river: "金沙江",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Wudongde_Dam_01.jpg/960px-Wudongde_Dam_01.jpg",
    year: 2020,
    capacityMW: 10200,
    annualGWh: 38900,
    damHeightM: 270,
    reservoirKm3: 7.4,
    turbines: 12,
    type: "混凝土双曲拱坝",
    summary: "金沙江四大梯级中最上游的大型电站，以峡谷地形、薄拱坝与高效机组为特点，兼顾发电与生态流量下泄。",
    highlights: ["峡谷库区", "智能建造应用", "生态流量保障"]
  },
  {
    id: "longtan",
    name: "龙滩水电站",
    region: "china",
    country: "中国",
    location: "广西壮族自治区天峨县",
    river: "红水河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Longtan_Dam1.JPG/960px-Longtan_Dam1.JPG",
    year: 2007,
    capacityMW: 6300,
    annualGWh: 18700,
    damHeightM: 216.5,
    reservoirKm3: 16.5,
    turbines: 9,
    type: "碾压混凝土重力坝",
    summary: "红水河梯级开发的龙头水库，当时为亚洲最大碾压混凝土大坝之一，对珠江流域防洪与调蓄具有重要作用。",
    highlights: ["碾压混凝土坝", "红水河梯级龙头", "西电东送重要电源"]
  },
  {
    id: "itaipu",
    name: "伊泰普水电站",
    region: "world",
    country: "巴西 / 巴拉圭",
    location: "巴拉那河",
    river: "巴拉那河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Itaipu_geral.jpg/960px-Itaipu_geral.jpg",
    year: 1984,
    capacityMW: 14000,
    annualGWh: 103098,
    damHeightM: 196,
    reservoirKm3: 29,
    turbines: 20,
    type: "混凝土重力坝",
    summary: "巴西与巴拉圭合建的世界著名跨国水电站，曾长期保持年发电量世界纪录，是南美洲最重要的清洁能源基地。",
    highlights: ["跨国合作典范", "年发电量曾居世界第一", "20台巨型机组"]
  },
  {
    id: "guri",
    name: "古里水电站",
    region: "world",
    country: "委内瑞拉",
    location: "奥里诺科河支流卡罗尼河",
    river: "卡罗尼河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Guri_Dam_in_Venezuela.JPG/960px-Guri_Dam_in_Venezuela.JPG",
    year: 1986,
    capacityMW: 10200,
    annualGWh: 47000,
    damHeightM: 162,
    reservoirKm3: 135,
    turbines: 20,
    type: "混凝土重力坝 / 土石坝",
    summary: "南美洲重要电源工程，库区面积大，对委内瑞拉全国电网供应举足轻重，后期经历扩容与改造。",
    highlights: ["巨大调蓄能力", "南美主力电源", "多期扩建"]
  },
  {
    id: "hoover",
    name: "胡佛坝",
    region: "world",
    country: "美国",
    location: "内华达州 / 亚利桑那州",
    river: "科罗拉多河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Ansel_Adams_-_National_Archives_79-AAB-01.jpg/960px-Ansel_Adams_-_National_Archives_79-AAB-01.jpg",
    year: 1936,
    capacityMW: 2080,
    annualGWh: 4000,
    damHeightM: 221.4,
    reservoirKm3: 35.2,
    turbines: 17,
    type: "混凝土拱重力坝",
    summary: "20世纪标志性水利工程，兼具发电、灌溉与城市供水，是大坝工程史与旅游文化的重要符号。",
    highlights: ["大萧条时期建设", "科罗拉多河水资源调配", "工程史里程碑"]
  },
  {
    id: "grand-coulee",
    name: "大古力坝",
    region: "world",
    country: "美国",
    location: "华盛顿州",
    river: "哥伦比亚河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Grand_Coulee_Dam_Panorama.jpg/960px-Grand_Coulee_Dam_Panorama.jpg",
    year: 1942,
    capacityMW: 6809,
    annualGWh: 21000,
    damHeightM: 168,
    reservoirKm3: 12.1,
    turbines: 27,
    type: "混凝土重力坝",
    summary: "美国西北部哥伦比亚河水系骨干电站，以灌溉、防洪与发电综合效益著称，装机容量在美国名列前茅。",
    highlights: ["灌溉与发电并重", "哥伦比亚河开发核心", "多次机组更新"]
  },
  {
    id: "sayano",
    name: "萨彦-舒申斯克水电站",
    region: "world",
    country: "俄罗斯",
    location: "西伯利亚叶尼塞河",
    river: "叶尼塞河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/2009_incident_on_Sayan_power_station_04.jpg/960px-2009_incident_on_Sayan_power_station_04.jpg",
    year: 1978,
    capacityMW: 6400,
    annualGWh: 23500,
    damHeightM: 242,
    reservoirKm3: 31.3,
    turbines: 10,
    type: "拱坝",
    summary: "俄罗斯最大水电站之一，高水头拱坝位于西伯利亚，2009年事故后完成机组重建，是水电安全管理的典型案例。",
    highlights: ["高水头拱坝", "西伯利亚能源基地", "事故后全面重建"]
  },
  {
    id: "belo-monte",
    name: "贝罗蒙特水电站",
    region: "world",
    country: "巴西",
    location: "帕拉州欣古河",
    river: "欣古河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/09_09_2021_Visita_%C3%A0_Usina_Hidrel%C3%A9trica_Belo_Monte_%2851443381900%29.jpg/960px-09_09_2021_Visita_%C3%A0_Usina_Hidrel%C3%A9trica_Belo_Monte_%2851443381900%29.jpg",
    year: 2016,
    capacityMW: 11233,
    annualGWh: 40000,
    damHeightM: 90,
    reservoirKm3: 1.85,
    turbines: 18,
    type: "径流式 / 低水头",
    summary: "亚马逊流域大型水电项目，采用低水头径流式开发思路，在生态与社会争议中推进，体现复杂环境下的水电开发挑战。",
    highlights: ["低水头大流量", "生态争议焦点", "亚马孙区域开发"]
  },
  {
    id: "aswan",
    name: "阿斯旺高坝",
    region: "world",
    country: "埃及",
    location: "尼罗河",
    river: "尼罗河",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/BarragemAssu%C3%A3o.jpg/960px-BarragemAssu%C3%A3o.jpg",
    year: 1970,
    capacityMW: 2100,
    annualGWh: 10000,
    damHeightM: 111,
    reservoirKm3: 132,
    turbines: 12,
    type: "岩石混凝土坝",
    summary: "尼罗河上的战略水库，以灌溉、防洪与发电为主，纳赛尔湖蓄水量巨大，深刻影响埃及农业与能源结构。",
    highlights: ["纳赛尔湖", "灌溉效益突出", "非洲标志性大坝"]
  }
];

/** @type {import('./types').Turbine[]} */
const TURBINES = [
  {
    id: "francis",
    name: "混流式水轮机（Francis）",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Francis_Turbine_inlet_scroll_Grand_Coulee_Dam.jpg/960px-Francis_Turbine_inlet_scroll_Grand_Coulee_Dam.jpg",
    imageFallback: "images/turbine-francis.svg",
    headRange: "20～700 m（常用中水头）",
    flow: "中等流量",
    efficiency: "90%～95%",
    application: "应用最广，适合中水头、中等流量电站，三峡、溪洛渡等大型电站多采用混流式机组。",
    principle: "水流径向进入转轮后转为轴向流出，叶片可调或固定，兼顾适应性与效率。",
    pros: ["效率高、技术成熟", "适用水头范围广", "单机容量可做得很大"],
    cons: ["极高或极低水头并非最优", "结构较复杂，检修要求高"]
  },
  {
    id: "kaplan",
    name: "轴流式水轮机（Kaplan）",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Kaplan_turbine_bonneville.jpg",
    imageFallback: "images/turbine-kaplan.svg",
    headRange: "3～80 m（低水头）",
    flow: "大流量",
    efficiency: "90%～94%",
    application: "低水头、大流量河道与径流式电站，如部分平原河流与潮汐利用场景。",
    principle: "水流沿轴向通过转轮，桨叶与导叶常可双调节，以适应负荷与水头变化。",
    pros: ["低水头工况效率高", "过流能力强", "调节性能好"],
    cons: ["高水头不适用", "空蚀与泥沙磨损需重点防护"]
  },
  {
    id: "pelton",
    name: "冲击式水轮机（Pelton）",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Peltonturbine-1.jpg",
    imageFallback: "images/turbine-pelton.svg",
    headRange: "300 m 以上（高水头）",
    flow: "小流量",
    efficiency: "85%～92%",
    application: "山区高水头电站，通过压力钢管将水流射向斗叶，能量利用方式直观。",
    principle: "喷嘴将水流加速为高速射流，冲击转轮斗叶，几乎全部动能转化为机械能。",
    pros: ["高水头性能优异", "部分负荷效率较稳定", "结构相对简单"],
    cons: ["流量利用能力有限", "多喷嘴布置与维护成本"]
  },
  {
    id: "bulb",
    name: "贯流式水轮机（Bulb）",
    image: "images/turbine-bulb.svg",
    imageRemote:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Bulb_turbine.JPG/960px-Bulb_turbine.JPG",
    headRange: "1～25 m（超低水头）",
    flow: "很大流量",
    efficiency: "88%～93%",
    application: "潮汐电站、船闸、低水头河道及拦河闸坝式开发。",
    principle: "发电机置于流线型灯泡体中，水流轴向通过，进水道与尾水道要求水力条件优良。",
    pros: ["超低水头仍可有效发电", "过机流量大", "与闸坝结合紧密"],
    cons: ["安装与密封要求高", "检修空间受限", "对泥沙敏感"]
  },
  {
    id: "tubular",
    name: "斜流式 / 灯泡贯流变型",
    image: "images/turbine-tubular.svg",
    imageRemote:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Water_turbine_types-en.svg/960px-Water_turbine_types-en.svg.png",
    headRange: "10～100 m",
    flow: "中大流量",
    efficiency: "88%～92%",
    application: "介于轴流与贯流之间，适用于中等低水头，部分潮汐与河道电站采用。",
    principle: "转轮轴线与水流方向呈一定夹角，兼顾贯流式布置与较高水头需求。",
    pros: ["布置灵活", "适合特定河道地形", "可与海潮、河道开发结合"],
    cons: ["应用面较窄", "设计与制造门槛较高"]
  }
];

/** @type {import('./types').ScienceTopic[]} */
const SCIENCE_TOPICS = [
  {
    id: "principle",
    title: "水力发电基本原理",
    icon: "⚙️",
    content: `
      <p>水力发电的本质是将水的<strong>势能</strong>与<strong>动能</strong>转化为电能。高位水库或上游来水具有重力势能；下泄时通过压力管道或引水隧洞形成流速，推动水轮机旋转，再通过发电机电磁感应输出交流电。</p>
      <p>常用关系式：理论功率 <code>P = ρgQH</code>，其中 ρ 为水的密度，Q 为流量，H 为有效水头。实际出力需乘以机组效率与输电损失。</p>
      <ul>
        <li><strong>坝式开发</strong>：筑坝壅水，获得高水头与大库容，调节能力强。</li>
        <li><strong>引水式开发</strong>：用隧洞集中水头，坝体较低，适合峡谷河段。</li>
        <li><strong>径流式开发</strong>：基本不调节或少量调节，依赖天然来水。</li>
      </ul>
    `
  },
  {
    id: "hydrology",
    title: "水文与水库调度",
    icon: "💧",
    content: `
      <p>水电站设计运行离不开<strong>流域水文</strong>：多年平均流量、洪水过程线、泥沙输移与蒸发渗漏损失决定装机容量与库容规模。</p>
      <p>水库调度目标通常包括：防洪、发电、供水、航运、生态流量。汛期需预留防洪库容；枯水期则平衡发电与下游用水。</p>
      <p>关键概念：<strong>保证出力</strong>、设计洪水标准、泥沙淤积寿命、生态基流——这些直接影响电站经济性与环境合规。</p>
    `
  },
  {
    id: "structure",
    title: "大坝与厂房结构",
    icon: "🏗️",
    content: `
      <p>大坝类型包括重力坝、拱坝、支墩坝、土石坝等，选型取决于地形地质、水头与材料条件。拱坝通过拱效应将水压传至两岸岩体，适合峡谷；重力坝依靠自重抗滑抗倾。</p>
      <p>厂房分为<strong>坝后式</strong>、<strong>地下式</strong>、<strong>岸边式</strong>等。地下厂房可减小移民占地，但施工通风与岩体稳定要求高。厂房布置需考虑进水口、压力管道、蜗壳、尾水管与变压器出线。</p>
    `
  },
  {
    id: "electrical",
    title: "电气系统与并网",
    icon: "🔌",
    content: `
      <p>发电机多为同步电机，经升压变压器接入高压电网。大型电站常采用 GIS/GIL 等出线方式，并配置励磁系统、调速器与继电保护。</p>
      <p>并网需满足<strong>频率、电压、相位</strong>同期条件。水电因启停灵活，常承担电网调峰、调频与事故备用，抽水蓄能电站还可双向调节。</p>
    `
  },
  {
    id: "environment",
    title: "生态环境与社会影响",
    icon: "🌿",
    content: `
      <p>水电是低碳清洁能源，但会改变河道连续性、鱼类洄游与局地气候。缓解措施包括鱼道、增殖放流、生态机组放水、泥沙排沙孔等。</p>
      <p>建设期涉及移民安置、文化遗产保护与利益共享机制。学科上需进行<strong>环境影响评价（EIA）</strong>与全生命周期碳足迹分析，与风电、光伏互补构成新型电力系统。</p>
    `
  },
  {
    id: "safety",
    title: "运行安全与监测",
    icon: "🛡️",
    content: `
      <p>大坝安全监测包括变形、渗流、应力应变、地震与水位雨量等自动化采集。建立<strong>安全管理体系</strong>与应急预案是法规要求。</p>
      <p>历史事故表明：极端洪水、设备故障、人为操作与地质隐患均可能引发严重后果。定期巡检、仿真演练与在线诊断技术是现代化电站的标配。</p>
    `
  },
  {
    id: "future",
    title: "发展趋势与交叉学科",
    icon: "🔮",
    content: `
      <p>智能水电、数字孪生、AI 负荷预测与机器人巡检正在普及。学科交叉方向包括：流体机械、岩土工程、电力系统、环境科学、经济与管理。</p>
      <p>与<strong>新能源消纳</strong>结合时，水电、抽蓄与风光组成多能互补基地；小型分布式水电与海洋能（潮汐、波浪）也是研究前沿。</p>
    `
  }
];

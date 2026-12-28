import type { MarketCode } from "@/lib/geo-pricing";
import type { ColorwayId } from "@/data/catalog";

export type Locale = "en" | "zh";

export const MARKET_I18N: Record<
  MarketCode,
  Record<
    Locale,
    {
      countryLabel: string;
      taxBadge: string;
      shortTaxBadge: string;
      shippingEta: string;
      ddpHeadline: string;
      localHub: string;
    }
  >
> = {
  US: {
    en: {
      countryLabel: "United States",
      taxBadge: "Free DDP Express · All US Duties Covered",
      shortTaxBadge: "All US Duties Covered",
      shippingEta: "15–18 Days (Batch #01) · 8–12 Day DDP Express",
      ddpHeadline: "US Section 301 & Customs Duties 100% Prepaid (DDP)",
      localHub: "Los Angeles, CA Return & Inspection Hub",
    },
    zh: {
      countryLabel: "美国",
      taxBadge: "免邮 DDP 包税直达 · 美国关税全包",
      shortTaxBadge: "美国全额包税 DDP",
      shippingEta: "首批排产 15–18 天 · 8–12 天双清包税直达",
      ddpHeadline: "美国 301 关税及清关费用 100% 预付完税（DDP）",
      localHub: "洛杉矶本地退换质检中心",
    },
  },
  UK: {
    en: {
      countryLabel: "United Kingdom",
      taxBadge: "UK Duty-Free Price · VAT Included",
      shortTaxBadge: "Under £135 Duty-Free · VAT Incl.",
      shippingEta: "15–18 Days (Batch #01) · 6–9 Day UK Express",
      ddpHeadline:
        "Pinned at £134 (Under £135 UK Customs Duty Threshold) · 20% VAT Included",
      localHub: "London / Midlands Return & Inspection Hub",
    },
    zh: {
      countryLabel: "英国",
      taxBadge: "£134 英国免关税定价 · 已含 20% VAT",
      shortTaxBadge: "卡位 £135 免关税 · 含 VAT",
      shippingEta: "首批排产 15–18 天 · 6–9 天英国专线直达",
      ddpHeadline: "精准锚定 £134（低于英国 £135 关税起征点 · 已含 20% 增值税）",
      localHub: "伦敦 / 英格兰中部退换质检中心",
    },
  },
  AU: {
    en: {
      countryLabel: "Australia",
      taxBadge: "0% Import Duty · 5–8 Day Direct Express",
      shortTaxBadge: "0% AU Duty · 5–8 Day Express",
      shippingEta: "15–18 Days (Batch #01) · 5–8 Day AU Direct",
      ddpHeadline:
        "0% Import Duty Under AUD $1,000 Threshold · 5–8 Day Direct Express",
      localHub: "Melbourne, VIC Return & Inspection Hub",
    },
    zh: {
      countryLabel: "澳大利亚",
      taxBadge: "0% 进口关税 · 5–8 天直飞专线",
      shortTaxBadge: "澳洲 0% 关税 · 5–8 天直达",
      shippingEta: "首批排产 15–18 天 · 5–8 天澳洲直飞专线",
      ddpHeadline: "澳元 $1,000 免税门槛内 0% 进口关税 · 5–8 天直飞妥投",
      localHub: "墨尔本本地退换质检中心",
    },
  },
  EU: {
    en: {
      countryLabel: "European Union",
      taxBadge: "DDP Tax-Included · Free Size Exchange",
      shortTaxBadge: "DDP Tax-Included · EU Express",
      shippingEta: "15–18 Days (Batch #01) · 8–12 Day EU DDP",
      ddpHeadline:
        "EU Import VAT & Customs Handling Prepaid (DDP) · Free Size Exchange",
      localHub: "Rotterdam, NL Return & Inspection Hub",
    },
    zh: {
      countryLabel: "欧盟",
      taxBadge: "欧盟 DDP 含税直达 · 免费换尺码",
      shortTaxBadge: "欧盟包税直达 · 免费换码",
      shippingEta: "首批排产 15–18 天 · 8–12 天欧盟包税专线",
      ddpHeadline: "欧盟进口增值税与清关处理费全额预付（DDP）· 免费换码",
      localHub: "鹿特丹（荷兰）本地退换质检中心",
    },
  },
};

export const COLORWAY_I18N: Record<
  ColorwayId,
  Record<Locale, { name: string; shortName: string; patinaNote: string }>
> = {
  "natural-nume": {
    en: {
      name: "Natural Nume",
      shortName: "Natural",
      patinaNote:
        "Evolves from pale biscuit-ivory to honey amber (#B87333) in 90 days.",
    },
    zh: {
      name: "原色初生 Nume",
      shortName: "原色初生",
      patinaNote: "由初生暖米白在 90 天光照与穿着中自然养成为蜜蜡琥珀棕（#B87333）。",
    },
  },
  "saddle-walnut": {
    en: {
      name: "Saddle Walnut",
      shortName: "Walnut",
      patinaNote:
        "Pre-warmed in chestnut & mimosa bark tannins; deepens into burnished espresso.",
    },
    zh: {
      name: "胡桃棕 Walnut",
      shortName: "胡桃棕",
      patinaNote: "以天然栗木与含羞草树皮单宁预浸揉制，穿着后渐变为温润深焙胡桃光泽。",
    },
  },
  "tea-core-black": {
    en: {
      name: "Tea-Core Black",
      shortName: "Black",
      patinaNote:
        "Surface-dyed black over a warm walnut veg-tan core; high-friction creases reveal amber depth.",
    },
    zh: {
      name: "茶芯黑 Tea-Core",
      shortName: "茶芯黑",
      patinaNote: "表层哑光黑染覆盖暖棕植鞣皮芯，随长期穿着与弯折自然透出古铜茶芯层次。",
    },
  },
};

export const PRODUCT_ZH: Record<
  string,
  {
    subtitle: string;
    tagline: string;
    description: string;
    editorialNote: string;
    shipsWindow: string;
    batchCode: string;
    specs: Array<{ label: string; value: string }>;
  }
> = {
  "gat-nume": {
    subtitle: "解构植鞣德训鞋",
    tagline: "1.5mm LWG 头层微蜡植鞣牛皮，搭载东莞欧美缓震生胶杯状大底。",
    description:
      "一场关于原始结构与时间包浆的建筑学实验。以当代上海极简主义解构毛边廓形重塑 1970 年代德训鞋（GAT），同时注入东京浅草手工植鞣革（ヌメ革）未经涂饰的自然呼吸灵魂。",
    editorialNote:
      "不同于售价 $800 却鞋底如木板般坚硬打滑的纯皮底收藏鞋，01 / GAT Nume 在 360° 侧墙车线天然生胶大底内巧妙隐藏了双密度 EVA 缓震楔形片——开箱即享软弹通勤脚感，鞋面则忠实记录每一步的蜜蜡养色轨迹。",
    shipsWindow: "预计 15–18 天工坊排产发货",
    batchCode: "创始批次 BATCH #01",
    specs: [
      { label: "鞋面主皮", value: "1.5mm LWG 金级认证头层微蜡植鞣牛皮 + 原色反绒 T 字头" },
      { label: "鞋身内里", value: "100% 无铬鞣透气小牛皮全内里（支持光脚裸穿不闷汗）" },
      { label: "足弓鞋垫", value: "可拆卸 Ortholite® 欧美足弓支撑高弹垫 · 植鞣真皮贴面" },
      { label: "大底结构", value: "东莞共享欧美生胶杯状大底 + 360° 侧墙马克车线 + 内嵌 EVA 缓震" },
      { label: "鞋带与细节", value: "有机打蜡扁棉鞋带 · 手工削边未封漆自然皮缘" },
      { label: "避瑕耗皮", value: "每双手工避瑕裁断耗皮 3.55 平方英尺（剔除松面与疤痕约 28% 损耗）" },
    ],
  },
  "nogi-low": {
    subtitle: "薄底复古训练鞋",
    tagline: "修长建筑感薄底流线鞋身，配不对称削边鞋舌与 365g 轻量生胶外底。",
    description:
      "为垂坠感阔腿长裤与松弛都市步态而生的薄底极简廓形。基于同一套东莞欧美标准楦（LAST EU-D26）微调修长比例，采用不对称毛边鞋舌与极简帮面拼接，上脚三次即可贴合足弓线条。",
    editorialNote:
      "献给厌倦千篇一律合成革运动鞋的 Clean Fit 穿搭者：6mm 更低视觉重心勾勒出静奢高级感，同时完整保留内嵌 EVA 缓震核心，兼顾一整天都市暴走舒适度。",
    shipsWindow: "预计 15–18 天工坊排产发货",
    batchCode: "创始批次 BATCH #01",
    specs: [
      { label: "鞋面主皮", value: "1.45mm LWG 柔摔头层微蜡植鞣牛皮" },
      { label: "鞋身内里", value: "柔韧无铬透气小牛皮后跟与鞋帮内里" },
      { label: "足弓鞋垫", value: "人体工学 Ortholite® 足弓缓震垫 · 植鞣牛皮表层" },
      { label: "大底结构", value: "共享东莞欧美薄底生胶大底 + 后跟微上包防磨设计" },
      { label: "鞋带与细节", value: "5mm 有机打蜡扁棉绳 · 极简隐藏式鞋带孔" },
      { label: "单只克重", value: "365g（EU 42 码）— 专为轻盈全天候通勤调校" },
    ],
  },
  "atelier-derby": {
    subtitle: "极简手工马克线通勤鞋",
    tagline: "手工蜡线马克缝合鞋头 × 运动鞋级缓震生胶大底，无缝切换工作室与晚宴。",
    description:
      "在日式手工皮鞋质感与当代轻盈通勤之间找到黄金平衡。延用三剑客同款欧美缓震生胶杯状大底，鞋面以粗支打蜡棉线手工缝制马克围条与三孔开放式德比系带结构。",
    editorialNote:
      "既有皮鞋的克制体面，又具备运动鞋的零磨合脚感。搭配垂坠羊毛西裤或赤耳原牛，在正式皮鞋显得拘谨、普通小白鞋又过于随意的日常场合恰到好处。",
    shipsWindow: "预计 15–18 天工坊排产发货",
    batchCode: "创始批次 BATCH #01",
    specs: [
      { label: "鞋面主皮", value: "1.6mm LWG 加厚头层微蜡植鞣牛皮" },
      { label: "围条工艺", value: "粗支打蜡线手工马克围条缝制" },
      { label: "鞋身内里", value: "全掌无铬手套级透气小牛皮内里" },
      { label: "足弓鞋垫", value: "Ortholite® 高回弹足弓支撑垫 + 天然植鞣真皮贴面" },
      { label: "大底结构", value: "共享东莞 360° 车线生胶杯状大底 + 内嵌 EVA 缓震层" },
      { label: "鞋带规格", value: "3mm 复古打蜡圆形有机棉绳" },
    ],
  },
};

export const CUTAWAY_ZH: Record<
  string,
  {
    title: string;
    metric: string;
    summary: string;
    engineeringDetail: string;
    supplierSpec: string;
  }
> = {
  upper: {
    title: "1.5mm LWG 头层微蜡植鞣牛皮",
    metric: "1.5mm 头层全粒面 · 0% 铬鞣",
    summary:
      "采用含羞草与坚木天然植物单宁转鼓鞣制的头层全粒面牛皮，出厂前经天然蜂蜡微脂轻润处理——既保留完整阳光包浆养色能力，又具备日常防泼水与耐脏韧性。",
    engineeringDetail:
      "由于无塑料喷漆遮瑕，东莞熟手裁断师必须在斜射日光下逐张人工避开生长纹、虫斑与肚腩松面（单双毛耗皮 3.55 平方英尺，自然损耗约 28%），杜绝涂层假植鞣。",
    supplierSpec: "LWG 金级认证制革厂 · 零重金属 · 通过 EN ISO 17075 环保标准",
  },
  lining: {
    title: "无铬透气小牛皮内里",
    metric: "0.9mm 无涂层天然小牛皮",
    summary:
      "凡与双脚接触的每一毫米均采用柔软无涂层的无铬鞣小牛皮内里，彻底摒弃闷热易臭的化纤网布与合成 PU 内衬。",
    engineeringDetail:
      "天然吸湿排汗，后跟弧度贴合跟腱无磨脚折磨，即使盛夏光脚直接上脚依然干爽透气。",
    supplierSpec: "植物与沸石环保鞣制 · 零甲醛 · 亲肤抗敏级内里",
  },
  footbed: {
    title: "Ortholite® 足弓支撑真皮鞋垫",
    metric: "8mm 欧美足弓承托 + 植鞣贴面",
    summary:
      "按欧美足弓力学曲线模压成型的开孔 Ortholite® 高弹发泡层，表层压合真正天然植鞣牛皮，穿着数日后自然记忆您的足底轮廓。",
    engineeringDetail:
      "日常连续穿着 12 个月后回弹保持率仍超 95%，且支持自由拆卸替换定制矫形垫或清洁通风。",
    supplierSpec: "双密度高回弹开孔泡棉 · 可拆卸设计 · 真皮吸汗表层",
  },
  outsole: {
    title: "内嵌 EVA 缓震生胶杯状大底",
    metric: "360° 侧墙马克车线 + 内嵌 EVA 楔片",
    summary:
      "为什么我们放弃传统全皮硬底？我们在高抓地力天然生胶杯状大底内部嵌入了轻量化 EVA 缓震楔形核心，彻底打破“植鞣皮鞋硬如木板”的魔咒。",
    engineeringDetail:
      "冷粘高压贴合叠加 360° 侧墙粗线车缝，湿滑石板路止滑稳健，开箱第一天即可轻松驾驭日行 15,000 步都市暴走。",
    supplierSpec: "62A 耐磨天然橡胶 + 48C 内嵌 EVA 缓震后跟 · EU-D26 欧美专楦底模",
  },
};

export const PATINA_ZH = [
  {
    day: 1,
    label: "Day 01 · 初生原色 Nume",
    uvHours: "0 小时日照氧化",
    oilSaturation: "出厂天然微蜡封层（12%）",
    suppleness: "挺括建筑感立体皮骨",
    caption:
      "刚下东莞工坊工作台的未漂白初生米白牛皮。天然毛孔与细腻生长纹理完全敞开，绝无一毫米塑料遮瑕漆面。",
  },
  {
    day: 90,
    label: "Day 90 · 琥珀蜜蜡包浆",
    uvHours: "约 140 小时自然日照",
    oilSaturation: "日常油脂与蜂蜡滋养（58%）",
    suppleness: "贴合脚背的自然软折痕",
    caption:
      "历经三个月紫外线氧化与一次天然蜂蜡轻拭，皮革由浅米白唤醒为温润发光的蜜蜡琥珀棕——这是真植鞣皮独有的时间勋章。",
  },
  {
    day: 180,
    label: "Day 180 · 深古铜醇厚包浆",
    uvHours: "300+ 小时日照沉淀",
    oilSaturation: "深层温润光泽包浆（92%）",
    suppleness: "如第二层皮肤般贴脚包裹",
    caption:
      "弯折与受力处沉淀出深古铜与干邑琥珀交织的立体光泽，完全由您的步态、气候与养护习惯雕琢，世上不存在两双一模一样的鞋。",
  },
];

export const LOOKBOOK_ZH: Record<
  string,
  {
    issueNumber: string;
    title: string;
    location: string;
    patinaDay: string;
    narrative: string;
    stylingNote: string;
    featuredLabel: string;
  }
> = {
  "story-01": {
    issueNumber: "型录 01 / 养色档案",
    title: "赤耳原牛与第 45 天原色 Nume",
    location: "纽约 · 威廉斯堡",
    patinaDay: "第 45 天实穿记录",
    narrative:
      "搭配 14oz 冈山未脱浆赤耳原牛。鞋口边缘微微染上的靛蓝落色与阳光晒暖的蜜糖色植鞣皮自然交融——两种都会随时间生长的匠心材质在城市水泥地上展开对话。",
    stylingNote: "按正常尺码（EU 42 / US 9M）穿着，搭配单卷边宽松直筒原牛。",
    featuredLabel: "01 / GAT Nume — 原色初生",
  },
  "story-02": {
    issueNumber: "型录 02 / 建筑静谧感",
    title: "重磅亚麻与低重心薄底几何",
    location: "墨尔本 · 菲茨罗伊",
    patinaDay: "第 18 天实穿记录",
    narrative:
      "垂坠的象牙白亚麻长裤需要修长克制的鞋型托底。02 / Nogi Low 将视觉重心降低 6mm，同时在纤薄生胶边缘之下完整藏入缓震 EVA 支撑核心。",
    stylingNote: "男女同款 EU 38（US 7.5W）上脚演绎，搭配及地垂感亚麻长裤。",
    featuredLabel: "02 / Nogi Low — 原色初生",
  },
  "story-03": {
    issueNumber: "型录 03 / 雨天都市通勤",
    title: "阴雨石板与微蜡胡桃棕",
    location: "伦敦 · 肖尔迪奇",
    patinaDay: "第 72 天实穿记录",
    narrative:
      "伦敦绵密的细雨是所有原色皮鞋的终极考场。我们的微蜡胡桃棕工艺让小雨自然凝珠滑落，手工马克线围条则轻松接住精裁炭灰羊毛西裤的高级气场。",
    stylingNote: "英国 £134 免关税定价直达，期间仅用蜂蜡护皮膏轻拭养护一次。",
    featuredLabel: "03 / Atelier Derby — 胡桃棕",
  },
};

export const ARCHIVE_ZH: Record<
  string,
  {
    title: string;
    colorwayName: string;
    conditionGrade: string;
    conditionNote: string;
    patinaAge: string;
  }
> = {
  "arch-01": {
    title: "01 / GAT Nume — 室内试穿微瑕样鞋",
    colorwayName: "原色初生（约 12 天窗光预暖）",
    conditionGrade: "B+ 级 · 室内地毯试穿",
    conditionNote:
      "右脚前掌有极轻微室内试穿折痕，并经约 10 天展厅自然光轻度氧化呈淡饼干暖色。从未户外落地，生胶大底 100% 全新。",
    patinaAge: "轻度预养色 ~12 天",
  },
  "arch-02": {
    title: "02 / Nogi Low — 展厅拍摄样鞋",
    colorwayName: "胡桃棕（早期蜜蜡光泽）",
    conditionGrade: "B+ 级 · 棚拍展示样",
    conditionNote:
      "用于 Lookbook 02 静态拍摄。左脚帮面带有自然手工揉蜡光泽与轻微试穿鞋面折痕，48 小时内从本地质检仓发出。",
    patinaAge: "展厅微光泽样鞋",
  },
  "arch-03": {
    title: "01 / GAT Nume — 换码回收质检孤品",
    colorwayName: "原色初生（轻微鞋面折痕）",
    conditionGrade: "B 级 · 海外仓质检入库",
    conditionNote:
      "美国客户在室内地毯试穿后通过洛杉矶中心免费换大半码退回。已完成专业臭氧清洁与雪松木鞋撑定型，现货即发。",
    patinaAge: "室内试穿 · 鞋底全新",
  },
  "arch-04": {
    title: "03 / Atelier Derby — 养色演示孤品",
    colorwayName: "胡桃棕（手工蜂蜡抛光）",
    conditionGrade: "B+ 级 · 东莞工坊品控样",
    conditionNote:
      "东莞工坊品控拍摄期间手工涂拭过一遍 NUME 天然蜂蜡膏，呈现温润干邑色泽，零户外穿着磨损。",
    patinaAge: "工坊手工上蜡样",
  },
};

export const ACCORDIONS_ZH = [
  {
    id: "provenance",
    title: "透明东莞匠人工坊溯源 · DONGGUAN ATELIER",
    body: [
      "每一双 Founding Batch 创始批次鞋履均在广东东莞厚街合作家族制鞋工坊内完成人工避瑕裁断、削边、拉帮定型与 360° 侧墙车线——这里是众多欧洲当代轻奢真皮鞋履的核心制造基地。",
      "天然植鞣牛皮绝无塑料颜料涂层遮瑕，裁断师需在斜射日光下逐张剔除虫斑、生长纹与肚腩松面（单双实际耗皮 3.55 平方英尺，自然损耗达 28%），成品逐双通过 AQL 1.5 色差与皮面全检后装入棉麻防尘袋。",
    ],
  },
  {
    id: "care",
    title: "植鞣皮防水养护须知 · WATER & PATINA CARE",
    body: [
      "1.5mm LWG 头层牛皮在出厂前经过天然植物蜡与蜂蜡微脂轻润处理，可抵御日常咖啡飞溅与毛毛细雨，同时 100% 保留阳光氧化与油脂养色通道。",
      "室内试穿提示：天然植鞣革弯折响应极其敏锐，确认尺码合脚前请务必在干净室内地毯上站立试穿，切勿深蹲折弯鞋头。建议每 45–60 天薄涂一层天然蜂蜡护皮膏，雨后置入雪松木鞋撑自然阴干。",
    ],
  },
  {
    id: "returns",
    title: "14 天未穿退货与免费换码规则 · PANE 对标标准",
    body: [
      "免费换尺码：如果尺码偏紧或偏松，首双更换尺码或转为品牌储值金享受 100% 免费双向服务，由洛杉矶、伦敦、墨尔本与鹿特丹本地退件中心极速承接。",
      "14 天未穿退货：签收后 14 个自然日内，保持室内地毯试穿无死折痕、鞋底全新且原盒配件齐全即可申请退货。纯现金退款将象征性扣除本地中心退货面单费（美国 $10 / 英国 £8 / 澳洲 A$14 / 欧盟 €10），杜绝恶意试穿退货潮以守住 $175 直销良心定价。",
    ],
  },
];

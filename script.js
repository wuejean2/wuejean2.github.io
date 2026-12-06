// 吳奕靚 Léana Wu — 個人數位名片互動腳本

const RADAR_DATA = [
  {
    key: "exploration",
    score: 65,
    angleDeg: -90,
    zh: {
      label: "探索動機",
      title: "探索動機｜跨界求知與國際視野",
      desc: "不滿足於單一框架：在臺大經濟外主動修讀法文社會科學文獻與「犯罪、毒品與人性」，並赴菲律賓語言學校進修、規劃前往法國 IÉSEG 管理學院交換。"
    },
    en: {
      label: "Exploration",
      title: "Exploration | Cross-Disciplinary Curiosity",
      desc: "Pushes beyond a single discipline—combining NTU Economics with French social science seminars, criminology coursework, 6-week immersion in the Philippines, and planning an exchange at IÉSEG School of Management in France."
    }
  },
  {
    key: "tech",
    score: 28,
    angleDeg: -30,
    zh: {
      label: "技術底子",
      title: "技術底子｜善用 AI 協作的企劃定位",
      desc: "具備 Python 基礎、計量經濟學導論（A）與 Excel 資料分析能力；定位不走純工程開發，而是以使用者與商業邏輯為核心，把 AI 當作「數位學弟妹」放大產出。"
    },
    en: {
      label: "Tech Foundation",
      title: "Tech Foundation | AI-Augmented Planner",
      desc: "Equipped with foundational Python, Econometrics (A), and Excel analytics. Positioned not as a pure coder, but as a planner who translates user needs and leverages AI as a force multiplier."
    }
  },
  {
    key: "agility",
    score: 56,
    angleDeg: 30,
    zh: {
      label: "學習敏捷",
      title: "學習敏捷｜快速跨場域切換與迭代",
      desc: "從高翻桌率雙語餐廳到高端高爾夫俱樂部宴席、從校門口陌生推廣到全英授課 EMI 課程（8 門 21 學分），能快速對標環境規則並調整行動節奏。"
    },
    en: {
      label: "Learning Agility",
      title: "Learning Agility | Rapid Adaptation",
      desc: "Switches seamlessly across contrasting environments—from high-turnover bilingual dining and VIP golf club banquets to 21 credits of EMI coursework and cold outreach."
    }
  },
  {
    key: "collaboration",
    score: 72,
    angleDeg: 90,
    zh: {
      label: "協作溝通",
      title: "協作溝通｜最高優勢維度",
      desc: "累計 7 位數學家教的透明親師回饋、系學會企業贊助洽談、熱舞社 15–20 人演出統籌與階梯式教學；擅長「破除冰山、先對齊名詞定義」，化解跨認知摩擦。"
    },
    en: {
      label: "Collaboration",
      title: "Collaboration | Top Core Strength",
      desc: "Proven across 7 math tutoring students, corporate sponsorship outreach, and directing 15–20 dancers. Excels at aligning definitions first and bridging communication gaps under pressure."
    }
  },
  {
    key: "business",
    score: 68,
    angleDeg: 150,
    zh: {
      label: "商業嗅覺",
      title: "商業嗅覺｜法商邏輯與金融實證基礎",
      desc: "臺大經濟系量化與商事法訓練（財管 A），並在社團總務任內建立即時記帳與憑證內控 SOP，對成本效益與市場痛點敏銳。"
    },
    en: {
      label: "Business Acumen",
      title: "Business Acumen | Economics & Management",
      desc: "Grounded in NTU Economics, Financial Management (A), and Business Law. Built financial SOPs as club treasurer with sharp cost-benefit and market instincts."
    }
  },
  {
    key: "execution",
    score: 62,
    angleDeg: 210,
    zh: {
      label: "行動執行",
      title: "行動執行｜高壓環境穩定交付",
      desc: "一年內完成 4 場大型舞展從音樂剪輯、預算控管到舞台呈現的全流程交付；在高爾夫 VIP 宴席與 30 分鐘限時打烊中堅持「零失誤」與抽離情緒的穩定節奏。"
    },
    en: {
      label: "Execution",
      title: "Execution | Reliable Delivery Under Pressure",
      desc: "Delivered 4 full-scale stage productions in one year end-to-end, and upheld zero-error service standards in fast-paced dining and VIP corporate banquets."
    }
  }
];

const I18N = {
  zh: {
    brandRole: "語境織者",
    navAi: "AI 命盤",
    navExp: "經歷實戰",
    navSkills: "專業能力",
    navPhil: "價值觀",
    btnShare: "分享名片",
    archetype: "語境織者",
    heroSchool: "國立臺灣大學 經濟學系 · 臺北",
    heroTagline: '把複雜需求轉譯為清晰執行的「語境織者」<br /><span class="highlight-gold">AI 產品企劃 × 提示工程 × 跨文化商業溝通</span>',
    heroBio: "結合臺大經濟的量化與法商思維、多國跨文化交流經驗，以及一線營運與團隊統籌實戰；擅長對齊使用者與團隊間的認知落差，將抽象想法落地為具體成果。",
    chipZodiac: "♍ 處女座 Virgo",
    chipZodiacPlain: "處女座",
    chipIelts: "🌐 IELTS C1 · EMI E1",
    chipFrench: "🇫🇷 法文 DELF A2 · 法國 IÉSEG 交換計畫",
    chipEdu: "🎓 北一女中 → 臺大經濟",
    btnCopyEmail: "複製 Email：wu.ejean2@gmail.com",
    btnVcard: "存入手機通訊錄 (.vcf)",
    btnQr: "QR Code 名片",
    aiSectionTitle: "AI 角色定位與六維能力雷達",
    aiHint: "點擊雷達圖各維度節點，查看對應的真實實戰證據",
    fitLabel: "適合方向",
    fitHeadline: "AI 產品企劃 · 提示工程",
    fitDesc: "對使用者搜尋痛點敏銳，且具備把複雜需求轉化為白話指令的轉譯天賦。",
    evidenceLabel: "維度實證亮點",
    oracleLabel: "✦ 吉言 · 處女座專屬提醒",
    oracleText: "「處女座的完美主義請別拿來一肩扛下雜事，試著把 AI 當你的數位學弟妹使喚，運勢大吉。」",
    expSectionTitle: "經歷與跨界實戰",
    filterAll: "全部經歷",
    filterWork: "教學與營運",
    filterLead: "領導與國際",
    tagTeaching: "教學與系統化",
    exp1Title: "國高中數學家教｜客製化課程與雙軌控管",
    exp1Desc: "累計輔導 5 位高中生與 2 位國中生。建立個人化教學系統，將抽象數學觀念轉譯為清楚解題步驟；針對考生統籌新進度與大考長程複習，並透過透明親師回饋建立長期信任。",
    exp1H1: "7 位學生實戰",
    exp1H2: "知識轉譯力",
    exp1H3: "長程時程規劃",
    exp2Period: "高中 – 大學",
    tagLead: "專案統籌 · 內控",
    exp2Title: "熱舞社教學幹部 & 總務｜四場大型展演統籌",
    exp2Desc: "大學一年內主導 4 場大型公開演出，帶領 15–20 人團隊完成選曲剪輯、視覺定位、預算控管與排練里程碑；前置調研成員偏好並設計階梯式教學。高中任總務時建立「即時記帳、定期盤點、收支憑證化」內控 SOP。",
    exp2H1: "15–20 人團隊領導",
    exp2H2: "使用者需求調研",
    exp2H3: "財務 SOP 建置",
    tagOps: "營運實務",
    exp3Title: "外場營運與 VIP 接待｜將捷文創 & 向禾餐飲",
    exp3Desc: "於高爾夫球場俱樂部服務企業高階管理層與 VIP 宴席，精準控管大桌合菜出餐節奏與場域邊界；於公館熱門餐廳以流利英文向外籍客群進行菜單導覽，維持零送錯率與 30 分鐘高效率閉局，並實踐「先對齊名詞定義」化解營運溝通摩擦。",
    exp3H1: "中英雙語接待",
    exp3H2: "VIP 商務邊界感",
    exp3H3: "高壓零失誤執行",
    exp4Period: "跨文化實戰",
    tagGlobal: "國際交流",
    exp4Title: "國際交流｜模擬聯合國 · 濱松鋼琴賽 · 海外進修",
    exp4Desc: "兩度代表臺灣赴日參加濱松 PIARA 國際鋼琴大賽，鍛鍊高壓舞台定力；曾任模擬聯合國羅馬尼亞代表協商歐洲議題；赴菲律賓語言學校進修 6 週；並結合法語學習與歐盟法商興趣，規劃前往法國 IÉSEG 管理學院（IÉSEG School of Management）交換。",
    exp4H1: "兩度赴日國際賽",
    exp4H2: "模擬聯合國代表",
    exp4H3: "歐盟法商視野",
    tagBiz: "商務推廣",
    exp5Title: "飛哥文理補習班｜國中部導師與陌生開發",
    exp5Desc: "跨出舒適圈執行校外實體地推與電話行銷，磨練「黃金 3 秒」提煉核心價值的說服力，並在面對電話冷淡或拒絕時迅速抽離情緒、專注解決家長與學生的真實痛點。",
    exp5H1: "黃金 3 秒提煉",
    exp5H2: "高挫折容忍度",
    exp5H3: "痛點溝通",
    exp6Period: "大學社團",
    tagPR: "商務公關",
    exp6Title: "臺大經濟系學會公關部｜企業贊助與資源整合",
    exp6Desc: "主導撰寫企業贊助企劃書，主動開發並洽談外部品牌合作，成功為年度大型活動「經濟之夜」爭取實質物資贊助，培養對外部商業價值的交換與談判敏銳度。",
    exp6H1: "贊助企劃提案",
    exp6H2: "外部商務洽談",
    exp6H3: "跨組織協作",
    skillsSectionTitle: "專業能力、語言與核心領域",
    skillCatLang: "多語與跨文化溝通",
    langZh: "中文（繁體）",
    lvlNative: "母語精通",
    langEn: "英語 English",
    lvlEn: "IELTS C1 · EMI 認證 E1（已修 8 門 21 學分）",
    langFr: "法語 Français",
    lvlFr: "DELF A2 · 社會科學法語文獻閱讀",
    skillCatCert: "經濟法商與實務管理",
    cert1: "計量經濟學導論 & 財務管理",
    cert1Desc: "臺大經濟全英語授課皆獲 A",
    cert2: "商事法總論及公司法 & 投資學",
    cert2Desc: "市場監管、跨國法規與企業決策分析",
    cert3: "法文社會科學文獻 & 法國當代社會",
    cert3Desc: "臺大專題獲 A- · 法國 IÉSEG 交換行前準備",
    cert4: "財務內控與預算規劃",
    cert4Desc: "社團總務即時記帳、定期盤點與憑證 SOP",
    skillCatAi: "AI 企劃與數據工具",
    tool1: "AI 提示工程與需求轉譯",
    tool1Desc: "痛點拆解 · 白話指令化 · 工作流賦能",
    tool2: "量化與法商分析",
    tool2Desc: "計量經濟學導論 A · 財務管理 A · 商事法",
    tool3: "Excel / PowerPoint / Canva",
    tool3Desc: "熟手 · 市場資料分析與提案簡報",
    tool4: "Python 資料處理",
    tool4Desc: "基礎 · 機器學習與市場資料分析",
    philSectionTitle: "語境織者的處事底色",
    phil1Title: "訊噪分離與情緒韌性",
    phil1Desc: "面對高壓或嚴厲反饋時，習慣迅速過濾情緒雜訊，只提取背後客觀且具建設性的事實，冷靜聚焦於「如何把事情做好」。",
    phil2Title: "破除冰山，先對齊語境",
    phil2Desc: "不單向預設他人理解自己的脈絡；無論團隊溝通或產品規劃，習慣先「對齊名詞定義與底層痛點」，讓共識真正落地。",
    phil3Title: "反脆弱的成長型思維",
    phil3Desc: "凡是感到緊張或想迴避的挑戰，往往是最具爆發力的成長點。從陌生電訪、大型展演到海外獨旅，在每次破繭中持續迭代。",
    footerTitle: "期待與你交流 AI 產品企劃、跨文化專案與合作機會",
    btnCopySimple: "複製 Email",
    privacyNote: "為保護個人隱私，本公開分享名片已主動隱藏身分證字號、住址等敏感資訊。",
    modalTitle: "分享我的個人名片",
    qrCaption: "目前為本機預覽，QR Code 預設為聯絡人電子名片；貼上部署網址後即轉為網頁連結",
    qrCaptionWeb: "手機掃描即可直接開啟我的個人名片網頁",
    shareUrlLabel: "名片網址（上傳 GitHub Pages / Netlify 後可貼上網址即時產生 QR Code）",
    btnCopyUrl: "複製網址",
    shareIntroLabel: "一鍵複製自我介紹短文案（適合貼給 LINE / LinkedIn / Email）",
    btnCopyIntro: "複製介紹文案",
    btnSystemShare: "系統分享"
  },
  en: {
    brandRole: "Context Weaver",
    navAi: "AI Profile",
    navExp: "Experience",
    navSkills: "Skills",
    navPhil: "Mindset",
    btnShare: "Share Card",
    archetype: "Context Weaver",
    heroSchool: "National Taiwan University · Economics · Taipei",
    heroTagline: 'A "Context Weaver" Translating Complexity into Clear Execution<br /><span class="highlight-gold">AI Product Planning × Prompt Engineering × Cross-Cultural Communication</span>',
    heroBio: "Blending quantitative training and business-law perspectives from NTU Economics with international immersion and front-line operations leadership. Skilled at bridging cognitive gaps and turning ambiguous goals into structured deliverables.",
    chipZodiac: "♍ Virgo",
    chipZodiacPlain: "Virgo",
    chipIelts: "🌐 IELTS C1 · EMI E1",
    chipFrench: "🇫🇷 French DELF A2 · IÉSEG Exchange Plan",
    chipEdu: "🎓 TFG → NTU Economics",
    btnCopyEmail: "Copy Email: wu.ejean2@gmail.com",
    btnVcard: "Save Contact (.vcf)",
    btnQr: "QR Code Card",
    aiSectionTitle: "AI Archetype & 6-Axis Capability Radar",
    aiHint: "Click any vertex on the radar chart to inspect real-world evidence",
    fitLabel: "Best-Fit Direction",
    fitHeadline: "AI Product Planning · Prompt Engineering",
    fitDesc: "Attuned to user search pain points, with a natural talent for translating complex requirements into clear, actionable prompts.",
    evidenceLabel: "Evidence Spotlight",
    oracleLabel: "✦ Virgo Note · Daily Motto",
    oracleText: '"Don\'t let Virgo perfectionism make you shoulder every chore alone—treat AI as your digital junior teammates for great momentum."',
    expSectionTitle: "Experience & Cross-Border Practice",
    filterAll: "All",
    filterWork: "Work & Teaching",
    filterLead: "Leadership & Global",
    tagTeaching: "Teaching & Systems",
    exp1Title: "1-on-1 Math Tutor | Customized Curriculum & Dual-Track Planning",
    exp1Desc: "Mentored 5 high school and 2 junior high students. Built a structured system translating abstract concepts into step-by-step reasoning, managing long-term exam roadmaps and transparent parent feedback.",
    exp1H1: "7 Students Mentored",
    exp1H2: "Concept Translation",
    exp1H3: "Long-Term Roadmaps",
    exp2Period: "High School – University",
    tagLead: "Project Lead · Controls",
    exp2Title: "Dance Club Instructor & Treasurer | 4 Stage Productions",
    exp2Desc: "Directed 4 major public performances in one year with 15–20 team members—owning music editing, visual direction, budgeting, and weekly milestones. Conducted member preference surveys and built financial SOPs as treasurer.",
    exp2H1: "15–20 Member Teams",
    exp2H2: "User Research",
    exp2H3: "Financial SOPs",
    tagOps: "Operations",
    exp3Title: "Hospitality & VIP Operations | FabGreen & Xianghe Dining",
    exp3Desc: "Served executive guests and VIP banquets at a golf club restaurant with strict quality checks; delivered bilingual English menu guidance at a busy Taipei restaurant while resolving ops friction by aligning definitions first.",
    exp3H1: "Bilingual Service",
    exp3H2: "VIP Executive Poise",
    exp3H3: "Zero-Error Execution",
    exp4Period: "Global Exposure",
    tagGlobal: "International",
    exp4Title: "Global Experience | MUN · Hamamatsu Piano · Study Abroad",
    exp4Desc: "Represented Taiwan twice at the PIARA International Piano Competition in Hamamatsu, Japan; served as Romania delegate in Model UN; completed 6 weeks of English immersion in the Philippines; and am planning an exchange at IÉSEG School of Management in France.",
    exp4H1: "2x Japan Competition",
    exp4H2: "MUN Delegate",
    exp4H3: "EU Policy Focus",
    tagBiz: "Outreach",
    exp5Title: "Fei-Ge Cram School | Teaching Assistant & Cold Outreach",
    exp5Desc: "Stepped outside my comfort zone for street outreach and phone consultation, honing 3-second value pitches and emotional resilience when addressing parents' concerns.",
    exp5H1: "3-Second Pitch",
    exp5H2: "High Resilience",
    exp5H3: "Pain-Point Framing",
    exp6Period: "Student Assoc.",
    tagPR: "Corporate PR",
    exp6Title: "NTU Economics Student Assoc. PR | Corporate Sponsorship",
    exp6Desc: "Authored sponsorship proposals and pitched external brands to secure in-kind partnerships for the annual Economics Night event.",
    exp6H1: "Sponsorship Proposals",
    exp6H2: "Brand Negotiation",
    exp6H3: "Resource Alignment",
    skillsSectionTitle: "Capabilities, Languages & Core Focus",
    skillCatLang: "Languages & Cross-Culture",
    langZh: "Traditional Chinese",
    lvlNative: "Native Proficiency",
    langEn: "English",
    lvlEn: "IELTS C1 · EMI Certified E1 (8 courses / 21 credits)",
    langFr: "French (Français)",
    lvlFr: "DELF A2 · French Social Science Readings",
    skillCatCert: "Economics, Business Law & Ops",
    cert1: "Econometrics & Financial Management",
    cert1Desc: "Grade A in English-taught NTU courses",
    cert2: "Business Law & Corporate Law / Investments",
    cert2Desc: "Market regulation, governance & decision analysis",
    cert3: "French Social Science Readings & Contemporary France",
    cert3Desc: "Grade A- seminar · Prep for planned IÉSEG exchange",
    cert4: "Financial Controls & Budgeting",
    cert4Desc: "Real-time bookkeeping & audit SOPs as club treasurer",
    skillCatAi: "AI Planning & Analytical Tools",
    tool1: "Prompt Engineering & Translation",
    tool1Desc: "Pain-point framing · Clear prompting · AI workflows",
    tool2: "Quantitative & Business Law",
    tool2Desc: "Econometrics (A) · Financial Management (A) · Business Law",
    tool3: "Excel / PowerPoint / Canva",
    tool3Desc: "Proficient · Market analysis & visual storytelling",
    tool4: "Python Data Analysis",
    tool4Desc: "Foundational · Machine learning & market datasets",
    philSectionTitle: "How the Context Weaver Works",
    phil1Title: "Signal Over Noise",
    phil1Desc: "Under pressure or harsh feedback, I filter out emotional noise quickly and focus objectively on constructive facts and execution.",
    phil2Title: "Align Context Before Acting",
    phil2Desc: "I never assume shared context by default—I proactively align terminology and root pain points so teams move with clarity.",
    phil3Title: "Antifragile Growth Mindset",
    phil3Desc: "Challenges that trigger hesitation are often where the steepest growth lives—from cold outreach and stage directing to solo travel.",
    footerTitle: "Open to AI Product Planning, Cross-Cultural Projects & Collaborations",
    btnCopySimple: "Copy Email",
    privacyNote: "For privacy protection, sensitive personal IDs and home addresses are intentionally omitted from this public card.",
    modalTitle: "Share My Digital Business Card",
    qrCaption: "Local preview mode: QR encodes a scannable Contact Card (vCard). Paste your deployed URL above to switch to a web link QR.",
    qrCaptionWeb: "Scan with any phone camera to open my business card page",
    shareUrlLabel: "Card URL (Paste your GitHub Pages / Netlify link to generate a web QR Code)",
    btnCopyUrl: "Copy URL",
    shareIntroLabel: "One-Click Intro Message (Ready for LINE / LinkedIn / Email)",
    btnCopyIntro: "Copy Intro",
    btnSystemShare: "Native Share"
  }
};

let currentLang = "zh";
let activeAxisKey = "collaboration";

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

async function copyText(text, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMsg);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
    showToast(okMsg);
  }
}

// 繪製六角雷達圖（SVG）
function renderRadar() {
  const svg = document.getElementById("radar-svg");
  const cx = 210;
  const cy = 190;
  const maxR = 112;
  const rings = [25, 50, 75, 100];

  const polar = (deg, pct) => {
    const rad = (deg * Math.PI) / 180;
    const r = (maxR * pct) / 100;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };

  let html = `
    <defs>
      <linearGradient id="radarFillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e3ad49" stop-opacity="0.56" />
        <stop offset="100%" stop-color="#c0801e" stop-opacity="0.42" />
      </linearGradient>
    </defs>
  `;

  // 同心六邊形網格
  rings.forEach((pct) => {
    const pts = RADAR_DATA.map((d) => polar(d.angleDeg, pct).map((n) => n.toFixed(1)).join(",")).join(" ");
    html += `<polygon points="${pts}" fill="none" stroke="rgba(128, 101, 56, 0.22)" stroke-width="1" />`;
  });

  // 軸線
  RADAR_DATA.forEach((d) => {
    const [x, y] = polar(d.angleDeg, 100);
    html += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(128, 101, 56, 0.22)" stroke-width="1" />`;
  });

  // 數值多邊形
  const polyPts = RADAR_DATA.map((d) => polar(d.angleDeg, d.score).map((n) => n.toFixed(1)).join(",")).join(" ");
  html += `<polygon points="${polyPts}" fill="url(#radarFillGrad)" stroke="#b3781b" stroke-width="2" />`;

  // 節點與標籤
  RADAR_DATA.forEach((d) => {
    const [vx, vy] = polar(d.angleDeg, d.score);
    const [lx, ly] = polar(d.angleDeg, 126);
    const isActive = d.key === activeAxisKey;
    const text = d[currentLang];

    let anchor = "middle";
    if (d.angleDeg === -30 || d.angleDeg === 30) anchor = "start";
    if (d.angleDeg === 150 || d.angleDeg === 210) anchor = "end";

    const labelYOffset = d.angleDeg === -90 ? -12 : d.angleDeg === 90 ? 6 : -2;

    html += `
      <g class="radar-node-group ${isActive ? "active" : ""}" data-axis="${d.key}" tabindex="0" role="button" aria-label="${text.label} ${d.score}">
        <circle class="radar-node-ring" cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="${isActive ? 11 : 7}" fill="rgba(201, 146, 54, 0.24)" />
        <circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="${isActive ? 5.5 : 4.2}" fill="#b3781b" stroke="#fffdf9" stroke-width="1.8" />
        <text class="radar-label-zh" x="${lx.toFixed(1)}" y="${(ly + labelYOffset).toFixed(1)}" text-anchor="${anchor}">${text.label}</text>
        <text class="radar-label-score" x="${lx.toFixed(1)}" y="${(ly + labelYOffset + 19).toFixed(1)}" text-anchor="${anchor}">${d.score}</text>
      </g>
    `;
  });

  svg.innerHTML = html;

  svg.querySelectorAll(".radar-node-group").forEach((node) => {
    const activate = () => selectAxis(node.dataset.axis);
    node.addEventListener("click", activate);
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });
}

function renderAxisPills() {
  const wrap = document.getElementById("axis-pills");
  wrap.innerHTML = RADAR_DATA.map((d) => {
    const active = d.key === activeAxisKey ? "active" : "";
    return `<button type="button" class="axis-pill ${active}" data-axis="${d.key}">${d[currentLang].label} ${d.score}</button>`;
  }).join("");

  wrap.querySelectorAll(".axis-pill").forEach((btn) => {
    btn.addEventListener("click", () => selectAxis(btn.dataset.axis));
  });
}

function updateEvidencePanel() {
  const item = RADAR_DATA.find((d) => d.key === activeAxisKey) || RADAR_DATA[3];
  const copy = item[currentLang];
  document.getElementById("evidence-score").textContent = `${item.score} / 100`;
  document.getElementById("evidence-title").textContent = copy.title;
  document.getElementById("evidence-desc").textContent = copy.desc;
}

function selectAxis(key) {
  activeAxisKey = key;
  renderRadar();
  renderAxisPills();
  updateEvidencePanel();
}

// 語言切換
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.getElementById("lang-toggle").textContent = lang === "zh" ? "EN" : "繁中";

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  renderRadar();
  renderAxisPills();
  updateEvidencePanel();
  updateShareIntro();
  refreshQrView();
}

// 經歷分類篩選
function initExperienceFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#exp-grid .exp-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

// 產生 vCard 聯絡人檔 (.vcf)（僅含公開安全資訊）
function getPublicVCardText() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Wu;Léana;;;",
    "FN:吳奕靚 Léana Wu",
    "ORG:National Taiwan University (Economics)",
    "TITLE:AI Product Planning & Prompt Engineering | Context Weaver",
    "EMAIL;TYPE=INTERNET:wu.ejean2@gmail.com",
    "NOTE:INNORA AI Profile: Context Weaver | IELTS C1 | DELF A2",
    "END:VCARD"
  ].join("\r\n");
}

function downloadVCard() {
  const blob = new Blob([getPublicVCardText()], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Leana_Wu_Contact.vcf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(currentLang === "zh" ? "已下載電子聯絡人名片 (.vcf)" : "Contact card (.vcf) downloaded");
}

// ------------------------------------------------------------------
// 輕量離線純 JS QR Code 生成器（Byte Mode + Reed-Solomon ECC Level L）
// 支援網址與 vCard 文字，100% 離線可掃描
// ------------------------------------------------------------------
const QRGen = (() => {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // 版本 1~10 ECC Level L：[總資料碼字數, 每區塊EC碼字數, 區塊組1數量, 組1資料碼字, 組2數量, 組2資料碼字]
  const VERSIONS_L = [
    null,
    [19, 7, 1, 19, 0, 0],
    [34, 10, 1, 34, 0, 0],
    [55, 15, 1, 55, 0, 0],
    [80, 20, 1, 80, 0, 0],
    [108, 26, 1, 108, 0, 0],
    [136, 18, 2, 68, 0, 0],
    [156, 20, 2, 78, 0, 0],
    [194, 24, 2, 97, 0, 0],
    [232, 30, 2, 116, 0, 0],
    [274, 18, 2, 68, 2, 69]
  ];

  const ALIGN_POS = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  function encodeBits(bytes) {
    let ver = 1;
    while (ver <= 10) {
      const capBits = VERSIONS_L[ver][0] * 8;
      const charCountBits = ver >= 10 ? 16 : 8;
      if (4 + charCountBits + bytes.length * 8 <= capBits) break;
      ver++;
    }
    if (ver > 10) ver = 10;

    const info = VERSIONS_L[ver];
    const totalDataBytes = info[0];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    pushBits(0b0100, 4); // Byte mode
    const ccLen = ver >= 10 ? 16 : 8;
    const maxBytes = totalDataBytes - (ccLen === 16 ? 3 : 2);
    const trimmed = bytes.slice(0, maxBytes);
    pushBits(trimmed.length, ccLen);
    trimmed.forEach((b) => pushBits(b, 8));

    const capBits = totalDataBytes * 8;
    const term = Math.min(4, capBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const pads = [0xec, 0x11];
    let padIdx = 0;
    while (bits.length < capBits) {
      pushBits(pads[padIdx % 2], 8);
      padIdx++;
    }

    const codewords = new Uint8Array(totalDataBytes);
    for (let i = 0; i < totalDataBytes; i++) {
      let byte = 0;
      for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b];
      codewords[i] = byte;
    }

    // 切分區塊與計算 RS 錯誤更正碼
    const [, ecPerBlock, g1Count, g1Size, g2Count, g2Size] = info;
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1Count; i++) {
      const blk = codewords.slice(offset, offset + g1Size);
      offset += g1Size;
      dataBlocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }
    for (let i = 0; i < g2Count; i++) {
      const blk = codewords.slice(offset, offset + g2Size);
      offset += g2Size;
      dataBlocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }

    const finalBytes = [];
    const maxDataLen = Math.max(g1Size, g2Size);
    for (let i = 0; i < maxDataLen; i++) {
      dataBlocks.forEach((b) => {
        if (i < b.length) finalBytes.push(b[i]);
      });
    }
    for (let i = 0; i < ecPerBlock; i++) {
      ecBlocks.forEach((b) => finalBytes.push(b[i]));
    }
    return { ver, finalBytes };
  }

  function buildMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    const { ver, finalBytes } = encodeBits(bytes);
    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const fixed = Array.from({ length: size }, () => new Uint8Array(size));

    const setFixed = (r, c, v) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mod[r][c] = v ? 1 : 0;
        fixed[r][c] = 1;
      }
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const isBorder = dr === -1 || dr === 7 || dc === -1 || dc === 7;
          const isOuter = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const isCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFixed(r, c, !isBorder && (isOuter || isCenter));
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const pos = ALIGN_POS[ver];
    for (const r of pos) {
      for (const c of pos) {
        if (fixed[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const v = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setFixed(r + dr, c + dc, v);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      if (!fixed[6][i]) setFixed(6, i, i % 2 === 0);
      if (!fixed[i][6]) setFixed(i, 6, i % 2 === 0);
    }

    // Dark module & reserve format info
    setFixed(size - 8, 8, 1);
    for (let i = 0; i < 9; i++) {
      if (!fixed[8][i]) setFixed(8, i, 0);
      if (!fixed[i][8]) setFixed(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      if (!fixed[8][size - 1 - i]) setFixed(8, size - 1 - i, 0);
      if (!fixed[size - 1 - i][8]) setFixed(size - 1 - i, 8, 0);
    }

    // Version Information (Version 7..10)
    const VERSION_BITS = {
      7: 0x07c94,
      8: 0x085bc,
      9: 0x09a99,
      10: 0x0a4d3
    };
    if (ver >= 7 && VERSION_BITS[ver]) {
      const vBits = VERSION_BITS[ver];
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setFixed(r, c, bit);
        setFixed(c, r, bit);
      }
    }

    // 填入資料位元
    const allBits = [];
    finalBytes.forEach((b) => {
      for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
    });

    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = dir === -1 ? size - 1 - i : i;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!fixed[r][c]) {
            const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            mod[r][c] = bit;
          }
        }
      }
      dir = -dir;
    }

    // 套用 Mask 0 ((r + c) % 2 === 0) 與 Format Info (ECC L = 01, Mask 0 = 000 -> 15-bit)
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!fixed[r][c] && (r + c) % 2 === 0) {
          mod[r][c] ^= 1;
        }
      }
    }

    // ECC L (01) + Mask 0 (000) 經 BCH(15,5) 並 XOR 0x5412 => 0x77C4 (111011111000100)
    const fmt = 0x77c4;
    const fmtBits = [];
    for (let i = 14; i >= 0; i--) fmtBits.push((fmt >> i) & 1);

    const coords1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    const coords2 = [
      [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
      [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8],
      [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4],
      [8, size - 3], [8, size - 2], [8, size - 1]
    ];
    for (let i = 0; i < 15; i++) {
      mod[coords1[i][0]][coords1[i][1]] = fmtBits[i];
      mod[coords2[i][0]][coords2[i][1]] = fmtBits[i];
    }

    return mod;
  }

  function toSvg(text) {
    const m = buildMatrix(text);
    const n = m.length;
    const quiet = 2;
    const total = n + quiet * 2;
    let paths = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (m[r][c] === 1) {
          paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${paths}" fill="#1b1426"/></svg>`;
  }

  return { toSvg };
})();

// 分享視窗與 QR Code 更新
function getIntroText(url) {
  const linkLine = url && url.startsWith("http") ? `\n名片網頁：${url}` : "";
  const linkLineEn = url && url.startsWith("http") ? `\nDigital Card: ${url}` : "";
  if (currentLang === "zh") {
    return `你好，我是吳奕靚（Léana Wu），目前就讀臺大經濟系！\nAI 命盤定位為「語境織者」，專注於 AI 產品企劃、提示工程與跨文化商業溝通（IELTS C1 / 法文 DELF A2）。\n歡迎交流合作：wu.ejean2@gmail.com${linkLine}`;
  }
  return `Hi, I'm Léana Wu (吳奕靚), an Economics student at National Taiwan University.\nMy AI archetype is "Context Weaver," focusing on AI product planning, prompt engineering, and cross-cultural communication (IELTS C1 / French DELF A2).\nLet's connect: wu.ejean2@gmail.com${linkLineEn}`;
}

function updateShareIntro() {
  const input = document.getElementById("share-url-input");
  const area = document.getElementById("share-intro-text");
  if (area) {
    area.value = getIntroText(input ? input.value.trim() : "");
  }
}

function refreshQrView() {
  const input = document.getElementById("share-url-input");
  const qrContainer = document.getElementById("qr-container");
  const caption = document.getElementById("qr-caption");
  const val = input ? input.value.trim() : "";

  if (val && /^https?:\/\//i.test(val)) {
    qrContainer.innerHTML = QRGen.toSvg(val);
    caption.textContent = I18N[currentLang].qrCaptionWeb;
  } else {
    qrContainer.innerHTML = QRGen.toSvg(getPublicVCardText());
    caption.textContent = I18N[currentLang].qrCaption;
  }
}

function openShareModal() {
  const modal = document.getElementById("share-modal");
  const input = document.getElementById("share-url-input");
  if (/^https?:\/\//i.test(window.location.href) && !input.value) {
    input.value = window.location.href;
  }
  refreshQrView();
  updateShareIntro();
  modal.hidden = false;
}

function closeShareModal() {
  document.getElementById("share-modal").hidden = true;
}

// 初始化
document.addEventListener("DOMContentLoaded", () => {
  selectAxis("collaboration");
  initExperienceFilters();
  updateShareIntro();

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "zh" ? "en" : "zh");
  });

  const copyEmailHandler = () =>
    copyText(
      "wu.ejean2@gmail.com",
      currentLang === "zh" ? "已複製 Email：wu.ejean2@gmail.com" : "Copied: wu.ejean2@gmail.com"
    );

  document.getElementById("copy-email-btn").addEventListener("click", copyEmailHandler);
  document.getElementById("footer-copy-email").addEventListener("click", copyEmailHandler);
  document.getElementById("download-vcard-btn").addEventListener("click", downloadVCard);

  document.getElementById("open-share-btn").addEventListener("click", openShareModal);
  document.getElementById("hero-share-btn").addEventListener("click", openShareModal);
  document.getElementById("footer-share-btn").addEventListener("click", openShareModal);
  document.getElementById("close-share-btn").addEventListener("click", closeShareModal);

  document.getElementById("share-modal").addEventListener("click", (e) => {
    if (e.target.id === "share-modal") closeShareModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeShareModal();
  });

  document.getElementById("share-url-input").addEventListener("input", () => {
    refreshQrView();
    updateShareIntro();
  });

  document.getElementById("copy-url-btn").addEventListener("click", () => {
    const val = document.getElementById("share-url-input").value.trim() || window.location.href;
    copyText(val, currentLang === "zh" ? "已複製名片網址" : "URL copied");
  });

  document.getElementById("copy-intro-btn").addEventListener("click", () => {
    const txt = document.getElementById("share-intro-text").value;
    copyText(txt, currentLang === "zh" ? "已複製自我介紹文案" : "Intro copied");
  });

  document.getElementById("native-share-btn").addEventListener("click", async () => {
    const url = document.getElementById("share-url-input").value.trim();
    const intro = document.getElementById("share-intro-text").value;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "吳奕靚 Léana Wu｜語境織者",
          text: intro,
          url: /^https?:\/\//i.test(url) ? url : undefined
        });
      } catch {
        // 使用者取消分享不需提示
      }
    } else {
      copyText(intro, currentLang === "zh" ? "此瀏覽器不支援系統分享，已為您複製文案" : "Copied intro message");
    }
  });
});

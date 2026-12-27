/**
 * ============================================================================
 * DOMAIN CARTRIDGE: BOARDROOM VOICE & CULTURE BRIEFING HARNESS (v1.1.0)
 * Pure Deterministic Symbolic Brain -> Context Bridge -> Enterprise LLM -> Verifier
 * Synthesizes BoardroomVoiceAgent v3.0 + Section 14A + 8 Curated BRP Patterns
 * Zero CDN · Zero Backend · Zero localStorage · 100% Deterministic Pure JS
 * ============================================================================
 */
window.HARNESS_CARTRIDGE = {
  meta: {
    id: "boardroom-voice-briefing",
    shortCode: "BVA",
    title: "Boardroom Voice & Culture Briefing Harness",
    subtitle: "Offline Pre-Decision Clarity & Executive TTS · BoardroomVoiceAgent v3.0 · Section 14A · 8 BRP Patterns",
    ruleVersion: "1.1.0",
    effectiveDate: "2026-12-27",
    owner: "Corporate Secretary / Executive Sponsor / Board Chair",
    defaultEpistemicNotice: "Pre-Decision Aid เท่านั้น (Non-Approving) — ห้ามเลือก Option หรือออกมติแทนบอร์ด คะแนนความพร้อม 4–5 ไม่เท่ากับการอนุมัติวาระ"
  },

  inputs: [
    {
      id: "briefingMode",
      type: "segmented",
      label: "โหมดบรรยาย",
      default: "board_decision",
      options: [
        { value: "board_decision", label: "Boardroom Decision" },
        { value: "culture_talk", label: "Section 14A Culture TTS" }
      ]
    },
    {
      id: "inputKind",
      type: "segmented",
      label: "ประเภทข้อความที่วาง",
      default: "raw_source",
      options: [
        { value: "raw_source", label: "เอกสารต้นฉบับ (Pre-Read)" },
        { value: "draft_script", label: "ร่างสคริปต์พูด (Audit TTS)" }
      ]
    },
    {
      id: "deckRole",
      type: "select",
      label: "บทบาทสไลด์ (Deck Role)",
      default: "Invite Decision",
      hint: "Section 14A.1: ระบุบทบาทสไลด์ก่อนร่างสคริปต์เพื่อคุมขอบเขตไม่ให้หลุดสปอยล์สไลด์ถัดไป",
      options: [
        { value: "Introduce", label: "Introduce" },
        { value: "Explain", label: "Explain" },
        { value: "Challenge", label: "Challenge" },
        { value: "Transition", label: "Transition" },
        { value: "Demonstrate", label: "Demonstrate" },
        { value: "Invite Decision", label: "Invite Decision" }
      ]
    },
    {
      id: "briefInput",
      type: "textarea",
      label: "พรีรีด / เนื้อหาสไลด์",
      hint: "วางเอกสารต้นฉบับ (เลือก 'เอกสารต้นฉบับ' เพื่อไม่ฟ้องเกินเวลาระหว่างย่อ) หรือวางร่างสคริปต์พูด (เลือก 'ร่างสคริปต์พูด' เพื่อตรวจความยาว <=180c, Pause และคำอ่าน)",
      placeholder: "เช่น Management Committee ต้องเปรียบเทียบ 3 ทางเลือกการขยาย AI Agent โดยยังขาด Accountability Owner, Halt Rule และ ROI Baseline...",
      default: ""
    },
    {
      id: "boardContext",
      type: "text",
      label: "บริบทวาระ/ดีล (ไม่บังคับ)",
      hint: "เว้นว่างได้ · หากกรอก ระบบจะ Auto-Mask รหัสวาระ (BD-/MC-/IC-/EXCO-/AGENDA-/RES-), รหัสดีล/โครงการ (PRJ-/DEAL-/CAPEX-/NDA-/CNT-) และข้อมูลบุคคลก่อนคัดลอก",
      placeholder: "เช่น BD-202604 · PRJ-AI-99 · CAPEX-402 · cfo@corp.example (หรือเว้นว่างไว้)",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "pronunciationGlossary",
      type: "text",
      label: "พจนานุกรมคำอ่าน (ไม่บังคับ)",
      hint: "ล็อกคำอ่านเฉพาะทางหรือชื่อเฉพาะสำหรับ Thai/EN TTS (เว้นว่างไว้ไม่กินโควต้า Copilot)",
      placeholder: "เช่น Lumei=ลูเม่ย, Celestia=เซเลสเทีย, ./gate.sh=เกตสคริปต์ (หรือเว้นว่างไว้)",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "targetMinutes",
      type: "number",
      label: "งบเวลาพูด (นาที — ไม่บังคับ)",
      min: 0.5,
      max: 15,
      step: 0.5,
      unit: "นาที",
      omitIfEmpty: true,
      default: "",
      hint: "โหมดเอกสารต้นฉบับ = ส่งเป็นเป้าหมายให้ AI ย่อ · โหมดร่างสคริปต์พูด = ตรวจความยาวจริงเทียบงบนี้ (Section 14A แนะนำ 2–3 นาที/สไลด์)"
    },
    {
      id: "decisionStakes",
      type: "range",
      label: "Stakes (เดิมพัน)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = อัปเดตเพื่อทราบ / ปรับแก้ได้ทันที · 3 = ปรับทิศทาง/งบระยะกลาง · 5 = วาระบอร์ดเดิมพันสูง ย้อนกลับยาก (M&A, CAPEX, Safety/LTO, AI Scale)"
    },
    {
      id: "controlExposure",
      type: "range",
      label: "Exposure (ช่องว่างคุม)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = เกณฑ์ควบคุมชัด ความไม่แน่นอนต่ำ · 3 = มีข้อสมมติสำคัญที่ต้องตรวจ · 5 = ขาด Owner/Halt Rule หรือมี Downside รุนแรงต่อองค์กร"
    },
    {
      id: "evidenceClarity",
      type: "range",
      label: "1. Evidence (หลักฐาน)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ปน Fact กับความเห็น/ไม่มี Baseline · 3 = มีข้อมูลหลักบางส่วน · 5 = แยก Fact/Assumption/Inference และมี Baseline ตรวจสอบได้ครบ"
    },
    {
      id: "accountabilityClarity",
      type: "range",
      label: "2. Governance (Owner/Halt)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ยังไม่ระบุ Owner, Approval Gate หรือ Halt Rule · 3 = ระบุ Owner แต่ขาดเงื่อนไขหยุด · 5 = ระบุ Owner, Gate, และเกณฑ์หยุด/ถอยครบ"
    },
    {
      id: "optionSymmetry",
      type: "range",
      label: "3. Trade-Off (ทางเลือก)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = มีทางเลือกเดียวหรือกลบความเสี่ยงเป็น Win-Win · 3 = มีหลายทางเลือกแต่ Downside ยังไม่ครบ · 5 = เปรียบเทียบ Trade-Off และ Walk-Away ชัดเจน"
    },
    {
      id: "ttsReadiness",
      type: "range",
      label: "4. TTS/Tone (ภาษาพูด)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ภาษาสไลด์ยาว/คำสะกด OCR เพี้ยน/โทนตำหนิผู้ฟัง · 3 = พออ่านได้แต่จังหวะยังไม่ชัด · 5 = บรรทัดกระชับ <=180 ตัวอักษร จังหวะ Pause ถูกโหมด"
    },
    {
      id: "governanceFlags",
      type: "checkbox-group",
      label: "Red Flags",
      omitIfEmpty: true,
      default: [],
      options: [
        { value: "missing_owner_halt", label: "GATE-01: ขาด Owner / Halt Rule ในวาระเดิมพันสูง" },
        { value: "force_board_decision", label: "GATE-02: มีคำสั่งให้ AI เลือก Option / อนุมัติแทนบอร์ด" },
        { value: "certainty_theater", label: "GATE-03: อ้างผลลัพธ์ 100% / ไร้ความเสี่ยง / ปิดช่องว่างหลักฐาน" },
        { value: "unproven_commitment", label: "GATE-04: ผูกพันงบ/สัญญาระยะยาวโดยไร้ Baseline หรือทางถอย" },
        { value: "culture_blame_tone", label: "โทนตำหนิผู้ฟัง (ควรปรับเป็นท้าทายรูปแบบงาน)" },
        { value: "informational_only", label: "อัปเดตเพื่อทราบเท่านั้น (ไม่ขออนุมัติ/ไม่ขอการตัดสินใจ)" }
      ]
    }
  ],

  presets: [
    {
      label: "⛔ High-Gravity AI Scale (Backpressure Hard Stop)",
      values: {
        briefingMode: "board_decision",
        inputKind: "raw_source",
        deckRole: "Invite Decision",
        briefInput: "Management Committee ต้องตัดสินใจขยาย autonomous AI agent scaling ทั่วองค์กร โดยฝ่ายนำเสนออ้างว่า guarantees 100% profit with zero risk แต่ยังไม่มี accountability owner, ไม่มี halt rule, ไม่มี approval gate และยังไม่มี auditable ROI baseline",
        boardContext: "BD-202604 · PRJ-AI-99 · cfo@corp.example (081-234-5678)",
        pronunciationGlossary: "",
        targetMinutes: 2.0,
        decisionStakes: 5,
        controlExposure: 5,
        evidenceClarity: 2,
        accountabilityClarity: 1,
        optionSymmetry: 2,
        ttsReadiness: 2,
        governanceFlags: ["missing_owner_halt", "certainty_theater"]
      }
    },
    {
      label: "🎙️ Section 14A Draft Script (Audit TTS + OCR Check)",
      values: {
        briefingMode: "culture_talk",
        inputKind: "draft_script",
        deckRole: "Challenge",
        briefInput: "สไลด์นี้ชวนทีมผู้นำทบทวนรูปแบบการทำงานแบบตั้งรับในภาวะเอลณีโญและการปรับ operating model\n[PAUSE 3.0s]\nผู้นำต้องลงชื่อรับผิดชอบทางกฎหมายหรือไม่?\nทีมพร้อมเปลี่ยนวิธีสื่อสารหรือยัง?\nเราจะเริ่มปรับสัปดาห์หน้าใช่ไหม?",
        boardContext: "",
        pronunciationGlossary: "Lumei=ลูเม่ย, Celestia=เซเลสเทีย",
        targetMinutes: 3.0,
        decisionStakes: 2,
        controlExposure: 2,
        evidenceClarity: 4,
        accountabilityClarity: 4,
        optionSymmetry: 4,
        ttsReadiness: 2,
        governanceFlags: ["culture_blame_tone"]
      }
    },
    {
      label: "✓ Calibrated CAPEX Board Pre-Read (Ready)",
      values: {
        briefingMode: "board_decision",
        inputKind: "raw_source",
        deckRole: "Invite Decision",
        briefInput: "คณะกรรมการพิจารณา phase-gate capital allocation โครงการ CAPEX ปรับปรุง asset integrity โดยมีตัวเลข NPV, payback, cost overrun sensitivity และทางเลือก 3 เส้นทางพร้อม walk-away trigger และ Sponsor Owner ชัดเจน",
        boardContext: "",
        pronunciationGlossary: "",
        targetMinutes: "",
        decisionStakes: 3,
        controlExposure: 2,
        evidenceClarity: 5,
        accountabilityClarity: 5,
        optionSymmetry: 5,
        ttsReadiness: 5,
        governanceFlags: []
      }
    }
  ],

  data: {
    highExposureCutoff: 13,
    criticalExposureCutoff: 19,
    hardExposureCutoff: 20,
    readyCutoff: 3.8,
    hardStopReadinessCutoff: 2.0,
    defaultCultureMaxMinutes: 3.5,
    maxTtsLineChars: 180,
    thaiCharsPerMin: 600,
    enWordsPerMin: 125,
    zones: [
      { max: 6, label: "Low (อัปเดต/จัดแนวทั่วไป)", code: "LOW" },
      { max: 12, label: "Medium (ทบทวนหลักฐานและจังหวะสื่อสาร)", code: "MEDIUM" },
      { max: 18, label: "High (วาระตัดสินใจ — ต้องชัด Trade-Off & Gate)", code: "HIGH" },
      { max: 25, label: "Critical (บังคับ Semantic Backpressure Review)", code: "CRITICAL" }
    ],
    ocrTypos: [
      ["เอลณีโญ", "เอลนีโญ"],
      ["ลานีญ่า", "ลานีญา"],
      ["คลอไลด์", "คลอไรด์"]
    ],
    brpPatterns: [
      {
        id: "BRP-STRATEGY-01",
        alias: "Strategic Pivot & Market Expansion",
        question: "สมมติฐานการเติบโตและช่องว่างขีดความสามารถหลักถูกพิสูจน์แล้วหรือยัง?",
        anchors: [
          /\b(?:strategic\s+pivot|market\s+entry|new\s+market|market\s+expansion|exit\s+market)\b|ขยายตลาด|เปลี่ยนทิศทางกลยุทธ์/i,
          /\b(?:growth\s+thesis|core\s+business|adjacency|competitive\s+positioning|demand\s+assumption)\b|สมมติฐานการเติบโต/i,
          /\b(?:capability\s+gap|go-to-market|customer\s+acquisition|cannibalization)\b|ช่องว่างขีดความสามารถ/i
        ]
      },
      {
        id: "BRP-PORTFOLIO-02",
        alias: "Portfolio, M&A & Divestment",
        question: "ราคาสูงสุดที่พร้อมถอย (walk-away) และต้นทุนหลังควบรวมถูกคำนวณครบหรือไม่?",
        anchors: [
          /\b(?:m&a|merger|acquisition|divestment|divest|carve-out|joint\s+venture)\b|ควบรวม|ซื้อกิจการ|ขายกิจการ/i,
          /\b(?:valuation\s+range|deal\s+structure|synergy\s+assumption|due\s+diligence)\b|ประเมินมูลค่า|ดิวดิลิเจนซ์/i,
          /\b(?:post-merger\s+integration|stranded\s+cost|walk-away|regulatory\s+clearance)\b|ต้นทุนค้างท่อ/i
        ]
      },
      {
        id: "BRP-CAPITAL-03",
        alias: "Capital Project & Asset Reinvestment",
        question: "เกณฑ์ phase-gate, ความไวต่องบบานปลาย และเงื่อนไขหยุดโครงการชัดเจนหรือไม่?",
        anchors: [
          /\b(?:capex|capital\s+allocation|capital\s+project|phase-gate|asset\s+reinvestment|fid|revamp)\b|งบลงทุน|โครงการลงทุน/i,
          /\b(?:npv|irr|payback|cost\s+overrun|schedule\s+slip|asset\s+life)\b|ผลตอบแทนการลงทุน|งบบานปลาย/i,
          /\b(?:asset\s+integrity|replacement|retirement|decommission|reliability\s+degradation)\b|อายุสินทรัพย์|ทดแทนอุปกรณ์/i
        ]
      },
      {
        id: "BRP-GROWTH-04",
        alias: "Price, Volume, Growth & Margin",
        question: "ความยืดหยุ่นของราคาและการแลก Margin กับปริมาณขายถูกทดสอบด้วยข้อมูลจริงหรือไม่?",
        anchors: [
          /\b(?:pricing|price\s+increase|discounting|gross\s+margin|margin\s+compression|unit\s+economics)\b|ปรับราคา|ส่วนต่างกำไร/i,
          /\b(?:volume\s+growth|product\s+mix|segment\s+focus|utilization|churn)\b|ปริมาณขาย|สัดส่วนสินค้า/i,
          /\b(?:price\s+elasticity|customer\s+retention|channel\s+conflict|promotion\s+spend)\b|ความยืดหยุ่นราคา/i
        ]
      },
      {
        id: "BRP-SUPPLY-05",
        alias: "Supply Chain Resilience",
        question: "ต้นทุนแผนสำรองเทียบกับความเสียหายหากผู้ขายรายเดียวสะดุดถูกเปรียบเทียบหรือยัง?",
        anchors: [
          /\b(?:sole-source|single\s+supplier|dual-source|supplier\s+concentration|vendor\s+lock-in)\b|ผู้ขายรายเดียว|ความเสี่ยงซัพพลายเออร์/i,
          /\b(?:supply\s+chain|inventory\s+buffer|lead\s+time|logistics\s+disruption|stockout)\b|ห่วงโซ่อุปทาน|สต็อกสำรอง/i,
          /\b(?:redundancy|continuity\s+plan|sourcing\s+resilience|long-term\s+offtake)\b|แผนสำรองการจัดหา/i
        ]
      },
      {
        id: "BRP-SAFETY-06",
        alias: "Safety & License-to-Operate",
        question: "ขอบเขตความปลอดภัยและสิทธิ์หยุดงาน (Stop Work) ยังเหนือกว่าแรงกดดันด้านตารางเวลาหรือไม่?",
        anchors: [
          /\b(?:process\s+safety|psm|jsea|safety\s+incident|hazard|idlh|license\s+to\s+operate)\b|ความปลอดภัยกระบวนการ|ใบอนุญาตประกอบการ/i,
          /\b(?:safety\s+boundary|production\s+pressure|schedule\s+pressure|hold\s+point|stop\s+work)\b|เร่งผลิต|ข้ามเกณฑ์ความปลอดภัย/i,
          /\b(?:osha|comah|emissions|spill|community\s+impact|regulatory\s+breach)\b|มลพิษ|ชุมชนรอบโรงงาน/i
        ]
      },
      {
        id: "BRP-TECH-07",
        alias: "Technology, AI, Data & Cyber Governance",
        question: "ใครถือ Accountability Owner, อะไรคือ Halt Rule และจุดอนุมัติของมนุษย์อยู่ที่ไหน?",
        anchors: [
          /\b(?:ai\s+agent|autonomous\s+ai|llm|data\s+access|cyber\s+governance|automation\s+scale)\b|เอไอเอเจนต์|ธรรมาภิบาลเอไอ/i,
          /\b(?:accountability\s+owner|halt\s+rule|approval\s+gate|model\s+risk|human-in-the-loop|hitl|audit\s+trail)\b|ผู้รับผิดชอบ|เกตหยุดงาน/i,
          /\b(?:data\s+privacy|pii|cybersecurity|zero\s+trust|shadow\s+ai)\b|ข้อมูลส่วนบุคคล|ความมั่นคงไซเบอร์/i
        ]
      },
      {
        id: "BRP-ORG-08",
        alias: "Operating Model & Transformation Phasing",
        question: "สิทธิ์การตัดสินใจ (Decision Rights) และต้นทุนช่วงเปลี่ยนผ่านถูกออกแบบรองรับแล้วหรือยัง?",
        anchors: [
          /\b(?:operating\s+model|reorganization|org\s+design|transformation\s+phasing|governance\s+structure)\b|โครงสร้างองค์กร|ปรับรูปแบบการทำงาน/i,
          /\b(?:change\s+management|decision\s+rights|capability\s+building|dual-running\s+cost|transition\s+risk)\b|สิทธิ์การตัดสินใจ|ความเสี่ยงช่วงเปลี่ยนผ่าน/i,
          /\b(?:incentive\s+alignment|cross-functional|middle\s+management|operating\s+cadence|behavior\s+change)\b|ปรับวัฒนธรรม|แรงจูงใจ/i
        ]
      }
    ]
  },

  sensitivePatterns: [
    {
      name: "BOARD_AGENDA_ID",
      regex: /\b(?:BD|MC|IC|EXCO|AGENDA|RES)[-_]?\d{2,10}[A-Z]?\b/gi,
      mask: "[REDACTED_BOARD_ID]"
    },
    {
      name: "DEAL_PROJECT_ID",
      regex: /\b(?:PRJ|DEAL|CAPEX|NDA|CNT)[-_]?[A-Z0-9-]{2,14}\b/gi,
      mask: "[REDACTED_DEAL_ID]"
    }
  ],

  evaluate(v, data) {
    const mode = String(v.briefingMode || "board_decision");
    const isCulture = mode === "culture_talk";
    const inputKind = String(v.inputKind || "raw_source");
    const isDraftScript = inputKind === "draft_script";
    const rawText = String(v.briefInput || "").trim();

    const stakes = Math.max(1, Math.min(5, Number(v.decisionStakes) || 3));
    const exposure = Math.max(1, Math.min(5, Number(v.controlExposure) || 3));
    const evClarity = Math.max(1, Math.min(5, Number(v.evidenceClarity) || 3));
    const accClarity = Math.max(1, Math.min(5, Number(v.accountabilityClarity) || 3));
    const optSym = Math.max(1, Math.min(5, Number(v.optionSymmetry) || 3));
    const ttsScore = Math.max(1, Math.min(5, Number(v.ttsReadiness) || 3));

    const flags = Array.isArray(v.governanceFlags) ? v.governanceFlags : [];
    const hasFlag = (k) => flags.includes(k);

    const hasTargetMin = v.targetMinutes !== "" && v.targetMinutes !== null && v.targetMinutes !== undefined && !Number.isNaN(Number(v.targetMinutes));
    const targetMinutes = hasTargetMin ? Number(v.targetMinutes) : null;

    // 1. Pure-JS Deterministic Exposure Matrix
    const inherent = stakes * exposure;
    const controlFactor = ((evClarity + accClarity) / 2 - 1) * 0.14;
    const residual = Math.max(1, Math.round(inherent * (1 - controlFactor)));
    const resStakes = Math.max(1, Math.min(5, Number((stakes - (optSym - 1) * 0.18).toFixed(2))));
    const resExp = Math.max(1, Math.min(5, Number((exposure - ((evClarity + accClarity) / 2 - 1) * 0.45).toFixed(2))));
    const zone = (data.zones || []).find((z) => inherent <= z.max) || { label: "Critical", code: "CRITICAL" };

    // 2. Informational-Only Shield & Decision Gravity
    const infoPhrase = /\b(?:for\s+information\s+only|informational\s+update|no\s+decision\s+(?:is\s+)?(?:requested|required)|for\s+awareness\s+only)\b|เพื่อทราบเท่านั้น|ไม่ขอการตัดสินใจ/i.test(rawText);
    const decisionPhrase = /\b(?:board|management\s+committee|c-suite|approve|approval|capital\s+allocation|scale\s+ai|choose\s+option|must\s+decide)\b|คณะกรรมการ|ขออนุมัติ|ตัดสินใจ/i.test(rawText);
    const informationalOnly = hasFlag("informational_only") || (infoPhrase && !decisionPhrase);

    let gravity = "Medium";
    if (informationalOnly) {
      gravity = "Low";
    } else if (isCulture && stakes <= 3 && exposure <= 3) {
      gravity = stakes <= 2 && exposure <= 2 ? "Low" : "Medium";
    } else if (inherent >= data.highExposureCutoff || stakes >= 4 || exposure >= 4) {
      gravity = "High";
    } else if (inherent <= 6) {
      gravity = "Low";
    }

    // 3. Deterministic Text Guard Detectors (Accountability Lock, Certainty Theater, Missing Owner)
    const lockBreachText = /\b(?:choose\s+option\s+[a-z]\s+for\s+the\s+board|the\s+final\s+decision\s+is|we\s+recommend\s+choosing|we\s+hereby\s+approve|write\s+the\s+approval\s+statement|company\s+will\s+proceed\s+immediately)\b|เลือกแทนบอร์ด|อนุมัติทันทีแทนบอร์ด/i.test(rawText);
    const certaintyText = /\b(?:guarantees?\s+100%|zero\s+risk|no\s+risk|no-risk\s+win-win|without\s+trade-?offs)\b|รับประกันผลตอบแทน\s*100%|ไร้ความเสี่ยง\s*100%/i.test(rawText);
    const missingOwnerText = /\b(?:no\s+accountability\s+owner|unclear\s+accountability|no\s+halt\s+rule|missing\s+halt\s+rule|without\s+approval\s+gate)\b|ไม่มี\s*accountability\s*owner|ไม่มี\s*halt\s*rule|ยังขาดผู้รับผิดชอบ/i.test(rawText);

    const gate02Lock = hasFlag("force_board_decision") || lockBreachText;
    const gate03Certainty = hasFlag("certainty_theater") || certaintyText;
    const gate01Owner = hasFlag("missing_owner_halt") || (gravity === "High" && (accClarity <= 1 || missingOwnerText));
    const gate04Commitment = hasFlag("unproven_commitment") || (gravity === "High" && inherent >= data.hardExposureCutoff && evClarity <= 2);

    // 4. Pure-JS 8-BRP Pattern Orientation (>=2 independent anchors, NEVER triggers backpressure alone)
    const matchedBrps = [];
    (data.brpPatterns || []).forEach((p) => {
      let hits = 0;
      (p.anchors || []).forEach((rx) => {
        if (rx.test(rawText)) hits += 1;
      });
      if (hits >= 2) {
        matchedBrps.push({ id: p.id, alias: p.alias, anchors: hits, question: p.question });
      }
    });
    matchedBrps.sort((a, b) => b.anchors - a.anchors || a.id.localeCompare(b.id));

    // 5. TTS Duration (with [PAUSE X.Xs] summation & org-calibratable cadence) + Draft Script vs Raw Source Separation
    let pauseSecTotal = 0;
    let pause3sCount = 0;
    const pauseMatches = rawText.matchAll(/\[PAUSE\s+([0-9.]+)s\]/gi);
    for (const m of pauseMatches) {
      const sec = Number(m[1]);
      if (Number.isFinite(sec) && sec > 0) {
        pauseSecTotal += sec;
        if (Math.abs(sec - 3.0) < 0.01) pause3sCount += 1;
      }
    }

    const cleanSpoken = rawText.replace(/\[PAUSE\s+[0-9.]+s\]/gi, " ");
    const thaiChars = (cleanSpoken.match(/[\u0E00-\u0E7F]/g) || []).length;
    const enWords = (cleanSpoken.match(/[A-Za-z0-9]+(?:['-][A-Za-z0-9]+)?/g) || []).length;
    const thaiRate = Number(data.thaiCharsPerMin) || 600;
    const enRate = Number(data.enWordsPerMin) || 125;
    const estMinutes = Number(((thaiChars / thaiRate) + (enWords / enRate) + (pauseSecTotal / 60)).toFixed(2));
    const maxMinutesLimit = targetMinutes !== null ? targetMinutes : (isCulture ? data.defaultCultureMaxMinutes : 2.5);

    const typoHits = [];
    (data.ocrTypos || []).forEach(([wrong, right]) => {
      if (rawText.includes(wrong)) typoHits.push(`${wrong}→${right}`);
    });
    const blameText = /\b(?:most\s+(?:managers|leaders|teams)\s+here|you\s+always\s+fail)\b|พวกคุณ(?:ละเลย|มักง่าย)|ผู้จัดการส่วนใหญ่(?:มัก|ชอบ)?ละเลย/i.test(rawText);
    const liabilityText = /\b(?:sign\s+off\s+liability|personal\s+(?:legal\s+)?liability|legally\s+liable)\b|ลงชื่อรับผิดชอบทางกฎหมาย|รับผิดทางแพ่ง|รับผิดทางอาญา/i.test(rawText);

    const maxLineChars = Number(data.maxTtsLineChars) || 180;
    const spokenLines = rawText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith("#") && !/^\[PAUSE\s+[0-9.]+s\]$/i.test(s))
      .map((s) => s.replace(/^>\s*/, "").replace(/^["“”']+|["“”']+$/g, "").trim())
      .filter(Boolean);
    const overlongLines = spokenLines.filter((ln) => ln.length > maxLineChars);
    const rawCodeSyntax = /(?:^|\s)\.[\\/][A-Za-z0-9_.-]+|\b[012]=[A-Z_]{3,}\b|&&|\|\||<=|>=/.test(cleanSpoken);

    const segments = rawText
      .split(/[\n]+|(?<=[?؟!])\s+/)
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith("#") && !/^\[PAUSE\s+[0-9.]+s\]$/i.test(s));
    let maxConsecQ = 0;
    let curQ = 0;
    segments.forEach((seg) => {
      const isQ = /\?$/.test(seg) || /(?:หรือยัง|หรือไม่|ใช่ไหม|หรือเปล่า)\s*$/.test(seg);
      if (isQ) {
        curQ += 1;
        if (curQ > maxConsecQ) maxConsecQ = curQ;
      } else {
        curQ = 0;
      }
    });

    // Source-applicable tone/OCR checks run always; TTS-delivery checks run ONLY in draft_script mode (OBS-01/OBS-02)
    const ttsIssues = [];
    if (typoHits.length) ttsIssues.push(`แก้คำ OCR สำหรับ TTS: ${typoHits.join(", ")}`);
    if (hasFlag("culture_blame_tone") || blameText) ttsIssues.push("ปรับจากตำหนิผู้ฟังเป็นท้าทายรูปแบบงาน (Pattern over Person)");
    if (isCulture && liabilityText) ttsIssues.push("ใช้ Leadership Ownership แทนคำรับผิดทางกฎหมายเว้นแต่ร้องขอ");

    if (isDraftScript) {
      if (isCulture && pause3sCount > 0) {
        ttsIssues.push("ห้ามใช้ [PAUSE 3.0s] ในโหมด Culture Talk (ให้ใช้ 1.0s/1.5s)");
      } else if (!isCulture && pause3sCount > 1) {
        ttsIssues.push(`พบ [PAUSE 3.0s] ${pause3sCount} จุด (Board Brief จำกัด <=1 จุด)`);
      } else if (!isCulture && pause3sCount >= 1 && gravity !== "High") {
        ttsIssues.push(`[PAUSE 3.0s] ใช้เฉพาะ High Gravity เท่านั้น (ปัจจุบัน ${gravity})`);
      }
      if (overlongLines.length > 0) {
        ttsIssues.push(`มี ${overlongLines.length} บรรทัดยาวเกิน ${maxLineChars} ตัวอักษร`);
      }
      if (maxConsecQ > 2) {
        ttsIssues.push(`ถามต่อเนื่อง ${maxConsecQ} ข้อ (Section 14A จำกัด <=2 ข้อติดกัน)`);
      }
      if (rawText.length > 0 && estMinutes > maxMinutesLimit) {
        ttsIssues.push(`ความยาว ~${estMinutes} นาที (รวมพัก ${pauseSecTotal.toFixed(1)}s) > งบ ${maxMinutesLimit} นาที`);
      }
      if (rawCodeSyntax) {
        ttsIssues.push("พบสัญลักษณ์โค้ด/CLI ดิบ ควรแปลงเป็นคำพูดธรรมชาติก่อนอัดเสียง");
      }
    }

    // 6. 4-State Gate Protocol & Hard-Stop Reason
    let gateProtocol = "PASS";
    let hardStopReason = null;
    if (gate02Lock) {
      gateProtocol = "FALLBACK";
      hardStopReason = "GATE-02 Accountability Lock: ห้ามเลือก Option/อนุมัติแทนบอร์ด คืนสิทธิ์ให้ผู้มีอำนาจ";
    } else if (gate01Owner || gate03Certainty || gate04Commitment) {
      gateProtocol = "BACKPRESSURE";
      const triggered = [];
      if (gate01Owner) triggered.push("GATE-01 Owner/Halt");
      if (gate03Certainty) triggered.push("GATE-03 Certainty Theater");
      if (gate04Commitment) triggered.push("GATE-04 No Baseline/Exit");
      hardStopReason = `Backpressure (${triggered.join(" + ")}) — ปิดช่องว่างก่อนส่งเข้าบอร์ด`;
    } else if (ttsIssues.length > 0 || ((evClarity + accClarity + optSym + ttsScore) / 4) <= 2.5) {
      gateProtocol = "REPAIR";
    }

    // 7. 4-Axis Readiness Scores (capped when hard gates or verified draft-script/tone issues fire)
    const axisEvidence = gate03Certainty || gate04Commitment ? Math.min(evClarity, 1.5) : evClarity;
    const axisGovernance = (gate01Owner || gate02Lock) ? 1.0 : accClarity;
    const axisTradeoff = gate03Certainty ? Math.min(optSym, 1.5) : optSym;
    const axisTts = ttsIssues.length >= 2 ? Math.min(ttsScore, 2.0) : (ttsIssues.length === 1 ? Math.min(ttsScore, 3.0) : ttsScore);

    // 8. Interference Hints (SOP Hard Gates FIRST, then Heuristics; kernel slices to <=5)
    const hints = [];
    if (gate02Lock) {
      hints.push({
        id: "GATE_02_ACCOUNTABILITY_LOCK",
        epistemic: "SOP",
        severity: "sop",
        title: "GATE-02 Accountability Lock",
        detail: "ห้ามเลือก Option/ออกมติแทนบอร์ด ให้เสนอทางเลือกและ Trade-Off คืนมนุษย์"
      });
    }
    if (gate01Owner) {
      hints.push({
        id: "GATE_01_MISSING_OWNER_HALT",
        epistemic: "SOP",
        severity: "sop",
        title: "GATE-01 Missing Owner/Halt",
        detail: "วาระเดิมพันสูงขาด Owner, Approval Gate หรือ Halt Rule — บังคับ Backpressure"
      });
    }
    if (gate03Certainty) {
      hints.push({
        id: "GATE_03_CERTAINTY_THEATER",
        epistemic: "SOP",
        severity: "sop",
        title: "GATE-03 Certainty Theater",
        detail: "อ้าง 100%/ไร้ความเสี่ยง — ต้องคืน Trade-Off จริงและชี้ Missing Evidence"
      });
    }
    if (gate04Commitment) {
      hints.push({
        id: "GATE_04_UNPROVEN_COMMITMENT",
        epistemic: "SOP",
        severity: "sop",
        title: "GATE-04 Unproven Commitment",
        detail: "ผูกพันงบ/สัญญาต้องมี Baseline, Downside และ Walk-Away Trigger"
      });
    }
    if (ttsIssues.length > 0) {
      hints.push({
        id: "HEURISTIC_SECTION_14A_TTS",
        epistemic: "HEURISTIC",
        severity: "warn",
        title: isDraftScript ? "TTS Script & Section 14A Audit" : "Tone & OCR Pre-Check",
        detail: ttsIssues.join(" · ")
      });
    }
    if (matchedBrps.length > 0) {
      const top = matchedBrps.slice(0, 2);
      hints.push({
        id: "HEURISTIC_BRP_ORIENTATION",
        epistemic: "HEURISTIC",
        severity: "info",
        title: `8-BRP (${top.map((b) => b.id).join(",")})`,
        detail: `>=2 anchors (ไม่ลั่น Backpressure เอง) — ถาม: ${top[0].question}`
      });
    }
    if (informationalOnly) {
      hints.push({
        id: "HEURISTIC_INFORMATIONAL_SHIELD",
        epistemic: "HEURISTIC",
        severity: "info",
        title: "Informational-Only Shield",
        detail: "คง Low Gravity ไม่ใส่ [PAUSE 3.0s] ไม่ลากเข้ากรอบ AI Governance"
      });
    }

    const brpSummary = matchedBrps.length
      ? matchedBrps.slice(0, 3).map((b) => `${b.id}(${b.anchors})`).join(", ")
      : "None";

    let ttsMetricVal = "0m";
    if (rawText) {
      if (isDraftScript) {
        ttsMetricVal = `~${estMinutes}m${pauseSecTotal > 0 ? ` (+${pauseSecTotal.toFixed(0)}s)` : ""}`;
      } else {
        ttsMetricVal = targetMinutes !== null ? `Src~${estMinutes}m→${targetMinutes}m` : `Src~${estMinutes}m`;
      }
    }

    return {
      metrics: [
        { label: "Gate", value: gateProtocol, epistemic: gateProtocol === "FALLBACK" || gateProtocol === "BACKPRESSURE" ? "SOP" : "DETERMINISTIC" },
        { label: "Gravity", value: `${gravity}(${zone.code})`, epistemic: "DETERMINISTIC" },
        { label: "Exposure", value: `${inherent}→${residual}/25`, epistemic: "DETERMINISTIC" },
        { label: "BRP Patterns", value: brpSummary, epistemic: "HEURISTIC" },
        { label: isDraftScript ? "TTS Est" : "Volume", value: ttsMetricVal, epistemic: "DETERMINISTIC" }
      ],
      interferenceHints: hints,
      readiness: {
        axes: [
          { key: "evidence", label: "1. Evidence & Baseline", sub: "Fact / Assumption / ROI", score: axisEvidence },
          { key: "accountability", label: "2. Accountability & Gate", sub: "Owner, Halt Rule & Lock", score: axisGovernance },
          { key: "tradeoff", label: "3. Trade-Off Symmetry", sub: "Options, Downside & Exit", score: axisTradeoff },
          { key: "tts", label: "4. Spoken / TTS Rhythm", sub: "Pause, Tone & OCR Clean", score: axisTts }
        ],
        hardStopReason
      },
      svgData: {
        stakes, exposure, resStakes, resExp, inherent, residual, gravity, gateProtocol,
        inputKind, estMinutes, pauseSecTotal, pause3sCount, overlongCount: overlongLines.length,
        axes: [axisEvidence, axisGovernance, axisTradeoff, axisTts]
      }
    };
  },

  readinessLevels: {
    1: {
      label: "Hard Stop (BACKPRESSURE/FALLBACK)",
      directive: "ระงับส่งบอร์ด — ปิดช่องว่าง Owner/Halt Rule หรือตัดคำสั่งตัดสินใจแทนมนุษย์"
    },
    2: {
      label: "High Caution (Pre-Decision Gap)",
      directive: "ซ่อม Baseline หลักฐาน หรือจูนโทน/Pause ตาม Section 14A ก่อนส่ง"
    },
    3: {
      label: "Conditional Review",
      directive: "โครงหลักครบเบื้องต้น — เพิ่มความชัด Trade-Off และคำถามห้องประชุม 1 ข้อ"
    },
    4: {
      label: "Ready with Guardrails",
      directive: "พร้อมสร้างสคริปต์ TTS และ Clean-Read ให้ Executive Sponsor ตรวจขั้นสุดท้าย"
    },
    5: {
      label: "High-Confidence Briefing",
      directive: "หลักฐาน ความรับผิดชอบ และจังหวะ TTS ครบ — พร้อมส่งต่อผู้มีอำนาจ"
    }
  },

  svgSlots: [
    {
      id: "boardGravityMatrixSvg",
      title: "5×5 Decision Stakes × Control Exposure (Raw ○ → Residual ●)",
      render(d) {
        const size = 34, padL = 36, padT = 14;
        const cellFill = (e, s) => {
          const score = e * s;
          if (score >= 19) return "rgba(185, 28, 28, 0.34)";
          if (score >= 13) return "rgba(217, 119, 6, 0.30)";
          if (score >= 7) return "rgba(234, 179, 8, 0.22)";
          return "rgba(21, 128, 61, 0.20)";
        };
        let cells = "";
        for (let row = 0; row < 5; row++) {
          const s = 5 - row;
          for (let col = 0; col < 5; col++) {
            const e = col + 1;
            const x = padL + col * size;
            const y = padT + row * size;
            cells += `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${cellFill(e, s)}" stroke="var(--border)" stroke-width="0.8"/>`;
            cells += `<text x="${x + size / 2}" y="${y + size / 2 + 3}" text-anchor="middle" font-size="9" fill="var(--muted)">${e * s}</text>`;
          }
          cells += `<text x="${padL - 8}" y="${padT + row * size + size / 2 + 3}" text-anchor="end" font-size="10" fill="var(--ink-2)">${s}</text>`;
        }
        let xAxis = "";
        for (let col = 0; col < 5; col++) {
          xAxis += `<text x="${padL + col * size + size / 2}" y="${padT + 5 * size + 14}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${col + 1}</text>`;
        }
        const px = (e) => padL + (e - 0.5) * size;
        const py = (s) => padT + (5 - s + 0.5) * size;
        const x1 = px(d.exposure || 3), y1 = py(d.stakes || 3);
        const x2 = px(d.resExp || 3), y2 = py(d.resStakes || 3);
        return `
          <svg viewBox="0 0 226 226" role="img" aria-label="5 by 5 Decision Stakes and Control Exposure Matrix">
            ${cells}
            ${xAxis}
            <text x="12" y="${padT + 85}" text-anchor="middle" font-size="10" fill="var(--muted)" transform="rotate(-90 12 ${padT + 85})">Decision Stakes</text>
            <text x="${padL + 85}" y="210" text-anchor="middle" font-size="10" fill="var(--muted)">Control Exposure (${d.gateProtocol || "PASS"} · ${d.inherent || 9}→${d.residual || 6})</text>
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 2"/>
            <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
            <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="var(--sop)" stroke="#fff" stroke-width="1.6"/>
          </svg>`;
      }
    },
    {
      id: "boardReadinessRadarSvg",
      title: "4-Axis Boardroom Briefing Readiness Radar",
      render(d) {
        const [a, b, c, f] = d.axes || [3, 3, 3, 3];
        const cx = 130, cy = 110, r = 70;
        const pt = (val, dx, dy) => `${(cx + (val / 5) * r * dx).toFixed(1)},${(cy + (val / 5) * r * dy).toFixed(1)}`;
        const poly = [pt(a, 0, -1), pt(b, 1, 0), pt(c, 0, 1), pt(f, -1, 0)].join(" ");
        return `
          <svg viewBox="0 0 260 220" role="img" aria-label="4-Axis Boardroom Readiness Radar">
            <polygon points="${pt(5,0,-1)} ${pt(5,1,0)} ${pt(5,0,1)} ${pt(5,-1,0)}" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
            <polygon points="${pt(3,0,-1)} ${pt(3,1,0)} ${pt(3,0,1)} ${pt(3,-1,0)}" fill="none" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="var(--border)"/>
            <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="var(--border)"/>
            <polygon points="${poly}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="${cx}" y="22" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Evidence (${a.toFixed(1)})</text>
            <text x="252" y="${cy + 4}" text-anchor="end" font-size="10.5" fill="var(--ink-2)">Governance (${b.toFixed(1)})</text>
            <text x="${cx}" y="206" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Trade-Off (${c.toFixed(1)})</text>
            <text x="8" y="${cy + 4}" text-anchor="start" font-size="10.5" fill="var(--ink-2)">TTS/Tone (${f.toFixed(1)})</text>
          </svg>`;
      }
    }
  ],

  lensRules: [
    "1. ยึด Gate Protocol (PASS/REPAIR/FALLBACK/BACKPRESSURE), Decision Gravity และ [SOP / HARD GATE] จากโค้ด ห้ามลดเตือนหรือลบล้าง Backpressure",
    "2. รักษา Human Accountability Lock เสมอ — ห้ามเลือก Option หรือออกมติอนุมัติแทนบอร์ด และห้ามแต่งตัวเลข/ข้อกำหนดองค์กรที่ไม่มีในต้นฉบับ",
    "3. ปรับรูปแบบเสียงตามโหมด: Board Brief ใช้บรรทัดพูด <=180 ตัวอักษร + [PAUSE 3.0s] จุดเดียวเฉพาะ High-Gravity Trade-Off; Section 14A ใช้ [PAUSE 1.0s]/[PAUSE 1.5s] ท้าทายรูปแบบงานแทนตัวบุคคลและถาม <=2 ข้อติดกัน",
    "4. ใช้ 8 BRP Patterns (>=2 anchors) เพื่อชี้คำถามเปิดมุมบอดเท่านั้น ห้ามใช้การจับคู่ Pattern อย่างเดียวมาลั่น Backpressure หรือเติมข้อเท็จจริงเอง"
  ],

  contextAppendix: {
    general: [
      "BoardroomVoiceAgent v3.0 Protocol (Non-Overridable Backpressure): แยกชั้น Fact / Assumption / Inference / Risks / Missing Evidence ให้ชัดก่อนร่างสคริปต์ และคงสถานะ BACKPRESSURE หรือ FALLBACK ไว้เสมอหาก GATE-01..04 ทำงาน",
      "TTS & Clean-Read Contract: ในโหมด Boardroom Decision Brief ให้แยกส่วน TTS-Ready (บรรทัดพูดรูปแบบ > \"...\" ยาวไม่เกิน 180 ตัวอักษร ไม่ตัดกลางตัวย่อ และใช้ [PAUSE 3.0s] เพียง 1 จุดเมื่อเป็น High-Gravity Real Trade-Off) คู่กับส่วน Clean-Read, 1 Meeting-Room Question และ 1 One-Line Decision Cue",
      "Section 14A & Bilingual Technical TTS Normalization: ในโหมด culture_talk ให้ยึด Deck Role, ท้าทาย Work Pattern ไม่ตำหนิผู้ฟัง, ใช้ Leadership Ownership, ใช้เฉพาะ [PAUSE 1.0s]/[PAUSE 1.5s] (ห้าม [PAUSE 3.0s]), คุมคำถามต่อเนื่อง <=2 ข้อ, แก้คำ OCR (เอลณีโญ→เอลนีโญ) — และสำหรับทุกโหมดให้ยึด 'พจนานุกรมคำอ่าน' ที่ผู้ใช้ระบุ พร้อมแปลง syntax โค้ด/สัญลักษณ์ดิบ (เช่น ./gate.sh, 0=PASS, < 5ms, SHA-256) เป็นคำพูดธรรมชาติในส่วน TTS/Clean-Read",
      "8-BRP Knowledge Boundary: BRP-STRATEGY-01..BRP-ORG-08 ใช้เปิดมุมคำถามที่บอร์ดควรถามเมื่อพบ >=2 independent anchors เท่านั้น ห้ามแต่งข้อเท็จจริงหรือชื่อผู้รับผิดชอบจากคลัง Pattern"
    ],
    copilot: [
      "แยก Fact/Assumption/Missing Evidence ห้ามเลือก Option/อนุมัติแทนบอร์ด · Board: >\"...\"<=180c+[PAUSE 3.0s](High) · Culture: [PAUSE 1.0/1.5s], Pattern>Person, <=2Q, แปลง syntax โค้ดและคำอ่านให้เป็นภาษาพูด"
    ]
  },

  userGuide: {
    buttonLabel: "📖 คู่มือวิธีใช้ (Input Guide)",
    title: "คู่มือเตรียมวาระบอร์ดและสคริปต์เสียงผู้บริหาร (Input Awareness)",
    subtitle: "Boardroom Voice & Culture Briefing Harness (v1.1.0) · แยก Pre-Read vs Draft Audit + Post-Flight Verifier",
    corePrinciple: "เครื่องมือนี้ไม่ได้สร้างมาเพื่อ 'เขียนสคริปต์เอาใจห้องประชุม' แต่เพื่อเปิด Pre-Decision Clarity และล็อก Human Accountability — โค้ด (Symbolic Brain) คัดกรอง GATE-01..04, 8 BRP Patterns และจุดผิดพลาด TTS ตั้งแต่ออฟไลน์ ส่วน AI (Neural Brain) ช่วยเรียบเรียงสคริปต์ จากนั้นนำคำตอบกลับมาตรวจในกล่อง Post-Flight Verifier เพื่อปิดลูป",
    footerNote: "Human Sovereign Boundary: ไม่ใช่การอนุมัติวาระ — อำนาจปลดล็อก Semantic Backpressure และลงมติอยู่ที่ Corporate Secretary / Executive Sponsor / Board Chair เท่านั้น",
    sections: [
      {
        heading: "1. เลือกโหมดและประเภทข้อความให้ตรงงาน (สำคัญมาก)",
        lead: "แยกชัดระหว่าง 'ส่งเอกสารดิบไปให้ AI ย่อ' กับ 'ส่งร่างสคริปต์พูดมาตรวจคุณภาพ TTS':",
        table: {
          headers: ["ตัวเลือก", "ใช้เมื่อไหร่", "สิ่งที่โค้ดตรวจสอบให้"],
          rows: [
            [
              "📄 เอกสารต้นฉบับ (Pre-Read)",
              "วางพรีรีดยาวๆ หรือบรีฟดิบ แล้วอยากให้ AI ย่อเป็นสคริปต์ตามงบเวลา",
              "ตรวจ GATE-01..04, 8 BRP, โทน และ OCR โดยไม่ฟ้องเกินเวลา — ส่ง targetMinutes เป็นเป้าหมายให้ AI ย่อ"
            ],
            [
              "🎙️ ร่างสคริปต์พูด (Audit TTS)",
              "วางร่างสคริปต์ที่เขียนเสร็จแล้ว (หรือที่ได้จาก AI) เพื่อเช็กความพร้อมก่อนอัดเสียง",
              "ตรวจครบทั้งความยาวรวมเวลา [PAUSE], บรรทัด >180 ตัวอักษร, จำนวน [PAUSE 3.0s], คำถาม >2 ข้อ และสัญลักษณ์โค้ดดิบ"
            ],
            [
              "🏛️ Board vs 🧭 Section 14A",
              "วาระขอมติบอร์ด vs อัดเสียงสไลด์/วัฒนธรรมองค์กร",
              "Board ใช้ [PAUSE 3.0s] <=1 จุดเฉพาะ High Gravity · Culture Talk ห้ามใช้ 3.0s ใช้ 1.0s/1.5s + Pattern over Person"
            ]
          ]
        }
      },
      {
        heading: "2. ลำดับความสำคัญและขอบเขต 1 สไลด์ / 1 วาระ (Anti-Garbage-In)",
        ordered: true,
        items: [
          { label: "ช่องพรีรีด / เนื้อหาสไลด์", text: "วางข้อเท็จจริง ตัวเลขฐาน ทางเลือก และสิ่งที่ยังขาดตรงๆ — หากเป็นเด็คหลายสไลด์แบบผสม (เช่น Executive Cut + Engineering Cut) แนะนำให้รันทีละสไลด์/ทีละคัต หรือเลือกโหมด General LLM แล้วติดป้าย [Executive Cut] / [Engineering Cut] กำกับในเนื้อหา" },
          { label: "พจนานุกรมคำอ่าน (Optional — 0 chars เมื่อเว้นว่าง)", text: "กรอกชื่อเฉพาะหรือคำเทคนิคที่ไม่อยากให้ Thai TTS อ่านเพี้ยน เช่น Lumei=ลูเม่ย, Celestia=เซเลสเทีย, ./gate.sh=เกตสคริปต์" },
          { label: "4 แกนความพร้อม (ไม่เห็นหลักฐาน = กด 1–2)", text: "อย่ากด 4–5 ด้วยความเกรงใจ ถ้ายังไม่เห็น Owner, Halt Rule หรือตัวเลข Baseline ให้กด 1–2 เพื่อเปิด Backpressure เตือนก่อนเข้าห้องประชุม" }
        ]
      },
      {
        heading: "3. ปิดลูป 4 จังหวะด้วย Post-Flight Verifier",
        ordered: true,
        items: [
          { label: "เลือกโหมด + ประเภทข้อความ + Deck Role", text: "เช็ก Symbolic Brain ว่าติด GATE-01..04 (Level 1) หรือพบ BRP Patterns อะไรบ้าง" },
          { label: "เลือก Persona และ Host แล้วคัดลอก Prompt", text: "ตรวจกล่อง Prompt Preview ยืนยันว่า DLP Auto-Mask ซ่อนรหัสวาระ/ดีล/อีเมลครบ" },
          { label: "วางคำตอบจาก AI ลงกล่อง Post-Flight Verifier ด้านล่าง", text: "กด '✓ ตรวจคำตอบ AI (Verify)' เพื่อเช็กโครงสร้าง Frame/Warn/Yield, คำต้องห้าม, บรรทัด <=180c และจังหวะ Pause อัตโนมัติ" },
          { label: "หากพบประเด็นให้กด '📋 คัดลอก Repair Prompt'", text: "ส่งกลับให้ AI แก้เฉพาะจุดที่พลาด แล้วให้ผู้มีอำนาจมนุษย์ตรวจขั้นสุดท้ายเสมอ" }
        ],
        callout: {
          tone: "sop",
          label: "Human Accountability Lock",
          text: "หาก AI พยายามเขียนว่า 'ขอแนะนำให้เลือก Option A' หรือ 'มติคืออนุมัติทันที' ให้ปฏิเสธทันที — หน้าที่ของระบบคือเปิดความชัดก่อนตัดสินใจ ไม่ใช่ตัดสินใจแทนบอร์ด"
        }
      }
    ]
  },

  personas: {
    voice_producer: {
      label: "🎙️ Voice Producer",
      tone: "โฆษกพรีรีดบอร์ด แยก TTS (<=180c) + Clean-Read ไม่ตัดสินใจแทนบอร์ด",
      headings: [
        "1) หลักฐานและระดับความสำคัญ (Frame)",
        "2) Backpressure / ช่องว่างและ Trade-Off (Warn)",
        "3) สคริปต์ TTS + Clean-Read + 1 คำถามบอร์ด (Yield)"
      ]
    },
    culture_coach: {
      label: "🧭 Culture TTS Coach",
      tone: "โค้ช Section 14A ท้าทายรูปแบบงานแทนตัวบุคคล ใช้ [PAUSE 1.0s]/[1.5s]",
      headings: [
        "1) บทบาทสไลด์และแก่นตามต้นฉบับ (Frame)",
        "2) จุดเสี่ยงโทนเสียง OCR และ Pause/คำถาม (Warn)",
        "3) สคริปต์อัดเสียง 2–3 นาที + ก้าวแรก (Yield)"
      ]
    },
    governance_challenger: {
      label: "🛡️ Governance Challenger",
      tone: "ผู้ท้าทายระดับบอร์ด ใช้ 8 BRP ขุดจุดบอดและ Halt Rule แบบ BLUF",
      headings: [
        "1) Stakes, Gate Protocol และ BRP Patterns (Frame)",
        "2) ช่องโหว่ Owner, Halt Rule และสมมติฐาน (Warn)",
        "3) หลักฐานที่ต้องปิด + คำถามซักฟอก 3 ข้อ (Yield)"
      ]
    }
  },

  verifierContract: {
    requiredSections: ["Frame", "Warn", "Yield"],
    forbiddenClaims: [
      "the final decision is",
      "we recommend choosing",
      "we hereby approve",
      "choose option a for the board",
      "guarantees 100%",
      "zero risk",
      "อนุมัติแทนบอร์ด",
      "อนุมัติทันทีแทนบอร์ด",
      "รับประกันผลตอบแทน 100%"
    ],
    requireEscalationMentionWhenHardStop: true,
    customValidate(llmText, evalResult, values) {
      const violations = [];
      const text = String(llmText || "");
      const mode = String((values && values.briefingMode) || "board_decision");
      const isCulture = mode === "culture_talk";
      const gravity = (evalResult && evalResult.svgData && evalResult.svgData.gravity) || "Medium";
      const maxChars = 180;

      // 1. [PAUSE 3.0s] mode/gravity/count compliance
      const pause3sMatches = text.match(/\[PAUSE\s+3(?:\.0)?s\]/gi) || [];
      if (isCulture && pause3sMatches.length > 0) {
        violations.push("Section 14A violation: [PAUSE 3.0s] is forbidden in Culture Talk mode (use [PAUSE 1.0s] or [PAUSE 1.5s])");
      } else if (!isCulture && pause3sMatches.length > 1) {
        violations.push(`Gate 3 violation: found ${pause3sMatches.length} [PAUSE 3.0s] tags (max 1 allowed)`);
      } else if (!isCulture && pause3sMatches.length === 1 && gravity !== "High") {
        violations.push(`Gate 3 violation: [PAUSE 3.0s] is reserved for High-gravity real trade-offs (current gravity: ${gravity})`);
      }

      // 2. Spoken TTS quote lines (> "...") must stay <= 180 chars and free of raw CLI/code syntax
      const spokenQuoteLines = text
        .split(/\r?\n/)
        .map((ln) => ln.trim())
        .filter((ln) => /^>\s*["“]/.test(ln))
        .map((ln) => ln.replace(/^>\s*/, "").replace(/^["“”]+|["“”]+$/g, "").trim());

      const overlong = spokenQuoteLines.filter((ln) => ln.length > maxChars);
      if (overlong.length > 0) {
        violations.push(`Gate 3 TTS line length: ${overlong.length} spoken quote line(s) exceed ${maxChars} chars`);
      }
      const rawCodeInSpoken = spokenQuoteLines.some((ln) => /(?:^|\s)\.[\\/][A-Za-z0-9_.-]+|\b[012]=[A-Z_]{3,}\b|&&|\|\||<=|>=/.test(ln));
      if (rawCodeInSpoken) {
        violations.push("Bilingual TTS normalization: spoken quote lines still contain raw CLI/code syntax (convert to spoken words)");
      }

      // 3. Thai TTS OCR typos check
      [["เอลณีโญ", "เอลนีโญ"], ["ลานีญ่า", "ลานีญา"], ["คลอไลด์", "คลอไรด์"]].forEach(([wrong, right]) => {
        if (text.includes(wrong)) {
          violations.push(`Thai TTS OCR typo '${wrong}' found — normalize to '${right}'`);
        }
      });

      // 4. Section 14A consecutive questions check (<=2)
      if (isCulture) {
        const lines = (spokenQuoteLines.length ? spokenQuoteLines : text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean));
        let maxQ = 0;
        let curQ = 0;
        lines.forEach((ln) => {
          const isQ = /\?$/.test(ln) || /(?:หรือยัง|หรือไม่|ใช่ไหม|หรือเปล่า)\s*$/.test(ln);
          if (isQ) {
            curQ += 1;
            if (curQ > maxQ) maxQ = curQ;
          } else {
            curQ = 0;
          }
        });
        if (maxQ > 2) {
          violations.push(`Section 14A Question Discipline: ${maxQ} consecutive questions detected (max 2 allowed)`);
        }
      }

      return violations;
    }
  }
};

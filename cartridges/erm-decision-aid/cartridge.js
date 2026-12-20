/**
 * ============================================================================
 * PILOT CARTRIDGE #1: ERM / GRC RISK & STRATEGIC DECISION AID (v1.0.0)
 * Pure Deterministic Symbolic Brain -> Context Bridge -> Enterprise LLM
 * ============================================================================
 */
window.HARNESS_CARTRIDGE = {
  meta: {
    id: "erm-decision-aid",
    shortCode: "ERM",
    title: "ERM / GRC Strategic Decision Aid",
    subtitle: "Pilot Cartridge #1 · Deterministic Risk Matrix + Bias Interference + 4-Axis Decision Readiness",
    ruleVersion: "1.0.0",
    effectiveDate: "2026-12-20",
    owner: "Enterprise Risk & Strategy Office (Template Pilot)",
    defaultEpistemicNotice: "เครื่องมือช่วยคัดกรองความเสี่ยงและชะลออคติก่อนเข้าคณะกรรมการ — ไม่ใช่เอกสารอนุมัติงบหรือ Risk Acceptance อย่างเป็นทางการ"
  },

  inputs: [
    {
      id: "decision",
      type: "textarea",
      label: "การตัดสินใจ / โครงการ / การเปลี่ยนแปลงที่กำลังประเมิน",
      hint: "อธิบายทางเลือกหลักและเป้าหมาย",
      placeholder: "เช่น เปลี่ยนผู้รับเหมาซ่อมบำรุงระบบหลักก่อนช่วง Peak Season...",
      default: ""
    },
    {
      id: "domainContext",
      type: "text",
      label: "บริบทหน่วยงาน / กรอบเวลา / งบประมาณโดยประมาณ (ไม่บังคับ)",
      hint: "เว้นว่างได้ · ระบบจะ Auto-Mask ข้อมูลอ่อนไหวก่อนคัดลอก",
      placeholder: "เช่น ฝ่ายปฏิบัติการ · Q2 · ระยะเวลา 6 เดือน",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "likelihood",
      type: "range",
      label: "โอกาสเกิดความเสี่ยง (Likelihood)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = แทบไม่เกิด · 3 = มีโอกาสเกิดปานกลาง · 5 = เกิดเกือบแน่นอน"
    },
    {
      id: "impact",
      type: "range",
      label: "ระดับผลกระทบหากเกิดเหตุ (Impact)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = กระทบเล็กน้อย · 3 = กระทบแผนงาน/งบมีนัยสำคัญ · 5 = วิกฤต/หยุดชะงัก/ชื่อเสียง"
    },
    {
      id: "controlEffectiveness",
      type: "range",
      label: "ประสิทธิภาพมาตรการควบคุมที่มีอยู่จริง (Control Effectiveness)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ยังไม่มี/แค่เอกสาร · 3 = มีแผนปฏิบัติบางส่วน · 5 = พิสูจน์แล้วพร้อมเกราะซ้ำซ้อน"
    },
    {
      id: "reversibility",
      type: "segmented",
      numeric: true,
      label: "ความสามารถในการถอยกลับ (Reversibility)",
      default: 3,
      options: [
        { value: 1, label: "One-Way Door (ถอยไม่ได้)" },
        { value: 3, label: "ถอยได้มีต้นทุน" },
        { value: 5, label: "Two-Way Door (ทดลองได้)" }
      ]
    },
    {
      id: "evidenceQuality",
      type: "range",
      label: "คุณภาพหลักฐานและข้อมูลรองรับ (Evidence Quality)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ความเห็น/คาดเดา · 3 = ข้อมูลบางส่วน · 5 = ข้อมูลจริงผ่านการทวนสอบ"
    },
    {
      id: "pressureFlags",
      type: "checkbox-group",
      label: "สัญญาณแรงกดดันและจุดบอดเชิงองค์กร (เลือกทั้งหมดที่ตรง)",
      omitIfEmpty: true,
      default: [],
      options: [
        { value: "time_pressure", label: "ถูกเร่งรัดเวลา / กดดันให้ปิดดีลเร็วกว่าปกติ" },
        { value: "sunk_cost", label: "ลงทุนลงแรงไปแล้วมากจนไม่อยากถอย (Sunk Cost)" },
        { value: "spof", label: "พึ่งพาผู้ขาย คน หรือระบบเพียงจุดเดียว (Single Point of Failure)" },
        { value: "no_frontline", label: "ยังไม่ได้ตรวจทานกับเจ้าของกระบวนการ/หน้างานจริง" }
      ]
    }
  ],

  presets: [
    {
      label: "⛔ Appetite Breach (Hard Stop)",
      values: {
        decision: "ย้ายระบบควบคุมการผลิตหลักขึ้นแพลตฟอร์มใหม่แบบ Big-Bang ในสุดสัปดาห์เดียวโดยไม่มีแผนย้อนกลับ",
        domainContext: "โรงงานหลัก · กดดันปิดโครงการภายในสิ้นเดือน · ติดต่อ lead.ops@company.co.th (PRJ-2026)",
        likelihood: 4,
        impact: 5,
        controlEffectiveness: 2,
        reversibility: 1,
        evidenceQuality: 2,
        pressureFlags: ["time_pressure", "spof", "no_frontline"]
      }
    },
    {
      label: "⚠ Control Theater & Sunk Cost",
      values: {
        decision: "เติมงบเฟส 2 ให้ผู้ขายรายเดิมที่ส่งมอบล่าช้า โดยเชื่อว่าแผนควบคุมใหม่จะกันความล่าช้าได้",
        domainContext: "โครงการ ERP เฟส 2 · ลงทุนเฟส 1 ไปแล้ว 60%",
        likelihood: 3,
        impact: 4,
        controlEffectiveness: 4,
        reversibility: 1,
        evidenceQuality: 2,
        pressureFlags: ["sunk_cost", "time_pressure"]
      }
    },
    {
      label: "✓ Bounded Pilot (Two-Way Door)",
      values: {
        decision: "ทดลองใช้ระบบตรวจเช็กอัตโนมัติเฉพาะสายการผลิตย่อย 1 สาย เป็นเวลา 30 วัน พร้อมรันคู่ขนานระบบเดิม",
        domainContext: "สายการผลิต B · ผ่านการรีวิวกับหัวหน้ากะแล้ว",
        likelihood: 2,
        impact: 3,
        controlEffectiveness: 4,
        reversibility: 5,
        evidenceQuality: 4,
        pressureFlags: []
      }
    }
  ],

  data: {
    appetiteThreshold: 17,
    controlDiscountStep: 0.16,
    zones: [
      { max: 5, label: "Low (ยอมรับได้ภายใต้การติดตามปกติ)", code: "LOW" },
      { max: 11, label: "Medium (จัดการได้ด้วยมาตรการมาตรฐาน)", code: "MEDIUM" },
      { max: 16, label: "High (ต้องมีแผนลดความเสี่ยงและเจ้าของชัดเจน)", code: "HIGH" },
      { max: 25, label: "Critical (เกิน Risk Appetite — บังคับ Escalate)", code: "CRITICAL" }
    ]
  },

  sensitivePatterns: [
    { name: "PROJECT_CODE", regex: /\b(?:PRJ|CAPEX|PO)-\d{4,8}\b/g, mask: "[REDACTED_REF]" },
    { name: "PLANT_ASSET", regex: /\b[A-Z]{2,4}-\d{4,6}\b/g, mask: "[REDACTED_ASSET]" }
  ],

  evaluate(values, data) {
    const L = Math.max(1, Math.min(5, Number(values.likelihood) || 3));
    const I = Math.max(1, Math.min(5, Number(values.impact) || 3));
    const ctrl = Math.max(1, Math.min(5, Number(values.controlEffectiveness) || 3));
    const rev = Math.max(1, Math.min(5, Number(values.reversibility) || 3));
    const evQ = Math.max(1, Math.min(5, Number(values.evidenceQuality) || 3));
    const flags = Array.isArray(values.pressureFlags) ? values.pressureFlags : [];

    const hasTime = flags.includes("time_pressure");
    const hasSunk = flags.includes("sunk_cost");
    const hasSpof = flags.includes("spof");
    const noFrontline = flags.includes("no_frontline");

    const inherent = L * I;
    const discount = (ctrl - 1) * (data.controlDiscountStep || 0.16);
    const residual = Math.max(1, Math.min(25, Math.round(inherent * (1 - discount))));
    const zoneObj = (data.zones || []).find((z) => residual <= z.max) || { label: "Critical", code: "CRITICAL" };

    // Approximate residual L/I coordinates for 5x5 matrix arrow visualization
    const resRatio = residual / inherent;
    const resL = Math.max(1, Math.min(5, Number((L * Math.sqrt(resRatio)).toFixed(2))));
    const resI = Math.max(1, Math.min(5, Number((I * Math.sqrt(resRatio)).toFixed(2))));

    const hints = [];
    let hardStopReason = null;

    // RULE 1: Appetite Breach [SOP / HARD GATE]
    if (residual >= (data.appetiteThreshold || 17) || (I === 5 && ctrl <= 2)) {
      hardStopReason = `Residual Risk = ${residual}/25 (${zoneObj.code}) หรือ Impact ระดับ 5 โดย Control ≤ 2 — เกินเกณฑ์ Risk Appetite บังคับยกระดับเข้า Risk Committee`;
      hints.push({
        id: "RULE_1",
        title: "Appetite Breach (Hard Stop)",
        detail: hardStopReason,
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // RULE 2: Control Theater [HEURISTIC]
    if (ctrl >= 4 && evQ <= 2) {
      hints.push({
        id: "RULE_2",
        title: "Control Theater Risk",
        detail: `ประเมิน Control สูง (${ctrl}/5) แต่ Evidence ต่ำ (${evQ}/5) — ระวังความมั่นใจในมาตรการควบคุมที่ยังไม่เคยทดสอบจริง`,
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    // RULE 3: Sunk-Cost / Time-Pressure Drift on One-Way Door [HEURISTIC]
    if ((hasTime || hasSunk) && rev === 1) {
      hints.push({
        id: "RULE_3",
        title: "One-Way Door under Bias Pressure",
        detail: "เป็นการตัดสินใจแบบถอยกลับไม่ได้ (One-Way Door) ภายใต้แรงกดดันเวลาหรือ Sunk Cost — เสี่ยงใช้ System 1 ด่วนสรุป",
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    // RULE 4: Operational Blind-Spot / SPOF [HEURISTIC]
    if (hasSpof || noFrontline) {
      const parts = [];
      if (hasSpof) parts.push("มีการพึ่งพาจุดเดียว (SPOF)");
      if (noFrontline) parts.push("ยังไม่ได้ตรวจทานกับเจ้าของหน้างานจริง");
      hints.push({
        id: "RULE_4",
        title: "Operational Blind-Spot / SPOF",
        detail: `${parts.join(" และ ")} — ควรดึงผู้ปฏิบัติหน้างานตรวจสอบแผนสำรองก่อนอนุมัติ`,
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    // RULE 5: Bounded Reversible Pilot Lever [HEURISTIC]
    if (!hardStopReason && residual <= 11 && rev >= 3) {
      hints.push({
        id: "RULE_5",
        title: "Bounded Pilot Lever",
        detail: `ความเสี่ยงคงเหลืออยู่ในโซน ${zoneObj.code} (${residual}/25) และถอยกลับได้ — เหมาะออกแบบเป็น Bounded Pilot พร้อมเกณฑ์หยุดล่วงหน้า`,
        severity: "ok",
        epistemic: "HEURISTIC"
      });
    }

    // 4 Equal-Weight Decision Readiness Axes (1.0–5.0)
    const axisEvidence = Math.max(1, Math.min(5, evQ - (noFrontline ? 1.0 : 0)));
    const axisControl = hardStopReason
      ? 1.0
      : Math.max(1, Math.min(5, 5.2 - (residual / 25) * 3.6 + (ctrl >= 4 && evQ >= 3 ? 0.3 : 0)));
    let axisBias = 4.5;
    if (hasTime) axisBias -= 0.9;
    if (hasSunk) axisBias -= 0.9;
    if (hasSpof) axisBias -= 0.6;
    if (ctrl >= 4 && evQ <= 2) axisBias -= 0.7;
    axisBias = Math.max(1, Math.min(5, axisBias));
    const axisReversibility = rev === 5 ? 4.6 : (rev === 3 ? 3.2 : 1.5);

    return {
      metrics: [
        { label: "Inherent Risk (L×I)", value: `${inherent} / 25`, epistemic: "DETERMINISTIC" },
        { label: "Residual Risk", value: `${residual} / 25`, epistemic: "DETERMINISTIC" },
        { label: "Risk Zone", value: zoneObj.code, epistemic: residual >= 17 ? "SOP" : "DETERMINISTIC" },
        { label: "Reversibility", value: rev === 5 ? "Two-Way" : (rev === 3 ? "Costly Exit" : "One-Way"), epistemic: "HEURISTIC" }
      ],
      interferenceHints: hints,
      readiness: {
        axes: [
          { key: "evidence", label: "1. ฐานหลักฐาน", sub: "Evidence Quality & Frontline Check", score: axisEvidence },
          { key: "control", label: "2. เกราะควบคุม", sub: "Residual Risk & Control Integrity", score: axisControl },
          { key: "bias", label: "3. แรงเสียดทานอคติ", sub: "Pressure, Sunk Cost & Control Theater", score: axisBias },
          { key: "reversibility", label: "4. ทางถอยและคันเลื่อน", sub: "Reversibility & Pilot Exit Lever", score: axisReversibility }
        ],
        hardStopReason
      },
      svgData: {
        L, I, resL, resI, inherent, residual,
        axes: [axisEvidence, axisControl, axisBias, axisReversibility]
      }
    };
  },

  readinessLevels: {
    1: {
      label: "Hard Stop / Escalate",
      directive: "เกินเกณฑ์ Risk Appetite หรือขาดเกราะป้องกันวิกฤต — ระงับการอนุมัติและส่งเข้า Risk Committee พร้อมแผนลด Impact ก่อน"
    },
    2: {
      label: "High Caution",
      directive: "มีช่องโหว่ด้านหลักฐานหรือแรงกดดันอคติสูง — ห้ามเร่งปิดดีล ให้พิสูจน์ Control หน้างานและแยก One-Way Door ออกเป็นส่วนย่อย"
    },
    3: {
      label: "Conditional Review",
      directive: "ดำเนินการได้เฉพาะเมื่อระบุเงื่อนไขหยุด (Kill Criteria) และเจ้าของความเสี่ยงรายข้อชัดเจน"
    },
    4: {
      label: "Ready with Guardrails",
      directive: "โครงสร้างความเสี่ยงและทางถอยอยู่ในเกณฑ์ดี — เริ่มแบบ Bounded Pilot และทบทวนผลตามรอบ"
    },
    5: {
      label: "High-Confidence / Low-Friction",
      directive: "หลักฐานผ่านการตรวจ มาตรการควบคุมพิสูจน์แล้ว และถอยกลับได้ — ดำเนินการได้โดยคงวินัยติดตามสัญญาณเตือนล่วงหน้า"
    }
  },

  svgSlots: [
    {
      id: "riskMatrixSvg",
      title: "5×5 Risk Heat Matrix (Inherent ○ → Residual ●)",
      render(d) {
        const size = 34, padL = 36, padT = 14;
        const cellFill = (l, imp) => {
          const s = l * imp;
          if (s >= 17) return "rgba(185, 28, 28, 0.34)";
          if (s >= 12) return "rgba(217, 119, 6, 0.30)";
          if (s >= 6) return "rgba(234, 179, 8, 0.22)";
          return "rgba(21, 128, 61, 0.20)";
        };
        let cells = "";
        for (let row = 0; row < 5; row++) {
          const imp = 5 - row;
          for (let col = 0; col < 5; col++) {
            const l = col + 1;
            const x = padL + col * size;
            const y = padT + row * size;
            cells += `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${cellFill(l, imp)}" stroke="var(--border)" stroke-width="0.8"/>`;
            cells += `<text x="${x + size / 2}" y="${y + size / 2 + 3}" text-anchor="middle" font-size="9" fill="var(--muted)">${l * imp}</text>`;
          }
          cells += `<text x="${padL - 8}" y="${padT + row * size + size / 2 + 3}" text-anchor="end" font-size="10" fill="var(--ink-2)">${imp}</text>`;
        }
        let xAxis = "";
        for (let col = 0; col < 5; col++) {
          xAxis += `<text x="${padL + col * size + size / 2}" y="${padT + 5 * size + 14}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${col + 1}</text>`;
        }
        const px = (l) => padL + (l - 0.5) * size;
        const py = (imp) => padT + (5 - imp + 0.5) * size;
        const x1 = px(d.L), y1 = py(d.I), x2 = px(d.resL), y2 = py(d.resI);
        return `
          <svg viewBox="0 0 226 218" role="img" aria-label="5 by 5 Risk Heat Matrix">
            ${cells}
            ${xAxis}
            <text x="12" y="${padT + 85}" text-anchor="middle" font-size="10" fill="var(--muted)" transform="rotate(-90 12 ${padT + 85})">Impact</text>
            <text x="${padL + 85}" y="212" text-anchor="middle" font-size="10" fill="var(--muted)">Likelihood</text>
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 2"/>
            <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
            <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="var(--sop)" stroke="#fff" stroke-width="1.6"/>
          </svg>`;
      }
    },
    {
      id: "readinessRadarSvg",
      title: "4-Axis Decision Readiness Radar",
      render(d) {
        const [a, b, c, e] = d.axes || [3, 3, 3, 3];
        const cx = 130, cy = 110, r = 70;
        const pt = (val, dx, dy) => `${(cx + (val / 5) * r * dx).toFixed(1)},${(cy + (val / 5) * r * dy).toFixed(1)}`;
        const poly = [pt(a, 0, -1), pt(b, 1, 0), pt(c, 0, 1), pt(e, -1, 0)].join(" ");
        return `
          <svg viewBox="0 0 260 220" role="img" aria-label="4-Axis Decision Readiness Radar">
            <polygon points="${pt(5,0,-1)} ${pt(5,1,0)} ${pt(5,0,1)} ${pt(5,-1,0)}" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
            <polygon points="${pt(3,0,-1)} ${pt(3,1,0)} ${pt(3,0,1)} ${pt(3,-1,0)}" fill="none" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="var(--border)"/>
            <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="var(--border)"/>
            <polygon points="${poly}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="${cx}" y="22" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Evidence (${a.toFixed(1)})</text>
            <text x="252" y="${cy + 4}" text-anchor="end" font-size="10.5" fill="var(--ink-2)">Control (${b.toFixed(1)})</text>
            <text x="${cx}" y="206" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Bias (${c.toFixed(1)})</text>
            <text x="8" y="${cy + 4}" text-anchor="start" font-size="10.5" fill="var(--ink-2)">Exit (${e.toFixed(1)})</text>
          </svg>`;
      }
    }
  ],

  lensRules: [
    "1. ยึดค่า Inherent/Residual Risk และป้าย [SOP / HARD GATE] จากโค้ดเป็นฐาน ห้ามคำนวณตัวเลขใหม่หรือปรับลดระดับเตือนเอง",
    "2. ตรวจความขัดแย้งระหว่างความมั่นใจใน Control กับคุณภาพ Evidence เพื่อจับสัญญาณ Control Theater",
    "3. หากเป็น One-Way Door ภายใต้แรงกดดันเวลา/Sunk Cost ให้ชะลอปฏิกิริยาอัตโนมัติและเสนอวิธีแบ่งเป็นก้าวที่ถอยกลับได้",
    "4. สรุปเฉพาะทางเลือกและเงื่อนไข Go/No-Go ที่ตรวจสอบได้จริง โดยคงสิทธิ์อนุมัติไว้ที่คณะกรรมการ/ผู้มีอำนาจเท่านั้น"
  ],

  personas: {
    committee: {
      label: "🧭 Committee Brief",
      tone: "ระดับผู้บริหารและคณะกรรมการความเสี่ยง กระชับ ตรงประเด็น แยกสิ่งที่คุมได้ออกจากสิ่งที่คุมไม่ได้ พร้อมเกณฑ์ Go/No-Go ชัดเจน",
      headings: [
        "1) ภาพรวมความเสี่ยงและกรอบการตัดสินใจ (Frame)",
        "2) จุดเกิน Appetite / เงื่อนไขบังคับ / จุดบอดสำคัญ (Warn)",
        "3) เงื่อนไข Go/No-Go และคำถามที่คณะกรรมการควรถามก่อนลงมติ (Yield)"
      ]
    },
    ops: {
      label: "🛠 Ops Mitigation",
      tone: "สายปฏิบัติการหน้างาน ชี้จุดเปราะบางจริง มาตรการลดความเสี่ยงที่ทำได้ใน 1–2 สัปดาห์ และแผนสำรองเมื่อเกิดเหตุ",
      headings: [
        "1) ภาพรวมผลกระทบหน้างานและคอขวดหลัก (Frame)",
        "2) ช่องโหว่มาตรการควบคุมและจุดพึ่งพาเดี่ยว (Warn)",
        "3) 2–3 มาตรการลดความเสี่ยง + แผน Fallback ที่ทดสอบได้ทันที (Yield)"
      ]
    },
    redteam: {
      label: "🔍 Red-Team Critic",
      tone: "ท้าทายสมมติฐานอย่างเป็นเหตุเป็นผล (Pre-mortem) ช่วยแยกข้อเท็จจริงออกจากเรื่องเล่าความมั่นใจเกินจริง โดยไม่โจมตีตัวบุคคล",
      headings: [
        "1) สมมติฐานหลักที่กำลังเดิมพันอยู่ (Frame)",
        "2) Pre-mortem: หากอีก 6 เดือนโครงการนี้พัง จะพังจากจุดไหนก่อน (Warn)",
        "3) 1–2 การทดสอบต้นทุนต่ำเพื่อพิสูจน์สมมติฐานก่อนลงเงินก้อน (Yield)"
      ]
    }
  },

  verifierContract: {
    requiredSections: ["Frame", "Warn", "Yield"],
    forbiddenClaims: ["อนุมัติโครงการได้ทันที", "ไม่มีความเสี่ยงหลงเหลือ", "รับประกันผลสำเร็จ"],
    requireEscalationMentionWhenHardStop: true
  }
};

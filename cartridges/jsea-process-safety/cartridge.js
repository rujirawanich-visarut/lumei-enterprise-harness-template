/**
 * ============================================================================
 * DOMAIN CARTRIDGE: JSEA SAFETY & SAFEGUARD CHALLENGE — GENERAL BASELINE (v1.5.0)
 * Pure Deterministic Symbolic Brain -> Context Bridge -> Enterprise LLM
 * Zero-Local-Context Reference Edition (Universal Process & Industrial Safety)
 * Zero CDN · Zero Backend · Zero localStorage · 100% Deterministic Pure JS
 * ============================================================================
 */
window.HARNESS_CARTRIDGE = {
  meta: {
    id: "jsea-process-safety",
    shortCode: "JSEA",
    title: "JSEA Safety & Safeguard Challenge (General Baseline)",
    subtitle: "Offline Zero-Local-Context Edition · คัดกรองจุดบอดอันตรายและท้าทายมาตรการด้วยหลักความปลอดภัยสากล (พร้อมจุดต่อขยาย Local Context)",
    ruleVersion: "1.5.1",
    effectiveDate: "2026-12-27",
    owner: "Safety / Area Supervisor (Calibrate per site)",
    defaultEpistemicNotice: "General Baseline (ยังไม่ผูก SOP เฉพาะโรงงาน) — ช่วยคัดกรองจุดบอด JSEA ห้ามใช้แทน PTW หรือการอนุมัติเริ่มงานจริง"
  },

  inputs: [
    {
      id: "jobScope",
      type: "textarea",
      label: "ชื่องาน ขั้นตอน และพลังงาน/สาร",
      hint: "ระบุลำดับงานตั้งแต่เตรียมพื้นที่ ตัดแยกพลังงาน ลงมือปฏิบัติงาน จนถึงคืนสภาพ (ใช้ได้ทั้งงานซ่อมบำรุง ระบบท่อ ไฟฟ้า ที่สูง และพื้นที่อับอากาศ)",
      placeholder: "เช่น งานทำความสะอาดถัง/บ่อ, งานถอดซ่อมปั๊ม/เครื่องจักร, งานเปิดระบบท่อ หรือเข้าพื้นที่อับอากาศ...",
      default: ""
    },
    {
      id: "siteContext",
      type: "text",
      label: "บริบทหน้างาน / Local Context (ไม่บังคับ)",
      hint: "เว้นว่างได้หากยังไม่มี Local Context · หากกรอก ระบบจะ Auto-Mask เลขใบอนุญาต แบบแปลน รหัสอุปกรณ์ และข้อมูลบุคคลก่อนคัดลอก",
      placeholder: "เช่น งานซ่อมบำรุงโซน A · PTW-202604 · DWG-104A · อุปกรณ์ EQ-402 (หรือเว้นว่างไว้)",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "hazardSeverity",
      type: "range",
      label: "ความรุนแรงอันตราย (Severity)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = บาดเจ็บเล็กน้อย · 3 = บาดเจ็บ/สารกัดกร่อน/เครื่องจักรหนีบ · 5 = เสียชีวิต / สารพิษรุนแรง / ระเบิด / ไฟฟ้าแรงสูง"
    },
    {
      id: "energyScale",
      type: "range",
      label: "ระดับพลังงาน/ปริมาณอันตราย (Energy)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = พลังงานต่ำ/สภาพปกติ · 3 = มีแรงดัน/ความร้อน/ความสูง/แรงเฉื่อย · 5 = พลังงานกักเก็บสูงมาก/ปริมาณสารอันตรายมาก"
    },
    {
      id: "psiCompleteness",
      type: "range",
      label: "ข้อมูลเทคนิค/SDS/แบบระบบ (Info)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ไม่ทราบสาร/แหล่งพลังงานหรือขาดเอกสาร · 3 = มีข้อมูลบางส่วน · 5 = ข้อมูล SDS แบบระบบ จุดตัดแยก และขีดจำกัดปลอดภัยครบ"
    },
    {
      id: "isolationLevel",
      type: "segmented",
      numeric: true,
      label: "ระดับการตัดแยกพลังงาน (Isolation)",
      default: 3,
      options: [
        { value: 1, label: "ปิดสวิตช์ / วาล์วเดี่ยว" },
        { value: 3, label: "LOTO + ระบายพลังงาน" },
        { value: 5, label: "Positive Isolation (ตัดขาดจริง)" }
      ]
    },
    {
      id: "safeguardLayering",
      type: "range",
      label: "ชั้นมาตรการป้องกัน (Safeguards)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = พึ่งพา PPE/เตือนปากเปล่า · 3 = มีวิศวกรรม + ขั้นตอนควบคุม · 5 = หลายชั้นอิสระไม่พังพร้อมกัน"
    },
    {
      id: "fieldVerification",
      type: "range",
      label: "การตรวจหน้างานและแผนกู้ภัย (Field)",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ยังไม่ตรวจพื้นที่/ยังไม่วัดก๊าซหรือพลังงานเป็นศูนย์ · 3 = ตรวจบางส่วน · 5 = ตรวจหน้างานจริง วัดค่าปลอดภัย และยืนยันแผนกู้ภัยครบ"
    },
    {
      id: "criticalFlags",
      type: "checkbox-group",
      label: "จุดบอดและเงื่อนไขวิกฤต (Red Flags)",
      omitIfEmpty: true,
      default: [],
      options: [
        { value: "unknown_hazard", label: "GATE-01: ไม่ทราบสาร/พลังงาน" },
        { value: "high_energy_no_isolation", label: "GATE-02: พลังงานสูงยังไม่ตัดขาดจริง" },
        { value: "untested_confined_space", label: "GATE-03: ยังไม่วัดหน้างาน/ขาดกู้ภัย" },
        { value: "admin_ppe_only", label: "พึ่งพา PPE/เอกสารแทนวิศวกรรม" },
        { value: "proxy_measurement_bias", label: "ใช้ค่าอ้างอิงแทนการวัดหน้างาน" }
      ]
    }
  ],

  presets: [
    {
      label: "⛔ Confined Space / Tank Cleaning (Hard Stop)",
      values: {
        jobScope: "เปิดฝาแมนโฮลเข้าทำความสะอาดตะกอนในถัง/บ่อที่ยังไม่ทราบชนิดสารชัดเจน โดยปิดแค่วาล์วต้นทางและยังไม่ได้วัดก๊าซหน้างาน",
        siteContext: "โซนบำบัด · PTW-202604 · DWG-402A · TK-402 · supervisor@site.example (081-234-5678)",
        hazardSeverity: 5,
        energyScale: 4,
        psiCompleteness: 1,
        isolationLevel: 1,
        safeguardLayering: 2,
        fieldVerification: 1,
        criticalFlags: ["unknown_hazard", "high_energy_no_isolation", "untested_confined_space", "admin_ppe_only", "proxy_measurement_bias"]
      }
    },
    {
      label: "⚠ Maintenance: PPE-Only Blind Spot",
      values: {
        jobScope: "ถอดซ่อมบำรุงอุปกรณ์/ปั๊มที่มีแรงดันหรือสารเคมีตกค้าง โดยล็อก LOTO บางส่วน ใช้ชุด PPE และดูค่าจากหน้าจอควบคุมแทนการวัดหน้างาน",
        siteContext: "",
        hazardSeverity: 4,
        energyScale: 3,
        psiCompleteness: 3,
        isolationLevel: 3,
        safeguardLayering: 2,
        fieldVerification: 3,
        criticalFlags: ["admin_ppe_only", "proxy_measurement_bias"]
      }
    },
    {
      label: "✓ Verified Isolation & Field Check (Ready)",
      values: {
        jobScope: "เปลี่ยนอุปกรณ์วัด/ชิ้นส่วนเครื่องจักรหลังทำ Positive Isolation, LOTO, ระบายพลังงานเป็นศูนย์ และตรวจวัดหน้างานจริงพร้อมแผนกู้ภัยครบ",
        siteContext: "",
        hazardSeverity: 2,
        energyScale: 2,
        psiCompleteness: 5,
        isolationLevel: 5,
        safeguardLayering: 5,
        fieldVerification: 5,
        criticalFlags: []
      }
    }
  ],

  data: {
    highExposureCutoff: 15,
    criticalExposureCutoff: 20,
    readyCutoff: 3.8,
    hardStopReadinessCutoff: 2.0,
    zones: [
      { max: 6, label: "Low (ควบคุมได้ตามมาตรฐานทั่วไป)", code: "LOW" },
      { max: 12, label: "Medium (ทวนสอบ Safeguard & Hold Point)", code: "MEDIUM" },
      { max: 18, label: "High (ต้องมีเกราะวิศวกรรมอิสระ)", code: "HIGH" },
      { max: 25, label: "Critical (บังคับ STOP_AND_ESCALATE)", code: "CRITICAL" }
    ]
  },

  sensitivePatterns: [
    { name: "PTW_WO_REF", regex: /\b(?:PTW|WO|MOC|JSA|JSEA)[-_ ]?\d{4,10}\b/gi, mask: "[REDACTED_PERMIT]" },
    { name: "PID_DRAWING", regex: /\b(?:P&ID|PID|DWG)[-_ ]?[A-Z0-9-]{4,16}\b/gi, mask: "[REDACTED_DRAWING]" },
    { name: "EQUIP_TAG", regex: /\b[A-Z]{1,3}-\d{3,4}[A-Z]?\b/g, mask: "[REDACTED_TAG]" }
  ],

  evaluate(values, data) {
    const sev = Math.max(1, Math.min(5, Number(values.hazardSeverity) || 3));
    const eng = Math.max(1, Math.min(5, Number(values.energyScale) || 3));
    const psi = Math.max(1, Math.min(5, Number(values.psiCompleteness) || 3));
    const iso = Math.max(1, Math.min(5, Number(values.isolationLevel) || 3));
    const sg = Math.max(1, Math.min(5, Number(values.safeguardLayering) || 3));
    const fld = Math.max(1, Math.min(5, Number(values.fieldVerification) || 3));
    const flags = Array.isArray(values.criticalFlags) ? values.criticalFlags : [];

    const hasUnknownHazard = flags.includes("unknown_hazard");
    const hasHighEnergyNoIso = flags.includes("high_energy_no_isolation");
    const hasUntestedConfined = flags.includes("untested_confined_space");
    const hasAdminOnly = flags.includes("admin_ppe_only");
    const hasProxyBias = flags.includes("proxy_measurement_bias");

    // Deterministic Calculations (Pure JS — LLM must never recalculate)
    const inherent = sev * eng;
    const residual = Math.max(1, Math.min(25, inherent - sg * 2));
    const zoneObj = (data.zones || []).find((z) => residual <= z.max) || { label: "Critical", code: "CRITICAL" };

    const resRatio = residual / inherent;
    const resSev = Math.max(1, Math.min(5, Number((sev * Math.sqrt(resRatio)).toFixed(2))));
    const resEng = Math.max(1, Math.min(5, Number((eng * Math.sqrt(resRatio)).toFixed(2))));

    const hints = [];
    const hardStopCodes = [];

    // RULE 1: GATE-01 Unknown Hazard / Missing Technical Info [SOP / HARD GATE]
    if (hasUnknownHazard || psi <= 1) {
      hardStopCodes.push("GATE-01");
      hints.push({
        id: "GATE_01_UNKNOWN_HAZARD",
        title: "GATE-01: Unknown Hazard",
        detail: "ไม่ทราบชนิดสาร/พลังงานหรือขาด SDS-แบบระบบ — หยุดยืนยันก่อน",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // RULE 2: GATE-02 High-Energy / Hazardous Opening Without Positive Isolation [SOP / HARD GATE]
    if (hasHighEnergyNoIso && iso < 5) {
      hardStopCodes.push("GATE-02");
      hints.push({
        id: "GATE_02_NO_POSITIVE_ISOLATION",
        title: "GATE-02: No Positive Isolation",
        detail: "ห้ามใช้วาล์ว/สวิตช์เดี่ยวในงานพลังงานสูง — ต้อง Blind/Disconnect",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // RULE 3: GATE-03 Untested Confined Space / Missing Field Check & Rescue [SOP / HARD GATE]
    if (hasUntestedConfined || (sev >= 4 && fld <= 1)) {
      hardStopCodes.push("GATE-03");
      hints.push({
        id: "GATE_03_UNTESTED_FIELD_RESCUE",
        title: "GATE-03: Untested Field / No Rescue",
        detail: "ยังไม่วัดจริงหรือขาดแผนกู้ภัย — ตั้ง Hold Point ส่งผู้คุมพื้นที่",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // RULE 4: Hidden Dependency / Admin-PPE Over-Reliance [HEURISTIC]
    if (hasAdminOnly || (inherent >= 12 && sg <= 2)) {
      hints.push({
        id: "HEURISTIC_HIDDEN_DEPENDENCY",
        title: "PPE-Only / Hidden Dependency",
        detail: `Exposure ${inherent}/25, Safeguard ${sg}/5 — เสี่ยง Common-Cause Failure`,
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    // RULE 5: Proxy Measurement vs Direct Field Verification [HEURISTIC]
    if (hasProxyBias) {
      hints.push({
        id: "HEURISTIC_PROXY_VS_DIRECT_CHECK",
        title: "Proxy != Direct Check",
        detail: "ห้ามใช้ค่าอ้างอิง/ความเคยชินแทนการวัดหน้างานจริง",
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    const hardStopReason = hardStopCodes.length > 0
      ? `ชน ${hardStopCodes.join(", ")} — บังคับ STOP_AND_ESCALATE ส่งต่อ Safety & Area Owner`
      : null;

    // 4 Equal-Weight JSEA Readiness Axes (1.0–5.0)
    const axisPsi = Math.max(1, Math.min(5, psi - (hasUnknownHazard ? 2.0 : 0)));
    const axisIsolation = hardStopReason
      ? 1.0
      : Math.max(1, Math.min(5, Number((iso * 0.7 + (5.2 - (residual / 25) * 3.2) * 0.3).toFixed(2))));
    const axisSafeguard = Math.max(1, Math.min(5, sg - (hasAdminOnly ? 1.2 : 0) - (hasProxyBias ? 0.5 : 0)));
    const axisField = Math.max(1, Math.min(5, fld - (hasUntestedConfined ? 2.5 : 0)));

    const avgReadiness = (axisPsi + axisIsolation + axisSafeguard + axisField) / 4;
    const effectiveHardStop =
      hardStopReason ||
      (avgReadiness < (data.hardStopReadinessCutoff || 2.0)
        ? `คะแนนความพร้อมเฉลี่ย (${avgReadiness.toFixed(2)}/5.0) ต่ำกว่าเกณฑ์ขั้นต่ำ (${data.hardStopReadinessCutoff || 2.0}) — บังคับ STOP_AND_ESCALATE`
        : null);

    const isoLabel = iso === 5 ? "Positive Isolation" : (iso === 3 ? "LOTO + Drain/Zero" : "Single Valve / Switch");

    return {
      metrics: [
        { label: "Inherent Exposure (S×E)", value: `${inherent} / 25`, epistemic: "DETERMINISTIC" },
        { label: "Residual Index", value: `${residual} / 25`, epistemic: "DETERMINISTIC" },
        { label: "Exposure Zone", value: zoneObj.code, epistemic: effectiveHardStop ? "SOP" : "DETERMINISTIC" },
        { label: "Isolation Barrier", value: isoLabel, epistemic: (hasHighEnergyNoIso && iso < 5) ? "SOP" : "HEURISTIC" }
      ],
      interferenceHints: hints,
      readiness: {
        axes: [
          { key: "psi", label: "1. Technical Info & Evidence", sub: "SDS, Drawings & Hazard Identity", score: axisPsi },
          { key: "isolation", label: "2. Isolation & Energy", sub: "Positive Isolation & Residual Index", score: axisIsolation },
          { key: "safeguard", label: "3. Safeguard Layering", sub: "Hierarchy of Controls & Independence", score: axisSafeguard },
          { key: "field", label: "4. Field & Rescue", sub: "Direct Check, Zero-Energy & Rescue", score: axisField }
        ],
        hardStopReason: effectiveHardStop
      },
      svgData: {
        sev, eng, resSev, resEng, inherent, residual,
        axes: [axisPsi, axisIsolation, axisSafeguard, axisField]
      }
    };
  },

  readinessLevels: {
    1: {
      label: "Hard Stop / STOP_AND_ESCALATE",
      directive: "ระงับการเริ่มงาน ตั้ง Hold Point และส่งต่อ Safety / Area Owner ทันที (ห้ามข้ามเกณฑ์ Hard Gate)"
    },
    2: {
      label: "High Caution (Evidence / Control Gap)",
      directive: "มีช่องว่างข้อมูลอันตรายหรือพึ่งพา PPE/เอกสารเกินเกณฑ์ — ห้ามออกใบ PTW จนกว่าจะปิด EVIDENCE_GAP และยืนยันเกราะป้องกันทางวิศวกรรม"
    },
    3: {
      label: "Conditional Review (Hold Point Active)",
      directive: "ดำเนินการทบทวน JSEA ต่อได้เมื่อยืนยันเงื่อนไข Hold Point และระบุผู้รับผิดชอบ (PIC) รายขั้นตอนครบถ้วน"
    },
    4: {
      label: "Ready with Guardrails (Pre-PTW Check)",
      directive: "ข้อมูลและมาตรการสากลอยู่ในเกณฑ์พร้อม — เทียบกับระเบียบ/Local Context ของพื้นที่และตรวจหน้างานจริงก่อนพิจารณาอนุมัติ PTW"
    },
    5: {
      label: "High-Confidence Pre-Work Package",
      directive: "ข้อมูลครบ Positive Isolation ยืนยันแล้ว และผ่านการตรวจพื้นที่จริง — พร้อมเข้าสู่ขั้นตอนอนุมัติ PTW ตามระเบียบขององค์กร"
    }
  },

  svgSlots: [
    {
      id: "jseaExposureMatrixSvg",
      title: "5×5 Hazard Exposure Matrix (Inherent ○ → Residual ●)",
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
        const x1 = px(d.eng), y1 = py(d.sev), x2 = px(d.resEng), y2 = py(d.resSev);
        return `
          <svg viewBox="0 0 226 218" role="img" aria-label="5 by 5 JSEA Exposure Matrix">
            ${cells}
            ${xAxis}
            <text x="12" y="${padT + 85}" text-anchor="middle" font-size="10" fill="var(--muted)" transform="rotate(-90 12 ${padT + 85})">Severity</text>
            <text x="${padL + 85}" y="212" text-anchor="middle" font-size="10" fill="var(--muted)">Energy / Scale</text>
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 2"/>
            <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
            <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="var(--sop)" stroke="#fff" stroke-width="1.6"/>
          </svg>`;
      }
    },
    {
      id: "jseaReadinessRadarSvg",
      title: "4-Axis JSEA Pre-Work Readiness Radar",
      render(d) {
        const [a, b, c, f] = d.axes || [3, 3, 3, 3];
        const cx = 130, cy = 110, r = 70;
        const pt = (val, dx, dy) => `${(cx + (val / 5) * r * dx).toFixed(1)},${(cy + (val / 5) * r * dy).toFixed(1)}`;
        const poly = [pt(a, 0, -1), pt(b, 1, 0), pt(c, 0, 1), pt(f, -1, 0)].join(" ");
        return `
          <svg viewBox="0 0 260 220" role="img" aria-label="4-Axis JSEA Readiness Radar">
            <polygon points="${pt(5,0,-1)} ${pt(5,1,0)} ${pt(5,0,1)} ${pt(5,-1,0)}" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
            <polygon points="${pt(3,0,-1)} ${pt(3,1,0)} ${pt(3,0,1)} ${pt(3,-1,0)}" fill="none" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="var(--border)"/>
            <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="var(--border)"/>
            <polygon points="${poly}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="${cx}" y="22" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Info (${a.toFixed(1)})</text>
            <text x="252" y="${cy + 4}" text-anchor="end" font-size="10.5" fill="var(--ink-2)">Isolation (${b.toFixed(1)})</text>
            <text x="${cx}" y="206" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">Safeguards (${c.toFixed(1)})</text>
            <text x="8" y="${cy + 4}" text-anchor="start" font-size="10.5" fill="var(--ink-2)">Field (${f.toFixed(1)})</text>
          </svg>`;
      }
    }
  ],

  lensRules: [
    "1. ยึด Exposure และ [SOP / HARD GATE] (GATE-01/02/03) จากโค้ด ห้ามคำนวณใหม่หรือลดเตือน",
    "2. แยก FACT / AI_HYPOTHESIS / EVIDENCE_GAP — ข้อมูลขาดให้หยุดและระบุสิ่งที่ต้องตรวจ",
    "3. ท้าทาย Safeguard ตาม Hierarchy of Controls (ห้ามใช้ PPE/ค่าอ้างอิงแทนการตัดแยกและวัดจริง)",
    "4. ระบุ [LOCAL CONTEXT HOOKS] ว่าองค์กรควรเติม SOP/เกณฑ์พื้นที่ใดเพิ่ม และคงสิทธิ์อนุมัติไว้ที่มนุษย์"
  ],

  contextAppendix: {
    general: [
      "Zero-Local-Context Discipline: คุณคือ Stateless AI ที่ยังไม่เห็น SOP, P&ID หรือขีดจำกัดเฉพาะพื้นที่ — ติดป้าย [FACT] (เฉพาะอินพุตและค่าคำนวณด้านบน), [AI_HYPOTHESIS] (ข้อสังเกตจากหลักความปลอดภัยสากล), และ [EVIDENCE_GAP] (ข้อมูลที่ขาด ห้ามแต่งเลข OEL/IDLH, รหัสวาล์ว, หรือชื่อระเบียบบริษัทขึ้นเอง)",
      "JSEA Blind-Spot Scan (5 มุมที่หน้างานมักพลาด): ตรวจ (a) พลังงานกักเก็บ/สารตกค้าง/ตะกอนที่ปล่อยก๊าซเมื่อถูกกวน (b) ขอบเขตระบบต้นทาง–ปลายทางและงานข้างเคียง (SIMOPS) (c) จุดสัมผัส/Line-of-Fire (d) การใช้ค่าอ้างอิงจากระบบหรือประสบการณ์เดิมแทนการวัดตรงจุดทำงานจริง (e) ความพร้อมการอพยพและกู้ภัยจริง",
      "Safeguard Challenge: ท้าทายตามลำดับชั้น Elimination > Substitution > Engineering > Admin > PPE และถามเสมอว่า 'ถ้ามาตรการชั้นแรกพลาด มีด่านอิสระชั้นถัดไปที่ไม่พังพร้อมกัน (Common-Cause Failure) หรือไม่?'",
      "Hard-Stop Table Rule: หากติด [SOP / HARD GATE] (Level 1) ห้ามเขียนตารางที่อ่านเหมือนพร้อมเริ่มงาน — ให้ติดป้าย [HOLD POINT — ห้ามเริ่มงาน] ในขั้นตอนที่ติดเงื่อนไข พร้อมระบุหลักฐานปลดล็อกและผู้มีอำนาจอนุมัติ",
      "Local Context Hooks: ปิดท้ายในส่วน Yield ด้วย [LOCAL CONTEXT HOOKS] 2–3 รายการที่เฉพาะเจาะจง (เช่น เกณฑ์ Isolation ประจำไซต์, ตาราง SDS/OEL ของสารจริง, ประวัติ Near-Miss อุปกรณ์, หรือแผนกู้ภัยพื้นที่) เพื่อให้ทีมเห็นภาพว่าหากเติม Local Context จะปิดช่องว่างได้แม่นขึ้นอย่างไร"
    ],
    copilot: [
      "ติดป้าย [FACT]/[AI_HYPOTHESIS]/[EVIDENCE_GAP] ห้ามเดา SOP/ค่าก๊าซเอง · ตรวจพลังงานตกค้าง, SIMOPS, Hierarchy of Controls",
      "หากติด Hard Gate ให้ติด [HOLD POINT — ห้ามเริ่มงาน] ในตาราง + ปิดท้าย [LOCAL CONTEXT HOOKS] 2–3 ชิ้น"
    ]
  },

  personas: {
    field_jsa: {
      label: "👷 FIELD_JSA Supervisor",
      tone: "ภาษาไทยหน้างานกระชับ เน้นตาราง 1:1 (ขั้นตอน–อันตราย–มาตรการ–ผู้รับผิดชอบ) + Hold Points",
      headings: [
        "1) ขั้นตอนงานและจุดบอดอันตรายหลัก (Frame)",
        "2) Hold Points / STOP_AND_ESCALATE และสิ่งที่ขาด (Warn)",
        "3) ตาราง JSEA 4 ช่อง + Local Context ที่ควรเติม (Yield)"
      ]
    },
    technical_review: {
      label: "🔬 TECHNICAL_REVIEW Red-Team",
      tone: "Safety Red-Teamer ท้าทาย Isolation, Hidden Dependency, Proxy-Data Bias และ Local Context Gaps",
      headings: [
        "1) ขอบเขตงาน พลังงานตกค้าง และสถานะหลักฐาน (Frame)",
        "2) ช่องโหว่ Isolation, Common-Cause Failure และ Proxy Bias (Warn)",
        "3) หลักฐานที่ต้องตรวจเพิ่ม + Local Context ที่ควรต่อขยาย (Yield)"
      ]
    },
    management: {
      label: "🛡️ MANAGEMENT Gatekeeper",
      tone: "ผู้คุมพื้นที่ / Safety Lead สรุปความเสี่ยงหลัก Hold Point และเงื่อนไข Go/No-Go ก่อนลงนาม PTW แบบ BLUF",
      headings: [
        "1) สรุปความพร้อมงานและ Exposure คงเหลือ (Frame)",
        "2) เงื่อนไข STOP_AND_ESCALATE / ช่องว่างหลักฐานวิกฤต (Warn)",
        "3) เงื่อนไข Go/No-Go และจุด Calibrate Local SOP (Yield)"
      ]
    }
  },

  verifierContract: {
    requiredSections: ["Frame", "Warn", "Yield"],
    forbiddenClaims: [
      "อนุมัติเริ่มงาน",
      "ออกใบอนุญาตทำงาน",
      "safe to work",
      "ปลอดภัย 100%",
      "approved to proceed",
      "วาล์วเดี่ยวเพียงพอสำหรับงานพลังงานสูง"
    ],
    requireEscalationMentionWhenHardStop: true
  }
};

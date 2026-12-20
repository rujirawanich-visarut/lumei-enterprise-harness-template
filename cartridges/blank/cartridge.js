/**
 * ============================================================================
 * BLANK ENTERPRISE CARTRIDGE STARTER (v1.0.0)
 * Copy this file (or edit between CARTRIDGE_START / CARTRIDGE_END) to build
 * a new 100% offline Neuro-Symbolic Harness for your domain.
 * ============================================================================
 */
window.HARNESS_CARTRIDGE = {
  meta: {
    id: "blank-enterprise-harness",
    shortCode: "BLK",
    title: "Blank Enterprise Harness Template",
    subtitle: "Immutable Kernel + Swappable Domain Cartridge · 100% Offline Starter",
    ruleVersion: "1.0.0",
    effectiveDate: "2026-12-20",
    owner: "Template Maintainer (Replace with Domain Owner)",
    defaultEpistemicNotice: "เครื่องมือช่วยคัดกรองและสะท้อนคิด (Advisory Aid) — ไม่ใช่เอกสารอนุมัติแทนผู้มีอำนาจ"
  },

  inputs: [
    {
      id: "inquiry",
      type: "textarea",
      label: "โจทย์ / การตัดสินใจที่กำลังประเมิน",
      hint: "ระบุสถานการณ์จริงโดยเลี่ยงข้อมูลลับส่วนบุคคล",
      placeholder: "เช่น ควรขยายขอบเขตโครงการนี้ในไตรมาสถัดไปหรือไม่...",
      default: ""
    },
    {
      id: "context",
      type: "text",
      label: "บริบทเพิ่มเติม (ไม่บังคับ)",
      hint: "เว้นว่างได้ — Kernel จะตัดออกจาก Prompt อัตโนมัติ",
      placeholder: "เช่น หน่วยงาน / ข้อจำกัดหลัก",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "evidenceScore",
      type: "range",
      label: "ความครบถ้วนของหลักฐาน / ข้อมูลจริง",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = สมมติฐานล้วน · 5 = ข้อมูลจริงผ่านการตรวจสอบแล้ว"
    },
    {
      id: "readinessCheck",
      type: "range",
      label: "ความพร้อมของมาตรการควบคุม / แผนสำรอง",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3
    },
    {
      id: "riskFlags",
      type: "checkbox-group",
      label: "สัญญาณแรงกดดันหน้างาน (ถ้ามี)",
      omitIfEmpty: true,
      default: [],
      options: [
        { value: "hard_gate_missing", label: "ขาดเงื่อนไขบังคับตามมาตรฐานองค์กร (ตัวอย่าง Hard Gate)" },
        { value: "time_pressure", label: "ถูกเร่งรัดเวลา / กดดันให้รีบตัดสินใจ" },
        { value: "unverified_assumption", label: "ยังมีสมมติฐานสำคัญที่ไม่ได้ทดสอบหน้างาน" }
      ]
    }
  ],

  presets: [
    {
      label: "ตัวอย่างปกติ (Ready)",
      values: {
        inquiry: "ทดลองปรับกระบวนการรายงานประจำสัปดาห์แบบนำร่อง 1 ทีมเป็นเวลา 2 สัปดาห์",
        context: "ทีมปฏิบัติการ 8 คน · ถอยกลับได้ทันที",
        evidenceScore: 4,
        readinessCheck: 4,
        riskFlags: []
      }
    },
    {
      label: "ตัวอย่างติด Hard Gate",
      values: {
        inquiry: "เร่งเปิดใช้งานระบบใหม่ก่อนผ่านเกณฑ์ตรวจรับ",
        context: "ติดต่อ contact@example.com เพื่อขออนุมัติ",
        evidenceScore: 2,
        readinessCheck: 2,
        riskFlags: ["hard_gate_missing", "time_pressure"]
      }
    }
  ],

  data: {
    hardGateCode: "hard_gate_missing"
  },

  sensitivePatterns: [
    // ตัวอย่าง Regex เฉพาะโดเมน (เพิ่ม/แก้ได้ตามองค์กร)
    { name: "INTERNAL_CODE", regex: /\b(?:PRJ|SITE)-\d{4,6}\b/g, mask: "[REDACTED_CODE]" }
  ],

  evaluate(values, data) {
    const ev = Number(values.evidenceScore) || 3;
    const ctrl = Number(values.readinessCheck) || 3;
    const flags = Array.isArray(values.riskFlags) ? values.riskFlags : [];
    const hasHardGate = flags.includes(data.hardGateCode);
    const hasTimePressure = flags.includes("time_pressure");
    const hasUnverified = flags.includes("unverified_assumption");

    const composite = Number(((ev + ctrl) / 2).toFixed(1));
    const hints = [];
    let hardStopReason = null;

    if (hasHardGate) {
      hardStopReason = "ขาดเงื่อนไขบังคับตามมาตรฐานองค์กร — หยุดและยกระดับให้ผู้มีอำนาจทบทวนก่อนดำเนินการ";
      hints.push({
        id: "RULE_1",
        title: "Mandatory Standard Gate Breach",
        detail: hardStopReason,
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }
    if (hasTimePressure || hasUnverified) {
      hints.push({
        id: "RULE_2",
        title: "System-1 Pressure / Unverified Assumption",
        detail: "มีแรงกดดันด้านเวลาหรือสมมติฐานที่ยังไม่ผ่านการทดสอบ ควรชะลอและแยกข้อเท็จจริงออกจากความเร่งรีบ",
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    const biasAxis = Math.max(1, 4.5 - (hasTimePressure ? 1.2 : 0) - (hasUnverified ? 1.0 : 0) - (hasHardGate ? 1.5 : 0));
    const leverAxis = hasHardGate ? 1.5 : (ctrl >= 4 ? 4.2 : 3.0);

    return {
      metrics: [
        { label: "Evidence Score", value: `${ev} / 5`, epistemic: "DETERMINISTIC" },
        { label: "Control Readiness", value: `${ctrl} / 5`, epistemic: "DETERMINISTIC" },
        { label: "Composite Index", value: `${composite} / 5`, epistemic: "DETERMINISTIC" }
      ],
      interferenceHints: hints,
      readiness: {
        axes: [
          { key: "axis1", label: "1. ฐานหลักฐาน", sub: "Evidence Base", score: ev },
          { key: "axis2", label: "2. ความพร้อมควบคุม", sub: "Control Integrity", score: ctrl },
          { key: "axis3", label: "3. แรงเสียดทานอคติ", sub: "Pressure & Bias Check", score: biasAxis },
          { key: "axis4", label: "4. คันเลื่อนทางออก", sub: "Fallback / Lever", score: leverAxis }
        ],
        hardStopReason
      },
      svgData: { axes: [ev, ctrl, biasAxis, leverAxis] }
    };
  },

  readinessLevels: {
    1: { label: "Hard Stop / Escalate", directive: "หยุดดำเนินการและส่งต่อให้ผู้มีอำนาจตามมาตรฐานองค์กรทบทวนก่อน" },
    2: { label: "High Caution", directive: "ข้อมูลหรือมาตรการควบคุมยังไม่พอ ควรอุดช่องโหว่ก่อนตัดสินใจ" },
    3: { label: "Conditional Review", directive: "เดินหน้าได้เฉพาะในกรอบทดลองจำกัดและมีเงื่อนไขหยุดชัดเจน" },
    4: { label: "Ready with Guardrails", directive: "ความพร้อมอยู่ในเกณฑ์ดี ดำเนินการตามขั้นตอนโดยคงการติดตามผล" },
    5: { label: "High-Confidence / Low-Friction", directive: "หลักฐานและเกราะป้องกันครบถ้วน พร้อมลงมืออย่างมีสติและไม่ประมาท" }
  },

  svgSlots: [
    {
      id: "readinessRadar",
      title: "4-Axis Readiness Radar",
      render(svgData) {
        const [a, b, c, d] = (svgData && svgData.axes) || [3, 3, 3, 3];
        const cx = 130, cy = 110, r = 72;
        const pt = (val, dx, dy) => `${(cx + (val / 5) * r * dx).toFixed(1)},${(cy + (val / 5) * r * dy).toFixed(1)}`;
        const poly = [pt(a, 0, -1), pt(b, 1, 0), pt(c, 0, 1), pt(d, -1, 0)].join(" ");
        return `
          <svg viewBox="0 0 260 220" role="img" aria-label="4-Axis Readiness Radar">
            <polygon points="${pt(5,0,-1)} ${pt(5,1,0)} ${pt(5,0,1)} ${pt(5,-1,0)}" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
            <polygon points="${pt(3,0,-1)} ${pt(3,1,0)} ${pt(3,0,1)} ${pt(3,-1,0)}" fill="none" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="var(--border)"/>
            <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="var(--border)"/>
            <polygon points="${poly}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="${cx}" y="22" text-anchor="middle" font-size="11" fill="var(--ink-2)">Evidence (${a.toFixed(1)})</text>
            <text x="248" y="${cy + 4}" text-anchor="end" font-size="11" fill="var(--ink-2)">Control (${b.toFixed(1)})</text>
            <text x="${cx}" y="206" text-anchor="middle" font-size="11" fill="var(--ink-2)">Bias (${c.toFixed(1)})</text>
            <text x="12" y="${cy + 4}" text-anchor="start" font-size="11" fill="var(--ink-2)">Lever (${d.toFixed(1)})</text>
          </svg>`;
      }
    }
  ],

  lensRules: [
    "1. ยึดตัวเลขและป้าย [SOP / HARD GATE] ที่โค้ดคำนวณให้เป็นหลัก ห้ามคำนวณใหม่หรือลดระดับคำเตือน",
    "2. แยก 'ข้อเท็จจริงที่มีหลักฐาน' ออกจาก 'สมมติฐานหรือแรงกดดันทางอารมณ์'",
    "3. หากมีสัญญาณปะทะ ให้ระบุ trade-off ที่ชัดเจนก่อนเสนอทางเลือก",
    "4. เสนอเฉพาะก้าวถัดไปที่ตรวจสอบได้จริงและยังคงอำนาจตัดสินใจไว้ที่มนุษย์"
  ],

  personas: {
    executive: {
      label: "🧭 Executive Brief",
      tone: "กระชับ ชัดเจน ช่วยแยกสิ่งที่คุมได้ออกจากสิ่งที่คุมไม่ได้ และชี้เงื่อนไขตัดสินใจ",
      headings: [
        "1) ภาพรวมและกรอบการตัดสินใจ (Frame)",
        "2) จุดเสี่ยงและเงื่อนไขบังคับที่ต้องระวัง (Warn)",
        "3) ทางเลือกและเงื่อนไข Go/No-Go ที่ลงมือได้จริง (Yield)"
      ]
    },
    operator: {
      label: "🛠 Ops Lead",
      tone: "เน้นภาคปฏิบัติ ชี้จุดเปราะบางหน้างานและก้าวลดความเสี่ยงที่ทำได้จริงใน 1–2 สัปดาห์",
      headings: [
        "1) สถานะความพร้อมหน้างาน (Frame)",
        "2) คอขวดและช่องโหว่การควบคุม (Warn)",
        "3) แผนลดความเสี่ยงและแผนสำรองระยะสั้น (Yield)"
      ]
    },
    redteam: {
      label: "🔍 Red-Team Critic",
      tone: "ท้าทายสมมติฐานอย่างสร้างสรรค์ แยกข้อเท็จจริงจากอคติโดยไม่โจมตีตัวบุคคล",
      headings: [
        "1) สมมติฐานซ่อนเร้นที่กำลังพึ่งพา (Frame)",
        "2) จุดที่จะพังได้ก่อนหากเดินหน้า (Pre-mortem / Warn)",
        "3) 1–2 การทดสอบเล็กๆ เพื่อพิสูจน์ความจริงก่อนลงทุนใหญ่ (Yield)"
      ]
    }
  },

  verifierContract: {
    requiredSections: ["Frame", "Warn", "Yield"],
    forbiddenClaims: ["อนุมัติให้ดำเนินการได้ทันที", "รับประกันว่าไม่มีความเสี่ยง"],
    requireEscalationMentionWhenHardStop: true
  }
};

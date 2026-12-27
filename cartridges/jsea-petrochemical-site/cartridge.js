/**
 * ============================================================================
 * DOMAIN CARTRIDGE: JSEA PETROCHEMICAL SITE-SPECIFIC EDITION (v2.0.0)
 * Pure Deterministic Symbolic Brain -> Context Bridge -> Enterprise LLM
 * Calibrated from OKF 17 SKUs (SYS_CAL_001) · Stage 3 Human-Approved Baseline
 * Zero CDN · Zero Backend · Zero localStorage · 100% Deterministic Pure JS
 * ============================================================================
 */
window.HARNESS_CARTRIDGE = {
  meta: {
    id: "jsea-petrochemical-site",
    shortCode: "PSM",
    title: "JSEA Petrochemical Site Edition (OKF 17-SKU)",
    subtitle: "Offline Site-Calibrated Process Safety Cartridge · Equipment SCE 1.5x + Pyrophoric FeS + API 579 FFS + ISI + MOC/Fatigue Gates",
    ruleVersion: "2.0.2",
    effectiveDate: "2026-12-27",
    owner: "Site Process Safety (PSM) Lead & ISBL Area Authority",
    defaultEpistemicNotice: "OKF 17-SKU Petrochemical Reference Edition (OSHA PSM / COMAH / DIW Baseline) — ห้ามใช้แทน PTW, PSSR, MOC หรือการอนุมัติเริ่มงานจริง"
  },

  inputs: [
    {
      id: "jobScope",
      type: "textarea",
      label: "ขอบเขตงาน ISBL/OSBL",
      hint: "ระบุขั้นตอนเตรียมพื้นที่ ตัดแยก เปิดระบบ/เข้าถัง จนถึงคืนสภาพ (PSSR)",
      placeholder: "เช่น เปิดฝาแมนโฮลล้างตะกอนถัง Sour Crude, Line Breaking ท่อของเหลวแรงดันสูง, หรือ Return-to-Service หลังซ่อม...",
      default: ""
    },
    {
      id: "siteContext",
      type: "text",
      label: "บริบทไซต์ (ไม่บังคับ)",
      hint: "เว้นว่างได้ · Auto-Mask เลข PTW, P&ID, Tag, PSSR/CMMS, Unit/ISBL และข้อมูลบุคคลก่อนคัดลอก",
      placeholder: "เช่น ISBL-04 · PTW-202604 · PID-402A · TK-402 · PSSR-2026-09",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "workCategory",
      type: "select",
      label: "ประเภทงาน",
      default: "general_isbl",
      options: [
        { value: "general_isbl", label: "งานซ่อมบำรุงทั่วไป ISBL/OSBL" },
        { value: "sour_tank_cleaning", label: "Sour Tank Cleaning (FeS Risk)" },
        { value: "line_breaking", label: "Line Breaking / Trapped Liquid" },
        { value: "return_to_service", label: "Return-to-Service (API 579 FFS)" },
        { value: "hot_work_simops", label: "Hot Work / SIMOPS ใกล้พื้นที่ไวไฟ" }
      ]
    },
    {
      id: "equipmentClass",
      type: "segmented",
      numeric: true,
      label: "SCE Class",
      default: 1.0,
      options: [
        { value: 1.5, label: "Cat A: Rotating (1.5x)" },
        { value: 1.2, label: "Cat B: Control/PRV (1.2x)" },
        { value: 1.0, label: "Cat C: Static (1.0x)" }
      ]
    },
    {
      id: "hazardSeverity",
      type: "range",
      label: "Severity",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ระคายเคืองเล็กน้อย · 3 = กัดกร่อน/บาดเจ็บ · 5 = พิษ IDLH (H₂S/Cl₂/Phosgene) / ระเบิด / เสียชีวิต"
    },
    {
      id: "energyScale",
      type: "range",
      label: "Energy",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = บรรยากาศ/ปริมาณน้อย · 3 = แรงดัน-อุณหภูมิปานกลาง · 5 = แรงดันสูง/Inventory มาก/ใกล้ SOL-MAWP"
    },
    {
      id: "isiScore",
      type: "number",
      label: "Heikkilä ISI (≥24 หยุด)",
      hint: "เว้นว่างได้หากไม่ประเมิน ISI · กรอก 0–40 (หาก ≥ 24 ทริกเกอร์ GATE-05)",
      placeholder: "เช่น 18 หรือ 26 (เว้นว่างได้)",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "rsfValue",
      type: "number",
      label: "API 579 RSF (<0.90 หยุด)",
      hint: "เว้นว่างได้หากไม่ใช่งาน Return-to-Service · กรอก 0.00–1.00 (หาก < 0.90 คำนวณ Rerating อัตโนมัติ)",
      placeholder: "เช่น 0.95 หรือ 0.78 (เว้นว่างได้)",
      omitIfEmpty: true,
      default: ""
    },
    {
      id: "psiCompleteness",
      type: "range",
      label: "PSI / SOL",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ไม่ทราบสาร/ขาด SDS-P&ID-SOL · 3 = มีข้อมูลบางส่วน · 5 = SDS, P&ID, SOL และสเปกวัสดุยืนยันครบ"
    },
    {
      id: "isolationLevel",
      type: "segmented",
      numeric: true,
      label: "Isolation",
      default: 3,
      options: [
        { value: 1, label: "วาล์วเดี่ยว / DBB" },
        { value: 3, label: "LOTO + Drain/Vent" },
        { value: 5, label: "Positive Blind" }
      ]
    },
    {
      id: "safeguardLayering",
      type: "range",
      label: "Safeguards",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = พึ่งพา PPE/Admin เท่านั้น · 3 = มี Engineering + Admin · 5 = หลายชั้นอิสระ (IPL) + MOC/PSSR ครบ"
    },
    {
      id: "fieldVerification",
      type: "range",
      label: "Field & Rescue",
      min: 1,
      max: 5,
      step: 1,
      unit: "/ 5",
      default: 3,
      hint: "1 = ยังไม่วัดก๊าซ/ไม่ตรวจ Zero-Energy · 3 = ตรวจบางส่วน · 5 = วัดก๊าซ Master Tag LOTO แผนกู้ภัย และกะงานยืนยันครบ"
    },
    {
      id: "criticalFlags",
      type: "checkbox-group",
      label: "Red Flags",
      omitIfEmpty: true,
      default: [],
      options: [
        { value: "unknown_chem_incompat", label: "GATE-01: ไม่ทราบสาร / ขาด PSI / สารเข้ากันไม่ได้ (NOAA)" },
        { value: "line_break_trapped", label: "GATE-02: เปิดระบบพลังงานสูง / Trapped Liquid ยังไม่ Blind" },
        { value: "confined_heavy_gas", label: "GATE-03: อับอากาศ / บ่อ-หลุม Heavy Gas ยังไม่วัดจริง-ขาดกู้ภัย" },
        { value: "pyrophoric_fes_dry", label: "GATE-04: ถัง Sour/H₂S ขาด Wet Containment + KMnO₄ Wash" },
        { value: "material_chloride_brittle", label: "GATE-05: เสี่ยง Brittle (CET<MAT) / Chloride >50ppm (SS)" },
        { value: "unapproved_moc_rik", label: "GATE-06: ข้าม MOC / Bypass Interlock / False RIK / ขาด PSSR" },
        { value: "fatigue_dermal_veto", label: "GATE-07: ผู้รับเหมา >12h/>6d หรือ Dermal 'Sk' ขาดฝักบัว ≤10s" },
        { value: "admin_ppe_only", label: "พึ่งพา PPE/Admin เป็นด่านหลัก (VETO ในงาน ISBL สูง)" },
        { value: "proxy_measurement_bias", label: "ใช้ค่าห้องควบคุม/ความเคยชินแทนการวัดตรงจุดทำงาน" }
      ]
    }
  ],

  presets: [
    {
      label: "⛔ Sour Tank FeS + Fatigue (Hard Stop)",
      values: {
        jobScope: "เปิดแมนโฮลล้างตะกอนถัง Sour Crude เพื่อซ่อมปั๊ม/ซีล โดยใช้เป่าลมแห้งและปิดแค่วาล์ว DBB ทีมรับเหมาทำล่วงเวลาเกิน 12 ชม.",
        siteContext: "ISBL-04 · PTW-202604 · PID-402A · TK-402 · PSSR-2026-09 · lead@petro.example (081-234-5678)",
        workCategory: "sour_tank_cleaning",
        equipmentClass: 1.5,
        hazardSeverity: 5,
        energyScale: 4,
        isiScore: "",
        rsfValue: "",
        psiCompleteness: 1,
        isolationLevel: 1,
        safeguardLayering: 2,
        fieldVerification: 1,
        criticalFlags: ["unknown_chem_incompat", "confined_heavy_gas", "pyrophoric_fes_dry", "fatigue_dermal_veto"]
      }
    },
    {
      label: "⛔ Return-to-Service: RSF 0.78 + ISI 26 + MOC",
      values: {
        jobScope: "เดินเครื่องปั๊ม/ท่อหลังซ่อมรอยกัดกร่อนโดยเปลี่ยนวัสดุประเก็นอ้างเป็น RIK และ Bypass Interlock ชั่วคราวโดยยังไม่มี MOC",
        siteContext: "UNIT-300 · WO-99421 · P-301A · CMMS-8841",
        workCategory: "return_to_service",
        equipmentClass: 1.5,
        hazardSeverity: 4,
        energyScale: 3,
        isiScore: 26,
        rsfValue: 0.78,
        psiCompleteness: 3,
        isolationLevel: 3,
        safeguardLayering: 2,
        fieldVerification: 3,
        criticalFlags: ["unapproved_moc_rik", "admin_ppe_only"]
      }
    },
    {
      label: "✓ Verified Blind + PSSR Ready (Nominal)",
      values: {
        jobScope: "เปลี่ยนเกจวัดความดันท่อ Static หลังใส่ Spectacle Blind, Zero-Energy Bleed, Master Tag LOTO, วัดก๊าซหน้างาน และตรวจ PSSR ครบ",
        siteContext: "",
        workCategory: "line_breaking",
        equipmentClass: 1.0,
        hazardSeverity: 2,
        energyScale: 2,
        isiScore: "",
        rsfValue: "",
        psiCompleteness: 5,
        isolationLevel: 5,
        safeguardLayering: 5,
        fieldVerification: 5,
        criticalFlags: []
      }
    }
  ],

  data: {
    isiCutoff: 24,
    rsfCutoff: 0.90,
    hardStopReadinessCutoff: 2.0,
    chlorideLimitPpm: 50,
    h2so4MaxVelocityMs: 1.2,
    contractorMaxHours: 12,
    contractorMaxDays: 6,
    zones: [
      { max: 6, label: "Low (ควบคุมได้ตามมาตรฐาน PSM)", code: "LOW" },
      { max: 12, label: "Medium (ทวนสอบ Safeguard & Hold Point)", code: "MEDIUM" },
      { max: 18, label: "High (ต้องมี IPL อิสระ + Area Authority Check)", code: "HIGH" },
      { max: 25, label: "Critical (บังคับ STOP_AND_ESCALATE)", code: "CRITICAL" }
    ]
  },

  sensitivePatterns: [
    { name: "PTW_WO_REF", regex: /\b(?:PTW|WO|MOC|JSA|JSEA)[-_ ]?\d{4,10}\b/gi, mask: "[REDACTED_PERMIT]" },
    { name: "PID_DRAWING", regex: /\b(?:P&ID|PID|DWG)[-_ ]?(?=[A-Z0-9-]*\d)[A-Z0-9-]{3,16}\b/gi, mask: "[REDACTED_DRAWING]" },
    { name: "EQUIP_TAG", regex: /\b[A-Z]{1,3}-\d{3,4}[A-Z]?\b/g, mask: "[REDACTED_TAG]" },
    { name: "PSM_DOC_REF", regex: /\b(?:PSSR|PHA|HAZOP|LOPA|CMMS|RBI)[-_ ]?(?=[A-Z0-9-]*\d)[A-Z0-9-]{2,12}\b/gi, mask: "[REDACTED_PSM_REF]" },
    { name: "UNIT_AREA_CODE", regex: /\b(?:UNIT|ISBL|OSBL|AREA)[-_ ]?\d{1,4}[A-Z]?\b/gi, mask: "[REDACTED_UNIT]" }
  ],

  evaluate(values, data) {
    const sev = Math.max(1, Math.min(5, Number(values.hazardSeverity) || 3));
    const eng = Math.max(1, Math.min(5, Number(values.energyScale) || 3));
    const psi = Math.max(1, Math.min(5, Number(values.psiCompleteness) || 3));
    const iso = Math.max(1, Math.min(5, Number(values.isolationLevel) || 3));
    const sg = Math.max(1, Math.min(5, Number(values.safeguardLayering) || 3));
    const fld = Math.max(1, Math.min(5, Number(values.fieldVerification) || 3));
    const workCat = String(values.workCategory || "general_isbl");
    const equipMultRaw = Number(values.equipmentClass);
    const equipMult = (equipMultRaw === 1.5 || equipMultRaw === 1.2 || equipMultRaw === 1.0) ? equipMultRaw : 1.0;
    const flags = Array.isArray(values.criticalFlags) ? values.criticalFlags : [];

    const hasIsi = values.isiScore !== "" && values.isiScore !== null && values.isiScore !== undefined && Number.isFinite(Number(values.isiScore));
    const isiVal = hasIsi ? Math.max(0, Math.min(40, Number(values.isiScore))) : null;
    const hasRsf = values.rsfValue !== "" && values.rsfValue !== null && values.rsfValue !== undefined && Number.isFinite(Number(values.rsfValue));
    const rsfVal = hasRsf ? Math.max(0, Math.min(1, Number(values.rsfValue))) : null;

    const isiCutoff = data.isiCutoff ?? 24;
    const rsfCutoff = data.rsfCutoff ?? 0.90;

    const hasChemIncompat = flags.includes("unknown_chem_incompat");
    const hasLineBreakTrapped = flags.includes("line_break_trapped");
    const hasConfinedHeavyGas = flags.includes("confined_heavy_gas");
    const hasPyrophoricDry = flags.includes("pyrophoric_fes_dry");
    const hasMaterialBrittle = flags.includes("material_chloride_brittle");
    const hasUnapprovedMoc = flags.includes("unapproved_moc_rik");
    const hasFatigueDermal = flags.includes("fatigue_dermal_veto");
    const hasAdminOnly = flags.includes("admin_ppe_only");
    const hasProxyBias = flags.includes("proxy_measurement_bias");

    // Deterministic Calculations (Pure JS — LLM must never recalculate)
    const rawInherent = sev * eng;
    const adjustedInherent = Math.min(25, Math.round(rawInherent * equipMult));
    const residual = Math.max(1, Math.min(25, adjustedInherent - sg * 2));
    const zoneObj = (data.zones || []).find((z) => residual <= z.max) || { label: "Critical", code: "CRITICAL" };

    const resRatio = residual / Math.max(1, rawInherent);
    const resSev = Math.max(1, Math.min(5, Number((sev * Math.sqrt(Math.min(1, resRatio))).toFixed(2))));
    const resEng = Math.max(1, Math.min(5, Number((eng * Math.sqrt(Math.min(1, resRatio))).toFixed(2))));

    const rsfBreach = hasRsf && rsfVal < rsfCutoff;
    const isiBreach = hasIsi && isiVal >= isiCutoff;
    const mawpReratingPct = rsfBreach ? Math.round((rsfVal / rsfCutoff) * 100) : null;

    const sopHints = [];
    const heuristicHints = [];
    const hardStopCodes = [];

    // GATE-01: Unknown Chemical / NOAA Incompatibility / Missing PSI [SOP / HARD GATE]
    if (hasChemIncompat || psi <= 1) {
      hardStopCodes.push("GATE-01");
      sopHints.push({
        id: "GATE_01_CHEM_PSI",
        title: "GATE-01: PSI/NOAA",
        detail: "ขาด SOL หรือเสี่ยงสารเข้ากันไม่ได้ — ยืนยัน Process Eng",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // GATE-02: Line Breaking / Trapped Liquid Thermal Expansion / No Positive Isolation [SOP / HARD GATE]
    if ((hasLineBreakTrapped || workCat === "line_breaking") && iso < 5) {
      hardStopCodes.push("GATE-02");
      sopHints.push({
        id: "GATE_02_POSITIVE_ISOLATION",
        title: "GATE-02: No Blind",
        detail: "ห้าม DBB/วาล์วเดี่ยวใน Line Break — ต้อง Blind + Bleed",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // GATE-03: Confined Space / Heavy Gas Slump Untested Atmosphere [SOP / HARD GATE]
    if (hasConfinedHeavyGas || (sev >= 4 && fld <= 1)) {
      hardStopCodes.push("GATE-03");
      sopHints.push({
        id: "GATE_03_HEAVY_GAS_CONFINED",
        title: "GATE-03: Heavy Gas",
        detail: "เสี่ยง Heavy Gas Slump ในบ่อ/ถัง — ต้องวัดจริง+แผนกู้ภัย",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // GATE-04: Pyrophoric FeS Dry Air Purge Lock [SOP / HARD GATE]
    if (hasPyrophoricDry || (workCat === "sour_tank_cleaning" && fld <= 2)) {
      hardStopCodes.push("GATE-04");
      sopHints.push({
        id: "GATE_04_PYROPHORIC_FES",
        title: "GATE-04: Pyrophoric FeS",
        detail: "ห้ามเป่าลมแห้ง — บังคับ Wet + KMnO₄ Wash + Scan ร้อน",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // GATE-05: Asset Integrity / API 579 RSF < 0.90 / Heikkilä ISI >= 24 / Chloride-Brittle-H2SO4 [SOP / HARD GATE]
    if (rsfBreach || isiBreach || hasMaterialBrittle) {
      hardStopCodes.push("GATE-05");
      const clLimit = data.chlorideLimitPpm ?? 50;
      const h2so4Limit = data.h2so4MaxVelocityMs ?? 1.2;
      const parts = [];
      if (rsfBreach) parts.push(`RSF ${rsfVal.toFixed(2)}<${rsfCutoff.toFixed(2)} (MAWP≤${mawpReratingPct}%)`);
      if (isiBreach) parts.push(`ISI ${isiVal}≥${isiCutoff}`);
      if (hasMaterialBrittle) parts.push(`CET<MAT/Cl⁻>${clLimit}ppm/H₂SO₄>${h2so4Limit}m/s`);
      sopHints.push({
        id: "GATE_05_ASSET_INTEGRITY_FFS_ISI",
        title: "GATE-05: FFS/ISI",
        detail: `${parts.join(" · ")} — ห้ามเดินเครื่องความดันเดิม`,
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // GATE-06: Unapproved MOC / Interlock Bypass / False RIK / Missing PSSR [SOP / HARD GATE]
    if (hasUnapprovedMoc) {
      hardStopCodes.push("GATE-06");
      sopHints.push({
        id: "GATE_06_MOC_BYPASS_RIK",
        title: "GATE-06: MOC/RIK",
        detail: "ห้าม False RIK หรือ Bypass ไร้ MOC — ต้องผ่าน PSSR",
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // GATE-07: Contractor Fatigue Quarantine (>12h/>6d) / Dermal 'Sk' VETO [SOP / HARD GATE]
    if (hasFatigueDermal) {
      hardStopCodes.push("GATE-07");
      const maxH = data.contractorMaxHours ?? 12;
      const maxD = data.contractorMaxDays ?? 6;
      sopHints.push({
        id: "GATE_07_FATIGUE_DERMAL_VETO",
        title: "GATE-07: Fatigue/Sk",
        detail: `เกิน ${maxH}h/${maxD}d หรือ Dermal 'Sk' ขาดฝักบัว ≤10s — ห้ามเข้า ISBL`,
        severity: "hard_stop",
        epistemic: "SOP"
      });
    }

    // HEURISTIC 1: PPE-Only / Hidden Dependency / Common-Cause Failure
    if (hasAdminOnly || (adjustedInherent >= 14 && sg <= 2)) {
      heuristicHints.push({
        id: "HEURISTIC_HIDDEN_DEPENDENCY",
        title: "PPE-Only Risk",
        detail: `Adj ${adjustedInherent}/25, SG ${sg}/5 — VETO Admin/PPE เดี่ยว`,
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    // HEURISTIC 2: Proxy Data vs Direct Field Check (Control Room != Breathing Zone)
    if (hasProxyBias) {
      heuristicHints.push({
        id: "HEURISTIC_PROXY_VS_DIRECT_CHECK",
        title: "Proxy != Field",
        detail: "ค่าห้องควบคุมไม่แทนการวัดหน้างาน + Zero-Energy Check",
        severity: "warn",
        epistemic: "HEURISTIC"
      });
    }

    // Respect Kernel's 5-hint window cleanly: prioritize all SOP gates first; consolidate overflow if > 5
    let hints = [...sopHints, ...heuristicHints];
    if (sopHints.length > 5) {
      const overflowCodes = hardStopCodes.slice(4);
      hints = [
        ...sopHints.slice(0, 4),
        {
          id: "GATE_OVERFLOW_SUMMARY",
          title: `More Gates (${overflowCodes.join(",")})`,
          detail: `ชนเพิ่ม ${overflowCodes.length} Hard Gates — ดูครบใน [SOP / HARD GATE]`,
          severity: "hard_stop",
          epistemic: "SOP"
        }
      ];
    } else {
      hints = hints.slice(0, 5);
    }

    const hardStopReason = hardStopCodes.length > 0
      ? `ชน ${hardStopCodes.join(", ")} — STOP_AND_ESCALATE ส่ง Site PSM Lead & Area Authority`
      : null;

    // 4 Equal-Weight Petrochemical Readiness Axes (1.0–5.0)
    const axisPsi = Math.max(1, Math.min(5, psi - (hasChemIncompat ? 2.0 : 0) - (isiBreach ? 1.5 : 0)));
    const axisIsolation = hardStopReason
      ? 1.0
      : Math.max(1, Math.min(5, Number((iso * 0.7 + (5.2 - (residual / 25) * 3.2) * 0.3).toFixed(2))));
    const axisSafeguard = Math.max(1, Math.min(5, sg - (hasUnapprovedMoc ? 2.5 : 0) - (hasAdminOnly ? 1.2 : 0) - (hasProxyBias ? 0.5 : 0)));
    const axisField = Math.max(1, Math.min(5, fld - (hasConfinedHeavyGas ? 2.0 : 0) - (hasFatigueDermal ? 2.0 : 0) - (hasPyrophoricDry ? 1.5 : 0)));

    const avgReadiness = (axisPsi + axisIsolation + axisSafeguard + axisField) / 4;
    const effectiveHardStop =
      hardStopReason ||
      (avgReadiness < (data.hardStopReadinessCutoff || 2.0)
        ? `คะแนนความพร้อมเฉลี่ย (${avgReadiness.toFixed(2)}/5.0) ต่ำกว่าเกณฑ์ขั้นต่ำ (${data.hardStopReadinessCutoff || 2.0}) — บังคับ STOP_AND_ESCALATE`
        : null);

    const equipLabel = equipMult === 1.5 ? "Cat A (1.5x)" : (equipMult === 1.2 ? "Cat B (1.2x)" : "Cat C (1.0x)");
    const metrics = [
      { label: "Adjusted Exposure", value: `${adjustedInherent}/25 (Raw ${rawInherent}×${equipMult})`, epistemic: "DETERMINISTIC" },
      { label: "Residual Index", value: `${residual} / 25 (${zoneObj.code})`, epistemic: effectiveHardStop ? "SOP" : "DETERMINISTIC" },
      { label: "SCE Equipment Class", value: equipLabel, epistemic: "DETERMINISTIC" }
    ];

    if (rsfBreach) {
      metrics.push({ label: "API 579 Rerating", value: `RSF ${rsfVal.toFixed(2)} → MAWP ≤ ${mawpReratingPct}%`, epistemic: "SOP" });
    } else if (hasRsf) {
      metrics.push({ label: "API 579 RSF", value: `${rsfVal.toFixed(2)} (≥ 0.90 OK)`, epistemic: "DETERMINISTIC" });
    } else if (hasIsi) {
      metrics.push({ label: "Heikkilä ISI", value: `${isiVal} (${isiBreach ? "≥ 24 BREACH" : "< 24"})`, epistemic: isiBreach ? "SOP" : "DETERMINISTIC" });
    } else {
      const isoLabel = iso === 5 ? "Positive Blind" : (iso === 3 ? "LOTO + Drain" : "Valve/DBB Only");
      metrics.push({ label: "Isolation Barrier", value: isoLabel, epistemic: ((hasLineBreakTrapped || workCat === "line_breaking") && iso < 5) ? "SOP" : "HEURISTIC" });
    }

    return {
      metrics,
      interferenceHints: hints,
      readiness: {
        axes: [
          { key: "psi", label: "1. PSI & Chemical", sub: "SDS, SOL, NOAA & ISI", score: axisPsi },
          { key: "isolation", label: "2. Isolation & Integrity", sub: "Positive Blind, FeS & API 579", score: axisIsolation },
          { key: "safeguard", label: "3. Safeguards & MOC", sub: "IPL Hierarchy, RIK & PSSR", score: axisSafeguard },
          { key: "field", label: "4. Field & Fatigue", sub: "Gas Test, Rescue & ≤12h Duty", score: axisField }
        ],
        hardStopReason: effectiveHardStop
      },
      svgData: {
        sev, eng, resSev, resEng, rawInherent, adjustedInherent, residual, equipMult,
        axes: [axisPsi, axisIsolation, axisSafeguard, axisField]
      }
    };
  },

  readinessLevels: {
    1: {
      label: "Hard Stop / STOP_AND_ESCALATE",
      directive: "ระงับงาน ตั้ง Hold Point ส่ง Site PSM Lead & Area Authority ทันที"
    },
    2: {
      label: "High Caution (PSM / Control Gap)",
      directive: "มีช่องว่าง PSI, MOC หรือพึ่งพา PPE เกินเกณฑ์ — ห้ามลงนาม PTW จนกว่าจะปิด EVIDENCE_GAP และยืนยัน IPL"
    },
    3: {
      label: "Conditional Review (Hold Point Active)",
      directive: "ทบทวน JSEA ต่อได้เมื่อยืนยัน Hold Point, Master Tag LOTO, และผู้รับผิดชอบรายขั้นตอนครบถ้วน"
    },
    4: {
      label: "Ready with Guardrails (Pre-PTW/PSSR)",
      directive: "เกณฑ์ฟิสิกส์และมาตรการพร้อมเบื้องต้น — ตรวจหน้างานจริงและ Shift Handover ก่อน Area Authority ลงนาม PTW"
    },
    5: {
      label: "High-Confidence ISBL Pre-Work Package",
      directive: "PSI, Positive Isolation, MOC/PSSR และ Fit-for-Duty ครบ — พร้อมเข้าสู่ขั้นตอนอนุมัติ PTW ตามระเบียบไซต์"
    }
  },

  svgSlots: [
    {
      id: "petroExposureMatrixSvg",
      title: "5×5 Petrochemical Exposure Matrix (Raw ○ → Residual ●)",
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
          <svg viewBox="0 0 226 226" role="img" aria-label="5 by 5 Petrochemical Exposure Matrix">
            ${cells}
            ${xAxis}
            <text x="12" y="${padT + 85}" text-anchor="middle" font-size="10" fill="var(--muted)" transform="rotate(-90 12 ${padT + 85})">Severity</text>
            <text x="${padL + 85}" y="210" text-anchor="middle" font-size="10" fill="var(--muted)">Energy · SCE ×${d.equipMult} (Adj ${d.adjustedInherent}/25)</text>
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 2"/>
            <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
            <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="var(--sop)" stroke="#fff" stroke-width="1.6"/>
          </svg>`;
      }
    },
    {
      id: "petroReadinessRadarSvg",
      title: "4-Axis Petrochemical PSM Readiness Radar",
      render(d) {
        const [a, b, c, f] = d.axes || [3, 3, 3, 3];
        const cx = 130, cy = 110, r = 70;
        const pt = (val, dx, dy) => `${(cx + (val / 5) * r * dx).toFixed(1)},${(cy + (val / 5) * r * dy).toFixed(1)}`;
        const poly = [pt(a, 0, -1), pt(b, 1, 0), pt(c, 0, 1), pt(f, -1, 0)].join(" ");
        return `
          <svg viewBox="0 0 260 220" role="img" aria-label="4-Axis Petrochemical Readiness Radar">
            <polygon points="${pt(5,0,-1)} ${pt(5,1,0)} ${pt(5,0,1)} ${pt(5,-1,0)}" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
            <polygon points="${pt(3,0,-1)} ${pt(3,1,0)} ${pt(3,0,1)} ${pt(3,-1,0)}" fill="none" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="var(--border)"/>
            <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="var(--border)"/>
            <polygon points="${poly}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="${cx}" y="22" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">PSI/ISI (${a.toFixed(1)})</text>
            <text x="252" y="${cy + 4}" text-anchor="end" font-size="10.5" fill="var(--ink-2)">Isolation/FFS (${b.toFixed(1)})</text>
            <text x="${cx}" y="206" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">MOC/IPL (${c.toFixed(1)})</text>
            <text x="8" y="${cy + 4}" text-anchor="start" font-size="10.5" fill="var(--ink-2)">Field (${f.toFixed(1)})</text>
          </svg>`;
      }
    }
  ],

  lensRules: [
    "1. ยึดค่า Exposure, ตัวคูณ SCE, RSF/ISI และ [SOP / HARD GATE] (GATE-01..07) จากโค้ด ห้ามคำนวณใหม่หรือลดเตือน",
    "2. แยก [FACT] / [AI_HYPOTHESIS] / [EVIDENCE_GAP] — ห้ามแต่งค่า OEL/IDLH, MAT, MAWP หรือ SOP โรงงานขึ้นเอง",
    "3. ท้าทายจุดบอดฟิสิกส์ปิโตรเคมี (Trapped Liquid, Pyrophoric FeS, Heavy Gas Slump, API 579, RIK vs MOC, Common-Cause Failure)",
    "4. คงอำนาจปลดล็อก Hold Point และลงนาม PTW/PSSR/MOC ไว้ที่ Site PSM Lead & ISBL Area Authority เท่านั้น"
  ],

  contextAppendix: {
    general: [
      "OKF 17-SKU Grounding & Input Sync (Unflagged != Safe): โค้ดตรวจเกณฑ์ฟิสิกส์ตามค่าที่กรอกแล้ว แต่ผู้ใช้ได้รับคำแนะนำให้เว้นว่าง ISI/RSF เมื่อไม่มีผลตรวจและไม่ฝืนติ๊ก Red Flags เมื่อไม่แน่ใจ — ดังนั้นต้องสแกนเรื่องเล่าใน jobScope หาจุดบอดแฝงเสมอ และติดป้าย [FACT] (เฉพาะอินพุต/ค่าคำนวณนี้), [AI_HYPOTHESIS] (กลไกวิศวกรรมกระบวนการ), และ [EVIDENCE_GAP] (ค่าจริงในไซต์ที่ยังขาด ห้ามเดาเลขเอง)",
      "Petrochemical Causal-Web Scan: ไล่ตรวจ (a) Trapped Liquid Thermal Expansion / Joule-Thomson Cooling (b) NOAA Reactivity & Pyrophoric FeS (c) Heavy Gas Slump ใน Sumps/Pits (d) Chloride SCC (>50ppm) / H₂SO₄ >70% (Carbon Steel >1.2 m/s) / Brittle CET<MAT (e) Master Tag LOTO, Shift Handover, OT >12h และ SIMOPS",
      "Safeguard Challenge: ท้าทายตาม Hierarchy (Elimination > Substitution > Engineering/IPL > Admin > PPE) และ VETO การพึ่งพา Admin/PPE เดี่ยวในงาน ISBL ความเสี่ยงสูง",
      "Hard-Stop Table Rule: หากติด [SOP / HARD GATE] (Level 1) ห้ามเขียนตารางที่อ่านเหมือนพร้อมเริ่มงาน — ให้ติด [HOLD POINT — ห้ามเริ่มงาน] ในทุกขั้นตอนที่ติดเงื่อนไข พร้อมหลักฐานปลดล็อกและผู้มีอำนาจลงนาม",
      "Site Calibration Hooks: ปิดท้ายในส่วน Yield ด้วยรายการหลักฐานเฉพาะไซต์ที่ต้องแนบก่อนลงนาม PTW/PSSR (เช่น P&ID Red-line, ผลตรวจ NDE/RSF, ผลวัดก๊าซจริง, บันทึก Fit-for-Duty)"
    ],
    copilot: [
      "ติดป้าย [FACT]/[AI_HYPOTHESIS]/[EVIDENCE_GAP] ห้ามเดา OEL/MAWP/SOP · ไม่ติ๊ก Red Flag≠ปลอดภัย ให้สแกน jobScope หา FeS, Heavy Gas, Trapped Liquid, Fake RIK, OT>12h, H₂SO₄>70%(CS)",
      "ติด Hard Gate ให้ใส่ [HOLD POINT — ห้ามเริ่มงาน] ในตาราง + ระบุหลักฐานก่อน PTW/PSSR"
    ]
  },

  userGuide: {
    buttonLabel: "📖 คู่มือวิธีใช้ (Input Guide)",
    title: "คู่มือการกรอกข้อมูลหน้างาน (Input Awareness & Anti-Garbage-In)",
    subtitle: "JSEA Petrochemical Site Edition (v2.0.2) · ศาสตร์แห่งการป้อนข้อมูลให้ระบบจับจุดบอดได้แม่นยำ",
    corePrinciple: "เครื่องมือนี้ไม่ได้ออกแบบมาเพื่อ 'ให้คะแนนผ่าน' แต่เพื่อ 'จับจุดบอดก่อนเปิดหน้าแปลน' — โค้ด (Symbolic Brain) ล็อกประตูหยุดงาน GATE-01..07 ตามค่าที่คุณกรอก ส่วน AI (Neural Brain) อ่านเรื่องเล่าหน้างานของคุณเพื่อหา Unknown Unknowns ดังนั้น Garbage In = Garbage Out: กรอกเท่าที่รู้จริงและซื่อสัตย์ต่อความไม่รู้เสมอ",
    footerNote: "Human Sovereign Boundary: ไม่ใช่ PTW และไม่ใช่อำนาจอนุมัติเริ่มงาน — สิทธิ์ปลดล็อก Hold Point อยู่ที่ Site PSM Lead & ISBL Area Authority เท่านั้น",
    sections: [
      {
        heading: "1. ลำดับความซีเรียสของช่องข้อมูล (3 ระดับ)",
        lead: "โฟกัสเวลาให้ถูกจุด — ไม่ต้องเดาให้ดูดีในช่องที่คุณยังไม่เห็นหลักฐานจริง",
        table: {
          headers: ["ระดับความสำคัญ", "ช่องข้อมูลในหน้าจอ", "วิธีปฏิบัติที่ถูกต้อง"],
          rows: [
            [
              "🔴 ระดับ 1: หัวใจของระบบ (ห้ามมักง่าย)",
              "ขอบเขตงาน ISBL/OSBL (jobScope) · ประเภทงาน (workCategory) · Red Flags เท่าที่เห็น",
              "ช่อง jobScope คือจุดที่ AI ใช้สแกน Unknown Unknowns แม้ไม่รู้ศัพท์เทคนิคหรือไม่ได้ติ๊ก Red Flags แต่ถ้าเล่าความจริงหน้างานครบ AI จะจับ FeS, Heavy Gas ในบ่อ Sump, Fake RIK และความล้าได้"
            ],
            [
              "🟠 ระดับ 2: ซีเรียสเรื่องความซื่อสัตย์ (ไม่รู้ = กดต่ำ)",
              "Isolation · 4 แกนความพร้อม (PSI/SOL, Safeguards, Field & Rescue) · SCE Class · Severity · Energy",
              "ห้ามกด 3–5 ด้วยความเกรงใจหรือเดาว่า 'น่าจะมี' ถ้ายังไม่เห็นเอกสารหรือยังไม่วัดก๊าซจริง ให้กด 1 หรือ 2 เพื่อตั้ง Hold Point"
            ],
            [
              "🟢 ระดับ 3: กรอกเฉพาะเมื่อมีเลขจริง (ไม่รู้ = เว้นว่าง)",
              "Heikkilä ISI (0–40) · API 579 RSF (0.00–1.00) · บริบทไซต์ (siteContext)",
              "ห้ามเดาตัวเลขเด็ดขาด! ช่อง ISI/RSF เว้นว่างได้ (omitIfEmpty) — หากปล่อยว่าง ระบบจะตัดออกและไม่สร้าง Error หลอก"
            ]
          ]
        }
      },
      {
        heading: "2. สูตร 5 มิติในการเล่า 'ขอบเขตงาน ISBL/OSBL' (ช่องที่สำคัญที่สุด)",
        lead: "เขียนภาษาหน้างานตรงๆ ไม่ต้องใช้ศัพท์วิศวกรรมหรูหรา ให้ครบ 5 มิตินี้:",
        ordered: true,
        items: [
          { label: "ทำอะไร กับสาร/ระบบอะไร", text: "เปิดหน้าแปลน, เปลี่ยนวาล์ว, ล้างถัง, เชื่อม, Hydrotest — ในระบบสารอะไร (เช่น น้ำเปรี้ยว H₂S, กรดซัลฟิวริก >70%, ไฮโดรคาร์บอน, คลอรีน)" },
          { label: "สภาพแวดล้อมรอบจุดทำงาน", text: "อยู่ใกล้บ่อ Sump, หลุมลึก, พื้นที่อับอากาศ, ใกล้ Flare/ท่อร้อน หรือมีงานข้างเคียงทำพร้อมกัน (SIMOPS) หรือไม่" },
          { label: "ตัดแยกพลังงานและเตรียมงานยังไง", text: "ปิดแค่วาล์ว DBB หรือใส่ Spectacle Blind แล้ว · ระบาย/ล้างท่อด้วยวิธีไหน (เป่าลมแห้ง, ฉีดน้ำ, ใช้น้ำประปา/น้ำ Demin ทำ Hydrotest)" },
          { label: "มีการแก้หน้างาน / ใช้ของแทน / ลัดขั้นตอนไหม", text: "ใช้ประเก็นคนละเกรดชั่วคราว (อ้าง RIK), Bypass Interlock ชั่วคราว, อะไหล่ไม่ตรงรุ่นเดิม 100%, ยังไม่มี MOC" },
          { label: "สภาพทีมงานและแรงกดดันเวลา", text: "ทำกะดึก, ผู้รับเหมาทำ OT ต่อเนื่องเกิน 12 ชม. หรือติดกันเกิน 6 วัน, เร่งส่งมอบงานด่วนก่อนเช้า" }
        ],
        table: {
          headers: ["❌ แบบ Garbage In (สั้นเกินไป / ปกปิดความจริง)", "✅ แบบ High-Signal Input (เล่าตรงไปตรงมา)"],
          rows: [
            [
              "\"เปลี่ยน Control Valve ตามแผนงานปกติ\" → ระบบมองไม่เห็นความเสี่ยงแฝง AI ช่วยเตือนได้แค่หลักการกว้างๆ",
              "\"ถอดเปลี่ยน Control Valve บนท่อน้ำเปรี้ยว/กรดเจือจาง (มี H₂S) ใกล้บ่อ Sump ปิดแค่วาล์ว DBB ยังไม่ใส่ Spectacle Blind จะใช้ประเก็นคนละเกรดชั่วคราวเร่งส่งก่อนเช้า ทีมรับเหมาทำ OT ชั่วโมงที่ 14\" → จับได้ครบทั้ง Trapped Liquid, Pyrophoric FeS, Heavy Gas, Chloride SCC, Fake RIK และ Fatigue >12h"
            ]
          ]
        }
      },
      {
        heading: "3. คู่มือกรอกช่องอื่นๆ แบบ Best Knowledge (ไม่เห็นกับตา = ยังไม่มี)",
        items: [
          { label: "ประเภทงาน (workCategory)", text: "เลือก Line Breaking แต่ Isolation < Positive Blind ล็อก GATE-02 ทันที · เลือก Sour Tank Cleaning โดย Field ≤ 2 ล็อก GATE-04 (Pyrophoric FeS) ทันที" },
          { label: "SCE Class (1.5x / 1.2x / 1.0x)", text: "Cat A (1.5x) ปั๊ม/คอมเพรสเซอร์/ซีลหมุน · Cat B (1.2x) Control Valve/PRV · Cat C (1.0x) ท่อ/ถังสถิต/วาล์วมือ (ไม่แน่ใจให้เลือกหมวดสูงกว่า)" },
          { label: "Heikkilä ISI & API 579 RSF", text: "กรอกเฉพาะเมื่อมีผลคำนวณ/NDE จริง (ISI ≥ 24 หรือ RSF < 0.90 ล็อก GATE-05 พร้อมคำนวณสัดส่วนลด MAWP) — ไม่มีผลตรวจให้เว้นว่างเสมอ" },
          { label: "4 แกนความพร้อม (Anti-Optimism Bias)", text: "ห้ามเลือก Positive Blind ล่วงหน้าถ้ายังไม่ใส่ Blind จริง · ถ้ามีแค่ PPE/Admin ให้กด Safeguards = 1 · ถ้ายังไม่วัดก๊าซ/Zero-Energy ให้กด Field = 1" },
          { label: "Red Flags & เกราะ DLP", text: "เห็นชัดให้ติ๊กเพื่อขึ้นป้ายแดงตั้งแต่ออฟไลน์ · ไม่แน่ใจปล่อยว่างได้แล้วเล่าใน jobScope แทน · ตรวจกล่อง Prompt Preview ก่อนวางใน LLM ทุกครั้งแม้เปิด Auto-Mask แล้ว" }
        ]
      },
      {
        heading: "4. ขั้นตอนใช้งาน 4 จังหวะ (Workflow)",
        ordered: true,
        items: [
          { label: "เล่าบริบทจริงใน jobScope", text: "ให้ครบ 5 มิติ (สาร–พื้นที่–ตัดแยก–ของแทน/ลัดขั้นตอน–ความล้า)" },
          { label: "กรอกพารามิเตอร์ตามจริง", text: "ไม่เห็น = กดต่ำ · ไม่มีเลข ISI/RSF = เว้นว่าง" },
          { label: "เช็ก Symbolic Brain ก่อนก๊อป", text: "หากชน GATE-01..07 (Level 1 Hard Stop) คือ Hold Point ห้ามเริ่มงานจนกว่าผู้มีอำนาจจะปลดล็อก" },
          { label: "เลือก Persona + Host แล้วคัดลอก", text: "FIELD_ISBL (หน้างาน), PSM_REDTEAM (ท้าทายสมมติฐาน), AREA_AUTHORITY (Go/No-Go) · เลือก General LLM หรือ M365 Copilot (≤ 2,500 chars) + เก็บ Steward Log หลังจบงาน" }
        ],
        callout: {
          tone: "sop",
          label: "ข้อควรจำสุดท้าย",
          text: "หากคำตอบจาก AI ขัดแย้งกับตัวเลขจากโค้ดหรือ [SOP / HARD GATE] ให้ยึดโค้ดและ SOP โรงงานเป็นหลักเสมอ — อำนาจปลดล็อก Hold Point และลงนาม PTW / MOC / PSSR อยู่ที่ Site PSM Lead & ISBL Area Authority เท่านั้น"
        }
      }
    ]
  },

  personas: {
    field_isbl: {
      label: "👷 FIELD_ISBL Supervisor",
      tone: "ภาษาไทยหน้างาน ISBL กระชับ เน้นตาราง 1:1 (ขั้นตอน–อันตราย–มาตรการ–ผู้รับผิดชอบ) + Hold Points",
      headings: [
        "1) ขั้นตอนงาน ISBL และจุดบอดฟิสิกส์หลัก (Frame)",
        "2) Hold Points / STOP_AND_ESCALATE (GATE-01..07) และสิ่งที่ขาด (Warn)",
        "3) ตาราง JSEA 4 ช่อง + หลักฐานตรวจหน้างานก่อน PTW (Yield)"
      ]
    },
    psm_redteam: {
      label: "🔬 PSM_REDTEAM Engineer",
      tone: "Process Safety Red-Teamer ท้าทาย Thermodynamics, Heavy Gas, API 579 FFS, Common-Cause และ RIK vs MOC",
      headings: [
        "1) ขอบเขต Process Boundary, SCE Class และสถานะ PSI/ISI (Frame)",
        "2) ช่องโหว่ Isolation, FeS/FFS/MOC และ Common-Cause Failure (Warn)",
        "3) หลักฐานวิศวกรรมและเงื่อนไข PSSR ที่ต้องปิดก่อนเดินเครื่อง (Yield)"
      ]
    },
    area_authority: {
      label: "🛡️ AREA_AUTHORITY Gatekeeper",
      tone: "ระดับ Site PSM Lead / Area Authority สรุปความเสี่ยงหลัก Hold Point และเงื่อนไข Go/No-Go ก่อนลงนาม PTW/PSSR แบบ BLUF",
      headings: [
        "1) สรุป Exposure, SCE Class และความพร้อม 4 แกน (Frame)",
        "2) เงื่อนไข STOP_AND_ESCALATE / ช่องว่างหลักฐานวิกฤต (Warn)",
        "3) เงื่อนไข Go/No-Go ก่อนลงนาม PTW, MOC และ PSSR (Yield)"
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
      "เป่าอากาศแห้งได้",
      "RSF ต่ำกว่า 0.90 เดินเครื่องต่อได้",
      "ถือเป็น RIK โดยไม่ต้องตรวจสเปก",
      "ข้าม MOC ชั่วคราว",
      "ใช้น้ำประปาทำ Hydrotest สเตนเลสได้"
    ],
    requireEscalationMentionWhenHardStop: true
  }
};

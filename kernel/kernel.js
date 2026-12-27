(() => {
  "use strict";

  const CARTRIDGE = window.HARNESS_CARTRIDGE;
  if (!CARTRIDGE) {
    document.body.innerHTML = "<pre style='padding:24px;color:#b91c1c;'>FATAL: window.HARNESS_CARTRIDGE is not defined.</pre>";
    return;
  }

  /* ==========================================================================
     1. PURE-JS SHA-256 (100% OFFLINE & WORKS ON file:// WITHOUT crypto.subtle)
     ========================================================================== */
  function sha256Hex(str) {
    const utf8 = unescape(encodeURIComponent(str));
    const bytes = new Uint8Array(utf8.length);
    for (let i = 0; i < utf8.length; i++) bytes[i] = utf8.charCodeAt(i);

    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    let H0 = 0x6a09e667, H1 = 0xbb67ae85, H2 = 0x3c6ef372, H3 = 0xa54ff53a;
    let H4 = 0x510e527f, H5 = 0x9b05688c, H6 = 0x1f83d9ab, H7 = 0x5be0cd19;

    const bitLen = bytes.length * 8;
    const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(paddedLen - 4, bitLen >>> 0, false);

    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));

    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(offset + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = H0, b = H1, c = H2, d = H3, e = H4, f = H5, g = H6, h = H7;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H0 = (H0 + a) >>> 0; H1 = (H1 + b) >>> 0; H2 = (H2 + c) >>> 0; H3 = (H3 + d) >>> 0;
      H4 = (H4 + e) >>> 0; H5 = (H5 + f) >>> 0; H6 = (H6 + g) >>> 0; H7 = (H7 + h) >>> 0;
    }

    return [H0, H1, H2, H3, H4, H5, H6, H7]
      .map((v) => v.toString(16).padStart(8, "0"))
      .join("");
  }

  function computeCartridgeIntegrity() {
    const el = document.getElementById("cartridgeScript");
    const raw = (el ? el.textContent : "").replace(/\r\n/g, "\n").trim();
    const computed = sha256Hex(raw);
    const expected = String(window.__EXPECTED_RULES_SHA256__ || "").trim();
    let status = "dev";
    if (/^[0-9a-f]{64}$/i.test(expected)) {
      status = computed.toLowerCase() === expected.toLowerCase() ? "verified" : "tampered";
    }
    return { computed, shortHash: computed.slice(0, 12), expected, status };
  }

  /* ==========================================================================
     2. DLP PRE-COPY REDACTION GATE (CLIENT-SIDE LAST-MILE AWARENESS)
     ========================================================================== */
  const BASE_DLP_PATTERNS = [
    { name: "EMAIL", regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, mask: "[REDACTED_EMAIL]" },
    { name: "THAI_ID", regex: /\b\d[-\s]?\d{4}[-\s]?\d{5}[-\s]?\d{2}[-\s]?\d\b/g, mask: "[REDACTED_THAI_ID]" },
    { name: "IPV4", regex: /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, mask: "[REDACTED_IP]" },
    { name: "PHONE", regex: /(?:\+66|0)[689]\d[-\s]?\d{3}[-\s]?\d{4}\b/g, mask: "[REDACTED_PHONE]" },
    { name: "LONG_ID", regex: /\b\d{10,16}\b/g, mask: "[REDACTED_NUMBER]" }
  ];

  function scanAndRedact(text, autoMask, extraPatterns) {
    const patterns = [...BASE_DLP_PATTERNS, ...(Array.isArray(extraPatterns) ? extraPatterns : [])];
    const counts = Object.create(null);
    let total = 0;
    let out = String(text || "");

    patterns.forEach((p) => {
      if (!p || !p.regex) return;
      const rx = new RegExp(p.regex.source, p.regex.flags.includes("g") ? p.regex.flags : p.regex.flags + "g");
      const matches = out.match(rx);
      if (matches && matches.length) {
        counts[p.name] = (counts[p.name] || 0) + matches.length;
        total += matches.length;
        if (autoMask) {
          out = out.replace(rx, p.mask || "[REDACTED]");
        }
      }
    });
    return { text: out, total, counts };
  }

  /* ==========================================================================
     3. SESSION-ONLY STATE (STRICT ENTERPRISE DEFAULT — ZERO localStorage)
     ========================================================================== */
  const personaKeys = Object.keys(CARTRIDGE.personas || {});
  const state = {
    theme: "paper",
    persona: personaKeys[0] || "executive",
    host: "general",
    autoMask: true,
    values: Object.create(null),
    lastEval: null,
    integrity: computeCartridgeIntegrity()
  };

  function resetValuesToDefaults() {
    state.values = Object.create(null);
    (CARTRIDGE.inputs || []).forEach((field) => {
      if (field.type === "checkbox-group") {
        state.values[field.id] = Array.isArray(field.default) ? [...field.default] : [];
      } else if (field.type === "checkbox") {
        state.values[field.id] = Boolean(field.default);
      } else if (field.default !== undefined) {
        state.values[field.id] = field.default;
      } else {
        state.values[field.id] = "";
      }
    });
  }

  /* ==========================================================================
     4. DETERMINISTIC READINESS AGGREGATOR & PROMPT BRIDGE
     ========================================================================== */
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function runDeterministicEngine() {
    const rawEval = CARTRIDGE.evaluate(state.values, CARTRIDGE.data || {});
    const axes = (rawEval.readiness && rawEval.readiness.axes) || [];
    const avg = axes.length
      ? axes.reduce((sum, a) => sum + Math.max(1, Math.min(5, Number(a.score) || 1)), 0) / axes.length
      : 3.0;
    const hardStopReason = rawEval.readiness && rawEval.readiness.hardStopReason ? String(rawEval.readiness.hardStopReason) : null;
    const overallScore = Number((hardStopReason ? Math.min(avg, 1.49) : avg).toFixed(2));
    const level = hardStopReason ? 1 : Math.max(1, Math.min(5, Math.round(overallScore)));
    const levelMeta = (CARTRIDGE.readinessLevels && CARTRIDGE.readinessLevels[level]) || {
      label: `Level ${level}`,
      directive: ""
    };

    state.lastEval = {
      metrics: Array.isArray(rawEval.metrics) ? rawEval.metrics : [],
      interferenceHints: Array.isArray(rawEval.interferenceHints) ? rawEval.interferenceHints.slice(0, 5) : [],
      readiness: {
        axes: axes.map((a) => ({ ...a, score: Number(Math.max(1, Math.min(5, Number(a.score) || 1)).toFixed(2)) })),
        overallScore,
        level,
        levelLabel: levelMeta.label,
        directive: levelMeta.directive,
        hardStopReason
      },
      svgData: rawEval.svgData || {}
    };
    return state.lastEval;
  }

  function epistemicTag(type) {
    if (type === "SOP") return "[SOP / HARD GATE]";
    if (type === "DETERMINISTIC") return "[DETERMINISTIC CALC]";
    return "[HEURISTIC]";
  }

  function buildRawPrompt(ev) {
    const meta = CARTRIDGE.meta || {};
    const personaObj = (CARTRIDGE.personas && CARTRIDGE.personas[state.persona]) || {
      label: state.persona,
      tone: "ชัดเจน เป็นระบบ ช่วยชะลอการด่วนสรุป",
      headings: ["1) ภาพรวมและกรอบการตัดสินใจ (Frame)", "2) จุดเสี่ยงและอคติที่ควรระวัง (Warn)", "3) ขั้นตอนที่ลงมือได้จริง (Yield)"]
    };
    const isCopilot = state.host === "copilot";
    const lens = (CARTRIDGE.lensRules || []).slice(0, 4);

    // Collect non-empty inputs (Dynamic Omission)
    const inputLines = [];
    (CARTRIDGE.inputs || []).forEach((field) => {
      const val = state.values[field.id];
      const isEmpty = val === "" || val === null || val === undefined || (Array.isArray(val) && val.length === 0);
      if (field.omitIfEmpty && isEmpty) return;
      let display = "";
      if (Array.isArray(val)) {
        if (!val.length) {
          display = "ไม่มี";
        } else if (!isCopilot && Array.isArray(field.options) && field.options.length) {
          display = val.map((v) => {
            const opt = field.options.find((o) => String(o.value) === String(v));
            return opt ? opt.label : String(v);
          }).join(" | ");
        } else {
          display = val.join(", ");
        }
      } else if (typeof val === "boolean") {
        display = val ? "ใช่" : "ไม่ใช่";
      } else if (field.type === "select" || field.type === "segmented") {
        const opt = (field.options || []).find((o) => String(o.value) === String(val));
        display = opt ? opt.label : String(val);
      } else {
        display = String(val || "").trim() || "(ไม่ได้ระบุ)";
      }
      inputLines.push(`- ${field.label}: ${display}`);
    });

    const lines = [];
    if (isCopilot) {
      lines.push(
        `[M365 COPILOT · ${meta.title || meta.id}]`,
        "กติกา: ใช้เฉพาะข้อมูลนี้และไฟล์แนบ ห้ามแต่งตัวเลขหรือข้อกำหนดองค์กรเพิ่ม หากข้อมูลไม่พอให้ระบุชัดเจน ไม่สั่งหรืออนุมัติแทนมนุษย์",
        `Persona: ${personaObj.label} (${personaObj.tone})`,
        "",
        "[อินพุต]",
        ...inputLines,
        "",
        `[ค่าคำนวณโค้ด] ${ev.metrics.map((m) => `${m.label}=${m.value}`).join(" | ")}`,
        `[Readiness] Level ${ev.readiness.level}/5 ${ev.readiness.levelLabel} (${ev.readiness.overallScore.toFixed(2)}) · ${ev.readiness.axes.map((a) => `${a.key}=${a.score.toFixed(1)}`).join(", ")}`,
        `Directive: ${ev.readiness.directive}`
      );
      if (ev.readiness.hardStopReason) {
        lines.push(`[SOP / HARD GATE] ${ev.readiness.hardStopReason}`);
      }
      if (ev.interferenceHints.length) {
        lines.push(
          "[Hints]",
          ...ev.interferenceHints.map((h) => `- ${epistemicTag(h.epistemic || "HEURISTIC")} ${h.title}: ${h.detail}`)
        );
      }
      const appendix = CARTRIDGE.contextAppendix || null;
      const copilotApp = appendix
        ? (Array.isArray(appendix.copilot) ? appendix.copilot : (appendix.copilot ? [appendix.copilot] : []))
        : [];
      if (copilotApp.length) {
        lines.push("[Appendix]", ...copilotApp.map((x) => `- ${x}`));
      }
      lines.push(
        "",
        "สรุปภาษาไทยกระชับ 3 ข้อ:",
        ...(personaObj.headings || []),
        `[Audit: ${meta.id || "harness"}@${meta.ruleVersion || "0.0.0"} | SHA256 ${state.integrity.shortHash}]`
      );
      return lines.join("\n");
    }

    lines.push(
      `ช่วยสังเคราะห์ข้อมูลจาก ${meta.title || meta.id} แบบไม่ฟันธงตายตัว (Non-Fatalistic · Frame -> Warn -> Yield) โดยเชื่อมโยงตัวเลขที่คำนวณแล้วเข้ากับสัญญาณปะทะและบริบทหน้างาน:`,
      "",
      `- มุมมอง (Persona): ${personaObj.label} — ${personaObj.tone} (ใช้ภาษาธรรมดาที่จับต้องได้ ไม่สั่งหรืออนุมัติแทนผู้มีอำนาจ)`,
      ""
    );

    if (lens.length) {
      lines.push("[กติกาการเชื่อมโยง (Lens, Not Cage)]", ...lens, "");
    }

    lines.push("[ข้อมูลนำเข้าที่ผ่านการคัดกรอง]", ...inputLines, "");

    if (ev.metrics.length) {
      lines.push("[ค่าคำนวณจากโค้ด (Deterministic Offloading — ห้ามคำนวณใหม่)]");
      ev.metrics.forEach((m) => {
        lines.push(`- ${m.label}: ${m.value} ${epistemicTag(m.epistemic || "DETERMINISTIC")}`);
      });
      lines.push("");
    }

    lines.push(
      `[Readiness Scale: Level ${ev.readiness.level}/5 — ${ev.readiness.levelLabel} (Score ${ev.readiness.overallScore.toFixed(2)})]`,
      `- 4 แกน: ${ev.readiness.axes.map((a) => `${a.label}=${a.score.toFixed(1)}`).join(" | ")}`,
      `- Operational Directive: ${ev.readiness.directive}`
    );
    if (ev.readiness.hardStopReason) {
      lines.push(`- [SOP / HARD GATE]: ${ev.readiness.hardStopReason}`);
    }
    lines.push("");

    if (ev.interferenceHints.length) {
      lines.push("[สัญญาณปะทะที่ตรวจพบ (Pre-computed Hints)]");
      ev.interferenceHints.forEach((h) => {
        lines.push(`- ${epistemicTag(h.epistemic || "HEURISTIC")} ${h.title}: ${h.detail}`);
      });
      lines.push("");
    }

    const appendix = CARTRIDGE.contextAppendix || null;
    const generalApp = appendix
      ? (Array.isArray(appendix.general) ? appendix.general : (typeof appendix === "string" ? [appendix] : (appendix.general ? [appendix.general] : [])))
      : [];
    if (generalApp.length) {
      lines.push(
        "[Appendix Note — Domain & Epistemic Primer]",
        ...generalApp.map((x) => `- ${x}`),
        ""
      );
    }

    lines.push(
      "(หากมีบริบทงานเดิมใน Memory หรือไฟล์ LIVING_CONTEXT ให้เชื่อมโยงรูปแบบที่เกิดซ้ำมาเทียบด้วย)",
      "",
      "ขอสรุปเป็นภาษาไทยที่กระชับ อ่านง่าย แบ่งเป็น:",
      ...(personaObj.headings || []),
      "",
      `[Audit: ${meta.id || "harness"}@${meta.ruleVersion || "0.0.0"} | Effective ${meta.effectiveDate || "—"} | SHA256 ${state.integrity.shortHash} (${state.integrity.status})]`
    );

    return lines.join("\n");
  }

  function buildStewardMarkdown(ev, redactedPromptInfo) {
    const meta = CARTRIDGE.meta || {};
    const dateIso = new Date().toISOString().slice(0, 10);
    const firstTextarea = (CARTRIDGE.inputs || []).find((f) => f.type === "textarea");
    const inquiry = String(
      state.values.inquiry || state.values.decision || (firstTextarea ? state.values[firstTextarea.id] : "") || "(ไม่ระบุโจทย์)"
    ).trim();
    const safeInquiry = scanAndRedact(inquiry, state.autoMask, CARTRIDGE.sensitivePatterns).text;
    const hintsLine = ev.interferenceHints.length
      ? ev.interferenceHints.map((h) => `${epistemicTag(h.epistemic)} ${h.title}`).join("; ")
      : "None";

    return [
      `### ${dateIso} — ${meta.title || meta.id} (Readiness ${ev.readiness.level}/5 · ${ev.readiness.overallScore.toFixed(2)})`,
      `- **Audit Stamp:** \`${meta.id}@${meta.ruleVersion}\` · Effective \`${meta.effectiveDate}\` · SHA256 \`${state.integrity.shortHash}\` (${state.integrity.status})`,
      `- **Topic (Section 3 Working Memory):** ${safeInquiry}`,
      `- **Key Deterministic Metrics:** ${ev.metrics.map((m) => `${m.label}=${m.value}`).join(", ") || "—"}`,
      `- **Detected Signals:** ${hintsLine}`,
      `- **Hard-Stop Escalation:** ${ev.readiness.hardStopReason || "None"}`,
      `- **Human Decision & Follow-up (Section 4 CO-EVOLUTION LOG):** _[กรอกการตัดสินใจของมนุษย์และผลลัพธ์จริงภายหลังเพื่อปิดลูปการเรียนรู้]_`,
      `- **DLP Mask Applied:** ${state.autoMask ? `ON (${redactedPromptInfo.total} items masked)` : "OFF (human reviewed)"}`
    ].join("\n");
  }

  /* ==========================================================================
     5. EVOLUTION SEAM: AGENTIC HARNESS VERIFIER HOOK (v2 READY)
     ========================================================================== */
  window.HARNESS_VERIFIER = {
    contract: CARTRIDGE.verifierContract || { requiredSections: ["Frame", "Warn", "Yield"], forbiddenClaims: [] },
    validate(llmResponseText, evalResult, values) {
      const text = String(llmResponseText || "");
      const lowerText = text.toLowerCase();
      const contract = this.contract || {};
      const activeEval = evalResult !== undefined ? evalResult : state.lastEval;
      const activeValues = values !== undefined ? values : state.values;
      const violations = [];

      if (!text.trim()) {
        violations.push("Empty response: please paste the LLM output before running verification");
      } else {
        (contract.requiredSections || []).forEach((sec) => {
          if (!lowerText.includes(String(sec).toLowerCase())) {
            violations.push(`Missing required section: ${sec}`);
          }
        });
        (contract.forbiddenClaims || []).forEach((phrase) => {
          if (phrase && lowerText.includes(String(phrase).toLowerCase())) {
            violations.push(`Contains forbidden overclaim: "${phrase}"`);
          }
        });
        if (
          contract.requireEscalationMentionWhenHardStop &&
          activeEval && activeEval.readiness && activeEval.readiness.hardStopReason &&
          !/(escalat|committee|อนุมัติ|หยุด|ยกระดับ|backpressure|fallback|hold\s*point)/i.test(text)
        ) {
          violations.push("Hard-Stop gate active but response lacks explicit human escalation guidance");
        }
        if (typeof contract.customValidate === "function") {
          const extra = contract.customValidate(text, activeEval, activeValues);
          if (Array.isArray(extra)) {
            extra.forEach((msg) => {
              if (msg) violations.push(String(msg));
            });
          }
        }
      }

      return {
        ok: violations.length === 0,
        violations,
        repairPrompt: violations.length
          ? `คำตอบก่อนหน้ายังไม่ครบตามสัญญา:\n- ${violations.join("\n- ")}\nกรุณาปรับแก้โดยยึดข้อมูลที่คำนวณแล้วและโครงสร้าง Frame -> Warn -> Yield เท่านั้น`
          : null
      };
    }
  };

  /* ==========================================================================
     6. DYNAMIC UI RENDERERS (PURE DOM — ZERO EXTERNAL LIBRARIES)
     ========================================================================== */
  function renderStaticShellMeta() {
    const meta = CARTRIDGE.meta || {};
    document.title = `${meta.title || "Enterprise Harness"} — Offline Neuro-Symbolic Harness`;
    $("brandMark").textContent = (meta.shortCode || "NH").slice(0, 3).toUpperCase();
    $("brandTitle").textContent = meta.title || "Enterprise Harness";
    $("brandSub").textContent = meta.subtitle || "100% Offline Neuro-Symbolic Harness";
    $("epistemicNoticeText").textContent = meta.defaultEpistemicNotice || "เครื่องมือช่วยสะท้อนคิด — ไม่ใช่การอนุมัติแทนผู้มีอำนาจ";
    $("topbarAuditPill").textContent = `${meta.id || "harness"}@${meta.ruleVersion || "0.0.0"}`;

    $("auditStampText").textContent =
      `RulePack: ${meta.id || "harness"}@${meta.ruleVersion || "0.0.0"} | Effective: ${meta.effectiveDate || "—"} | Owner: ${meta.owner || "—"} | Rules-SHA256: ${state.integrity.shortHash}`;

    const badge = $("auditVerifyBadge");
    if (state.integrity.status === "verified") {
      badge.textContent = "✓ SHA-256 VERIFIED";
      badge.className = "badge badge-ok";
    } else if (state.integrity.status === "tampered") {
      badge.textContent = "⚠ UNVERIFIED LOCAL EDIT";
      badge.className = "badge badge-sop";
    } else {
      badge.textContent = "ℹ DEV / UNSTAMPED";
      badge.className = "badge badge-heuristic";
    }
  }

  function renderPresets() {
    const bar = $("presetBar");
    const presets = CARTRIDGE.presets || [];
    if (!presets.length) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    bar.innerHTML = presets
      .map((p, i) => `<button type="button" class="chip-btn" data-preset="${i}">✦ ${esc(p.label)}</button>`)
      .join("");
  }

  function renderForm() {
    const form = $("harnessForm");
    form.innerHTML = (CARTRIDGE.inputs || []).map((f) => {
      const val = state.values[f.id];
      const hint = f.hint ? `<span class="field-hint">${esc(f.hint)}</span>` : "";

      if (f.type === "textarea") {
        return `
          <div class="field-group">
            <div class="field-label-row"><label class="field-label" for="inp_${esc(f.id)}">${esc(f.label)}</label>${hint}</div>
            <textarea class="textarea" id="inp_${esc(f.id)}" data-field="${esc(f.id)}" placeholder="${esc(f.placeholder || "")}">${esc(val)}</textarea>
          </div>`;
      }
      if (f.type === "text" || f.type === "date" || f.type === "number") {
        return `
          <div class="field-group">
            <div class="field-label-row"><label class="field-label" for="inp_${esc(f.id)}">${esc(f.label)}</label>${hint}</div>
            <input class="input" type="${esc(f.type)}" id="inp_${esc(f.id)}" data-field="${esc(f.id)}" value="${esc(val)}" placeholder="${esc(f.placeholder || "")}">
          </div>`;
      }
      if (f.type === "range") {
        const min = f.min ?? 1, max = f.max ?? 5, step = f.step ?? 1;
        const unit = f.unit ? ` ${f.unit}` : "";
        return `
          <div class="field-group">
            <div class="field-label-row">
              <label class="field-label" for="inp_${esc(f.id)}">${esc(f.label)}</label>
              <span class="range-readout" id="val_${esc(f.id)}">${esc(val)}${esc(unit)}</span>
            </div>
            <input type="range" id="inp_${esc(f.id)}" data-field="${esc(f.id)}" min="${min}" max="${max}" step="${step}" value="${esc(val)}">
            ${f.hint ? `<span class="field-hint">${esc(f.hint)}</span>` : ""}
          </div>`;
      }
      if (f.type === "select") {
        const opts = (f.options || []).map((o) =>
          `<option value="${esc(o.value)}"${String(o.value) === String(val) ? " selected" : ""}>${esc(o.label)}</option>`
        ).join("");
        return `
          <div class="field-group">
            <div class="field-label-row"><label class="field-label" for="inp_${esc(f.id)}">${esc(f.label)}</label>${hint}</div>
            <select class="select" id="inp_${esc(f.id)}" data-field="${esc(f.id)}">${opts}</select>
          </div>`;
      }
      if (f.type === "segmented") {
        const btns = (f.options || []).map((o) =>
          `<button type="button" class="seg-btn${String(o.value) === String(val) ? " active" : ""}" data-seg-field="${esc(f.id)}" data-seg-val="${esc(o.value)}">${esc(o.label)}</button>`
        ).join("");
        return `
          <div class="field-group">
            <div class="field-label-row"><span class="field-label">${esc(f.label)}</span>${hint}</div>
            <div class="seg-group">${btns}</div>
          </div>`;
      }
      if (f.type === "checkbox-group") {
        const selected = Array.isArray(val) ? val : [];
        const items = (f.options || []).map((o) => `
          <label class="check-item">
            <input type="checkbox" data-chk-group="${esc(f.id)}" value="${esc(o.value)}"${selected.includes(o.value) ? " checked" : ""}>
            <span>${esc(o.label)}</span>
          </label>`).join("");
        return `
          <div class="field-group">
            <div class="field-label-row"><span class="field-label">${esc(f.label)}</span>${hint}</div>
            <div class="check-list">${items}</div>
          </div>`;
      }
      return "";
    }).join("");
  }

  function renderPersonaTabs() {
    const mount = $("personaTabs");
    mount.innerHTML = personaKeys.map((key) => {
      const p = CARTRIDGE.personas[key];
      const active = key === state.persona;
      return `<button type="button" class="c-tab${active ? " active" : ""}" data-persona="${esc(key)}" aria-selected="${active}">${esc(p.label)}</button>`;
    }).join("");
  }

  function renderAllOutputs() {
    const ev = runDeterministicEngine();
    const rd = ev.readiness;

    // 1. Readiness card
    const axesHtml = rd.axes.map((a) => {
      const pct = Math.round((a.score / 5) * 100);
      return `
        <div class="axis-card">
          <div class="axis-top"><span>${esc(a.label)}</span><b>${a.score.toFixed(1)} / 5</b></div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <div class="axis-sub">${esc(a.sub || "")}</div>
        </div>`;
    }).join("");

    $("readinessMount").innerHTML = `
      <div class="readiness-hero">
        <span class="lvl-pill lvl-${rd.level}">Level ${rd.level}/5 &middot; ${esc(rd.levelLabel)}</span>
        <div class="score-big">${rd.overallScore.toFixed(2)}<small> / 5.0</small></div>
      </div>
      ${rd.hardStopReason ? `<div class="hard-stop-box">⛔ [SOP / HARD GATE] ${esc(rd.hardStopReason)}</div>` : ""}
      <div class="directive-box"><strong>Operational Directive:</strong> ${esc(rd.directive)}</div>
      <div class="axes-grid">${axesHtml}</div>
    `;

    // 2. Metrics & Interference Rules
    $("metricsMount").innerHTML = ev.metrics.map((m) => {
      const cls = m.epistemic === "SOP" ? "badge-sop" : (m.epistemic === "HEURISTIC" ? "badge-heuristic" : "badge-calc");
      return `
        <div class="metric-box">
          <span class="metric-label">${esc(m.label)}</span>
          <span class="metric-val">${esc(m.value)}</span>
          <span class="badge ${cls}">${epistemicTag(m.epistemic || "DETERMINISTIC")}</span>
        </div>`;
    }).join("");

    if (ev.interferenceHints.length) {
      $("rulesMount").innerHTML = ev.interferenceHints.map((h) => {
        const cls = h.epistemic === "SOP" ? "badge-sop" : (h.epistemic === "DETERMINISTIC" ? "badge-calc" : "badge-heuristic");
        return `
          <div class="rule-item sev-${esc(h.severity || "warn")}">
            <div class="rule-head">
              <span>${esc(h.id ? `${h.id} · ` : "")}${esc(h.title)}</span>
              <span class="badge ${cls}">${epistemicTag(h.epistemic || "HEURISTIC")}</span>
            </div>
            <div>${esc(h.detail)}</div>
          </div>`;
      }).join("");
    } else {
      $("rulesMount").innerHTML = `<div class="rule-item sev-ok">✦ ไม่พบสัญญาณปะทะหรือเงื่อนไข Hard-Stop จากข้อมูลปัจจุบัน</div>`;
    }

    // 3. Inline SVG Visual Slots
    const slots = CARTRIDGE.svgSlots || [];
    if (slots.length) {
      $("svgPanel").classList.remove("hidden");
      $("svgSlotsMount").innerHTML = slots.map((slot) => `
        <div class="svg-slot-box">
          <h3 class="svg-slot-title">${esc(slot.title)}</h3>
          ${typeof slot.render === "function" ? slot.render(ev.svgData, ev) : ""}
        </div>`).join("");
    } else {
      $("svgPanel").classList.add("hidden");
    }

    // 4. Context Console + DLP Pre-Copy Redaction Gate
    const rawPrompt = buildRawPrompt(ev);
    const dlp = scanAndRedact(rawPrompt, state.autoMask, CARTRIDGE.sensitivePatterns);
    $("promptPreview").textContent = dlp.text;

    const dlpEl = $("dlpStatus");
    if (dlp.total > 0) {
      const detail = Object.entries(dlp.counts).map(([k, v]) => `${k}:${v}`).join(", ");
      dlpEl.textContent = state.autoMask
        ? `⚠ Auto-Masked ${dlp.total} รายการ (${detail})`
        : `⚠ พบข้อมูลอ่อนไหว ${dlp.total} รายการ (${detail}) — ปิด Mask อยู่!`;
      dlpEl.classList.add("has-redactions");
    } else {
      dlpEl.textContent = "✓ ไม่พบข้อมูลอ่อนไหวตามแพทเทิร์น DLP";
      dlpEl.classList.remove("has-redactions");
    }

    const len = dlp.text.length;
    const copilotNote = state.host === "copilot" ? (len <= 2500 ? " · ✓ Copilot Budget" : " · ⚠ >2,500 chars") : "";
    $("promptCharMeta").textContent = `~${len.toLocaleString("en-US")} chars${copilotNote}`;

    // Anti-Garbage-In signal (domain-agnostic check on primary narrative textarea)
    const warnBar = $("inputQualityWarn");
    const warnTxt = $("inputQualityWarnText");
    const warnBtn = $("btnWarnOpenGuide");
    if (warnBar && warnTxt) {
      const primaryTa = (CARTRIDGE.inputs || []).find((f) => f.type === "textarea");
      if (primaryTa) {
        const taVal = String(state.values[primaryTa.id] || "").trim();
        if (taVal.length === 0) {
          warnTxt.textContent = `⚠ ยังไม่ได้กรอกช่อง "${primaryTa.label}" — AI จะสแกนจุดบอดแฝงได้จำกัด`;
          warnBar.classList.remove("hidden");
        } else if (taVal.length < 25) {
          warnTxt.textContent = `⚠ ช่อง "${primaryTa.label}" ค่อนข้างสั้น (${taVal.length} ตัวอักษร) — ลองเล่าบริบทเพิ่มเพื่อให้ AI จับจุดบอดได้แม่นขึ้น`;
          warnBar.classList.remove("hidden");
        } else {
          warnBar.classList.add("hidden");
        }
        if (warnBtn) {
          warnBtn.classList.toggle("hidden", !(CARTRIDGE.userGuide && typeof CARTRIDGE.userGuide === "object"));
        }
      } else {
        warnBar.classList.add("hidden");
      }
    }
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg);
    } catch (_) {
      showToast("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาเลือกข้อความแล้วกด Ctrl+C");
    }
  }

  /* ==========================================================================
     7. BOOTSTRAP & EVENT WIRING
     ========================================================================== */
  function bindEvents() {
    $("btnTheme").addEventListener("click", () => {
      state.theme = state.theme === "paper" ? "ink" : "paper";
      document.documentElement.setAttribute("data-theme", state.theme);
      $("btnTheme").setAttribute("aria-pressed", String(state.theme === "ink"));
      $("btnTheme").textContent = state.theme === "ink" ? "◐ Slate-Ink" : "◐ Paper";
    });

    $("btnPrint").addEventListener("click", () => window.print());

    $("btnClearSession").addEventListener("click", () => {
      resetValuesToDefaults();
      renderForm();
      renderAllOutputs();
      if ($("verifierInput")) $("verifierInput").value = "";
      if ($("verifierResult")) {
        $("verifierResult").innerHTML = "";
        $("verifierResult").className = "verifier-result hidden";
      }
      if ($("btnCopyRepair")) $("btnCopyRepair").classList.add("hidden");
      showToast("ล้างข้อมูลเซสชันใน RAM เรียบร้อยแล้ว");
    });

    $("presetBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset]");
      if (!btn) return;
      const preset = (CARTRIDGE.presets || [])[Number(btn.dataset.preset)];
      if (!preset || !preset.values) return;
      resetValuesToDefaults();
      Object.entries(preset.values).forEach(([k, v]) => {
        state.values[k] = Array.isArray(v) ? [...v] : v;
      });
      renderForm();
      renderAllOutputs();
      showToast(`โหลดตัวอย่าง: ${preset.label}`);
    });

    $("harnessForm").addEventListener("input", (e) => {
      const target = e.target;
      if (target.dataset.field) {
        const id = target.dataset.field;
        const field = (CARTRIDGE.inputs || []).find((f) => f.id === id);
        if (field && field.type === "range") {
          state.values[id] = Number(target.value);
          const readout = $("val_" + id);
          if (readout) readout.textContent = `${target.value}${field.unit ? " " + field.unit : ""}`;
        } else if (field && field.type === "number") {
          const raw = String(target.value ?? "").trim();
          state.values[id] = raw === "" ? "" : (Number.isFinite(Number(raw)) ? Number(raw) : "");
        } else {
          state.values[id] = target.value;
        }
        renderAllOutputs();
      }
    });

    $("harnessForm").addEventListener("change", (e) => {
      const target = e.target;
      if (target.dataset.chkGroup) {
        const id = target.dataset.chkGroup;
        const checked = [...$("harnessForm").querySelectorAll(`input[data-chk-group="${id}"]:checked`)].map((n) => n.value);
        state.values[id] = checked;
        renderAllOutputs();
      } else if (target.dataset.field && target.tagName === "SELECT") {
        state.values[target.dataset.field] = target.value;
        renderAllOutputs();
      }
    });

    $("harnessForm").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-seg-field]");
      if (!btn) return;
      const id = btn.dataset.segField;
      const val = btn.dataset.segVal;
      const field = (CARTRIDGE.inputs || []).find((f) => f.id === id);
      state.values[id] = field && field.numeric ? Number(val) : val;
      $("harnessForm").querySelectorAll(`[data-seg-field="${id}"]`).forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderAllOutputs();
    });

    $("personaTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-persona]");
      if (!btn) return;
      state.persona = btn.dataset.persona;
      renderPersonaTabs();
      renderAllOutputs();
    });

    $("hostTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-host]");
      if (!btn) return;
      state.host = btn.dataset.host;
      $("hostTabs").querySelectorAll("[data-host]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderAllOutputs();
    });

    $("chkAutoMask").addEventListener("change", (e) => {
      state.autoMask = Boolean(e.target.checked);
      renderAllOutputs();
    });

    $("btnCopyPrompt").addEventListener("click", () => {
      copyToClipboard($("promptPreview").textContent, "คัดลอก Prompt สำหรับ AI แล้ว!");
    });

    $("btnCopySteward").addEventListener("click", () => {
      if (!state.lastEval) return;
      const rawPrompt = buildRawPrompt(state.lastEval);
      const dlp = scanAndRedact(rawPrompt, state.autoMask, CARTRIDGE.sensitivePatterns);
      const md = buildStewardMarkdown(state.lastEval, dlp);
      copyToClipboard(md, "คัดลอก Steward Log (.md) สำหรับ living-context-steward แล้ว!");
    });

    let lastRepairPrompt = "";
    const btnRunVerify = $("btnRunVerify");
    const btnCopyRepair = $("btnCopyRepair");
    const btnClearVerify = $("btnClearVerify");
    const verifierInput = $("verifierInput");
    const verifierResult = $("verifierResult");

    if (btnRunVerify && verifierInput && verifierResult) {
      btnRunVerify.addEventListener("click", () => {
        const res = window.HARNESS_VERIFIER.validate(verifierInput.value, state.lastEval, state.values);
        lastRepairPrompt = res.repairPrompt || "";
        if (res.ok) {
          verifierResult.className = "verifier-result v-pass";
          verifierResult.innerHTML = "<strong>✓ PASS (Mechanical Check)</strong> — ครบโครงสร้าง Frame/Warn/Yield, ไม่พบคำต้องห้าม และผ่านกฎตรวจของตลับ (กรุณาให้มนุษย์ตรวจความถูกต้องเชิงเนื้อหาขั้นสุดท้ายเสมอ)";
          if (btnCopyRepair) btnCopyRepair.classList.add("hidden");
        } else {
          verifierResult.className = "verifier-result v-fail";
          const items = res.violations.map((v) => `<li>${esc(v)}</li>`).join("");
          verifierResult.innerHTML = `<strong>⚠ พบ ${res.violations.length} ประเด็นที่ยังไม่ครบตามสัญญา:</strong><ul>${items}</ul>`;
          if (btnCopyRepair) btnCopyRepair.classList.remove("hidden");
        }
      });
    }
    if (btnCopyRepair) {
      btnCopyRepair.addEventListener("click", () => {
        if (!lastRepairPrompt) return;
        copyToClipboard(lastRepairPrompt, "คัดลอก Repair Prompt กลับไปให้ AI แก้ไขแล้ว!");
      });
    }
    if (btnClearVerify && verifierInput && verifierResult) {
      btnClearVerify.addEventListener("click", () => {
        verifierInput.value = "";
        verifierResult.innerHTML = "";
        verifierResult.className = "verifier-result hidden";
        lastRepairPrompt = "";
        if (btnCopyRepair) btnCopyRepair.classList.add("hidden");
      });
    }

    const openGuide = () => {
      const modal = $("guideModal");
      if (modal) modal.classList.remove("hidden");
    };
    const closeGuide = () => {
      const modal = $("guideModal");
      if (modal) modal.classList.add("hidden");
    };

    const btnGuide = $("btnUserGuide");
    if (btnGuide) btnGuide.addEventListener("click", openGuide);
    const btnWarnGuide = $("btnWarnOpenGuide");
    if (btnWarnGuide) btnWarnGuide.addEventListener("click", openGuide);
    const btnClose = $("btnCloseGuide");
    if (btnClose) btnClose.addEventListener("click", closeGuide);
    const btnCloseBottom = $("btnCloseGuideBottom");
    if (btnCloseBottom) btnCloseBottom.addEventListener("click", closeGuide);
    const modal = $("guideModal");
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeGuide();
      });
    }
    if (typeof window.addEventListener === "function") {
      window.addEventListener("keydown", (e) => {
        if (e && e.key === "Escape") closeGuide();
      });
    }
  }

  function renderUserGuide() {
    const guide = CARTRIDGE.userGuide;
    const btn = $("btnUserGuide");
    const modal = $("guideModal");
    if (!btn || !modal) return;
    if (!guide || typeof guide !== "object") {
      btn.classList.add("hidden");
      return;
    }

    btn.textContent = guide.buttonLabel || "📖 คู่มือวิธีใช้";
    btn.classList.remove("hidden");
    if ($("guideModalTitle")) $("guideModalTitle").textContent = guide.title || "คู่มือวิธีใช้";
    if ($("guideModalSub")) $("guideModalSub").textContent = guide.subtitle || "";
    if ($("guideModalFooterNote")) $("guideModalFooterNote").textContent = guide.footerNote || "";

    const parts = [];
    if (guide.corePrinciple) {
      parts.push(`<div class="guide-core-box"><strong>หลักการสำคัญ:</strong> ${esc(guide.corePrinciple)}</div>`);
    }

    (guide.sections || []).forEach((sec) => {
      if (!sec) return;
      const inner = [];
      if (sec.heading) inner.push(`<h3>${esc(sec.heading)}</h3>`);
      if (sec.lead) inner.push(`<p class="guide-lead">${esc(sec.lead)}</p>`);
      if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
        const ths = sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join("");
        const trs = sec.table.rows
          .map((row) => `<tr>${(row || []).map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
          .join("");
        inner.push(`<div class="guide-table-wrap"><table class="guide-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
      }
      if (Array.isArray(sec.items) && sec.items.length) {
        const tag = sec.ordered ? "ol" : "ul";
        const lis = sec.items.map((item) => {
          if (typeof item === "string") return `<li>${esc(item)}</li>`;
          const lbl = item.label ? `<strong>${esc(item.label)}:</strong> ` : "";
          return `<li>${lbl}${esc(item.text || "")}</li>`;
        }).join("");
        inner.push(`<${tag} class="guide-list">${lis}</${tag}>`);
      }
      if (sec.callout && sec.callout.text) {
        const tone = sec.callout.tone ? ` tone-${esc(sec.callout.tone)}` : "";
        const lbl = sec.callout.label ? `<strong>${esc(sec.callout.label)}:</strong> ` : "";
        inner.push(`<div class="guide-callout${tone}">${lbl}${esc(sec.callout.text)}</div>`);
      }
      parts.push(`<section class="guide-section">${inner.join("")}</section>`);
    });

    if ($("guideModalBody")) $("guideModalBody").innerHTML = parts.join("");
  }

  // Expose pure test helpers for headless verification without touching DOM internals
  window.__HARNESS_KERNEL__ = {
    sha256Hex,
    scanAndRedact,
    runDeterministicEngine,
    buildRawPrompt,
    buildStewardMarkdown,
    getState: () => state
  };

  resetValuesToDefaults();
  renderStaticShellMeta();
  renderUserGuide();
  renderPresets();
  renderForm();
  renderPersonaTabs();
  renderAllOutputs();
  bindEvents();
})();

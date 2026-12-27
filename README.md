# ⟡ Lumei Enterprise Harness Template

**100% Offline Neuro-Symbolic Enterprise Harness Template** — แยกสถาปัตยกรรมออกเป็น **Immutable Kernel** (ท่อส่งข้อมูล, เกราะ DLP, ตัวตรวจ SHA-256, AI Context Console) และ **Swappable Domain Cartridge** (กฎและสูตรคำนวณเฉพาะโดเมน) สำหรับสร้างเครื่องมือช่วยตัดสินใจในองค์กรแบบ **Zero-Backend · Zero-CDN · Model-Agnostic**

> **Core Principle (ทางสายกลาง):** โค้ด Pure JS คุมความแม่นยำ เลข และขอบเขต (`Symbolic Brain`) · มนุษย์คุมเจตจำนง การคัดกรอง และสิทธิ์ตัดสินใจสุดท้าย (`Human Sovereign Yield`) · LLM ช่วยสังเคราะห์มุมมองและท้าทายสมมติฐาน (`Neural Brain`)

![Neuro-Symbolic Enterprise Harness Architecture (TH)](./docs/assets/Neuro-Symbolic_Enterprise_Harness_THA.jpeg)

<details>
<summary>🌐 English Architecture Overview (คลิกเพื่อดูแผนภาพเวอร์ชันภาษาอังกฤษ)</summary>

![Neuro-Symbolic Enterprise Harness Architecture (EN)](./docs/assets/Neuro-Symbolic_Enterprise_Harness_ENG.jpeg)

</details>

> **หมายเหตุแผนภาพ (Illustrative Diagram Note):** แผนภาพด้านบนสรุปภาพรวมสถาปัตยกรรมเพื่อความเข้าใจอย่างรวดเร็ว — ในโค้ดจริง `Heikkilä ISI ≥ 24` จัดเป็น **`[SOP / HARD GATE]` (`GATE-05`)**, `Anti-Garbage-In` เป็นคำเตือนแบบไม่บล็อกการคัดลอก, และ **`Post-Flight Verifier` (`HARNESS_VERIFIER`)** เปิดใช้งานเป็นลิ้นชักพับเก็บได้ใต้ AI Context Console ให้ผู้ใช้กดวางคำตอบจาก AI กลับมาตรวจตามสัญญาได้ทันทีแบบออฟไลน์

---

## ไฟล์พร้อมเปิดใช้งานทันที (`dist/`)

| ไฟล์ (100% Offline Single-File HTML) | การใช้งาน (สำหรับผู้ใช้งานทั่วไป) | รายละเอียดเชิงระบบ |
| :--- | :--- | :--- |
| **[`dist/blank-enterprise-harness.html`](./dist/blank-enterprise-harness.html)** | **ช่วยหัวหน้างานและผู้เชี่ยวชาญเฉพาะทาง** สร้างเครื่องมือช่วยคัดกรองและตัดสินใจประจำแผนกได้เองโดยไม่ต้องมีพื้นฐาน IT **ด้วยวิธี** เริ่มจากไฟล์แม่แบบเปล่าไฟล์เดียวที่เปิดบนคอมพิวเตอร์ได้โดยไม่ง้อเน็ต พร้อมระบบช่วยซ่อนข้อมูลลับก่อนส่งต่อให้ AI ช่วยคิด | **Blank Starter Template:** เปิดดูหรือแก้เฉพาะบล็อก `<!-- CARTRIDGE_START -->` ภายในไฟล์เดียวเพื่อขึ้นโดเมนใหม่ทันที |
| **[`dist/erm-decision-aid.html`](./dist/erm-decision-aid.html)** | **ช่วยผู้บริหารและเจ้าของโครงการ** ชะลอการด่วนตัดสินใจและมองเห็นจุดเสี่ยงที่ถอยกลับไม่ได้ก่อนอนุมัติงานใหญ่ **ด้วยวิธี** เทียบระดับความเสี่ยงกับเกณฑ์หยุดบังคับส่งต่อผู้มีอำนาจอย่างตรงไปตรงมา ต่างจากการถาม AI ตรงๆ ที่มักคล้อยตามผู้ถาม พร้อมซ่อนชื่อโครงการและข้อมูลติดต่อให้อัตโนมัติ | **Pilot #1 — ERM / GRC Strategic Decision Aid:** ตัวอย่างจริงพร้อม 5×5 Risk Heat Matrix, 4-Axis Radar, 5 Interference Rules, Hard-Stop Gate, DLP Auto-Mask และ M365 Copilot Mode |
| **[`dist/jsea-process-safety.html`](./dist/jsea-process-safety.html)** | **ช่วยหัวหน้างานและทีมความปลอดภัยทั่วไป** จับ "จุดบอดอันตราย" และทบทวนมาตรการป้องกันก่อนเริ่มงานเสี่ยง **ด้วยวิธี** ใช้เกณฑ์หยุดงานสากลคู่กับคู่มือเล่าบริบทหน้างาน ช่วยให้ได้ตาราง JSEA ที่รัดกุมกว่าการถาม AI เปล่าๆ แม้ยังไม่ได้ใส่ระเบียบเฉพาะโรงงาน และยังชี้จุดที่องค์กรควรต่อยอดเพิ่มให้ด้วย | **Showcase #1 (Before) — JSEA Safety & Safeguard Challenge (General Baseline · `v1.5.2`):** ตัวอย่างสาธิตแบบ **Zero-Local-Context** พร้อมปุ่มคู่มือวิธีใช้, Anti-Garbage-In Warning และ Stateless AI Primer เพื่อการศึกษาและทำ Pilot Run |
| **[`dist/jsea-petrochemical-site.html`](./dist/jsea-petrochemical-site.html)** | **ช่วยทีมหน้างานและวิศวกรโรงงานปิโตรเคมี** ดักจับอันตรายเฉพาะทางก่อนเปิดระบบ ล้างถัง หรือเดินเครื่องหลังซ่อม (เช่น คราบไฟลุกเอง ก๊าซพิษก้นบ่อ อะไหล่ผิดสเปก หรือทีมงานล้าเกิน 12 ชม.) **ด้วยวิธี** ฝังกฎหยุดงานเฉพาะทางปิโตรเคมีและคู่มือกรอกข้อมูลไว้ในไฟล์เดียว พร้อมล็อกป้าย "ห้ามเริ่มงาน" จนกว่าผู้มีอำนาจจะตรวจหลักฐานครบ ต่างจากรุ่นทั่วไปที่อิงเกณฑ์สากลอย่างเดียว | **Showcase #2 (After) — JSEA Petrochemical Site Edition (`v2.0.2` · OKF 17-SKU):** ต่อยอดผ่าน **Stage 3 Human Calibration** ฝัง SCE Multiplier (`1.5x/1.2x/1.0x`), 7 Hard Gates (`GATE-01..07`), API 579 `RSF < 0.90`, `ISI ≥ 24`, ปุ่มคู่มือ Input Awareness และ DLP เฉพาะไซต์ 5 รูปแบบ |
| **[`dist/boardroom-voice-briefing.html`](./dist/boardroom-voice-briefing.html)** | **ช่วยเลขานุการบริษัท ฝ่ายกลยุทธ์ และผู้เตรียมสไลด์ผู้บริหาร** แปลงเอกสารพรีรีดยาวๆ ให้เป็นสคริปต์พูดที่คมชัดและพร้อมอัดเสียงโดยไม่ให้ AI แอบตัดสินใจแทนบอร์ด **ด้วยวิธี** แยกโหมดวาระตัดสินใจบอร์ดกับโหมดสื่อสารวัฒนธรรมองค์กร (Section 14A), จับช่องว่างผู้รับผิดชอบ/คำโอ้อวดไร้ความเสี่ยง, ล็อกคำอ่านเฉพาะทาง, และตรวจสคริปต์ขากลับจาก AI ได้ในไฟล์เดียวโดยไม่ง้อเน็ต | **Showcase #3 — Boardroom Voice & Culture Briefing Harness (`v1.1.0`):** สังเคราะห์จาก `BoardroomVoiceAgent` v3.0 + Section 14A + 8 BRP Patterns (`>=2` anchors, `triggers_backpressure: false`), แยก `Pre-Read` vs `Draft Script Audit`, พจนานุกรมคำอ่าน, DLP รหัสวาระ/ดีล และ Post-Flight Verifier |

---

## Showcase Evolution: General Baseline (`v1.5.2`) → Site-Calibrated Petrochemical (`v2.0.2`)

คู่ไฟล์ [`dist/jsea-process-safety.html`](./dist/jsea-process-safety.html) และ [`dist/jsea-petrochemical-site.html`](./dist/jsea-petrochemical-site.html) จัดทำขึ้นเป็น **Illustrative Examples (ตัวอย่างสาธิตเพื่อการศึกษาและทำ Pilot Run)** ให้เห็นวิวัฒนาการของสถาปัตยกรรม *Immutable Kernel + Swappable Domain Cartridge* ครบทั้ง 2 ระยะโดยไม่ต้องแก้โค้ด Kernel เลย:

- **ขั้นที่ 1 · Zero-Local-Context (`v1.5.2`):** ใช้กฎความปลอดภัยสากล (`GATE-01..03`) + ปุ่มคู่มือ Input Awareness + `contextAppendix` (Stateless AI Primer) เพื่อพิสูจน์ว่าแม้ยังไม่มี SOP เฉพาะโรงงาน AI ที่เพิ่งเปิดแชตใหม่ก็คัดกรองจุดบอด ท้าทาย Hierarchy of Controls และชี้ `[LOCAL CONTEXT HOOKS]` ได้ทันที
- **ขั้นที่ 2 · Site-Calibrated Reference (`v2.0.2` · OKF 17-SKU):** แสดงผลลัพธ์หลังผ่าน **Stage 3 Human Calibration Gate** โดยย้ายเกณฑ์ฟิสิกส์ปิโตรเคมีลงฝั่ง Pure-JS Deterministic Brain (`1.5x/1.2x/1.0x` SCE Multiplier, 7 Hard-Stop Gates `GATE-01..07`, คำนวณสัดส่วนลดความดัน `MAWP_r` เมื่อ `RSF < 0.90`, ตรวจ `ISI ≥ 24`, ปุ่มคู่มือ Input Awareness, DLP Mask 5 รูปแบบเฉพาะไซต์ และคุม `M365 Copilot ≤ 2,500 chars`)
- **ขอบเขตการใช้งาน (Educational & Pilot Notice):** ตัวอย่างทั้งสองจัดทำขึ้นเพื่อการศึกษา การสาธิตสถาปัตยกรรม และการทดลองนำร่อง (Pilot Run) เท่านั้น **ไม่ใช่** SOP ประจำโรงงาน และ **ห้ามใช้แทน** ใบอนุญาตทำงาน (PTW), PSSR, MOC หรือการอนุมัติความปลอดภัยโดยผู้มีอำนาจ

---

## โครงสร้างโปรเจกต์ (Hybrid Authoring Model)

```text
├── AGENTS.md                        # กติกา 3-Phase Cartridge Factory สำหรับ Coding Agent ที่ mount repo นี้
├── kernel/                          # Immutable Kernel (ไม่ต้องแก้เมื่อเพิ่มโดเมนใหม่)
│   ├── shell.html                   # โครงหน้าเว็บ + จุดเสียบ CARTRIDGE + ปุ่มคู่มือ/Modal + Post-Flight Verifier + Print layout
│   ├── theme.css                    # Enterprise Paper / Slate-Ink (WCAG AA) + AI Console
│   └── kernel.js                    # Pure-JS SHA-256, DLP Gate, Session-Only RAM, Context Bridge + Appendix/Guide Seam, Post-Flight Verifier
├── prompts/                         # โมดูลเสริม Cartridge Factory (Rule & Epistemology Extractor)
│   ├── MASTER_DEEP_RESEARCH_PROMPT.md  # แม่แบบ Deep Research 7 หมวด แมป 1:1 เข้าป้ายของ Kernel
│   └── CARTRIDGE_COMPILER_PROMPT.md    # แม่แบบแปลงรายงาน Deep Research -> cartridge.js พร้อม Human Gate
├── cartridges/                      # Swappable Domain Cartridges
│   ├── blank/cartridge.js           # โครงเปล่าเริ่มต้นสำหรับโดเมนใหม่
│   ├── erm-decision-aid/            # Pilot #1: ERM / GRC Risk & Strategic Decision Aid
│   │   ├── cartridge.js
│   │   └── SPEC.md
│   ├── jsea-process-safety/         # Showcase #1: JSEA General Baseline (Zero-Local-Context v1.5.2)
│   │   ├── cartridge.js
│   │   └── SPEC.md
│   ├── jsea-petrochemical-site/     # Showcase #2: JSEA Petrochemical Site Edition (OKF 17-SKU v2.0.2)
│   │   ├── cartridge.js
│   │   └── SPEC.md
│   └── boardroom-voice-briefing/    # Showcase #3: Boardroom Voice & Section 14A Culture Briefing (v1.1.0)
│       ├── cartridge.js
│       └── SPEC.md
├── scripts/
│   └── pack_harness.py              # Python 3 stdlib packer + ประทับ RULES_SHA256
├── tests/
│   └── test_harness.py              # Automated verification (SHA-256, DLP, Hard-Stop, Copilot, Appendix, Verifier)
├── SPEC_TEMPLATE.md                 # Executable Architectural Spec เปล่าสำหรับออกแบบโดเมนใหม่
├── docs/assets/                     # แผนภาพสถาปัตยกรรม (TH / EN) สำหรับประกอบ README
└── dist/                            # ไฟล์เดี่ยวพร้อมใช้งานออฟไลน์ 100%
```

---

## เกราะป้องกันสำหรับงานองค์กร (Strict Enterprise Defaults)

1. **Zero-Leak Client Boundary & DLP Pre-Copy Redaction Gate:** ประมวลผลทั้งหมดในเบราว์เซอร์ เปิด **Auto-Mask** เป็นค่าเริ่มต้น (ตรวจจับ Thai National ID 13 หลัก, Email, เบอร์โทร, IPv4, เลขยาว 10–16 หลัก และ `sensitivePatterns` เฉพาะโดเมน) พร้อมแสดงจำนวนจุดที่ถูก Mask ก่อนคัดลอก *(หมายเหตุ: เป็นด่านช่วยเตือน ไม่ใช่ตัวแทน Corporate DLP)*
2. **Shared-Device Hygiene (`Session-Only RAM`):** ไม่เขียน `localStorage` หรือ `sessionStorage` โดยค่าเริ่มต้น ปิดแท็บข้อมูลหายทันที พร้อมปุ่ม **`🧹 Clear Session`** สำหรับคอมพิวเตอร์ใช้งานร่วมกัน
3. **Pure-JS SHA-256 Rule Integrity & Audit Stamp:** สคริปต์ `pack_harness.py` ประทับ `RULES_SHA256` ของบล็อกกฎลงในไฟล์บิลด์ และ Kernel ตรวจสอบซ้ำตอนเปิดด้วย Pure-JS SHA-256 (ทำงานได้แม้เปิดผ่าน `file://`) หากมีการแก้กฎในเครื่องโดยไม่บิลด์ใหม่จะแจ้ง **`⚠ UNVERIFIED LOCAL EDIT`** ทันที
4. **Epistemic Clarity (แยกชั้นความน่าเชื่อถือ):** ติดป้ายชัดเจนทุกบรรทัดระหว่าง **`[SOP / HARD GATE]`** (กฎแข็งบังคับหยุด/ยกระดับ), **`[DETERMINISTIC CALC]`** (สูตรคำนวณจากโค้ด) และ **`[HEURISTIC]`** (ข้อสะท้อนคิด)
5. **Multi-LLM Host Switch & Stateless AI Primer:** สลับระหว่าง **`🌐 General LLM`** (ChatGPT / Claude / Gemini + Steward Memory Hook) กับ **`🏢 M365 Copilot`** (BLUF กระชับคุมความยาว `≤ 2,500 chars` + Abstention Guardrail) พร้อมจุดเสียบ **`contextAppendix`** ให้แต่ละ Cartridge แนบ Primer สั้นๆ สำหรับ AI ที่เพิ่งเปิดแชตใหม่โดยไม่มีบริบทเดิม
6. **Portable Memory & Post-Flight Verifier Loop:** ปุ่ม **`📝 คัดลอก Steward Log (.md)`** ส่งออกเข้ากับ **[living-context-steward](https://github.com/rujirawanich-visarut/living-context-steward)** (`3. Working Memory` / `4. CO-EVOLUTION LOG`) พร้อมลิ้นชักพับเก็บได้ **`✓ Post-Flight Verifier`** (`window.HARNESS_VERIFIER.validate()` + optional `customValidate` hook) ให้วางคำตอบจาก AI กลับมาตรวจโครงสร้าง `Frame/Warn/Yield`, คำต้องห้าม, Escalation Gate และกฎเฉพาะโดเมนพร้อมคัดลอก `Repair Prompt` ได้ทันทีในหน้าเว็บออฟไลน์

---

## Cartridge Factory: สร้างโดเมนใหม่ใน 4 ขั้น (Deep Research → Human Calibration → Code)

```text
Stage 1: Intent ──► Stage 2: Deep Research ──► Stage 3: Human Calibration ──► Stage 4: Compile & Pack
(AGENTS.md)          (Rule Extractor 7 หมวด)    (User ปรับจูนตาม SOP จริง)      (cartridge.js + dist/*.html)
```

1. **Stage 1 · กำหนดโจทย์ (Intent Intake):** เปิด repo นี้ใน Coding Agent (AGY / Codex / Claude Code) แล้วบอกโดเมนที่ต้องการ — Agent จะอ่าน [`AGENTS.md`](./AGENTS.md) และช่วยกรอก [`prompts/MASTER_DEEP_RESEARCH_PROMPT.md`](./prompts/MASTER_DEEP_RESEARCH_PROMPT.md) ให้ตรงบริบทหน้างานของคุณ
2. **Stage 2 · สกัดตรรกะด้วย Deep Research:** นำ Prompt 7 หมวดไปรันใน Gemini / ChatGPT / Perplexity Deep Research เพื่อให้ได้เอกสารฐานความรู้ที่แยกชั้น `[DETERMINISTIC CALC]`, `[SOP / HARD GATE]`, `[HEURISTIC]`, `4-Axis × 5-Level Readiness`, `DLP Regex` และจุด `[NEEDS_ORG_CALIBRATION]` ครบพร้อมอ้างอิง
3. **Stage 3 · Human Contextualization Gate:** ส่งรายงานวิจัยกลับให้ Coding Agent พร้อม [`prompts/CARTRIDGE_COMPILER_PROMPT.md`](./prompts/CARTRIDGE_COMPILER_PROMPT.md) — Agent จะหยุดสร้าง **ตารางปรับจูน 1 หน้า** ให้คุณปรับแก้เกณฑ์ Risk Appetite, Hard-Stop Gate, และชื่อผู้มีอำนาจให้ตรงกับ SOP จริงขององค์กรก่อนเขียนโค้ด
4. **Stage 4 · Compile, Pack & Verify:** หลังคุณยืนยัน Agent จะสร้าง `cartridges/<slug>/SPEC.md` + `cartridge.js` แล้วบิลด์และตรวจรับอัตโนมัติ (Python 3 stdlib ล้วน):
   ```bash
   python3 scripts/pack_harness.py --all
   python3 -m unittest discover -s tests -v
   ```

---

## Companion Ecosystem

- **[BoardroomVoiceAgent](https://github.com/rujirawanich-visarut/BoardroomVoiceAgent)** — ต้นแบบสถาปัตยกรรม Pre-Decision Clarity Layer, Non-Overridable Semantic Backpressure, Human Accountability Lock, Section 14A Culture Talk และคลัง 8 Boardroom Decision Patterns ที่นำมาสร้างเป็น `dist/boardroom-voice-briefing.html`
- **[JSEA](https://github.com/rujirawanich-visarut/JSEA)** — แรงบันดาลใจและฐานแนวคิดด้าน Process Safety JSEA (`Hazard Blind-Spot Mapper` + `Safeguard Challenge Assistant`) ที่สาธิตแนวทางยกระดับจาก General Baseline ไปสู่ระบบคัดกรองความปลอดภัยเชิงลึกเมื่อมี Local Context ของโรงงานจริง
- **[lumei-pocket-oracle](https://github.com/rujirawanich-visarut/lumei-pocket-oracle)** — ต้นแบบสถาปัตยกรรม Neuro-Symbolic Offline HTML & Context Bridge
- **[living-context-steward](https://github.com/rujirawanich-visarut/living-context-steward)** — Portable Human-Owned Memory & SHA-256 Governed Co-Evolution Harness

---

## License

- **MIT License** — © 2026 Visarut Rujirawanich (สะอาด ปลอด dependency ภายนอก พร้อมให้องค์กรนำไป fork และต่อยอดได้ทันที)

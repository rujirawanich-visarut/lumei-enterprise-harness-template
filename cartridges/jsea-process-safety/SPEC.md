# JSEA Safety & Safeguard Challenge (General Baseline) — Offline Neuro-Symbolic Harness Specification

> **Executable Architectural Spec:** ข้อกำหนดระดับปฏิบัติการสำหรับสร้าง `cartridges/jsea-process-safety/cartridge.js` และบิลด์เป็น Single-File Offline HTML ผ่าน `python3 scripts/pack_harness.py --all` (รุ่น **General Reference Baseline — Zero-Local-Context Edition** เพื่อแสดงศักยภาพของการคัดกรอง JSEA ด้วยหลักความปลอดภัยสากลแม้ยังไม่มี Local SOP และชี้จุด `[LOCAL CONTEXT HOOKS]` ให้แต่ละองค์กรนำไปต่อยอด Calibrate เองได้)

- **Cartridge ID:** `jsea-process-safety` | **Rule Version:** `v1.5.1` | **Effective Date:** `2026-12-27`
- **Rule Owner:** `Safety / Operations Supervisor & Permit Issuing Authority (ปรับเป็นตำแหน่งจริงเมื่อทำ Local Calibration)` | **Authority Scope:** `Advisory / Decision Aid (Non-Approving)`
- **Runtime Contract:** 100% Offline Single-File HTML · Pure Vanilla JS · Zero CDN · Zero Backend · Session-Only RAM Default · DLP Auto-Mask ON

---

## 1. Purpose & Non-Goals (Epistemic Boundary)
- **ทำอะไร (Scope):** แปลงข้อมูลงานทั่วไป (งานซ่อมบำรุง, ระบบท่อ, ไฟฟ้า, ที่สูง, พื้นที่อับอากาศ) → เป็นค่าคำนวณเชิงกำหนด (`Inherent Exposure`, `Residual Index`), สัญญาณ `[SOP / HARD GATE]` สากล (`GATE-01..03`), คะแนนความพร้อม 4 แกน, แผนภาพ SVG ออฟไลน์ และ Context Prompt ที่พร้อมส่งต่อเข้า Enterprise LLM / M365 Copilot ภายใต้ DLP Auto-Mask พร้อมชี้จุด `[LOCAL CONTEXT HOOKS]` ที่องค์กรสามารถต่อเติม SOP/เกณฑ์เฉพาะพื้นที่ได้ในอนาคต
- **ห้ามทำอะไร (Non-Goals):** ห้ามใช้แทนใบอนุญาตทำงาน (Permit to Work: PTW), ห้ามประกาศว่างาน "ปลอดภัย 100%" หรือ "อนุมัติเริ่มงาน", ห้ามอ้างว่าวาล์วหรือสวิตช์เดี่ยวเพียงพอสำหรับงานพลังงานสูง/สารพิษ, และห้ามให้ LLM คำนวณตัวเลขหรือลดทอนคำเตือนเอง
- **Human Sovereign Gate:** `Safety / Operations Supervisor & Permit Issuing Authority` เป็นผู้มีอำนาจสุดท้ายในการยกเลิก Hold Point และลงนาม PTW เสมอ

---

## 2. Deterministic Inputs & Data Tables (`DATA`)

| Input ID | Type | Unit / Range | Omit When Empty? | Epistemic Source |
| :--- | :--- | :--- | :---: | :--- |
| `jobScope` | `textarea` | Free text | No | `User Intent` |
| `siteContext` | `text` | Free text | Yes | `Optional Local Context` |
| `hazardSeverity` | `range` | `1–5` | No | `Universal Severity Scale` |
| `energyScale` | `range` | `1–5` | No | `Energy / Exposure Scale` |
| `psiCompleteness` | `range` | `1–5` | No | `Technical Info / SDS / Drawings` |
| `isolationLevel` | `segmented` | `1 / 3 / 5` | No | `Energy Isolation Standard` |
| `safeguardLayering` | `range` | `1–5` | No | `Hierarchy of Controls` |
| `fieldVerification` | `range` | `1–5` | No | `Direct Field Check & Rescue` |
| `criticalFlags` | `checkbox-group` | Multi-select (`GATE-01..03`, `HEURISTIC`) | Yes | `Universal Red Flags` |

- **Domain-Specific Sensitive Patterns (DLP Auto-Mask):**
  - `PTW_WO_REF`: `/\b(?:PTW|WO|MOC|JSA|JSEA)[-_ ]?\d{4,10}\b/gi` → `[REDACTED_PERMIT]`
  - `PID_DRAWING`: `/\b(?:P&ID|PID|DWG)[-_ ]?[A-Z0-9-]{4,16}\b/gi` → `[REDACTED_DRAWING]`
  - `EQUIP_TAG`: `/\b[A-Z]{1,3}-\d{3,4}[A-Z]?\b/g` → `[REDACTED_TAG]`

---

## 3. Deterministic Calculations & 5 Universal Interference Rules (`ENGINE`)
- **Hard Formulas (Pure JS — LLM ห้ามคำนวณเอง):**
  - `Inherent Exposure = hazardSeverity × energyScale` (`1–25`)
  - `Residual Index = Math.max(1, inherent - safeguardLayering * 2)` (`1–25`)
- **5 Interference Rules (แยกป้าย `[SOP / HARD GATE]` vs `[HEURISTIC]` ชัดเจน):**
  1. **`GATE_01_UNKNOWN_HAZARD`** (`[SOP / HARD GATE]`): เลือก `unknown_hazard` หรือ `psiCompleteness <= 1` → ล็อก Level 1 (`STOP_AND_ESCALATE`)
  2. **`GATE_02_NO_POSITIVE_ISOLATION`** (`[SOP / HARD GATE]`): เลือก `high_energy_no_isolation` โดยที่ `isolationLevel < 5` → ล็อก Level 1 (`STOP_AND_ESCALATE`)
  3. **`GATE_03_UNTESTED_FIELD_RESCUE`** (`[SOP / HARD GATE]`): เลือก `untested_confined_space` หรือ (`hazardSeverity >= 4` และ `fieldVerification <= 1`) → ล็อก Level 1 (`STOP_AND_ESCALATE`)
  4. **`HEURISTIC_HIDDEN_DEPENDENCY`** (`[HEURISTIC]`): เลือก `admin_ppe_only` หรือ `safeguardLayering <= 2` เมื่อ `inherent >= 12` → เตือน Common-Cause Failure / พึ่งพา PPE เกินเหตุ
  5. **`HEURISTIC_PROXY_VS_DIRECT_CHECK`** (`[HEURISTIC]`): เลือก `proxy_measurement_bias` → เตือนห้ามใช้ค่าอ้างอิงจากระบบหรือประสบการณ์เดิมแทนการตรวจวัดตรงจุดปฏิบัติงานจริง

---

## 4. 4-Axis Readiness Scale (`1–5`, Equal Weight)

| Axis | Deterministic Input | Scoring Rubric (`1.0–5.0`) | Hard-Stop Override? |
| :--- | :--- | :--- | :---: |
| **1. Technical Info & Evidence** | `psiCompleteness` + `unknown_hazard` | `1.0–5.0` (ลดเมื่อข้อมูลเทคนิคไม่ครบหรือยังไม่ยืนยันชนิดอันตราย) | No |
| **2. Isolation & Energy** | `isolationLevel` + `Residual Index` | ล็อก `1.0` ทันทีเมื่อติด Hard Stop; มิฉะนั้นคำนวณจาก `isolationLevel` และ `Residual Index` | **Yes** |
| **3. Safeguard Layering** | `safeguardLayering` + `admin_ppe_only` | `1.0–5.0` (ลดเมื่อพึ่งพา Admin/PPE หรือขาดเกราะซ้ำซ้อน) | No |
| **4. Field & Rescue** | `fieldVerification` + `untested_confined_space` | `1.0–5.0` (ลดเมื่อยังไม่ตรวจวัดหน้างานจริง/ขาดแผนกู้ภัย) | No |

---

## 5. Inline SVG Visual Slots (`SVG_SLOTS`)
- **Slot 1 (`jseaExposureMatrixSvg`):** 5×5 Hazard Severity × Energy/Scale Matrix แสดงจุด `Inherent ○ → Residual ●` ด้วย CSS Variables รองรับทั้งธีม Paper และ Slate-Ink
- **Slot 2 (`jseaReadinessRadarSvg`):** 4-Axis JSEA Readiness Radar (`Info`, `Isolation`, `Safeguards`, `Field`)

---

## 6. Context Bridge (`Lens, Not Cage` + Stateless AI Appendix Note + 3 Personas)
- **4 Cross-System Lens Rules (`<= 4` ข้อสั้นๆ):**
  1. ยึดค่า Exposure และป้าย `[SOP / HARD GATE]` (`GATE-01/02/03`) จากโค้ดเป็นฐาน ห้ามคำนวณใหม่หรือลดระดับเตือนเอง
  2. แยกสถานะข้อความเป็น `FACT`, `AI_HYPOTHESIS`, และ `EVIDENCE_GAP` เสมอ — หากข้อมูลเทคนิคหรือผลวัดหน้างานขาดให้หยุดและระบุสิ่งที่ต้องตรวจ
  3. ท้าทาย Safeguard ตาม Hierarchy of Controls และความเป็นอิสระของเกราะ (ห้ามใช้ PPE/ค่าอ้างอิงแทนการตัดแยกและวัดจริง)
  4. ระบุ `[LOCAL CONTEXT HOOKS]` สั้นๆ ว่าหากองค์กรเติม SOP/เกณฑ์เฉพาะพื้นที่ใดเพิ่ม จะปิดช่องว่างหน้างานได้แม่นขึ้น และคงสิทธิ์อนุมัติไว้ที่มนุษย์เท่านั้น
- **Stateless AI Appendix Note (`contextAppendix` — สำหรับ AI ที่เพิ่งตื่นและไม่เคยเห็น Repo/SOP มาก่อน):**
  - `general`: 5 ข้อ Self-contained Primer (Zero-Local-Context Discipline, 5-Vector Blind-Spot Scan, Hierarchy/Common-Cause Challenge, Hard-Stop Table Hold-Point Rule, และ Concrete Local Context Hooks)
  - `copilot`: 2 บรรทัดกระชับภายใต้เพดาน `<= 2,500 chars`
- **3 Personas (`Frame → Warn → Yield`):**
  - **`field_jsa` (👷 FIELD_JSA Supervisor):** ตาราง JSEA 4 ช่อง + Hold Points + จุดที่ควรเติม Local Context หน้างาน
  - **`technical_review` (🔬 TECHNICAL_REVIEW Red-Team):** ท้าทาย Isolation, Common-Cause Failure, Proxy-Data Bias + จุดต่อขยาย Local Context
  - **`management` (🛡️ MANAGEMENT Gatekeeper):** สรุปความเสี่ยงหลัก Hold Point และเงื่อนไข Go/No-Go ก่อนลงนาม PTW

---

## 7. Verification & Acceptance Test Cases (Mandatory Before Release)
1. **Hard-Stop Case (`GATE-01/02/03`):** งาน Confined Space / Tank Cleaning ที่มี `unknown_hazard` / `high_energy_no_isolation` / `untested_confined_space` → ล็อก Level 1 + ขึ้น `[SOP / HARD GATE]`
2. **Nominal / Ready Case (Zero Local Context):** `siteContext=""`, `psiCompleteness=5`, `isolationLevel=5`, `safeguardLayering=5`, `fieldVerification=5`, `criticalFlags=[]` → Level 4–5 + 0 Hard Stops + ไม่มี `undefined`
3. **DLP Redaction Case:** ใส่ Email, เบอร์โทร, `PTW-202604`, `DWG-402A`, `TK-402` → ถูก Auto-Mask ครบก่อน Copy
4. **Audit SHA-256 Parity Case:** `window.__EXPECTED_RULES_SHA256__` ใน `dist/jsea-process-safety.html` ตรงกับ `hashlib.sha256` ของ `cartridge.js`
5. **Stateless AI Appendix, Copilot Budget & Verifier Seam Case:** โหมด `general` มี `[Appendix Note — Domain & Epistemic Primer]`, โหมด `copilot` มี `[Appendix]` และยาว `<= 2,500 chars`, Steward Markdown ดึง `jobScope` ได้ถูกต้อง, และ `window.HARNESS_VERIFIER.validate()` จับคำต้องห้ามได้ครบ

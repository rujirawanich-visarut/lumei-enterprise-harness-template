# Boardroom Voice & Culture Briefing Harness — Offline Neuro-Symbolic Specification

> **Executable Architectural Spec:** อ้างอิงสถาปัตยกรรม `BoardroomVoiceAgent` v3.0 + Section 14A (Executive Culture / Alignment Talk & Recorded Async TTS) + 8 Curated Boardroom Decision Patterns (`BRP-STRATEGY-01` .. `BRP-ORG-08`) แปลงเป็น Offline Single-File Enterprise Harness พร้อมแยก Pre-Read vs Draft Script Audit และ Post-Flight Verifier

- **Cartridge ID:** `boardroom-voice-briefing` | **Rule Version:** `v1.1.0` | **Effective Date:** `2026-12-27`
- **Rule Owner:** `Corporate Secretary / Executive Sponsor / Board Chair` | **Authority Scope:** `Advisory / Pre-Decision Aid (Non-Approving)`
- **Runtime Contract:** 100% Offline Single-File HTML · Pure Vanilla JS · Zero CDN · Zero Backend · Session-Only RAM Default · DLP Auto-Mask ON · Collapsible Post-Flight Verifier

---

## 1. Purpose & Non-Goals (Epistemic Boundary)
- **ทำอะไร (Scope):** แปลงพรีรีดวาระบอร์ดหรือเนื้อหาสไลด์ผู้บริหาร (1 วาระ / 1 สไลด์ต่อรอบ) เป็นค่าคำนวณเชิงกำหนด (Decision Gravity, Stakes×Control Exposure, 4-Axis Readiness, 4-State Gate Protocol `PASS | REPAIR | FALLBACK | BACKPRESSURE`, 8-BRP Candidate Pattern Orientation) พร้อม Prompt สำหรับโหมด **Boardroom Decision** และ **Section 14A Culture TTS** รวมถึงตรวจคำตอบขากลับผ่าน **Post-Flight Verifier**
- **ห้ามทำอะไร (Non-Goals):** ห้ามเลือก Option แทนบอร์ด, ห้ามเขียนมติอนุมัติแทนผู้มีอำนาจ (`Human Accountability Lock`), ห้ามกลบความไม่แน่นอนเป็น Certainty Theater, ห้ามใช้การจับคู่ BRP Pattern เพียงอย่างเดียวมาลั่น Semantic Backpressure, และห้ามแต่งตัวเลขฐานหรือข้อกำหนดองค์กรที่ไม่มีในต้นฉบับ
- **Scope Boundary (Single-Slide / Single-Agenda):** ออกแบบสำหรับ 1 วาระหรือ 1 สไลด์ต่อรอบเพื่อให้คุมงบ `M365 Copilot <= 2,500 chars` และรักษา Immutable Kernel; สำหรับเด็คหลายสไลด์แบบผสม (เช่น Executive Cut + Engineering Cut) ให้รันทีละสไลด์/ทีละคัต หรือใช้ `General LLM` แล้วติดป้ายคัตกำกับในเนื้อหา
- **Human Sovereign Gate:** อำนาจปลดล็อก Semantic Backpressure และลงมติตัดสินใจอยู่ที่ `Corporate Secretary / Executive Sponsor / Board Chair` เท่านั้น

---

## 2. Deterministic Inputs & Data Tables (`DATA`)

| Input ID | Type | Unit / Range | Omit When Empty? | Epistemic Source |
| :--- | :--- | :--- | :---: | :--- |
| `briefingMode` | `segmented` | `board_decision` / `culture_talk` | No | `User Intent` |
| `inputKind` | `segmented` | `raw_source` (Pre-Read) / `draft_script` (Audit TTS) | No | `Workflow Stage` |
| `deckRole` | `select` | `Introduce` / `Explain` / `Challenge` / `Transition` / `Demonstrate` / `Invite Decision` | No | `SOP / Section 14A` |
| `briefInput` | `textarea` | Free text (Pre-Read / Slide Content / Draft Script) | No | `Source Document` |
| `boardContext` | `text` | Free text (Agenda / Deal / Committee ID) | Yes | `Context (DLP Masked)` |
| `pronunciationGlossary` | `text` | Free text (`Term=Pronunciation`, e.g. `Lumei=ลูเม่ย`) | Yes | `Bilingual TTS Glossary` |
| `targetMinutes` | `number` | `0.5–15.0` นาที | Yes | `TTS Pacing Target` |
| `decisionStakes` | `range` | `1–5` | No | `Self-Assessed` |
| `controlExposure` | `range` | `1–5` | No | `Self-Assessed` |
| `evidenceClarity` | `range` | `1–5` | No | `Self-Assessed` |
| `accountabilityClarity` | `range` | `1–5` | No | `SOP / Self-Assessed` |
| `optionSymmetry` | `range` | `1–5` | No | `Self-Assessed` |
| `ttsReadiness` | `range` | `1–5` | No | `Self-Assessed` |
| `governanceFlags` | `checkbox-group` | Multi-select (`GATE-01..04`, `culture_blame_tone`, `informational_only`) | Yes | `Checklist` |

- **Calibratable Cadence & Limits (`CARTRIDGE.data`):**
  - `thaiCharsPerMin: 600` · `enWordsPerMin: 125` · `maxTtsLineChars: 180` · `defaultCultureMaxMinutes: 3.5`
- **Domain-Specific Sensitive Patterns (DLP Auto-Mask):**
  - รหัสวาระ/คณะกรรมการ/มติ: `\b(?:BD|MC|IC|EXCO|AGENDA|RES)[-_]?\d{2,10}[A-Z]?\b` → `[REDACTED_BOARD_ID]`
  - รหัสโครงการ/ดีล/งบลงทุน/สัญญา: `\b(?:PRJ|DEAL|CAPEX|NDA|CNT)[-_]?[A-Z0-9-]{2,14}\b` → `[REDACTED_DEAL_ID]`

---

## 3. Deterministic Calculations & Interference Rules (`ENGINE`)
- **Hard Formulas (Pure JS — LLM ห้ามคำนวณเอง):**
  - `Inherent Exposure = decisionStakes × controlExposure` (`1–25`; Low `<=6`, Medium `7–12`, High `13–18`, Critical `>=19`, Hard Cutoff `>=20`)
  - `Residual Exposure = max(1, round(Inherent × (1 - ((evidenceClarity + accountabilityClarity) / 2 - 1) × 0.14)))`
  - `Estimated Spoken Minutes = (thaiChars / 600) + (enWords / 125) + (sum([PAUSE X.Xs]) / 60)`
  - **Source vs Draft Separation (`inputKind`):**
    - `raw_source`: ไม่ฟ้อง `overTime` / `>180c` / `[PAUSE 3.0s]` เป็น `REPAIR` — ส่ง `targetMinutes` เป็นเป้าหมายย่อให้ LLM แต่ยังคงตรวจ `GATE-01..04`, `8-BRP`, OCR typo และโทนตำหนิผู้ฟัง
    - `draft_script`: ตรวจครบทั้ง `overTime`, บรรทัดยาว `>180c`, `[PAUSE 3.0s]` (ห้ามใน Culture Talk, `<=1` ใน Boardroom และเฉพาะ `High` Gravity), คำถามติดกัน `>2`, และสัญลักษณ์โค้ด/CLI ดิบ
  - `8-BRP Orientation`: จับคู่ `BRP-STRATEGY-01` .. `BRP-ORG-08` เมื่อพบ `>= 2` independent anchors เท่านั้น และบังคับ `triggers_backpressure = false` เสมอ
  - `4-State Gate Protocol`: `FALLBACK` (GATE-02) → `BACKPRESSURE` (GATE-01/03/04) → `REPAIR` (TTS/Tone issues หรือ Readiness `<= 2.5`) → `PASS`

---

## 4. 4-Axis Readiness Scale (`1–5`, Equal Weight)

| Axis | Deterministic Input | Scoring Rubric (`1.0–5.0`) | Hard-Stop Override? |
| :--- | :--- | :--- | :---: |
| **1. Evidence & Baseline** | `evidenceClarity` | `1` ขาด Fact/Baseline ชัดเจน → `5` แยก Fact/Assumption/Inference ครบ | No |
| **2. Accountability & Governance** | `accountabilityClarity` + `GATE-01..04` | `1` ขาด Owner/Halt Rule หรือชน Hard Gate → `5` ระบุ Owner, Gate, Halt Rule ครบ | Yes |
| **3. Trade-Off & Option Symmetry** | `optionSymmetry` | `1` มีทางเลือกเดียว/Fake Win-Win → `5` เห็น Options + Downside + Walk-Away ชัด | No |
| **4. Spoken / TTS Calibration** | `ttsReadiness` + Draft TTS / Tone checks | `1` ยาว/ตำหนิผู้ฟัง/Pause ผิดโหมด/OCR เพี้ยน → `5` กระชับ `<=180 chars` ถูกจังหวะ | No |

---

## 5. Inline SVG Visual Slots (`SVG_SLOTS`)
- **Slot 1 (`boardGravityMatrixSvg`):** 5×5 Decision Stakes × Control Exposure Matrix (Raw ○ → Residual ●)
- **Slot 2 (`boardReadinessRadarSvg`):** 4-Axis Boardroom Briefing Readiness Radar (`Evidence`, `Governance`, `Trade-Off`, `TTS/Tone`)

---

## 6. Context Bridge & Post-Flight Verifier (`Lens, Not Cage` + 3 Personas + Closed-Loop Verify)
- **3 Personas (`Frame → Warn → Yield`):** `🎙️ Voice Producer`, `🧭 Culture TTS Coach`, `🛡️ Governance Challenger`
- **Host Profiles:** `General LLM` (Full Context + Bilingual Technical TTS Normalization) · `M365 Copilot` (`<= 2,500 chars` compact BLUF)
- **Post-Flight Verifier (`window.HARNESS_VERIFIER` + `customValidate`):**
  - ตรวจ `Frame`/`Warn`/`Yield`, `forbiddenClaims` (case-insensitive), Escalation guidance เมื่อติด Hard-Stop
  - ตรวจเฉพาะโดเมนใน `customValidate`: `[PAUSE 3.0s]` count/mode/gravity, บรรทัดพูด `> "..."` `<= 180 chars`, raw CLI/code syntax ในบรรทัดพูด, คำสะกด OCR, และคำถามต่อเนื่อง `<= 2` ข้อในโหมด Culture Talk พร้อมปุ่มคัดลอก `Repair Prompt`

---

## 7. Verification & Acceptance Test Cases (Mandatory Before Release)
1. **Raw Source vs Draft Script Separation (`OBS-01`):** วาง Pre-Read ยาว 2,000+ อักขระไทยพร้อม `targetMinutes = 2` ในโหมด `raw_source` → ต้องไม่ฟ้อง `overTime` และไม่ลด `Gate` เป็น `REPAIR`
2. **Draft Script `<=180c` & `[PAUSE 3.0s]` Bounds (`OBS-02`):** โหมด `draft_script` จับบรรทัด `>180c`, `[PAUSE 3.0s]` 2 จุดใน Boardroom, และ `[PAUSE 3.0s]` ใน Medium/Low Gravity ได้ครบ
3. **Pause-Summed Duration & Calibrated Cadence (`OBS-03`):** `[PAUSE 1.5s]` 10 จุดบวกเพิ่ม `+0.25 min` เข้า `estMinutes` จริง
4. **Pronunciation Glossary & Raw Code Syntax (`OBS-04`):** `pronunciationGlossary` ถูก `omitIfEmpty` เมื่อว่าง และโหมด `draft_script` + `customValidate` จับ `./gate.sh` / `0=PASS` ได้
5. **Hard-Stop (`GATE-01..04`), 8-BRP (`>=2` anchors), DLP & M365 Copilot Budget (`<= 2,500 chars`):** ผ่านครบทุก `3 Presets × 3 Personas`
6. **Post-Flight Verifier UI & Case-Insensitive `forbiddenClaims` (`OBS-06`):** จับ `"The final decision is"` (T ใหญ่), `[PAUSE 3.0s]` ผิดโหมด, และบรรทัดพูด `>180c` พร้อมสร้าง `repairPrompt` ถูกต้อง

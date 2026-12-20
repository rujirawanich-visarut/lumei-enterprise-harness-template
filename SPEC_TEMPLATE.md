# <DOMAIN_NAME> — Offline Neuro-Symbolic Harness Specification

> **Executable Architectural Spec:** กรอกครบทั้ง 7 หมวดนี้แล้วส่งให้ทีมพัฒนาหรือ AI Coding Agent สร้างเป็น `cartridges/<slug>/cartridge.js` และบิลด์ด้วย `python3 scripts/pack_harness.py --cartridge <slug>` ได้ทันทีโดยไม่หลุดสถาปัตยกรรม

- **Cartridge ID:** `<slug>` | **Rule Version:** `v1.0.0` | **Effective Date:** `YYYY-MM-DD`
- **Rule Owner:** `<Role / Department>` | **Authority Scope:** `Advisory / Decision Aid (Non-Approving)`
- **Runtime Contract:** 100% Offline Single-File HTML · Pure Vanilla JS · Zero CDN · Zero Backend · Session-Only RAM Default · DLP Auto-Mask ON

---

## 1. Purpose & Non-Goals (Epistemic Boundary)
- **ทำอะไร (Scope):** `<ระบุว่าแปลงอินพุตหน้างานอะไร -> เป็นตัวเลขคำนวณ + สัญญาณปะทะ + บริบท Prompt อะไร>`
- **ห้ามทำอะไร (Non-Goals):** `<เช่น ห้ามใช้แทนใบอนุญาตทำงาน (PTW), ห้ามถือว่าคะแนน 4/5 คือการอนุมัติงบ, ห้ามให้ LLM แต่งตัวเลขใหม่>`
- **Human Sovereign Gate:** `<ระบุตำแหน่งผู้มีอำนาจตัดสินใจสุดท้าย และเงื่อนไขที่บังคับ Hard Stop / Escalate>`

---

## 2. Deterministic Inputs & Data Tables (`DATA`)

| Input ID | Type | Unit / Range | Omit When Empty? | Epistemic Source |
| :--- | :--- | :--- | :---: | :--- |
| `inquiry` | `textarea` | Free text | No | `User Intent` |
| `context` | `text` | Free text | Yes | `Context` |
| `<metric_1>` | `range / number / select / segmented` | `<1–5>` | No | `Measured / SOP / Self-Assessed` |
| `<flags>` | `checkbox-group` | Multi-select | Yes | `Checklist` |

- **Domain-Specific Sensitive Patterns (DLP Auto-Mask):** `<ระบุ Regex รหัสภายใน เช่น รหัสอุปกรณ์โรงงาน / เลขสัญญา / รหัสลูกค้า>`

---

## 3. Deterministic Calculations & 5 Interference Rules (`ENGINE`)
- **Hard Formulas (Pure JS — LLM ห้ามคำนวณเอง):**
  - `<สูตร 1 เช่น Inherent = L × I>`
  - `<สูตร 2>`
- **5 Interference Rules (Pre-computed Hints — แยกป้าย `[SOP / HARD GATE]` vs `[HEURISTIC]` ชัดเจน):**
  1. **`RULE_1`** (`[SOP / HARD GATE]`): `<เงื่อนไข -> บังคับ Hard Stop / Escalate>`
  2. **`RULE_2`** (`[HEURISTIC]`): `<เงื่อนไข -> สัญญาณปะทะ/อคติ>`
  3. **`RULE_3`** (`[HEURISTIC]`): `<เงื่อนไข -> สัญญาณปะทะ/อคติ>`
  4. **`RULE_4`** (`[HEURISTIC]`): `<เงื่อนไข -> จุดบอดหน้างาน>`
  5. **`RULE_5`** (`[HEURISTIC]`): `<เงื่อนไข -> คานงัด/ทางออกทดลองวงจำกัด>`

---

## 4. 4-Axis Readiness Scale (`1–5`, Equal Weight)

| Axis | Deterministic Input | Scoring Rubric (`1.0–5.0`) | Hard-Stop Override? |
| :--- | :--- | :--- | :---: |
| **1. `<Axis 1>`** | `<...>` | `<...>` | No |
| **2. `<Axis 2>`** | `<...>` | `<...>` | Yes / No |
| **3. `<Axis 3>`** | `<...>` | `<...>` | No |
| **4. `<Axis 4>`** | `<...>` | `<...>` | No |

- **Scale Labels & Operational Directives:**
  - **Level 1:** `Hard Stop / Escalate` — `<คำสั่งปฏิบัติการ>`
  - **Level 2:** `High Caution` — `<คำสั่งปฏิบัติการ>`
  - **Level 3:** `Conditional Review` — `<คำสั่งปฏิบัติการ>`
  - **Level 4:** `Ready with Guardrails` — `<คำสั่งปฏิบัติการ>`
  - **Level 5:** `High-Confidence / Low-Friction` — `<คำสั่งปฏิบัติการ>`

---

## 5. Inline SVG Visual Slots (`SVG_SLOTS`)
- **Slot 1 (`<id>`):** `<เช่น 5×5 Matrix / 4-Axis Radar / Threshold Curve — Pure SVG, Dual-theme CSS vars>`
- **Slot 2 (`<id>`, optional):** `<...>`

---

## 6. Context Bridge (`Lens, Not Cage` + 3 Personas + Multi-LLM Host Profile)
- **4 Cross-System Lens Rules (`<= 4` ข้อสั้นๆ):**
  1. `<ยึดตัวเลขและป้าย [SOP / HARD GATE] จากโค้ด ห้ามคำนวณใหม่>`
  2. `<...>`
  3. `<...>`
  4. `<...>`
- **3 Personas (`Frame → Warn → Yield` + กลไก System 2):**
  - **`<Persona 1>`:** `<Tone + Cognitive Mechanism>` → `1) ... (Frame)` / `2) ... (Warn)` / `3) ... (Yield)`
  - **`<Persona 2>`:** `<Tone + Cognitive Mechanism>` → `1) ... (Frame)` / `2) ... (Warn)` / `3) ... (Yield)`
  - **`<Persona 3>`:** `<Tone + Cognitive Mechanism>` → `1) ... (Frame)` / `2) ... (Warn)` / `3) ... (Yield)`
- **Host Profiles:**
  - `General LLM`: Full context + Steward/Memory hook
  - `M365 Copilot`: BLUF compact contract (`<= 2,500 chars`) + strict abstention guardrail

---

## 7. Verification & Acceptance Test Cases (Mandatory Before Release)
1. **Hard-Stop Case:** `<อินพุต -> ต้องล็อก Level 1 + ขึ้น [SOP / HARD GATE]>`
2. **Nominal / Ready Case:** `<อินพุต -> ต้องได้ Level 4–5 + 0 false warnings>`
3. **Empty Optional Input Case:** `<เว้นช่อง omitIfEmpty -> ห้ามมี undefined ใน Prompt>`
4. **DLP Redaction Case:** `<ใส่ email / Thai ID / phone / IP / รหัสเฉพาะ -> ถูก Auto-Mask ก่อน Copy>`
5. **Audit SHA-256 Tamper Case:** `<แก้ตัวเลขใน cartridgeScript 1 ตัวโดยไม่ repack -> ต้องแจ้ง ⚠ UNVERIFIED LOCAL EDIT>`
6. **Steward Export & Verifier Seam Case:** `<ส่งออก Markdown เข้ากับ living-context-steward + window.HARNESS_VERIFIER.validate() ตรวจจับ missing section / forbidden claim ได้>`

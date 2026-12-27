# JSEA Petrochemical Process Safety (Site-Specific OKF 17-SKU Edition) — Offline Neuro-Symbolic Harness Specification

> **Executable Architectural Spec:** ข้อกำหนดระดับปฏิบัติการสำหรับ `cartridges/jsea-petrochemical-site/cartridge.js` (`v2.0.0`) และบิลด์เป็น Single-File Offline HTML ผ่าน `python3 scripts/pack_harness.py --all` — ต่อยอดจาก `jsea-process-safety` (`v1.5.1` General Baseline) ด้วยการ Calibrate เกณฑ์ฟิสิกส์และ Process Safety จาก OKF 17 SKUs (`SYS_CAL_001`) ผ่าน Stage 3 Human Calibration Gate

- **Cartridge ID:** `jsea-petrochemical-site` | **Rule Version:** `v2.0.1` | **Effective Date:** `2026-12-27`
- **Rule Owner:** `Site Process Safety (PSM) Lead & ISBL Area Authority` | **Authority Scope:** `Advisory / Process Safety Pre-Work Decision Aid (Non-Approving)`
- **Runtime Contract:** 100% Offline Single-File HTML · Pure Vanilla JS · Zero CDN · Zero Backend · Session-Only RAM Default · DLP Auto-Mask ON

---

## 1. Purpose & Non-Goals (Epistemic Boundary)
- **ทำอะไร (Scope):** แปลงข้อมูลงานปิโตรเคมี ISBL/OSBL (ประเภทงาน, หมวดอุปกรณ์ SCE `1.5x/1.2x/1.0x`, ความรุนแรง/พลังงาน, ค่า Optional `Heikkilä ISI` และ `API 579-1 RSF`, ระดับการตัดแยก, ชั้น Safeguard, ความพร้อมหน้างาน และธงวิกฤต 17 SKUs) → เป็นค่าคำนวณเชิงกำหนด (`Raw/Adjusted Exposure`, `Residual Index`, `MAWP Rerating Ratio`), กฎแข็ง `[SOP / HARD GATE]` 7 ข้อ (`GATE-01..07`), คะแนนความพร้อม 4 แกน, แผนภาพ SVG ออฟไลน์ และ Context Prompt ที่แนบ Stateless AI Primer (`contextAppendix`) พร้อมส่งต่อเข้า General LLM หรือ M365 Copilot (`<= 2,500 chars`) ภายใต้ DLP Auto-Mask
- **ห้ามทำอะไร (Non-Goals):** ห้ามใช้แทนใบอนุญาตทำงาน (PTW), PSSR, MOC, หรือ API 579 Engineering Assessment อย่างเป็นทางการ; ห้ามประกาศว่างานปลอดภัย 100% หรืออนุมัติเริ่มงาน; ห้ามอนุญาต Dry Air Purge ในระบบ Pyrophoric FeS, การเดินเครื่องที่ความดันเดิมเมื่อ `RSF < 0.90`, การอ้าง RIK โดยเปลี่ยนสเปกวัสดุ/$C_v$, การข้าม MOC ชั่วคราว หรือการใช้น้ำประปา/คลอไรด์ `> 50 ppm` ทำ Hydrotest สเตนเลส 304/316
- **Human Sovereign Gate:** `Site Process Safety (PSM) Lead & ISBL Area Authority` เป็นผู้มีอำนาจสุดท้ายในการยกเลิก Hold Point และลงนาม PTW/PSSR/MOC เสมอ

---

## 2. Deterministic Inputs & Data Tables (`DATA`)

| Input ID | Type | Unit / Range | Omit When Empty? | Epistemic Source |
| :--- | :--- | :--- | :---: | :--- |
| `jobScope` | `textarea` | Free text | No | `User Intent` |
| `siteContext` | `text` | Free text (Unit/PTW/P&ID/Tag) | Yes | `Optional Site Context` |
| `workCategory` | `select` | 5 Petrochemical Categories | No | `Work Classification` |
| `equipmentClass` | `segmented` | `1.5` (Cat A) / `1.2` (Cat B) / `1.0` (Cat C) | No | `AST_REL_003 (SCE)` |
| `hazardSeverity` | `range` | `1–5` | No | `Hazard Severity` |
| `energyScale` | `range` | `1–5` | No | `Energy / Inventory` |
| `isiScore` | `number` | `0–40` (Optional, Cutoff `>= 24`) | Yes | `ISD_ISI_001 (Heikkilä)` |
| `rsfValue` | `number` | `0.00–1.00` (Optional, Cutoff `< 0.90`) | Yes | `AST_FFS_002 (API 579-1)` |
| `psiCompleteness` | `range` | `1–5` | No | `PSI / SOL / SDS` |
| `isolationLevel` | `segmented` | `1 / 3 / 5` | No | `PHYS_THE_001 / HUM_OPS_002` |
| `safeguardLayering` | `range` | `1–5` | No | `Hierarchy of Controls` |
| `fieldVerification` | `range` | `1–5` | No | `Field Check & Rescue` |
| `criticalFlags` | `checkbox-group` | Multi-select (`GATE-01..07`, `HEURISTIC`) | Yes | `OKF 17-SKU Red Flags` |

- **Domain-Specific Sensitive Patterns (DLP Auto-Mask — 5 Patterns):**
  - `PTW_WO_REF`: `/\b(?:PTW|WO|MOC|JSA|JSEA)[-_ ]?\d{4,10}\b/gi` → `[REDACTED_PERMIT]`
  - `PID_DRAWING`: `/\b(?:P&ID|PID|DWG)[-_ ]?(?=[A-Z0-9-]*\d)[A-Z0-9-]{3,16}\b/gi` → `[REDACTED_DRAWING]`
  - `EQUIP_TAG`: `/\b[A-Z]{1,3}-\d{3,4}[A-Z]?\b/g` → `[REDACTED_TAG]`
  - `PSM_DOC_REF`: `/\b(?:PSSR|PHA|HAZOP|LOPA|CMMS|RBI)[-_ ]?(?=[A-Z0-9-]*\d)[A-Z0-9-]{2,12}\b/gi` → `[REDACTED_PSM_REF]`
  - `UNIT_AREA_CODE`: `/\b(?:UNIT|ISBL|OSBL|AREA)[-_ ]?\d{1,4}[A-Z]?\b/gi` → `[REDACTED_UNIT]`

---

## 3. Deterministic Calculations & 7 Hard-Stop Gates (`ENGINE`)
- **Hard Formulas (Pure JS — LLM ห้ามคำนวณใหม่):**
  - `Raw Inherent = hazardSeverity × energyScale` (`1–25`)
  - `Adjusted Exposure = Math.min(25, Math.round(Raw Inherent × equipmentMultiplier))` (`1.5x / 1.2x / 1.0x`)
  - `Residual Index = Math.max(1, Math.min(25, Adjusted Exposure - safeguardLayering * 2))` (`1–25`)
  - `API 579-1 MAWP Rerating Ratio` (เมื่อกรอก `rsfValue < 0.90`): `Math.round((rsfValue / 0.90) * 100)%` (`MAWP_r / MAWP`)
- **7 Site-Specific `[SOP / HARD GATE]` Rules (ชนข้อใดข้อหนึ่ง → ล็อก Level 1 `STOP_AND_ESCALATE`, รวมรหัสทั้งหมดไว้ใน `hardStopReason` เสมอ):**
  1. **`GATE-01` Unknown Hazard / Chemical Incompatibility (`PHYS_RAG_002` / `GOV_COMP_001`):** `unknown_chem_incompat` หรือ `psiCompleteness <= 1`
  2. **`GATE-02` No Positive Isolation / Trapped Liquid (`PHYS_THE_001` / `HUM_OPS_002`):** (`line_break_trapped` หรือ `workCategory === "line_breaking"`) โดยที่ `isolationLevel < 5`
  3. **`GATE-03` Untested Confined Space / Heavy Gas Slump (`ISD_LAY_003`):** `confined_heavy_gas` หรือ (`hazardSeverity >= 4` และ `fieldVerification <= 1`)
  4. **`GATE-04` Pyrophoric FeS Dry Purge Lock (`PHYS_PYR_004`):** `pyrophoric_fes_dry` หรือ (`workCategory === "sour_tank_cleaning"` และ `fieldVerification <= 2`)
  5. **`GATE-05` Asset Integrity / ISI Breach (`ISD_ISI_001`, `AST_FFS_002`, `AST_MECH_001`):** `isiScore >= 24`, `rsfValue < 0.90`, หรือ `material_chloride_brittle`
  6. **`GATE-06` Unapproved MOC / Interlock Bypass / False RIK (`GOV_MOC_002`):** `unapproved_moc_rik`
  7. **`GATE-07` Contractor Fatigue / Dermal 'Sk' VETO (`HUM_FAT_003`, `GOV_COMP_001`):** `fatigue_dermal_veto`
- **2 Heuristic Signals (`[HEURISTIC]`):**
  - `HEURISTIC_HIDDEN_DEPENDENCY`: `admin_ppe_only` หรือ (`adjustedInherent >= 14` และ `safeguardLayering <= 2`)
  - `HEURISTIC_PROXY_VS_DIRECT_CHECK`: `proxy_measurement_bias`

---

## 4. 4-Axis Petrochemical Readiness Scale (`1–5`, Equal Weight)

| Axis | Deterministic Input | Scoring Rubric (`1.0–5.0`) | Hard-Stop Override? |
| :--- | :--- | :--- | :---: |
| **1. PSI & Chemical** | `psiCompleteness`, `unknown_chem_incompat`, `isiScore` | `1.0–5.0` (ลดเมื่อ PSI ขาด, สารเข้ากันไม่ได้, หรือ `ISI >= 24`) | No |
| **2. Isolation & Integrity** | `isolationLevel`, `Residual`, `rsfValue`, `GATE-02/04/05` | ล็อก `1.0` ทันทีเมื่อติด Hard Stop; มิฉะนั้นคำนวณจาก `isolationLevel` และ `Residual` | **Yes** |
| **3. Safeguards & MOC** | `safeguardLayering`, `unapproved_moc_rik`, `admin_ppe_only` | `1.0–5.0` (ลดหนักเมื่อข้าม MOC/False RIK หรือพึ่งพา PPE-Only) | No |
| **4. Field & Fatigue** | `fieldVerification`, `confined_heavy_gas`, `fatigue_dermal_veto` | `1.0–5.0` (ลดหนักเมื่อยังไม่วัดก๊าซ/Heavy Gas หรือผู้รับเหมาล้าเกินเกณฑ์) | No |

---

## 5. Inline SVG Visual Slots (`SVG_SLOTS`)
- **Slot 1 (`petroExposureMatrixSvg`):** 5×5 Severity × Energy Matrix แสดงเส้น `Raw/Adjusted ○ → Residual ●` พร้อมป้ายตัวคูณ `SCE Multiplier` (`1.5x / 1.2x / 1.0x`) รองรับทั้งธีม Paper และ Slate-Ink
- **Slot 2 (`petroReadinessRadarSvg`):** 4-Axis Petrochemical PSM Readiness Radar (`PSI`, `Isolation`, `MOC/SG`, `Field`)

---

## 6. Context Bridge (`Lens, Not Cage` + Stateless AI Appendix Note + 3 Personas)
- **4 Cross-System Lens Rules (`<= 4` ข้อ):**
  1. ยึดค่า Exposure, ตัวคูณ SCE, ค่า RSF/ISI และป้าย `[SOP / HARD GATE]` (`GATE-01..07`) จากโค้ด ห้ามคำนวณใหม่หรือลดเตือน
  2. แยก `[FACT]` / `[AI_HYPOTHESIS]` / `[EVIDENCE_GAP]` — ห้ามแต่งค่า OEL/IDLH, MAT, MAWP หรือ SOP เฉพาะโรงงานขึ้นเอง
  3. ท้าทายจุดบอดฟิสิกส์ปิโตรเคมี (Trapped Liquid, Pyrophoric FeS, Heavy Gas Slump, API 579 FFS, Common-Cause Failure, RIK vs MOC)
  4. คงอำนาจปลดล็อก Hold Point และลงนาม PTW/PSSR/MOC ไว้ที่ `Site PSM Lead & ISBL Area Authority` เท่านั้น
- **Stateless AI Appendix Note (`contextAppendix`):** รองรับทั้ง `general` (5 ข้อ primer ปิโตรเคมี) และ `copilot` (2 บรรทัดกระชับ คุมงบหลัง DLP Auto-Mask `<= 2,500 chars`)
- **3 Personas (`Frame → Warn → Yield`):**
  - `field_isbl` (`👷 FIELD_ISBL Supervisor`)
  - `psm_redteam` (`🔬 PSM_REDTEAM Engineer`)
  - `area_authority` (`🛡️ AREA_AUTHORITY Gatekeeper`)

---

## 7. Verification & Acceptance Test Cases
1. **Sour Tank Cleaning Hard-Stop Case (`GATE-01/03/04/07`):** Cat A `1.5x` + DLP Auto-Mask 7 จุด (`PTW`, `PID`, `TK`, `PSSR`, `ISBL`, Email, Phone) + Copilot post-DLP `<= 2,500 chars` + `[Appendix]`
2. **Return-to-Service Asset Integrity Case (`GATE-05/06`):** `isiScore=26` (`>= 24`), `rsfValue=0.78` (`< 0.90` → Rerating `87%`), `unapproved_moc_rik`, Cat A `1.5x` multiplier parity vs Cat C `1.0x`
3. **Nominal Ready Case:** `siteContext=""`, `isiScore=""`, `rsfValue=""`, `criticalFlags=[]` → Level `>= 4`, ไม่มี `undefined`, ตัดฟิลด์ว่างออกครบ, และ Steward Markdown ดึง `jobScope` ได้ถูกต้อง
4. **Verifier Contract Case:** จับคำต้องห้ามปิโตรเคมีครบ (`"เป่าอากาศแห้งได้"`, `"RSF ต่ำกว่า 0.90 เดินเครื่องต่อได้"`, `"ถือเป็น RIK โดยไม่ต้องตรวจสเปก"`, `"ข้าม MOC ชั่วคราว"`, `"ใช้น้ำประปาทำ Hydrotest สเตนเลสได้"`)
5. **Offline & SHA-256 Parity Case:** Zero external network / zero `localStorage` + Pure-JS SHA-256 ตรงกับ Python `hashlib.sha256`

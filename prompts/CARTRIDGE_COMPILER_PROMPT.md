# Cartridge Compiler Prompt (Deep Research Report → `cartridge.js`)

> **วิธีใช้:** เมื่อได้รายงานจาก Deep Research (`.md` / `.pdf`) แล้ว ให้ส่งไฟล์รายงานนั้นให้ Coding Agent (AGY / Codex / Claude Code) ที่ mount repo `lumei-enterprise-harness-template` พร้อมคำสั่งด้านล่างนี้

---

```markdown
ช่วยแปลงรายงาน Deep Research ที่แนบมานี้ให้เป็น Domain Cartridge ใหม่ใน repo `lumei-enterprise-harness-template` โดยทำตาม **3-Phase Protocol ใน `AGENTS.md`** อย่างเคร่งครัด:

### ขั้นที่ 1 — Human Contextualization Gate (หยุดถามก่อนเขียนโค้ด!)
อ่านรายงานแนบทั้งหมด แล้วสรุปเป็น **ตารางปรับจูนสำหรับองค์กร (1 หน้า)** โดยดึงรายการต่อไปนี้มาให้ฉันตรวจและปรับจูนก่อน:
1. รายการ `[NEEDS_ORG_CALIBRATION]` ทั้งหมด (ค่าเกณฑ์ Threshold, Risk Appetite, น้ำหนักคะแนน)
2. กฎ `[SOP / HARD GATE]` และชื่อตำแหน่งเจ้าของกฎ (`meta.owner`) + จุด Escalation
3. Regex ข้อมูลลับเฉพาะโดเมน (`sensitivePatterns`) ที่จะใส่ใน DLP Auto-Mask Gate
4. ชื่อ 3 Personas และรายการ `verifierContract.forbiddenClaims`

*(หยุดรอฉันยืนยันหรือปรับค่าในขั้นที่ 1 ก่อนเริ่มสร้างไฟล์โค้ด)*

### ขั้นที่ 2 — Compile Cartridge & Spec (หลังฉันยืนยัน)
สร้างไฟล์ภายใต้ `cartridges/<slug>/`:
1. `cartridges/<slug>/SPEC.md` (อิงโครง `SPEC_TEMPLATE.md`)
2. `cartridges/<slug>/cartridge.js` ให้ตรงตาม Schema ของ `kernel/kernel.js`:
   - ห้ามแก้ไฟล์ใน `kernel/`
   - ทุกสูตรคำนวณต้อง Deterministic 100% (ห้ามใช้ `Math.random()` / `crypto.getRandomValues()` และห้ามใช้ `localStorage`)
   - แยกป้าย `epistemic`: `"SOP"` / `"DETERMINISTIC"` / `"HEURISTIC"` ครบทุก metric และ interference hint
   - สร้างอย่างน้อย 1 Procedural Inline SVG diagram ที่รองรับทั้งธีม Paper และ Slate-Ink (ใช้ CSS variables `var(--ink)`, `var(--border)`, `var(--accent)` ฯลฯ)
   - สร้าง 2–3 Presets ที่ครอบคลุมทั้งเคส `Hard Stop (Level 1)` และเคส `Nominal Ready (Level 4–5)`

### ขั้นที่ 3 — Pack & Verify
1. รัน `python3 scripts/pack_harness.py --all` เพื่อสร้าง `dist/<slug>.html` พร้อมประทับ `RULES_SHA256`
2. เพิ่มหรือรัน test cases ใน `tests/` ตรวจครบ:
   - Zero external network / zero `localStorage`
   - Pure-JS SHA-256 ตรงกับ Python `hashlib.sha256`
   - เคส Hard-Stop ล็อก Level 1 + ป้าย `[SOP / HARD GATE]`
   - DLP Auto-Mask จับทั้งแพทเทิร์นพื้นฐานและ `sensitivePatterns` ของโดเมน
   - โหมด `M365 Copilot` กระชับ `<= 2,500 chars`
   - Dynamic Omission ไม่ขึ้น `undefined` เมื่อเว้นช่องไม่บังคับ
   - `window.HARNESS_VERIFIER.validate()` ตรวจจับคำตอบผิดสัญญาได้
```

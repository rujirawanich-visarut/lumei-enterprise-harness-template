# ⟡ Lumei Enterprise Harness Template

**100% Offline Neuro-Symbolic Enterprise Harness Template** — แยกสถาปัตยกรรมออกเป็น **Immutable Kernel** (ท่อส่งข้อมูล, เกราะ DLP, ตัวตรวจ SHA-256, AI Context Console) และ **Swappable Domain Cartridge** (กฎและสูตรคำนวณเฉพาะโดเมน) สำหรับสร้างเครื่องมือช่วยตัดสินใจในองค์กรแบบ **Zero-Backend · Zero-CDN · Model-Agnostic**

> **Core Principle (ทางสายกลาง):** โค้ด Pure JS คุมความแม่นยำ เลข และขอบเขต (`Symbolic Brain`) · มนุษย์คุมเจตจำนง การคัดกรอง และสิทธิ์ตัดสินใจสุดท้าย (`Human Sovereign Yield`) · LLM ช่วยสังเคราะห์มุมมองและท้าทายสมมติฐาน (`Neural Brain`)

---

## ไฟล์พร้อมเปิดใช้งานทันที (`dist/`)

| ไฟล์ (100% Offline Single-File HTML) | ใช้สำหรับ |
| :--- | :--- |
| **[`dist/blank-enterprise-harness.html`](./dist/blank-enterprise-harness.html)** | **Blank Starter Template:** เปิดดูหรือแก้เฉพาะบล็อก `<!-- CARTRIDGE_START -->` ภายในไฟล์เดียวเพื่อขึ้นโดเมนใหม่ทันที |
| **[`dist/erm-decision-aid.html`](./dist/erm-decision-aid.html)** | **Pilot #1 — ERM / GRC Strategic Decision Aid:** ตัวอย่างจริงพร้อม 5×5 Risk Heat Matrix, 4-Axis Radar, 5 Interference Rules, Hard-Stop Gate, DLP Auto-Mask และ M365 Copilot Mode |

---

## โครงสร้างโปรเจกต์ (Hybrid Authoring Model)

```text
├── kernel/                          # Immutable Kernel (ไม่ต้องแก้เมื่อเพิ่มโดเมนใหม่)
│   ├── shell.html                   # โครงหน้าเว็บ + จุดเสียบ CARTRIDGE + Print layout
│   ├── theme.css                    # Enterprise Paper / Slate-Ink (WCAG AA) + AI Console
│   └── kernel.js                    # Pure-JS SHA-256, DLP Gate, Session-Only RAM, Bridge, Verifier Hook
├── cartridges/                      # Swappable Domain Cartridges
│   ├── blank/cartridge.js           # โครงเปล่าเริ่มต้นสำหรับโดเมนใหม่
│   └── erm-decision-aid/            # Pilot #1: ERM / GRC Risk & Strategic Decision Aid
│       ├── cartridge.js
│       └── SPEC.md
├── scripts/
│   └── pack_harness.py              # Python 3 stdlib packer + ประทับ RULES_SHA256
├── tests/
│   └── test_harness.py              # Automated verification (SHA-256, DLP, Hard-Stop, Copilot, Verifier)
├── SPEC_TEMPLATE.md                 # Executable Architectural Spec เปล่าสำหรับออกแบบโดเมนใหม่
└── dist/                            # ไฟล์เดี่ยวพร้อมใช้งานออฟไลน์ 100%
```

---

## เกราะป้องกันสำหรับงานองค์กร (Strict Enterprise Defaults)

1. **Zero-Leak Client Boundary & DLP Pre-Copy Redaction Gate:** ประมวลผลทั้งหมดในเบราว์เซอร์ เปิด **Auto-Mask** เป็นค่าเริ่มต้น (ตรวจจับ Thai National ID 13 หลัก, Email, เบอร์โทร, IPv4, เลขยาว 10–16 หลัก และ `sensitivePatterns` เฉพาะโดเมน) พร้อมแสดงจำนวนจุดที่ถูก Mask ก่อนคัดลอก *(หมายเหตุ: เป็นด่านช่วยเตือน ไม่ใช่ตัวแทน Corporate DLP)*
2. **Shared-Device Hygiene (`Session-Only RAM`):** ไม่เขียน `localStorage` หรือ `sessionStorage` โดยค่าเริ่มต้น ปิดแท็บข้อมูลหายทันที พร้อมปุ่ม **`🧹 Clear Session`** สำหรับคอมพิวเตอร์ใช้งานร่วมกัน
3. **Pure-JS SHA-256 Rule Integrity & Audit Stamp:** สคริปต์ `pack_harness.py` ประทับ `RULES_SHA256` ของบล็อกกฎลงในไฟล์บิลด์ และ Kernel ตรวจสอบซ้ำตอนเปิดด้วย Pure-JS SHA-256 (ทำงานได้แม้เปิดผ่าน `file://`) หากมีการแก้กฎในเครื่องโดยไม่บิลด์ใหม่จะแจ้ง **`⚠ UNVERIFIED LOCAL EDIT`** ทันที
4. **Epistemic Clarity (แยกชั้นความน่าเชื่อถือ):** ติดป้ายชัดเจนทุกบรรทัดระหว่าง **`[SOP / HARD GATE]`** (กฎแข็งบังคับหยุด/ยกระดับ), **`[DETERMINISTIC CALC]`** (สูตรคำนวณจากโค้ด) และ **`[HEURISTIC]`** (ข้อสะท้อนคิด)
5. **Multi-LLM Host Switch:** สลับระหว่าง **`🌐 General LLM`** (ChatGPT / Claude / Gemini + Steward Memory Hook) กับ **`🏢 M365 Copilot`** (BLUF กระชับคุมความยาว `≤ 2,500 chars` + Abstention Guardrail)
6. **Portable Memory & Evolution Seam:** ปุ่ม **`📝 คัดลอก Steward Log (.md)`** ส่งออกเข้ากับ **[living-context-steward](https://github.com/rujirawanich-visarut/living-context-steward)** (`3. Working Memory` / `4. CO-EVOLUTION LOG`) พร้อมจุดเสียบ `window.HARNESS_VERIFIER.validate()` สำหรับต่อยอดสู่ Closed-Loop Agentic Harness ในอนาคต

---

## วิธีสร้างโดเมนใหม่ใน 3 ขั้น

1. คัดลอก [`SPEC_TEMPLATE.md`](./SPEC_TEMPLATE.md) และกรอกครบทั้ง 7 หมวด (หรือโยนให้ AI Coding Agent ช่วยแปลงเป็น `cartridges/<your-domain>/cartridge.js`)
2. บิลด์ไฟล์เดี่ยวพร้อมประทับ SHA-256 (ใช้ Python 3 standard library ล้วน ไม่ต้อง `pip install`):
   ```bash
   python3 scripts/pack_harness.py --all
   ```
3. รันชุดทดสอบอัตโนมัติ:
   ```bash
   python3 -m unittest discover -s tests -v
   ```

---

## Companion Ecosystem

- **[lumei-pocket-oracle](https://github.com/rujirawanich-visarut/lumei-pocket-oracle)** — ต้นแบบสถาปัตยกรรม Neuro-Symbolic Offline HTML & Context Bridge
- **[living-context-steward](https://github.com/rujirawanich-visarut/living-context-steward)** — Portable Human-Owned Memory & SHA-256 Governed Co-Evolution Harness

---

## License

- **MIT License** — © 2026 Visarut Rujirawanich (สะอาด ปลอด dependency ภายนอก พร้อมให้องค์กรนำไป fork และต่อยอดได้ทันที)

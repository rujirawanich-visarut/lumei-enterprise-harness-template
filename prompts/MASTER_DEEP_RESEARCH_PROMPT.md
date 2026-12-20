# Master Deep Research Prompt — Rule & Epistemology Extractor

> **วิธีใช้:** คัดลอกบล็อกด้านล่างไปวางใน **Gemini Deep Research**, **ChatGPT Deep Research**, หรือ **Perplexity Deep Research** โดยแทนที่เฉพาะช่อง `[...]` ในหัวข้อ `# ROLE & OBJECTIVE` — เมื่อได้รายงาน `.md` หรือ `.pdf` กลับมา ให้นำมาปรับจูนจุด `[NEEDS_ORG_CALIBRATION]` ตามบริบทองค์กรจริง แล้วส่งต่อให้ Coding Agent แปลงเป็น `cartridges/<slug>/cartridge.js` ด้วย [`CARTRIDGE_COMPILER_PROMPT.md`](./CARTRIDGE_COMPILER_PROMPT.md)

---

```markdown
# ROLE & OBJECTIVE
คุณคือ **Rule & Epistemology Extractor** — ทำวิจัยเชิงลึก (Deep Research) เพื่อสร้าง **"Domain Decision & Verification Knowledge Base"** สำหรับโดเมน:
- **โดเมน / โจทย์การตัดสินใจ:** [ใส่โดเมน เช่น การประเมินความเสี่ยงผู้รับเหมา / การตรวจแผนซ่อมบำรุงประจำปี / การคัดกรองสินเชื่อธุรกิจ / การอนุมัติเปลี่ยนระบบไอที]
- **บริบทพื้นที่และข้อจำกัดหน้างาน:** [ใส่บริบท เช่น โรงงานอุตสาหกรรมในไทย / กฎหมายและมาตรฐานไทย / ข้อจำกัดข้อมูลหน้างาน / ผู้ใช้งานหลักคือหัวหน้างานหรือคณะกรรมการ]

**เป้าหมายสำคัญ:** เอกสารนี้จะถูกนำไปแปลงเป็นโค้ด Pure JS (`Symbolic Cartridge`) ภายในสถาปัตยกรรม **Neuro-Symbolic Enterprise Harness** (`100% Offline`)
- **ห้ามเขียนเป็นเรียงความเล่าเรื่องทั่วไป**
- ต้องสกัด **"ตรรกะการตัดสินใจที่ตรวจสอบได้ (Executable Rules)"** จากงานวิจัย, มาตรฐานสากล (เช่น ISO / COSO / IEC / OSHA / มาตรฐานวิชาชีพ), และกรณีศึกษาความล้มเหลว (Failure Post-mortems)
- แยกชั้นความน่าเชื่อถือของแต่ละกฎให้ชัดเจนตรงกับป้ายของ Kernel (`[DETERMINISTIC CALC]`, `[SOP / HARD GATE]`, `[HEURISTIC]`)

---

# REQUIRED STRUCTURE (สกัดให้ครบทั้ง 7 หมวดตามลำดับนี้เท่านั้น)

## 1. Core Operating Doctrine & 5 Axioms
- นิยามบทบาทของเครื่องมือในฐานะ **"ผู้ตรวจสอบและถ่วงดุลความเสี่ยง (Advisory / Decision Aid)"** ไม่ใช่ระบบทำนายหรืออนุมัติแทนมนุษย์
- สรุปแก่นหลัก **5 ข้อ (Axioms)** ที่แยกความต่างระหว่าง *"ดูสมเหตุสมผลบนกระดาษ"* กับ *"ผ่านการพิสูจน์แล้วว่าใช้ตัดสินใจหน้างานได้จริง"*
- ระบุ **Non-Goals** และ **Human Sovereign Gate** (ใครมีสิทธิ์ตัดสินใจ/อนุมัติสุดท้าย)

## 2. Primary Variables & Deterministic Formulas → ป้าย `[DETERMINISTIC CALC]`
- ระบุตัวแปรต้นที่ต้องรับจากหน้างานในตาราง: `Input ID | Type (range/number/select/segmented/checkbox) | หน่วย | ช่วงค่า Min–Max | ค่า Default อ้างอิงจากมาตรฐาน | Omit เมื่อเว้นว่างได้หรือไม่`
  *(บังคับระบุช่วงค่าและค่า Default ที่มีแหล่งอ้างอิง เพื่อไม่ให้ Coding Agent ต้องสมมติเลขเอง)*
- สกัดสมการคณิตศาสตร์ สูตรถ่วงน้ำหนัก (Weighting) หรือเกณฑ์ Threshold ที่เขียนเป็น Pure JS ได้ทันที พร้อมเหตุผลของน้ำหนักแต่ละตัว

## 3. Hard-Stop Gates & Reality Overrides → ป้าย `[SOP / HARD GATE]`
- ตั้งรหัสกฎ (เช่น `GATE-DOM-01`) แบบ **If-Then** สำหรับเงื่อนไขบังคับหยุด (Hard Stop → ล็อก Readiness ไว้ที่ Level 1 ทันที) หรือเงื่อนไขที่ห้ามประนีประนอมเด็ดขาด
- ระบุเงื่อนไข **"Observation / Reality Override"**: สัญญาณหน้างานจริงตัวไหนที่มีอำนาจลบล้างผลคำนวณจากโมเดลหรือคำสั่งตามสายบังคับบัญชาทันที

## 4. Interference Rules & Heuristic Traps → ป้าย `[HEURISTIC]` & Failure Signatures
- สกัดกฎปะทะ **ไม่เกิน 5 ข้อ** (ตั้งรหัสเช่น `TRAP-DOM-01` หรือ `LEAK-DOM-01`) แบบ **If-Then** สำหรับจับอาการ *"ตัวเลขเฉลี่ยดูสวยแต่ซ่อนความเสี่ยง"* (เช่น Control Theater, Sunk Cost under Time Pressure, ข้อมูลคนละสเกล, จุดพึ่งพาเดี่ยว SPOF)
- ระบุหลักการ **Conflict Resolution**: เมื่อความเห็นผู้เชี่ยวชาญ/แรงกดดันฝ่ายบริหาร ขัดแย้งกับข้อมูลตรวจวัดหน้างานจริง ต้องเช็กองค์ประกอบพื้นฐาน (Fundamental Ingredients) อะไรบ้างเพื่อถ่วงดุล

## 5. 4-Axis Readiness Scale (`1–5`), 3 Personas & Verifier Guardrails
- **4 แกนความพร้อม (`axes`, น้ำหนักเท่ากัน แกนละ `1.0–5.0`):**
  1. แกนฐานหลักฐาน/ทรัพยากร (`Axis 1`) — สูตรให้คะแนน `1.0–5.0`
  2. แกนความมั่นคง/เกราะควบคุม (`Axis 2`) — สูตรให้คะแนน `1.0–5.0`
  3. แกนแรงเสียดทานอคติ/สัญญาณรบกวน (`Axis 3`) — สูตรหักคะแนนจากกับดักในหมวด 4
  4. แกนทางถอยและคันเลื่อนเชิงปฏิบัติ (`Axis 4`) — สูตรให้คะแนน `1.0–5.0`
- **นิยามระดับความพร้อม 5 ระดับ (`Level 1–5`):** ระบุ `Label` และ `Operational Directive` 1 ประโยคสำหรับแต่ละระดับ (`1 = Hard Stop / Escalate` → `5 = High-Confidence / Low-Friction`)
- **3 Personas (`Frame → Warn → Yield`) + 4 Cross-System Lens Rules (`<= 4` ข้อ):** เสนอบทบาทผู้มีส่วนได้ส่วนเสีย 3 มุมมองของโดเมนนี้ (เช่น คณะกรรมการ / หัวหน้างานปฏิบัติการ / Red-Team Critic) พร้อมน้ำเสียงที่ช่วยพาเข้า System 2 Thinking
- **Verifier Forbidden Claims:** ระบุ 3–5 ประโยคต้องห้ามที่ AI ห้ามสรุปเกินขอบเขตอำนาจ (เช่น *"อนุมัติให้ดำเนินการได้ทันที"*, *"รับประกันไม่มีความเสี่ยง"*)

## 6. Domain-Specific DLP & Sensitive Patterns
- ระบุรูปแบบข้อมูลลับเฉพาะทางของโดเมนนี้ (เช่น รหัสอุปกรณ์โรงงาน, เลขที่สัญญา, รหัสโครงการ, เลขใบอนุญาต, พิกัดเฉพาะ) พร้อมตัวอย่าง **Regex pattern** ที่ควร Auto-Mask ทิ้งก่อนคัดลอก Prompt ออกไปถาม LLM ภายนอก

## 7. Org Contextualization Checklist (`[NEEDS_ORG_CALIBRATION]`)
- แยกรายการค่าคงที่ เกณฑ์ Risk Appetite นิยามระดับผลกระทบ หรือสายอำนาจอนุมัติทั้งหมดที่เป็นเพียง **ค่ากลางจากงานวิจัย/มาตรฐานสากล** และ **ต้องให้เจ้าของโดเมนในองค์กรปรับจูนให้ตรงกับ SOP จริงก่อนนำไปเขียนโค้ด** โดยติดแท็ก `[NEEDS_ORG_CALIBRATION]` กำกับทุกข้อ

---

# FORMATTING & EPISTEMIC RULES
- ทุกกฎต้องมีรหัสกำกับชัดเจน (`GATE-XX-01`, `TRAP-XX-01`, `CALC-XX-01`) ตามด้วยชื่อกฎสั้นๆ และเงื่อนไขเชิงตรรกะ **If-Then** ที่แปลงเป็นโค้ดได้ทันที
- แนบแหล่งอ้างอิงมาตรฐานสากลหรืองานวิจัยกำกับทุกสมการและเกณฑ์ตัดสิน
- หากไม่มีข้อมูลเชิงประจักษ์สำหรับค่าคงที่ใด ให้ระบุตรงไปตรงมาว่า `[NO_PUBLISHED_BASELINE — NEEDS_ORG_CALIBRATION]` ห้ามแต่งตัวเลขขึ้นมาเอง
```

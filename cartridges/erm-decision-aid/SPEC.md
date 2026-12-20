# ERM / GRC Strategic Decision Aid — Cartridge Specification (Pilot #1)

- **Cartridge ID:** `erm-decision-aid` | **Rule Version:** `1.0.0` | **Effective Date:** `2026-12-20`
- **Rule Owner:** `Enterprise Risk & Strategy Office (Template Pilot)`
- **Authority Scope:** `Pre-Committee Decision Reflection Aid (Non-Approving)`

## 1. Purpose & Non-Goals
- **ทำอะไร:** คำนวณ Inherent vs. Residual Risk (`1–25`), ตรวจจับสัญญาณปะทะ 5 ข้อ (เช่น *Appetite Breach*, *Control Theater*, *One-Way Door under Sunk Cost*), คำนวณ Decision Readiness 4 แกน (`1–5`), วาดแผนภาพ 5×5 Matrix + 4-Axis Radar และประกอบ Prompt สะอาดสำหรับผู้บริหาร / หัวหน้างาน / Red-Team
- **ห้ามทำอะไร:** ไม่ใช่เอกสาร Risk Acceptance, ไม่แทนการอนุมัติของ Risk Committee, และห้าม LLM แก้ตัวเลขความเสี่ยงที่โค้ดคำนวณแล้ว

## 2. Deterministic Formulas (`[DETERMINISTIC CALC]`)
- `InherentRisk = likelihood × impact` (`1–25`)
- `ResidualRisk = clamp(round(InherentRisk × (1 - (controlEffectiveness - 1) × 0.16)), 1, 25)`
- `Zones`: `1–5 LOW` · `6–11 MEDIUM` · `12–16 HIGH` · `17–25 CRITICAL`

## 3. 5 Interference Rules
1. `RULE_1 · Appetite Breach` `[SOP / HARD GATE]`: `ResidualRisk ≥ 17` หรือ `(impact === 5 && controlEffectiveness <= 2)` → **Hard Stop Level 1 + บังคับ Escalate เข้า Risk Committee**
2. `RULE_2 · Control Theater` `[HEURISTIC]`: `controlEffectiveness >= 4 && evidenceQuality <= 2`
3. `RULE_3 · One-Way Door under Bias Pressure` `[HEURISTIC]`: `(time_pressure || sunk_cost) && reversibility === 1`
4. `RULE_4 · Operational Blind-Spot / SPOF` `[HEURISTIC]`: `spof || no_frontline`
5. `RULE_5 · Bounded Pilot Lever` `[HEURISTIC]`: `!hardStopReason && ResidualRisk <= 11 && reversibility >= 3`

## 4. Verification Cases
1. `L=4, I=5, Ctrl=2, Rev=1` → `Inherent=20, Residual=17`, `RULE_1 [SOP / HARD GATE]`, **Level 1 Hard Stop**
2. `L=3, I=4, Ctrl=4, Ev=2, Rev=1, [sunk_cost, time_pressure]` → `RULE_2` + `RULE_3`
3. `L=2, I=3, Ctrl=4, Ev=4, Rev=5, []` → `Inherent=6, Residual=3`, `RULE_5`, **Level 4–5 Ready**

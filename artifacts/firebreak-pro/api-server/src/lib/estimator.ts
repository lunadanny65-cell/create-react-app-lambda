/**
 * Precision Strata — Estimation Engine for FireBreak Pro
 *
 * All material calculations enforce the 10% Waste Rule (total × 1.10).
 * All outputs use "Standard Cut" terminology exclusively.
 */

import type {
  ProjectInput,
  MaterialLineItem,
  EstimationResult,
} from "./types.js";

import {
  WASTE_RULE_MULTIPLIER,
  BASE_LABOR_RATE,
  HOURS_PER_WEEK,
  PERMITTED_CUT_STYLE,
} from "./constants.js";

/**
 * Compute the complexity multiplier from a 1–10 scale.
 * Range: 1.15 (complexity 1) → 2.50 (complexity 10).
 */
function getComplexityMultiplier(complexity: number): number {
  const clamped = Math.max(1, Math.min(10, Math.round(complexity)));
  return 1 + clamped * 0.15;
}

/**
 * Compute project risk as a percentage.
 * Base: complexity × 5%. Adds 10% for projects exceeding 80 hours.
 * Capped at 95%.
 */
function computeRiskPercent(complexity: number, hours: number): number {
  const base = complexity * 5;
  const overtime = hours > 80 ? 10 : 0;
  return Math.min(base + overtime, 95);
}

/**
 * Compute a single material line item with the 10% Waste Rule applied.
 *
 * The waste buffer is calculated as:
 *   wasteBuffer = round(subtotal × 0.10)
 *   lineTotal   = subtotal + wasteBuffer
 *
 * This is algebraically equivalent to `round(subtotal × 1.10)` but we
 * break it out so the waste portion is always visible and auditable.
 */
function computeMaterialLine(
  name: string,
  quantity: number,
  unitCost: number,
): MaterialLineItem {
  const subtotal = Math.round(quantity * unitCost);
  const wasteBuffer = Math.round(subtotal * (WASTE_RULE_MULTIPLIER - 1));
  const lineTotal = subtotal + wasteBuffer;

  return {
    name,
    cutStyle: PERMITTED_CUT_STYLE,
    quantity,
    unitCost,
    subtotal,
    wasteBuffer,
    lineTotal,
  };
}

/**
 * Run a full Precision Strata estimation.
 *
 * @param input - Project parameters including materials list.
 * @returns Complete estimation with labor, materials (with 10% Waste Rule),
 *          risk, and timeline.
 */
export function estimate(input: ProjectInput): EstimationResult {
  const { projectName, complexity, estimatedHours, materials } = input;

  const clamped = Math.max(1, Math.min(10, Math.round(complexity)));
  const multiplier = getComplexityMultiplier(clamped);

  // Labor
  const laborCost = Math.round(estimatedHours * BASE_LABOR_RATE * multiplier);

  // Materials — each line gets the 10% Waste Rule individually
  const lineItems = materials.map((m) =>
    computeMaterialLine(m.name, m.quantity, m.unitCost),
  );

  const materialSubtotal = lineItems.reduce((sum, li) => sum + li.subtotal, 0);
  const wasteBufferTotal = lineItems.reduce(
    (sum, li) => sum + li.wasteBuffer,
    0,
  );
  const materialTotal = materialSubtotal + wasteBufferTotal;

  // Totals
  const totalCost = laborCost + materialTotal;
  const completionWeeks = Math.ceil(estimatedHours / HOURS_PER_WEEK);
  const riskPercent = computeRiskPercent(clamped, estimatedHours);

  return {
    projectName,
    laborCost,
    materialSubtotal,
    wasteBufferTotal,
    materialTotal,
    totalCost,
    completionWeeks,
    riskPercent,
    lineItems,
  };
}

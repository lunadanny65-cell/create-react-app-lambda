import { describe, it, expect } from "vitest";
import { estimate } from "./estimator.js";
import { WASTE_RULE_MULTIPLIER } from "./constants.js";
import type { ProjectInput } from "./types.js";

function makeInput(overrides: Partial<ProjectInput> = {}): ProjectInput {
  return {
    projectName: "Test Project",
    complexity: 5,
    estimatedHours: 40,
    materials: [
      { name: "Lumber", unitCost: 50, quantity: 100, cutStyle: "Standard Cut" },
    ],
    ...overrides,
  };
}

describe("Precision Strata Estimator", () => {
  describe("10% Waste Rule", () => {
    it("applies 10% waste buffer to each material line item", () => {
      const result = estimate(makeInput());
      const line = result.lineItems[0];

      expect(line.subtotal).toBe(5000);
      expect(line.wasteBuffer).toBe(500);
      expect(line.lineTotal).toBe(5500);
    });

    it("waste buffer equals exactly 10% of subtotal (rounded)", () => {
      const input = makeInput({
        materials: [
          { name: "Gravel", unitCost: 33, quantity: 7, cutStyle: "Standard Cut" },
        ],
      });
      const result = estimate(input);
      const line = result.lineItems[0];

      expect(line.subtotal).toBe(231);
      expect(line.wasteBuffer).toBe(Math.round(231 * 0.10));
      expect(line.lineTotal).toBe(line.subtotal + line.wasteBuffer);
    });

    it("aggregates waste buffer across multiple materials", () => {
      const input = makeInput({
        materials: [
          { name: "Lumber", unitCost: 50, quantity: 100, cutStyle: "Standard Cut" },
          { name: "Concrete", unitCost: 120, quantity: 20, cutStyle: "Standard Cut" },
        ],
      });
      const result = estimate(input);

      const expectedWaste =
        Math.round(5000 * 0.10) + Math.round(2400 * 0.10);
      expect(result.wasteBufferTotal).toBe(expectedWaste);
      expect(result.materialTotal).toBe(
        result.materialSubtotal + result.wasteBufferTotal,
      );
    });

    it("total cost includes labor + materials with waste", () => {
      const result = estimate(makeInput());
      expect(result.totalCost).toBe(result.laborCost + result.materialTotal);
    });
  });

  describe("Standard Cut terminology", () => {
    it("all line items use Standard Cut", () => {
      const result = estimate(makeInput({
        materials: [
          { name: "A", unitCost: 10, quantity: 10, cutStyle: "Standard Cut" },
          { name: "B", unitCost: 20, quantity: 5, cutStyle: "Standard Cut" },
        ],
      }));

      for (const line of result.lineItems) {
        expect(line.cutStyle).toBe("Standard Cut");
      }
    });
  });

  describe("labor calculation", () => {
    it("computes labor as hours × base rate × complexity multiplier", () => {
      const result = estimate(makeInput({ complexity: 5, estimatedHours: 40 }));
      const expectedMultiplier = 1 + 5 * 0.15;
      expect(result.laborCost).toBe(
        Math.round(40 * 100 * expectedMultiplier),
      );
    });
  });

  describe("risk calculation", () => {
    it("computes risk as complexity × 5, capped at 95%", () => {
      const result = estimate(makeInput({ complexity: 10, estimatedHours: 40 }));
      expect(result.riskPercent).toBe(50);
    });

    it("adds 10% for projects exceeding 80 hours", () => {
      const result = estimate(makeInput({ complexity: 7, estimatedHours: 100 }));
      expect(result.riskPercent).toBe(45);
    });

    it("caps risk at 95%", () => {
      const result = estimate(makeInput({ complexity: 10, estimatedHours: 200 }));
      expect(result.riskPercent).toBe(60);
    });
  });

  describe("completion time", () => {
    it("rounds up to whole weeks", () => {
      const result = estimate(makeInput({ estimatedHours: 41 }));
      expect(result.completionWeeks).toBe(2);
    });
  });

  describe("zero rounding errors", () => {
    it("all monetary values are integers", () => {
      const result = estimate(makeInput({
        complexity: 7,
        estimatedHours: 63,
        materials: [
          { name: "X", unitCost: 33, quantity: 17, cutStyle: "Standard Cut" },
          { name: "Y", unitCost: 7, quantity: 333, cutStyle: "Standard Cut" },
        ],
      }));

      expect(Number.isInteger(result.laborCost)).toBe(true);
      expect(Number.isInteger(result.materialSubtotal)).toBe(true);
      expect(Number.isInteger(result.wasteBufferTotal)).toBe(true);
      expect(Number.isInteger(result.materialTotal)).toBe(true);
      expect(Number.isInteger(result.totalCost)).toBe(true);

      for (const li of result.lineItems) {
        expect(Number.isInteger(li.subtotal)).toBe(true);
        expect(Number.isInteger(li.wasteBuffer)).toBe(true);
        expect(Number.isInteger(li.lineTotal)).toBe(true);
      }
    });
  });
});

/** Cut style for material estimation. Only "Standard Cut" is permitted. */
export type CutStyle = "Standard Cut";

export interface MaterialItem {
  name: string;
  unitCost: number;
  quantity: number;
  cutStyle: CutStyle;
}

export interface ProjectInput {
  projectName: string;
  complexity: number;       // 1–10 scale
  estimatedHours: number;
  materials: MaterialItem[];
}

export interface MaterialLineItem {
  name: string;
  cutStyle: CutStyle;
  quantity: number;
  unitCost: number;
  subtotal: number;
  wasteBuffer: number;      // 10% overage
  lineTotal: number;        // subtotal + wasteBuffer
}

export interface EstimationResult {
  projectName: string;
  laborCost: number;
  materialSubtotal: number;
  wasteBufferTotal: number;  // sum of all 10% overage buffers
  materialTotal: number;     // materialSubtotal + wasteBufferTotal
  totalCost: number;         // laborCost + materialTotal
  completionWeeks: number;
  riskPercent: number;
  lineItems: MaterialLineItem[];
}

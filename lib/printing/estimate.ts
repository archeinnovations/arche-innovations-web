import { Material, Printer, materials, printers, rates } from "./config";
import type { MeshMetrics } from "./stl";

export type Supports = "none" | "some" | "heavy";
export type MaterialMode = "stock" | "custom" | "supplied";

export type Inputs = {
  mesh: MeshMetrics;
  /** Multiplies file dimensions to get millimetres (1 for mm, 25.4 for inches). */
  unitToMm: number;
  /** Extra scale factor, 1 = as modelled. */
  scale: number;
  mode: MaterialMode;
  /** Stock material id, or base material id for custom/supplied. */
  materialId: string;
  /** Custom mode: customer's spool price per kg, if they know it. */
  customCostPerKg?: number;
  infill: number; // 0–100
  walls: number;
  layerHeight: number; // mm
  supports: Supports;
  quantity: number;
  rush: boolean;
};

export type Estimate = {
  sizeMm: [number, number, number];
  volumeCm3: number;
  gramsEach: number;
  hoursEach: number;
  fits: Printer[];
  tooBig: boolean;
  lines: { label: string; amount: number }[];
  total: number;
  perPart: number;
  customNote: boolean;
};

const WALL_MM = 0.45;

export function estimate(i: Inputs): Estimate {
  const f = i.unitToMm * i.scale;
  const sizeMm = i.mesh.size.map((v) => v * f) as [number, number, number];
  const volMm3 = i.mesh.volume * f ** 3;
  const areaMm2 = i.mesh.area * f ** 2;
  const mat: Material = materials.find((m) => m.id === i.materialId) ?? materials[0];

  const shell = Math.min(volMm3, areaMm2 * i.walls * WALL_MM);
  const inner = Math.max(0, volMm3 - shell);
  const supportMult = 1 + rates.supportExtra[i.supports];
  const extruded = (shell + inner * (i.infill / 100)) * supportMult;

  const gramsEach =
    (extruded / 1000) * mat.density * rates.wasteFactor * rates.calibration.weight * rates.safetyMargin.weight;
  const layers = sizeMm[2] / i.layerHeight;
  const secs = extruded / mat.effectiveFlow + layers * rates.layerOverheadSec;
  const hoursEach =
    ((secs / 3600) * rates.calibration.time + rates.fixedPrintHours) * rates.safetyMargin.time;

  const sorted = [...sizeMm].sort((a, b) => b - a);
  const fits = printers.filter((p) => {
    if (!p.active) return false;
    const b = [...p.build].sort((a, c) => c - a);
    return sorted[0] <= b[0] && sorted[1] <= b[1] && sorted[2] <= b[2];
  });
  const tooBig = fits.length === 0;
  // Bill at the cheapest machine that fits; fall back to the dearest rate if none fit.
  const machine = fits.length
    ? Math.min(...fits.map((p) => p.ratePerHour))
    : Math.max(...printers.map((p) => p.ratePerHour));

  const q = Math.max(1, Math.floor(i.quantity));
  let matCostPerKg = mat.costPerKg * rates.materialMarkup;
  let customNote = false;
  if (i.mode === "supplied") matCostPerKg = 0;
  if (i.mode === "custom") {
    customNote = true;
    matCostPerKg = i.customCostPerKg
      ? i.customCostPerKg * rates.materialMarkup
      : mat.costPerKg * rates.materialMarkup * rates.custom.unpricedPremium;
  }

  const materialEach = (gramsEach / 1000) * matCostPerKg;
  const machineEach = hoursEach * machine;
  let printSubtotal = (materialEach + machineEach) * q;

  const lines: { label: string; amount: number }[] = [];
  lines.push({ label: `Material (${q} × ${gramsEach.toFixed(0)} g)`, amount: materialEach * q });
  lines.push({ label: `Machine time (${q} × ${hoursEach.toFixed(1)} h)`, amount: machineEach * q });

  const brk = [...rates.quantityBreaks].reverse().find(([n]) => q >= n);
  if (brk) {
    const d = printSubtotal * brk[1];
    lines.push({ label: `Quantity discount (${Math.round(brk[1] * 100)}%)`, amount: -d });
    printSubtotal -= d;
  }
  if (i.rush) {
    const r = printSubtotal * (rates.rushMultiplier - 1);
    lines.push({ label: "Rush", amount: r });
    printSubtotal += r;
  }
  lines.push({ label: "Setup and file prep", amount: rates.setupFee });
  let total = printSubtotal + rates.setupFee;
  if (i.mode === "custom") {
    lines.push({ label: "Custom material sourcing", amount: rates.custom.sourcingFee });
    total += rates.custom.sourcingFee;
  }
  if (i.mode === "supplied") {
    lines.push({ label: "Customer-supplied material handling", amount: rates.custom.customerSuppliedFee });
    total += rates.custom.customerSuppliedFee;
  }
  if (total < rates.minimumOrder) {
    lines.push({ label: "Minimum order adjustment", amount: rates.minimumOrder - total });
    total = rates.minimumOrder;
  }

  return {
    sizeMm,
    volumeCm3: volMm3 / 1000,
    gramsEach,
    hoursEach,
    fits,
    tooBig,
    lines,
    total,
    perPart: total / q,
    customNote,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3D printing service: EDIT THIS FILE to change what the quote page offers.
// All rates below are PLACEHOLDERS. Review every number before publishing.
// ─────────────────────────────────────────────────────────────────────────────

export type Printer = {
  id: string;
  name: string;
  /** Usable build volume in mm [x, y, z], conservative single-material figures. */
  build: [number, number, number];
  /** Machine time charged per hour, in USD. */
  ratePerHour: number;
  /** Set false to take a printer out of the quote (maintenance, busy, retired). */
  active: boolean;
};

export const printers: Printer[] = [
  // H2C: 330x320x325 total for two nozzles; 305x320x325 with the right nozzle alone.
  { id: "h2c", name: "Bambu Lab H2C", build: [305, 320, 325], ratePerHour: 3.5, active: true },
  // X2D: 256x256x260 main nozzle (dual-nozzle intersection is 235.5x256x256).
  { id: "x2d", name: "Bambu Lab X2D", build: [256, 256, 260], ratePerHour: 3.0, active: true },
  { id: "p2s", name: "Bambu Lab P2S", build: [256, 256, 256], ratePerHour: 2.5, active: true },
  { id: "x1c", name: "Bambu Lab X1 Carbon", build: [256, 256, 256], ratePerHour: 2.5, active: true },
];

export type Material = {
  id: string;
  name: string;
  /** g/cm³ */
  density: number;
  /** Your cost per kg of filament, USD. */
  costPerKg: number;
  /** Average effective flow in mm³/s over a whole print (not the printer's peak). */
  effectiveFlow: number;
  /** Short note shown under the picker. */
  note: string;
  /** true = kept on the shelf; false = special order (shown under Custom). */
  inStock: boolean;
};

export const materials: Material[] = [
  { id: "pla", name: "PLA", density: 1.24, costPerKg: 20, effectiveFlow: 11, note: "General prototypes and display parts.", inStock: true },
  { id: "petg", name: "PETG", density: 1.27, costPerKg: 22, effectiveFlow: 9, note: "Tougher, handles light outdoor use.", inStock: true },
  { id: "abs", name: "ABS", density: 1.04, costPerKg: 24, effectiveFlow: 9, note: "Heat resistant and sandable.", inStock: true },
  { id: "tpu85", name: "TPU 85A (flexible)", density: 1.2, costPerKg: 38, effectiveFlow: 3.5, note: "Soft, flexible parts: tracks, seals, bumpers.", inStock: true },
  { id: "placf", name: "PLA carbon fiber", density: 1.3, costPerKg: 38, effectiveFlow: 8, note: "Stiff, matte, low warp.", inStock: true },
  { id: "pacf", name: "Nylon carbon fiber", density: 1.15, costPerKg: 70, effectiveFlow: 6, note: "Strong, heat and wear resistant.", inStock: true },
];

/** Settings that drive the estimate. */
export const rates = {
  /** Material price multiplier over your cost (covers waste, drying, spools). */
  materialMarkup: 1.6,
  /** Purge, skirt and failed-print allowance on top of part weight. */
  wasteFactor: 1.08,
  /** Fixed charge per order: file check, slicing, plate prep. */
  setupFee: 8,
  /** Never quote below this. */
  minimumOrder: 15,
  /**
   * Model correction, measured from ONE test part (model read 1.5x on weight and
   * 1.73x on time vs Bambu Studio). Refine after slicing a few more parts.
   */
  calibration: { weight: 1 / 1.5, time: 1 / 1.73 },
  /**
   * Deliberate safety margin applied after calibration: covers failed prints,
   * reprints, and setup surprises. 1.10 = quote 10% heavier/longer than the model.
   */
  safetyMargin: { weight: 1.1, time: 1.15 },
  /** Per-layer overhead in seconds (travel, layer change, cooling). */
  layerOverheadSec: 3,
  /** Warm-up, first-layer calibration, and cooldown, in hours. */
  fixedPrintHours: 0.25,
  /** Rush multiplier on the print subtotal. */
  rushMultiplier: 1.5,
  /** Extra support material and time, by support level. */
  supportExtra: { none: 0, some: 0.12, heavy: 0.3 } as const,
  /** Custom (special-order) material handling. */
  custom: {
    /** Flat fee for sourcing and test-printing a material you don't stock. */
    sourcingFee: 20,
    /** Price multiplier on the base-material estimate when you give no spool price. */
    unpricedPremium: 1.5,
    /** Fee when the customer sends their own filament. */
    customerSuppliedFee: 10,
  },
  /** Price breaks on print subtotal by quantity: [minimumQty, discount]. */
  quantityBreaks: [
    [5, 0.05],
    [10, 0.1],
    [25, 0.15],
  ] as [number, number][],
  /** Accuracy band shown to customers. */
  estimateTolerance: 0.25,
  contactEmail: "admin@archeinnovations.net",
};

/**
 * Shop schedule: drives the "earliest ready date" on the quote pages.
 * PLACEHOLDERS. Update queueHours whenever the backlog changes.
 */
export const schedule = {
  /** Print-hours of work already queued ahead of a new order. */
  queueHours: 80,
  /** Print-hours the farm can complete per day, by weekday (0 = Sunday ... 6 = Saturday). */
  hoursPerWeekday: [40, 40, 40, 40, 40, 40, 0],
  /** Days we are closed, as YYYY-MM-DD (holidays, travel, school events). */
  blackoutDates: [] as string[],
  /** Working days for finishing, inspection, and handoff after printing completes. */
  handoffDays: 1,
  /** Rush orders skip ahead: only this fraction of the queue counts. */
  rushQueueFraction: 0.25,
  /** Working days to review a print file and confirm the quote before printing starts. */
  reviewDays: 1,
  /** Scan jobs: the part has to reach us first. */
  scan: {
    /** Working days to confirm the quote and send shipping instructions. */
    reviewDays: 1,
    /** Weekdays for the customer to approve the quote, print the label, pack, and ship. */
    customerShipDays: 1,
    /** Weekdays for the part to arrive by mail. */
    mailInDays: 3,
    /** Working days from receiving the part to delivering the scan file. */
    standardDays: 5,
    /** Same, when the customer pays the expedite fee. */
    expediteDays: 2,
    /** Weekdays for the part to travel back when mailed to the customer. */
    returnMailDays: 3,
  },
};
export type Schedule = typeof schedule;

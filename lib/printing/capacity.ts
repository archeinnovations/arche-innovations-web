import { schedule, type Schedule } from "./config";

/**
 * Single source for the shop schedule. Today it reads the config file.
 * Later this can fetch from the home data service and fall back to the config
 * file if that service is unreachable, with no other code changes.
 */
export async function getCapacity(): Promise<Schedule> {
  return schedule;
}

const DAY = 24 * 60 * 60 * 1000;

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Local midnight-safe date: noon avoids daylight-saving edge cases. */
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);

const hoursOn = (s: Schedule, d: Date) => (s.blackoutDates.includes(iso(d)) ? 0 : s.hoursPerWeekday[d.getDay()] ?? 0);
export const isWorkingDay = (s: Schedule, d: Date) => hoursOn(s, d) > 0;

function nextDay(d: Date): Date {
  return new Date(d.getTime() + DAY);
}

/** The date `n` working days after `from` (from itself is not counted). */
export function addWorkingDays(s: Schedule, from: Date, n: number): Date {
  let d = startOfDay(from);
  let left = n;
  for (let i = 0; i < 800 && left > 0; i++) {
    d = nextDay(d);
    if (isWorkingDay(s, d)) left--;
  }
  return d;
}

/**
 * Earliest ready date for a print job: queued work plus this job's print hours,
 * consumed day by day starting tomorrow, then the handoff days.
 */
export function earliestReady(s: Schedule, jobHours: number, rush: boolean, today = new Date()): Date {
  let remaining = s.queueHours * (rush ? s.rushQueueFraction : 1) + jobHours;
  // Review and quote confirmation come first; printing starts the day after.
  let d = addWorkingDays(s, today, s.reviewDays);
  for (let i = 0; i < 800; i++) {
    d = nextDay(d);
    remaining -= hoursOn(s, d);
    if (remaining <= 0) break;
  }
  return addWorkingDays(s, d, s.handoffDays);
}

/** Working days from `from` onward, for the dropdown. */
export function availableDates(s: Schedule, from: Date, count = 30): Date[] {
  const out: Date[] = [];
  let d = startOfDay(from);
  for (let i = 0; i < 800 && out.length < count; i++) {
    if (isWorkingDay(s, d)) out.push(d);
    d = nextDay(d);
  }
  return out;
}

export const dateKey = iso;
export const formatDate = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/** Parse a YYYY-MM-DD key back into a local date (noon, DST-safe). */
export function parseKey(k: string): Date {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
}

/** How far ahead a date can be requested. */
export const MAX_DAYS_AHEAD = 120;

/**
 * True when `d` can be picked as a deadline: on or after the earliest ready date and
 * inside the booking window. Closed days are allowed, because a deadline is when the
 * customer needs the part, not a day we work.
 */
export function isSelectable(s: Schedule, d: Date, earliest: Date): boolean {
  void s;
  const day = startOfDay(d);
  const first = startOfDay(earliest);
  const last = new Date(first.getTime() + MAX_DAYS_AHEAD * DAY);
  return day >= first && day <= last;
}

/** The last working day on or before `d` (we plan to finish by then). */
export function lastWorkingDayOnOrBefore(s: Schedule, d: Date): Date {
  let x = startOfDay(d);
  for (let i = 0; i < 800 && !isWorkingDay(s, x); i++) x = new Date(x.getTime() - DAY);
  return x;
}

/** Deadline text, with a note when the chosen day is one we are closed. */
export function needByLabel(s: Schedule, d: Date): string {
  if (isWorkingDay(s, d)) return formatDate(d);
  return `${formatDate(d)} (we are closed that day, so we plan to have it ready by ${formatDate(lastWorkingDayOnOrBefore(s, d))})`;
}

/** Mon-Fri only, for mail transit (the post does not follow our shop days). */
export function addWeekdays(from: Date, n: number): Date {
  let d = startOfDay(from);
  let left = n;
  for (let i = 0; i < 800 && left > 0; i++) {
    d = nextDay(d);
    const w = d.getDay();
    if (w !== 0 && w !== 6) left--;
  }
  return d;
}

/** First working day on or after `d`. */
function workingOnOrAfter(s: Schedule, d: Date): Date {
  let x = startOfDay(d);
  for (let i = 0; i < 800 && !isWorkingDay(s, x); i++) x = nextDay(x);
  return x;
}

export type ScanTimeline = {
  /** Day we have the part in hand. */
  received: Date;
  /** Earliest day the scan file is delivered. */
  fileReady: Date;
  /** Earliest day the part is back with the customer, when mailed back. */
  partBack: Date;
};

/**
 * Scan timeline: confirm quote, customer packs and ships in their own box, part arrives,
 * scan and process, then we ship the part back.
 */
export function scanTimeline(s: Schedule, expedite: boolean, today = new Date()): ScanTimeline {
  const review = addWorkingDays(s, today, s.scan.reviewDays);
  const shipped = addWeekdays(review, s.scan.customerShipDays);
  const received = workingOnOrAfter(s, addWeekdays(shipped, s.scan.mailInDays));
  const fileReady = addWorkingDays(s, received, expedite ? s.scan.expediteDays : s.scan.standardDays);
  const sentBack = addWorkingDays(s, fileReady, 1);
  return { received, fileReady, partBack: addWeekdays(sentBack, s.scan.returnMailDays) };
}

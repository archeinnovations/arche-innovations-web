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
const isWorkingDay = (s: Schedule, d: Date) => hoursOn(s, d) > 0;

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
  let d = startOfDay(today);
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

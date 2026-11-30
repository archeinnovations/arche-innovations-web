"use client";

import { useState } from "react";
import type { Schedule } from "@/lib/printing/config";
import { MAX_DAYS_AHEAD, dateKey, formatDate, isSelectable, isWorkingDay, needByLabel, parseKey } from "@/lib/printing/capacity";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const noon = (y: number, m: number, d: number) => new Date(y, m, d, 12);

/** Month calendar. `value` is "asap" or a YYYY-MM-DD key. Unavailable days are disabled. */
export default function DatePicker({
  schedule,
  earliest,
  value,
  onChange,
}: {
  schedule: Schedule;
  earliest: Date;
  value: string;
  onChange: (v: string) => void;
}) {
  const firstMonth = noon(earliest.getFullYear(), earliest.getMonth(), 1);
  const lastDay = new Date(earliest.getTime() + MAX_DAYS_AHEAD * 24 * 60 * 60 * 1000);
  const lastMonth = noon(lastDay.getFullYear(), lastDay.getMonth(), 1);

  const [view, setView] = useState<Date>(firstMonth);
  const shown = view < firstMonth ? firstMonth : view > lastMonth ? lastMonth : view;
  const y = shown.getFullYear();
  const m = shown.getMonth();
  const lead = noon(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: days }, (_, i) => noon(y, m, i + 1)),
  ];
  const selected = value !== "asap" ? value : null;
  const title = shown.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const nav = "w-9 h-9 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white disabled:opacity-30 disabled:hover:bg-zinc-800";

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 space-y-2">
      <div className="flex items-center justify-between">
        <button type="button" className={nav} aria-label="Previous month" disabled={shown <= firstMonth} onClick={() => setView(noon(y, m - 1, 1))}>
          ‹
        </button>
        <div className="text-sm font-semibold" aria-live="polite">{title}</div>
        <button type="button" className={nav} aria-label="Next month" disabled={shown >= lastMonth} onClick={() => setView(noon(y, m + 1, 1))}>
          ›
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-zinc-500">
        {WEEKDAYS.map((w) => <div key={w}>{w}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <div key={`b${i}`} />;
          const key = dateKey(d);
          const ok = isSelectable(schedule, d, earliest);
          const on = selected === key;
          const closed = !isWorkingDay(schedule, d);
          return (
            <button
              key={key}
              type="button"
              disabled={!ok}
              aria-pressed={on}
              aria-label={`${formatDate(d)}${!ok ? ", unavailable" : closed ? ", we are closed, can still be your deadline" : ""}`}
              onClick={() => onChange(key)}
              className={`h-9 rounded-lg text-sm transition ${
                on
                  ? "bg-red-800 text-white font-semibold"
                  : ok
                    ? closed
                      ? "bg-zinc-900 text-zinc-500 border border-dashed border-zinc-700 hover:bg-zinc-800"
                      : "bg-zinc-800 text-white hover:bg-zinc-700"
                    : "text-zinc-700 cursor-not-allowed"
              }`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-zinc-500">Dashed days are days we are closed. You can still pick one as your deadline.</p>
      <div className="flex items-start justify-between gap-3 text-xs text-zinc-500 pt-1">
        <span>{selected ? `Needed by: ${needByLabel(schedule, parseKey(selected))}` : "No date picked: as soon as possible"}</span>
        <button
          type="button"
          className={selected ? "text-red-500 hover:text-red-400" : "invisible"}
          onClick={() => onChange("asap")}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

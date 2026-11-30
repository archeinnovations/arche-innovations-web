"use client";

import { useState } from "react";
import type { Schedule } from "@/lib/printing/config";
import { addWorkingDays, availableDates, dateKey, formatDate } from "@/lib/printing/capacity";

const field = "w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-white focus:border-red-800 focus:outline-none";
const EMAIL = "admin@archeinnovations.net";

const tiers = [
  { id: "mesh", label: "Scan to mesh (STL / OBJ)" },
  { id: "cad", label: "Scan to editable CAD (STEP / Fusion)" },
  { id: "bundle", label: "Replacement part (scan, model, print, deliver)" },
  { id: "unsure", label: "Not sure yet" },
];

export default function ScanRequest({ schedule }: { schedule: Schedule }) {
  const [tier, setTier] = useState("unsure");
  const [what, setWhat] = useState("");
  const [size, setSize] = useState("");
  const [use, setUse] = useState("");
  const [material, setMaterial] = useState("");
  const [needBy, setNeedBy] = useState("asap");
  const [name, setName] = useState("");

  const earliest = addWorkingDays(schedule, new Date(), schedule.scanLeadDays);
  const dates = availableDates(schedule, earliest);
  const chosen = needBy !== "asap" && dates.some((d) => dateKey(d) === needBy) ? needBy : "asap";
  const chosenLabel = chosen === "asap" ? "As soon as possible" : formatDate(dates.find((d) => dateKey(d) === chosen)!);

  const body = [
    `Service: ${tiers.find((t) => t.id === tier)?.label}`,
    `Part: ${what || "(describe it)"}`,
    `Approx. size (L x W x H): ${size || "(please add)"}`,
    `What it does / how it is used: ${use || "(please add)"}`,
    `Material or finish, if known: ${material || "(unknown)"}`,
    `Needed by: ${chosenLabel} (earliest ready date shown: ${formatDate(earliest)})`,
    `Name: ${name}`,
    "",
    "I will attach photos of the part (several angles, with a ruler or coin for scale).",
  ].join("\n");
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent("3D scanning quote request")}&body=${encodeURIComponent(body)}`;

  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 space-y-4">
      <label className="block text-sm">
        <span className="text-zinc-400">What do you need?</span>
        <select className={field + " mt-1"} value={tier} onChange={(e) => setTier(e.target.value)}>
          {tiers.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
      <label className="block text-sm">
        <span className="text-zinc-400">What is the part?</span>
        <input className={field + " mt-1"} value={what} onChange={(e) => setWhat(e.target.value)} placeholder="e.g. broken knob for a washing machine" />
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm">
          <span className="text-zinc-400">Approximate size</span>
          <input className={field + " mt-1"} value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 80 x 40 x 25 mm" />
        </label>
        <label className="block text-sm">
          <span className="text-zinc-400">Material or finish, if known</span>
          <input className={field + " mt-1"} value={material} onChange={(e) => setMaterial(e.target.value)} placeholder="e.g. black plastic, shiny metal" />
        </label>
      </div>
      <label className="block text-sm">
        <span className="text-zinc-400">What does it do, and what fits against it?</span>
        <textarea className={field + " mt-1 h-24"} value={use} onChange={(e) => setUse(e.target.value)} />
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm">
          <span className="text-zinc-400">Needed by</span>
          <select className={field + " mt-1"} value={chosen} onChange={(e) => setNeedBy(e.target.value)}>
            <option value="asap">As soon as possible (about {formatDate(earliest)})</option>
            {dates.map((d) => (
              <option key={dateKey(d)} value={dateKey(d)}>{formatDate(d)}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-zinc-400">Your name</span>
          <input className={field + " mt-1"} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
      </div>
      <a href={href} className="block text-center bg-red-800 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition">
        Request a quote by email
      </a>
      <p className="text-xs text-zinc-500">
        Opens your email app with these details. Attach photos from several angles, with a ruler or coin for scale. We reply with a firm quote in one to two business days.
      </p>
    </div>
  );
}

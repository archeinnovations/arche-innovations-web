"use client";

import { useState } from "react";
import type { Schedule } from "@/lib/printing/config";
import { formatDate, isSelectable, needByLabel, parseKey, scanTimeline } from "@/lib/printing/capacity";
import DatePicker from "../_components/DatePicker";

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
  const [expedite, setExpedite] = useState(false);

  const t = scanTimeline(schedule, expedite);
  const earliest = t.fileReady;
  const chosen = needBy !== "asap" && isSelectable(schedule, parseKey(needBy), earliest) ? needBy : "asap";
  const chosenLabel = chosen === "asap" ? "As soon as possible" : needByLabel(schedule, parseKey(chosen));
  const sc = schedule.scan;
  const modeled = tier === "cad" || tier === "bundle";

  const body = [
    `Service: ${tiers.find((x) => x.id === tier)?.label}`,
    `Part: ${what || "(describe it)"}`,
    `Approx. size (L x W x H): ${size || "(please add)"}`,
    `What it does / how it is used: ${use || "(please add)"}`,
    `Material or finish, if known: ${material || "(unknown)"}`,
    "Shipping: I will send the part in my own box with the prepaid label you email me after I approve the quote, and you will ship it back to me.",
    `Turnaround: ${expedite ? "Expedited (fee applies)" : "Standard"}`,
    `Needed by: ${chosenLabel}`,
    `Earliest scan-file date shown: ${formatDate(earliest)}; part back about ${formatDate(t.partBack)}`,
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
          {tiers.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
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

      <div className="space-y-3">
        <div className="text-sm rounded-xl bg-zinc-950 border border-zinc-800 p-4 text-zinc-400 space-y-1">
          <div className="text-white font-semibold">How shipping works</div>
          <ol className="list-decimal pl-5 space-y-1">
            <li>You send this request. We reply within a working day with a quote.</li>
            <li>When you approve it, we email a prepaid shipping label.</li>
            <li>You pack the part in your own box, add the label, and ship it. Please insure valuable parts and wrap them well.</li>
            <li>We scan it, then ship the part back to you. Shipping both ways is included in the quote.</li>
          </ol>
        </div>
        <label className="flex items-center gap-3 text-sm text-zinc-300">
          <input type="checkbox" checked={expedite} onChange={(e) => setExpedite(e.target.checked)} className="accent-red-800 w-4 h-4" />
          Expedite: scan file {sc.expediteDays} working days after we receive the part instead of {sc.standardDays} (fee applies, confirmed in your quote)
        </label>
      </div>

      <div className="text-sm space-y-1 rounded-xl bg-zinc-950 border border-zinc-800 p-4">
        <div>
          Earliest scan file: <span className="text-white">{formatDate(earliest)}</span>
          <span className="text-zinc-500"> (we receive your part about {formatDate(t.received)}, if you ship within {sc.customerShipDays} business day of approving)</span>
        </div>
        <div>
          Part back with you: <span className="text-white">about {formatDate(t.partBack)}</span>
          <span className="text-zinc-500"> (ships the next working day after we finish, about {sc.returnMailDays} business days in the mail)</span>
        </div>
        {modeled && (
          <div className="text-zinc-500">Modeling and printing are quoted separately, so dates above are for the scan file only.</div>
        )}
        <div className="text-zinc-500">Complex parts can take longer. We confirm the schedule in your quote.</div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="text-sm sm:col-span-2">
          <span className="text-zinc-400">Scan file needed by</span>
          <div className="mt-1">
            <DatePicker schedule={schedule} earliest={earliest} value={chosen} onChange={setNeedBy} />
          </div>
        </div>
        <label className="block text-sm sm:col-span-2">
          <span className="text-zinc-400">Your name</span>
          <input className={field + " mt-1"} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
      </div>
      <a href={href} className="block text-center bg-red-800 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition">
        Request a quote by email
      </a>
      <p className="text-xs text-zinc-500">
        Opens your email app with these details. Attach photos from several angles, with a ruler or coin for scale. Please do not mail anything until we confirm the quote and email your label.
      </p>
    </div>
  );
}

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
  const [inbound, setInbound] = useState<"mail" | "dropoff">("mail");
  const [expedite, setExpedite] = useState(false);
  const [back, setBack] = useState<"file" | "mail" | "pickup">("file");

  const t = scanTimeline(schedule, inbound, expedite);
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
    `Getting the part to us: ${inbound === "mail" ? "I will mail it" : "I will drop it off"}`,
    `Turnaround: ${expedite ? "Expedited (fee applies)" : "Standard"}`,
    `After scanning: ${back === "file" ? "File only, keep or dispose of the part per our agreement" : back === "mail" ? "Mail the part back" : "I will pick it up"}`,
    `Needed by: ${chosenLabel}`,
    `Earliest scan-file date shown: ${formatDate(earliest)}${back === "mail" ? `; part back about ${formatDate(t.partBack)}` : ""}`,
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

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm">
          <span className="text-zinc-400">How will the part reach us?</span>
          <select className={field + " mt-1"} value={inbound} onChange={(e) => setInbound(e.target.value as "mail" | "dropoff")}>
            <option value="mail">I will mail it (about {sc.mailInDays} business days)</option>
            <option value="dropoff">I will drop it off locally</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-zinc-400">After scanning</span>
          <select className={field + " mt-1"} value={back} onChange={(e) => setBack(e.target.value as "file" | "mail" | "pickup")}>
            <option value="file">I only need the file</option>
            <option value="mail">Mail my part back</option>
            <option value="pickup">I will pick it up</option>
          </select>
        </label>
        <label className="flex items-center gap-3 text-sm text-zinc-300 sm:col-span-2">
          <input type="checkbox" checked={expedite} onChange={(e) => setExpedite(e.target.checked)} className="accent-red-800 w-4 h-4" />
          Expedite: scan file {sc.expediteDays} working days after we receive the part instead of {sc.standardDays} (fee applies, confirmed in your quote)
        </label>
      </div>

      <div className="text-sm space-y-1 rounded-xl bg-zinc-950 border border-zinc-800 p-4">
        <div>
          Earliest scan file: <span className="text-white">{formatDate(earliest)}</span>
          <span className="text-zinc-500"> (we receive your part about {formatDate(t.received)})</span>
        </div>
        {back === "mail" && (
          <div>
            Part back with you: <span className="text-white">about {formatDate(t.partBack)}</span>
            <span className="text-zinc-500"> (ships the next working day after we finish, about {sc.returnMailDays} business days in the mail)</span>
          </div>
        )}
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
        Opens your email app with these details. Attach photos from several angles, with a ruler or coin for scale. We reply within a working day with a firm quote and shipping instructions. Please do not mail anything until we confirm.
      </p>
    </div>
  );
}

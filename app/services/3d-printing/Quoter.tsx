"use client";

import { useMemo, useState } from "react";
import { materials, rates, type Schedule } from "@/lib/printing/config";
import { availableDates, dateKey, earliestReady, formatDate } from "@/lib/printing/capacity";
import { analyzeStl, type MeshMetrics } from "@/lib/printing/stl";
import { estimate, type MaterialMode, type Supports } from "@/lib/printing/estimate";

const usd = (n: number) => (n < 0 ? "-" : "") + "$" + Math.abs(n).toFixed(2);
const field = "w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-white focus:border-red-800 focus:outline-none";

export default function Quoter({ schedule }: { schedule: Schedule }) {
  const [mesh, setMesh] = useState<MeshMetrics | null>(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [unit, setUnit] = useState<"mm" | "in">("mm");
  const [scale, setScale] = useState(100);
  const [mode, setMode] = useState<MaterialMode>("stock");
  const [materialId, setMaterialId] = useState(materials[0].id);
  const [customName, setCustomName] = useState("");
  const [customCost, setCustomCost] = useState("");
  const [infill, setInfill] = useState(15);
  const [walls, setWalls] = useState(3);
  const [layer, setLayer] = useState(0.2);
  const [supports, setSupports] = useState<Supports>("none");
  const [qty, setQty] = useState(1);
  const [rush, setRush] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [needBy, setNeedBy] = useState("asap");

  async function onFile(file: File | undefined) {
    setError("");
    if (!file) return;
    if (!/\.stl$/i.test(file.name)) {
      setError("Please choose an .stl file. For STEP or 3MF, export to STL first.");
      return;
    }
    try {
      const m = analyzeStl(await file.arrayBuffer());
      setMesh(m);
      setFileName(file.name);
      // Parts under 10 units across are probably modelled in inches.
      setUnit(Math.max(...m.size) < 10 ? "in" : "mm");
    } catch (e) {
      setMesh(null);
      setError(e instanceof Error ? e.message : "Could not read that file.");
    }
  }

  const est = useMemo(
    () =>
      mesh
        ? estimate({
            mesh,
            unitToMm: unit === "in" ? 25.4 : 1,
            scale: scale / 100,
            mode,
            materialId,
            customCostPerKg: parseFloat(customCost) || undefined,
            infill,
            walls,
            layerHeight: layer,
            supports,
            quantity: qty,
            rush,
          })
        : null,
    [mesh, unit, scale, mode, materialId, customCost, infill, walls, layer, supports, qty, rush],
  );

  const earliest = est ? earliestReady(schedule, est.hoursEach * qty, rush) : null;
  const dates = earliest ? availableDates(schedule, earliest) : [];
  const chosen = needBy !== "asap" && dates.some((d) => dateKey(d) === needBy) ? needBy : "asap";
  const chosenLabel = chosen === "asap" || !earliest ? "As soon as possible" : formatDate(dates.find((d) => dateKey(d) === chosen)!);

  const stock = materials.filter((m) => m.inStock);
  const mat = materials.find((m) => m.id === materialId);

  const mailto = est
    ? `mailto:${rates.contactEmail}?subject=${encodeURIComponent(`3D print quote: ${fileName}`)}&body=${encodeURIComponent(
        [
          `File: ${fileName} (please attach it to this email)`,
          `Size: ${est.sizeMm.map((v) => v.toFixed(1)).join(" × ")} mm`,
          `Material: ${mode === "stock" ? mat?.name : mode === "custom" ? `Custom: ${customName || "(describe)"} (base ${mat?.name})` : `Customer supplied (${mat?.name})`}`,
          `Infill ${infill}%, ${walls} walls, ${layer} mm layers, supports: ${supports}`,
          `Quantity: ${qty}${rush ? ", rush" : ""}`,
          `Needed by: ${chosenLabel}${earliest ? ` (earliest ready date shown: ${formatDate(earliest)})` : ""}`,
          `Estimate: ${usd(est.total)} (${usd(est.perPart)} each)`,
          "",
          "Name:",
          "Notes:",
        ].join("\n"),
      )}`
    : "#";

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3 space-y-6">
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            onFile(e.dataTransfer.files?.[0]);
          }}
          className={`block rounded-2xl border-2 border-dashed hover:border-red-800 transition p-8 text-center cursor-pointer ${
            dragging ? "border-red-800 bg-zinc-800" : "border-zinc-700 bg-zinc-900"
          }`}
        >
          <input type="file" accept=".stl" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
          <div className="text-lg font-semibold">{dragging ? "Drop it here" : fileName || "Drag an STL file here, or click to choose"}</div>
          <div className="text-sm text-zinc-500 mt-1">
            Analyzed in your browser. The file is not uploaded until you email your quote request.
          </div>
        </label>
        {error && <p className="text-red-400 text-sm">{error}</p>}

        <fieldset className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 space-y-4">
          <legend className="px-2 text-sm text-red-800 font-medium">Material</legend>
          <div className="flex flex-wrap gap-2">
            {([
              ["stock", "On the shelf"],
              ["custom", "Custom material"],
              ["supplied", "I'll send my own"],
            ] as [MaterialMode, string][]).map(([v, label]) => (
              <button
                key={v}
                type="button"
                onClick={() => setMode(v)}
                className={`px-4 py-2 rounded-lg text-sm transition ${mode === v ? "bg-red-800 text-white" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="block text-sm">
            <span className="text-zinc-400">{mode === "stock" ? "Material" : "Closest base material (sets weight and print time)"}</span>
            <select className={field + " mt-1"} value={materialId} onChange={(e) => setMaterialId(e.target.value)}>
              {(mode === "stock" ? stock : materials).map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </label>
          {mat && <p className="text-sm text-zinc-500">{mat.note}</p>}
          {mode === "custom" && (
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block text-sm">
                <span className="text-zinc-400">What material do you want?</span>
                <input className={field + " mt-1"} value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder="e.g. PA12-CF, brand and color" />
              </label>
              <label className="block text-sm">
                <span className="text-zinc-400">Spool price per kg, if known (USD)</span>
                <input className={field + " mt-1"} inputMode="decimal" value={customCost} onChange={(e) => setCustomCost(e.target.value)} placeholder="optional" />
              </label>
              <p className="sm:col-span-2 text-xs text-zinc-500">
                Special-order materials add a {usd(rates.custom.sourcingFee)} sourcing fee. Without a spool price we add a premium to the base estimate and confirm the final price before printing.
              </p>
            </div>
          )}
          {mode === "supplied" && (
            <p className="text-xs text-zinc-500">
              You send the filament (1.75 mm, dried and on a spool). A {usd(rates.custom.customerSuppliedFee)} handling fee applies and material cost is waived.
            </p>
          )}
        </fieldset>

        <fieldset className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 grid sm:grid-cols-2 gap-4">
          <legend className="px-2 text-sm text-red-800 font-medium">Print settings</legend>
          <label className="block text-sm">
            <span className="text-zinc-400">Infill: {infill}%</span>
            <input type="range" min={5} max={100} step={5} value={infill} onChange={(e) => setInfill(+e.target.value)} className="w-full accent-red-800" />
          </label>
          <label className="block text-sm">
            <span className="text-zinc-400">Walls: {walls}</span>
            <input type="range" min={2} max={8} value={walls} onChange={(e) => setWalls(+e.target.value)} className="w-full accent-red-800" />
          </label>
          <label className="block text-sm">
            <span className="text-zinc-400">Layer height</span>
            <select className={field + " mt-1"} value={layer} onChange={(e) => setLayer(+e.target.value)}>
              <option value={0.12}>0.12 mm (fine)</option>
              <option value={0.16}>0.16 mm</option>
              <option value={0.2}>0.20 mm (standard)</option>
              <option value={0.28}>0.28 mm (draft)</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-zinc-400">Supports</span>
            <select className={field + " mt-1"} value={supports} onChange={(e) => setSupports(e.target.value as Supports)}>
              <option value="none">None / not sure</option>
              <option value="some">Some overhangs</option>
              <option value="heavy">Lots of overhangs</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-zinc-400">Quantity</span>
            <input className={field + " mt-1"} type="number" min={1} max={500} value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} />
          </label>
          <label className="block text-sm">
            <span className="text-zinc-400">Units in your file</span>
            <select className={field + " mt-1"} value={unit} onChange={(e) => setUnit(e.target.value as "mm" | "in")}>
              <option value="mm">Millimetres</option>
              <option value="in">Inches</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-zinc-400">Scale: {scale}%</span>
            <input type="range" min={10} max={300} step={5} value={scale} onChange={(e) => setScale(+e.target.value)} className="w-full accent-red-800" />
          </label>
          <label className="flex items-center gap-3 text-sm text-zinc-300">
            <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} className="accent-red-800 w-4 h-4" />
            Rush ({Math.round((rates.rushMultiplier - 1) * 100)}% surcharge)
          </label>
        </fieldset>
      </div>

      <aside className="lg:col-span-2">
        <div className="lg:sticky lg:top-6 rounded-2xl bg-zinc-900 border border-red-900 p-6 space-y-4">
          <div className="text-sm text-red-800 font-medium">Your estimate</div>
          {!est && <p className="text-zinc-500 text-sm">Add an STL file and the price appears here.</p>}
          {est && mesh && (
            <>
              <div>
                <div className="text-4xl font-bold">{usd(est.total)}</div>
                {qty > 1 && <div className="text-sm text-zinc-500">{usd(est.perPart)} each</div>}
                <div className="text-xs text-zinc-500 mt-1">
                  Typically within ±{Math.round(rates.estimateTolerance * 100)}%. Final price is confirmed after we slice your file.
                </div>
              </div>
              <dl className="text-sm space-y-1 border-t border-zinc-800 pt-3">
                {est.lines.map((l) => (
                  <div key={l.label} className="flex justify-between gap-4">
                    <dt className="text-zinc-400">{l.label}</dt>
                    <dd>{usd(l.amount)}</dd>
                  </div>
                ))}
              </dl>
              <div className="text-sm text-zinc-400 border-t border-zinc-800 pt-3 space-y-1">
                <div>Size: {est.sizeMm.map((v) => v.toFixed(1)).join(" × ")} mm</div>
                <div>Volume: {est.volumeCm3.toFixed(1)} cm³ · about {est.gramsEach.toFixed(0)} g each</div>
                <div>Print time: about {est.hoursEach.toFixed(1)} h each</div>
                <div>
                  {est.tooBig
                    ? "Larger than our printers. Send it anyway and we'll look at splitting it."
                    : `Fits on: ${est.fits.map((p) => p.name.replace("Bambu Lab ", "")).join(", ")}`}
                </div>
              </div>
              {mesh.suspect && (
                <p className="text-sm text-yellow-500">
                  This mesh looks open or inverted, so the weight may be off. We check and repair files before slicing.
                </p>
              )}
              {est.customNote && <p className="text-xs text-zinc-500">Custom material: price confirmed before printing.</p>}
              {earliest && (
                <div className="border-t border-zinc-800 pt-3 space-y-2">
                  <div className="text-sm text-zinc-400">
                    Earliest ready date: <span className="text-white">{formatDate(earliest)}</span>
                  </div>
                  <label className="block text-sm">
                    <span className="text-zinc-400">When do you need it?</span>
                    <select className={field + " mt-1"} value={chosen} onChange={(e) => setNeedBy(e.target.value)}>
                      <option value="asap">As soon as possible</option>
                      {dates.map((d) => (
                        <option key={dateKey(d)} value={dateKey(d)}>{formatDate(d)}</option>
                      ))}
                    </select>
                  </label>
                  <p className="text-xs text-zinc-500">Our queue sets the earliest date. We confirm the final date in our reply.</p>
                </div>
              )}
              <a href={mailto} className="block text-center bg-red-800 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition">
                Request this quote by email
              </a>
              <p className="text-xs text-zinc-500">Opens your email app with these details. Attach the STL to send it.</p>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

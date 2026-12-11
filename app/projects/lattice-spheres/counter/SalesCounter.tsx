"use client"

import { useState, useSyncExternalStore } from "react"

type Sale = { p: number; at: number }
type State = { sales: Sale[]; price: number; goal: number; stock: number }

// v2: one ball size at one price. A new key so old two-size test data doesn't carry over.
const KEY = "arche-marketplace-sales-v2"
const DEFAULT: State = { sales: [], price: 16, goal: 150, stock: 0 }
const PRESETS = [8, 10, 16]

// Small localStorage-backed store. Sales stay on the device that recorded them.
let cache: State | null = null
const listeners = new Set<() => void>()

function read(): State {
  if (cache) return cache
  try {
    const raw = window.localStorage.getItem(KEY)
    const d = raw ? JSON.parse(raw) : null
    cache = d && Array.isArray(d.sales) ? { ...DEFAULT, ...d } : DEFAULT
  } catch {
    cache = DEFAULT
  }
  return cache as State
}

function write(next: State) {
  cache = next
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage can be unavailable (private mode); the counter still works for this visit.
  }
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

function addSale() {
  const s = read()
  write({ ...s, sales: [...s.sales, { p: s.price, at: Date.now() }] })
}

function timeOf(ms: number) {
  return new Date(ms).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

function summary(s: State) {
  const total = s.sales.reduce((a, x) => a + x.p, 0)
  const date = new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })
  const lines = [
    `Elijah's Marketplace sales: ${date}`,
    "",
    `Bounce balls sold: ${s.sales.length}`,
    ...[...new Set(s.sales.map((x) => x.p))]
      .sort((a, b) => b - a)
      .map((p) => `  ${s.sales.filter((x) => x.p === p).length} × ${p} MP`),
    ...(s.stock > 0 ? [`Left over: ${Math.max(0, s.stock - s.sales.length)} of ${s.stock}`] : []),
    `Total earned: ${total} MP (goal ${s.goal} MP${total >= s.goal ? ", reached!" : `, ${s.goal - total} MP to go`})`,
    "",
    "Sales log:",
    ...s.sales.map((x, i) => `#${i + 1}  ${timeOf(x.at)}  ${x.p} MP`),
  ]
  return lines.join("\n")
}

function csv(s: State) {
  const rows = s.sales.map((x, i) => [i + 1, new Date(x.at).toLocaleDateString(), timeOf(x.at), x.p].join(","))
  return ["Sale,Date,Time,MP", ...rows].join("\n")
}

function whole(v: string, min: number) {
  const n = Math.round(Number(v))
  return Number.isFinite(n) && n >= min ? n : null
}

export default function SalesCounter() {
  const st = useSyncExternalStore(subscribe, read, () => DEFAULT)
  const [confirming, setConfirming] = useState(false)
  const [settings, setSettings] = useState(false)
  const [note, setNote] = useState("")

  const sold = st.sales.length
  const total = st.sales.reduce((a, x) => a + x.p, 0)
  const left = st.goal - total
  const pct = Math.min(100, (total / st.goal) * 100)
  const onHand = st.stock > 0 ? Math.max(0, st.stock - sold) : null

  const flash = (t: string) => {
    setNote(t)
    window.setTimeout(() => setNote(""), 2500)
  }
  const undo = () => write({ ...st, sales: st.sales.slice(0, -1) })
  const clear = () => {
    write({ ...st, sales: [] })
    setConfirming(false)
  }
  const share = async () => {
    const text = summary(read())
    try {
      if (navigator.share) {
        await navigator.share({ title: "Marketplace sales", text })
        return
      }
      await navigator.clipboard.writeText(text)
      flash("Summary copied. Paste it into a message or email.")
    } catch {
      // Share sheet dismissed or clipboard refused: nothing to do.
    }
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary(read()))
      flash("Summary copied.")
    } catch {
      flash("Copy didn't work on this device. Try Share instead.")
    }
  }
  const download = () => {
    const url = URL.createObjectURL(new Blob([csv(read())], { type: "text/csv" }))
    const a = document.createElement("a")
    a.href = url
    a.download = `marketplace-sales-${new Date().toLocaleDateString("en-CA")}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }
  const mailto = `mailto:?subject=${encodeURIComponent("Elijah's Marketplace sales")}&body=${encodeURIComponent(summary(st))}`

  const field = (id: string, text: string, value: number, min: number, set: (n: number) => void, hint?: string) => (
    <label htmlFor={id} className="min-w-0 grid gap-1 text-sm font-semibold text-zinc-300">
      {text}
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        step={1}
        defaultValue={value || ""}
        placeholder={hint}
        onChange={(e) => {
          const n = whole(e.target.value === "" ? String(min) : e.target.value, min)
          if (n !== null) set(n)
        }}
        className="w-full min-w-0 min-h-12 rounded-xl border border-zinc-700 bg-black px-3 text-base text-white"
      />
    </label>
  )

  return (
    <div className="max-w-3xl mx-auto px-5 py-8 grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-zinc-500">Elijah&apos;s marketplace booth</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Sales counter</h1>
        </div>
        <div className="text-right">
          <div className="text-5xl sm:text-6xl font-bold leading-none tabular-nums">{total} MP</div>
          <div className="text-sm text-zinc-400">
            {sold} {sold === 1 ? "ball" : "balls"} sold
            {onHand !== null && ` · ${onHand} left`}
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
        <div className="flex flex-wrap justify-between gap-2 mb-2 font-semibold">
          <span>Goal: {st.goal} MP</span>
          <span className={left > 0 ? "text-zinc-300" : "text-green-400"}>
            {left > 0 ? `${left} MP to go` : "Goal reached!"}
          </span>
        </div>
        <div className="h-5 rounded-full bg-zinc-800 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={st.goal} aria-valuenow={total} aria-label="Progress toward sales goal">
          <div className="h-full rounded-full bg-red-700 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <button
        type="button"
        onClick={addSale}
        aria-label="Add one bounce ball sale"
        className="bg-red-800 min-h-64 sm:min-h-72 rounded-2xl flex flex-col items-center justify-center gap-1 text-white shadow-[0_6px_0_rgba(0,0,0,0.5)] active:translate-y-1 active:shadow-[0_2px_0_rgba(0,0,0,0.5)] transition focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <span className="text-2xl font-semibold">Bounce ball sold</span>
        <span className="text-8xl sm:text-9xl font-bold leading-none tabular-nums">{sold}</span>
        <span className="text-lg opacity-90">Tap to add · {st.price} MP</span>
      </button>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 grid gap-2">
        <span id="price-label" className="font-semibold">Price per ball</span>
        <div role="radiogroup" aria-labelledby="price-label" className="grid grid-cols-3 gap-3">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={st.price === p}
              onClick={() => write({ ...read(), price: p })}
              className={`min-h-14 rounded-xl text-xl font-bold border transition ${st.price === p ? "bg-white text-black border-white" : "bg-black text-white border-zinc-700"}`}
            >
              {p} MP
            </button>
          ))}
        </div>
        {!PRESETS.includes(st.price) && <p className="text-sm text-zinc-400">Custom price: {st.price} MP (set under Price and goal)</p>}
      </div>

      {onHand === 0 && <p className="text-center font-semibold text-green-400">Sold out!</p>}

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={undo} disabled={!sold} className="flex-1 min-h-12 px-5 rounded-xl bg-zinc-900 border border-zinc-800 font-semibold disabled:opacity-40">
          Undo last sale
        </button>
        <button type="button" onClick={() => setSettings((v) => !v)} aria-expanded={settings} className="min-h-12 px-5 rounded-xl bg-zinc-900 border border-zinc-800 font-semibold">
          Price and goal
        </button>
        <button type="button" onClick={() => setConfirming(true)} className="min-h-12 px-5 rounded-xl bg-zinc-900 border border-zinc-800 font-semibold">
          Start over
        </button>
      </div>

      {confirming && (
        <div role="alertdialog" aria-labelledby="clear-q" className="flex flex-wrap items-center gap-3 bg-zinc-900 border border-red-900 rounded-2xl p-4">
          <p id="clear-q" className="flex-1 min-w-52 font-semibold">Clear all sales and start over?</p>
          <button type="button" onClick={clear} className="min-h-12 px-5 rounded-xl bg-red-800 font-semibold">Yes, clear</button>
          <button type="button" onClick={() => setConfirming(false)} className="min-h-12 px-5 rounded-xl bg-zinc-800 font-semibold">Keep sales</button>
        </div>
      )}

      {settings && (
        <div className="grid sm:grid-cols-3 gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          {field("price", "Price per ball (MP)", st.price, 0, (n) => write({ ...read(), price: n }))}
          {field("goal", "Sales goal (MP)", st.goal, 1, (n) => write({ ...read(), goal: n }))}
          {field("stock", "Balls brought (optional)", st.stock, 0, (n) => write({ ...read(), stock: n }), "Leave blank to skip")}
        </div>
      )}

      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 grid gap-3">
        <h2 className="text-lg font-semibold">Send results</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button type="button" onClick={share} disabled={!sold} className="min-h-12 px-4 rounded-xl bg-red-800 font-semibold disabled:opacity-40">Share</button>
          <a href={sold ? mailto : undefined} aria-disabled={!sold} className={`min-h-12 px-4 rounded-xl bg-zinc-800 font-semibold flex items-center justify-center ${sold ? "" : "opacity-40 pointer-events-none"}`}>Email</a>
          <button type="button" onClick={copy} disabled={!sold} className="min-h-12 px-4 rounded-xl bg-zinc-800 font-semibold disabled:opacity-40">Copy summary</button>
          <button type="button" onClick={download} disabled={!sold} className="min-h-12 px-4 rounded-xl bg-zinc-800 font-semibold disabled:opacity-40">Download CSV</button>
        </div>
        <p className="text-sm text-zinc-400" role="status" aria-live="polite">{note || "Share opens the iPad share sheet (Messages, Mail, Notes). Email opens a new message with the totals and sales log filled in."}</p>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Sales log</h2>
        {sold ? (
          <ol className="grid gap-2 max-h-80 overflow-auto">
            {st.sales
              .map((x, i) => ({ ...x, n: i + 1 }))
              .reverse()
              .map((x) => (
                <li key={x.at + "-" + x.n} className="flex justify-between gap-3 rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
                  <b className="font-semibold">#{x.n} · {x.p} MP</b>
                  <span className="text-zinc-400">{timeOf(x.at)}</span>
                </li>
              ))}
          </ol>
        ) : (
          <p className="text-zinc-400">No sales yet. Tap the big button for each ball sold.</p>
        )}
      </section>

      <p className="text-sm text-zinc-500">Sales are saved on this device only, in this browser. Use the same iPad for the whole marketplace.</p>
    </div>
  )
}

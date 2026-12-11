"use client"

import { useState, useSyncExternalStore } from "react"

type Kind = "s" | "l"
type Sale = { k: Kind; p: number; at: number }
type State = { sales: Sale[]; price: Record<Kind, number>; goal: number }

const KEY = "arche-marketplace-sales-v1"
const DEFAULT: State = { sales: [], price: { s: 2, l: 5 }, goal: 150 }

// Small localStorage-backed store. Sales stay on the device that recorded them.
let cache: State | null = null
const listeners = new Set<() => void>()

function read(): State {
  if (cache) return cache
  try {
    const raw = window.localStorage.getItem(KEY)
    const d = raw ? JSON.parse(raw) : null
    cache = d && Array.isArray(d.sales) ? { ...DEFAULT, ...d, price: { ...DEFAULT.price, ...d.price } } : DEFAULT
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

function addSale(k: Kind) {
  const s = read()
  write({ ...s, sales: [...s.sales, { k, p: s.price[k], at: Date.now() }] })
}

const label: Record<Kind, string> = { s: "Small", l: "Large" }

function timeOf(ms: number) {
  return new Date(ms).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

function summary(s: State) {
  const small = s.sales.filter((x) => x.k === "s").length
  const large = s.sales.length - small
  const total = s.sales.reduce((a, x) => a + x.p, 0)
  const date = new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })
  const lines = [
    `Elijah's Marketplace sales: ${date}`,
    "",
    `Small balls: ${small} × ${s.price.s} MP`,
    `Large balls: ${large} × ${s.price.l} MP`,
    `Total sold: ${s.sales.length} balls`,
    `Total earned: ${total} MP (goal ${s.goal} MP${total >= s.goal ? ", reached!" : `, ${s.goal - total} MP to go`})`,
    "",
    "Sales log:",
    ...s.sales.map((x, i) => `#${i + 1}  ${timeOf(x.at)}  ${label[x.k]}  ${x.p} MP`),
  ]
  return lines.join("\n")
}

function csv(s: State) {
  const rows = s.sales.map((x, i) => [i + 1, new Date(x.at).toLocaleDateString(), timeOf(x.at), label[x.k], x.p].join(","))
  return ["Sale,Date,Time,Size,MP", ...rows].join("\n")
}

function whole(v: string, min: number) {
  const n = Math.round(Number(v))
  return Number.isFinite(n) && n >= min ? n : null
}

export default function SalesCounter() {
  const st = useSyncExternalStore(subscribe, read, () => DEFAULT)
  const [confirming, setConfirming] = useState(false)
  const [settings, setSettings] = useState(false)

  const count = (k: Kind) => st.sales.filter((x) => x.k === k).length
  const total = st.sales.reduce((a, x) => a + x.p, 0)
  const left = st.goal - total
  const pct = Math.min(100, (total / st.goal) * 100)

  const undo = () => write({ ...st, sales: st.sales.slice(0, -1) })
  const [note, setNote] = useState("")
  const flash = (t: string) => {
    setNote(t)
    window.setTimeout(() => setNote(""), 2500)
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

  const clear = () => {
    write({ ...st, sales: [] })
    setConfirming(false)
  }

  const pad = (k: Kind, color: string) => (
    <button
      type="button"
      onClick={() => addSale(k)}
      aria-label={`Add one ${label[k].toLowerCase()} ball sale`}
      className={`${color} min-h-48 sm:min-h-56 rounded-2xl flex flex-col items-center justify-center gap-1 text-white shadow-[0_6px_0_rgba(0,0,0,0.5)] active:translate-y-1 active:shadow-[0_2px_0_rgba(0,0,0,0.5)] transition focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white`}
    >
      <span className="text-2xl font-semibold">{label[k]}</span>
      <span className="text-7xl sm:text-8xl font-bold leading-none tabular-nums">{count(k)}</span>
      <span className="text-base opacity-90">Tap to add · {st.price[k]} MP</span>
    </button>
  )

  const field = (id: string, text: string, value: number, min: number, set: (n: number) => void) => (
    <label htmlFor={id} className="grid gap-1 text-sm font-semibold text-zinc-300">
      {text}
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        step={1}
        defaultValue={value}
        onChange={(e) => {
          const n = whole(e.target.value, min)
          if (n !== null) set(n)
        }}
        className="min-h-12 rounded-xl border border-zinc-700 bg-black px-3 text-base text-white"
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
            {st.sales.length} {st.sales.length === 1 ? "ball" : "balls"} sold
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

      <div className="grid grid-cols-2 gap-4">
        {pad("s", "bg-red-800")}
        {pad("l", "bg-zinc-700")}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={undo} disabled={!st.sales.length} className="flex-1 min-h-12 px-5 rounded-xl bg-zinc-900 border border-zinc-800 font-semibold disabled:opacity-40">
          Undo last sale
        </button>
        <button type="button" onClick={() => setSettings((v) => !v)} aria-expanded={settings} className="min-h-12 px-5 rounded-xl bg-zinc-900 border border-zinc-800 font-semibold">
          Prices and goal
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
          {field("price-s", "Small price (MP)", st.price.s, 0, (n) => write({ ...read(), price: { ...read().price, s: n } }))}
          {field("price-l", "Large price (MP)", st.price.l, 0, (n) => write({ ...read(), price: { ...read().price, l: n } }))}
          {field("goal", "Sales goal (MP)", st.goal, 1, (n) => write({ ...read(), goal: n }))}
        </div>
      )}

      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 grid gap-3">
        <h2 className="text-lg font-semibold">Send results</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button type="button" onClick={share} disabled={!st.sales.length} className="min-h-12 px-4 rounded-xl bg-red-800 font-semibold disabled:opacity-40">Share</button>
          <a href={st.sales.length ? mailto : undefined} aria-disabled={!st.sales.length} className={`min-h-12 px-4 rounded-xl bg-zinc-800 font-semibold flex items-center justify-center ${st.sales.length ? "" : "opacity-40 pointer-events-none"}`}>Email</a>
          <button type="button" onClick={copy} disabled={!st.sales.length} className="min-h-12 px-4 rounded-xl bg-zinc-800 font-semibold disabled:opacity-40">Copy summary</button>
          <button type="button" onClick={download} disabled={!st.sales.length} className="min-h-12 px-4 rounded-xl bg-zinc-800 font-semibold disabled:opacity-40">Download CSV</button>
        </div>
        <p className="text-sm text-zinc-400" role="status" aria-live="polite">{note || "Share opens the iPad share sheet (Messages, Mail, Notes). Email opens a new message with the totals and sales log filled in."}</p>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Sales log</h2>
        {st.sales.length ? (
          <ol className="grid gap-2 max-h-80 overflow-auto">
            {st.sales
              .map((x, i) => ({ ...x, n: i + 1 }))
              .reverse()
              .map((x) => (
                <li key={x.at + "-" + x.n} className="flex justify-between gap-3 rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
                  <b className="font-semibold">
                    #{x.n} {label[x.k]} · {x.p} MP
                  </b>
                  <span className="text-zinc-400">
                    {timeOf(x.at)}
                  </span>
                </li>
              ))}
          </ol>
        ) : (
          <p className="text-zinc-400">No sales yet. Tap Small or Large for each ball sold.</p>
        )}
      </section>

      <p className="text-sm text-zinc-500">Sales are saved on this device only, in this browser. Use the same iPad for the whole marketplace.</p>
    </div>
  )
}

import Link from "next/link"
import type { Metadata } from "next"
import SalesCounter from "./SalesCounter"

export const metadata: Metadata = {
  title: "Marketplace Sales Counter | Elijah's Bouncy Ball Project",
  description: "Tap-to-count sales tracker for Elijah's school marketplace booth.",
  robots: { index: false, follow: false },
}

export default function CounterPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
        <Link href="/projects/lattice-spheres" className="text-sm text-zinc-400 hover:text-white transition">
          ← Elijah&apos;s Bouncy Ball Project
        </Link>
        <span className="text-2xl font-bold tracking-tight" aria-label="Archē">
          <span className="text-white">ἀρ</span>
          <span className="text-red-800">χ</span>
          <span className="text-white">ή</span>
        </span>
      </header>
      <SalesCounter />
    </main>
  )
}

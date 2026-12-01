import type { Metadata } from "next";
import Link from "next/link";
import Quoter from "./Quoter";
import { materials, printers } from "@/lib/printing/config";
import { getCapacity } from "@/lib/printing/capacity";

// Re-read the schedule at most every 5 minutes once it comes from a live source.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "3D Printing Services",
  description:
    "Upload an STL and get an instant estimate. Bambu Lab FDM printing in PLA, PETG, ABS, flexible TPU, and carbon-fiber materials, plus custom materials on request.",
};

export default async function Page() {
  const schedule = await getCapacity();
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="flex items-center justify-between px-8 py-6 border-b border-zinc-800">
        <Link href="/" className="text-4xl font-bold tracking-tight">
          <span className="text-white">ἀρ</span>
          <span className="text-red-800">χ</span>
          <span className="text-white">ή</span>
          <div className="text-xs font-light tracking-widest text-zinc-500 uppercase mt-0.5">Innovations</div>
        </Link>
        <nav className="flex gap-8 text-sm text-zinc-400">
          <Link href="/#projects" className="hover:text-white transition">Projects</Link>
          <Link href="/services/3d-printing" className="text-white">3D Printing</Link>
          <Link href="/services/3d-scanning" className="hover:text-white transition">3D Scanning</Link>
        </nav>
      </header>

      <section className="px-8 pt-16 pb-10 max-w-5xl mx-auto">
        <div className="text-sm text-red-800 font-medium mb-2">Services</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          3D printing, <span className="text-red-800">quoted in seconds.</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl">
          Drop in an STL and see weight, print time, and price right away. We print on a small farm of Bambu Lab machines, with common materials on the shelf and custom materials by request.
        </p>
      </section>

      <section className="px-8 pb-16 max-w-5xl mx-auto">
        <Quoter schedule={schedule} />
      </section>

      <section className="px-8 py-14 bg-zinc-950">
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold mb-4">On the shelf</h2>
            <ul className="space-y-2 text-zinc-400 text-sm">
              {materials.filter((m) => m.inStock).map((m) => (
                <li key={m.id}><span className="text-white">{m.name}</span>: {m.note}</li>
              ))}
            </ul>
            <p className="text-zinc-500 text-sm mt-4">
              Need something else? Choose Custom material in the quote tool. We source it, test-print it, and confirm the price before we start.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Our printers</h2>
            <ul className="space-y-2 text-zinc-400 text-sm">
              {printers.filter((p) => p.active).map((p) => (
                <li key={p.id}><span className="text-white">{p.name}</span>: up to {p.build.join(" × ")} mm</li>
              ))}
            </ul>
            <p className="text-zinc-500 text-sm mt-4">
              Estimates assume standard slicer profiles and a watertight model. Fit, orientation, and supports are confirmed when we slice your file.
            </p>
          </div>
        </div>
      </section>

      <section className="px-8 py-14">
        <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">
          <div className="text-sm text-red-800 font-medium mb-2">A family business</div>
          <h2 className="text-2xl font-bold mb-4">Every print helps raise the next generation of makers</h2>
          <p className="text-zinc-400 leading-relaxed">
            Archē is run from our home, and our kids are part of the work: packing orders, finishing parts, and learning 3D scanning, CAD, and printing hands-on. What you pay for a print supports their education as future innovators and engineers. Thank you for helping them build real skills with real customers.
          </p>
        </div>
      </section>

      <footer className="px-8 py-8 border-t border-zinc-800 text-center text-zinc-600 text-sm">
        © 2026 Archē Innovations — Small beginnings. Real solutions.
      </footer>
    </main>
  );
}

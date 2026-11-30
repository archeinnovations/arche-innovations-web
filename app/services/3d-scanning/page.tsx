import type { Metadata } from "next";
import Link from "next/link";
import ScanRequest from "./ScanRequest";
import { getCapacity } from "@/lib/printing/capacity";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "3D Scanning and Scan-to-CAD",
  description:
    "Scan a part, rebuild it as an editable CAD model, and print a replacement. Archē Innovations is a family-run maker studio in Mukilteo, WA.",
};

const tiers = [
  {
    name: "Scan to mesh",
    deliver: "STL or OBJ file",
    body: "We scan your part and clean up the data. Good for reference, fit checks, 3D printing a copy, or handing to your own designer.",
  },
  {
    name: "Scan to editable CAD",
    deliver: "STEP and Fusion 360 files",
    body: "We rebuild the part as a clean, parametric model you can change: dimensions, holes, features. Priced by how complex the part is.",
  },
  {
    name: "Replacement part",
    deliver: "A finished printed part",
    body: "Scan, model, print, and ship or hand off. This is how we fixed our own robot, and it suits broken knobs, clips, brackets, and discontinued parts.",
  },
];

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
          <Link href="/services/3d-printing" className="hover:text-white transition">3D Printing</Link>
          <Link href="/services/3d-scanning" className="text-white">3D Scanning</Link>
        </nav>
      </header>

      <section className="px-8 pt-16 pb-10 max-w-5xl mx-auto">
        <div className="text-sm text-red-800 font-medium mb-2">Services</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Scan it. Model it. <span className="text-red-800">Print it.</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl">
          Broken part with no drawing? We can scan it, rebuild it as a CAD model, and print a replacement. Tell us about the part and we will send a firm quote.
        </p>
      </section>

      <section className="px-8 pb-12 max-w-5xl mx-auto grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.name} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-1">{t.name}</h2>
            <div className="text-xs text-red-800 font-medium mb-3">You receive: {t.deliver}</div>
            <p className="text-zinc-400 text-sm leading-relaxed">{t.body}</p>
          </div>
        ))}
      </section>

      <section className="px-8 pb-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Request a quote</h2>
        <ScanRequest schedule={schedule} />
      </section>

      <section className="px-8 py-14 bg-zinc-950">
        <div className="max-w-3xl mx-auto grid gap-8 md:grid-cols-2 text-sm text-zinc-400">
          <div>
            <h2 className="text-xl font-bold text-white mb-3">What works well</h2>
            <ul className="space-y-2 list-disc pl-5">
              <li>Replacement and repair parts, covers, knobs, clips, brackets</li>
              <li>Fit checks and reverse engineering of everyday parts</li>
              <li>Parts that fit in your hand to about the size of a shoebox</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-3">What to know</h2>
            <ul className="space-y-2 list-disc pl-5">
              <li>Shiny, dark, or transparent surfaces and very thin features are harder and can cost more.</li>
              <li>We do not take safety-critical, aerospace, or certified-inspection work, and we do not offer tolerance guarantees. Parts are suited to replacement and fit.</li>
              <li>You send the part in your own box using a prepaid label we email after you approve the quote, and we ship it back to you.</li>
              <li>We confirm scope and price before we start.</li>
              <li>Every job is checked by an adult before it ships.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-8 py-14">
        <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">
          <div className="text-sm text-red-800 font-medium mb-2">A family business</div>
          <h2 className="text-2xl font-bold mb-4">Every job helps raise the next generation of makers</h2>
          <p className="text-zinc-400 leading-relaxed">
            Archē is run from our home, and our kids are part of the work, learning 3D scanning, CAD, and printing hands-on. What you pay supports their education as future innovators and engineers.
          </p>
        </div>
      </section>

      <footer className="px-8 py-8 border-t border-zinc-800 text-center text-zinc-600 text-sm">
        © 2026 Archē Innovations — Small beginnings. Real solutions.
      </footer>
    </main>
  );
}

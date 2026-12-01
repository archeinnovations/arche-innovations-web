import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Lattice Spheres: Elijah's School Project",
  description:
    "A batch of 3D-printed lattice spheres made for Elijah's school project in the Archē Innovations studio, with photos and a print timelapse.",
  openGraph: {
    title: "Lattice Spheres: Elijah's School Project",
    description:
      "3D-printed lattice spheres from the Archē Innovations studio. Photos and a print timelapse.",
    images: ["/lattice-spheres-plate.jpg"],
  },
}

export default function LatticeSpheres() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-zinc-800">
        <Link href="/" className="text-4xl font-bold tracking-tight">
          <span className="text-white">ἀρ</span>
          <span className="text-red-800">χ</span>
          <span className="text-white">ή</span>
          <div className="text-xs font-light tracking-widest text-zinc-500 uppercase mt-0.5">
            Innovations
          </div>
        </Link>

        <nav className="flex gap-8 text-sm text-zinc-400">
          <Link href="/#projects" className="hover:text-white transition">
            Projects
          </Link>
          <Link href="/#about" className="hover:text-white transition">
            About
          </Link>
          <Link href="/#support" className="hover:text-white transition">
            Support
          </Link>
        </nav>
      </header>

      {/* Project Header */}
      <section className="max-w-3xl mx-auto px-8 pt-12 pb-10">
        <div className="text-sm text-red-800 font-medium mb-3">
          School Project
        </div>

        <h1 className="text-4xl font-bold mb-4">Lattice Spheres</h1>

        <p className="text-zinc-400 text-lg mb-8">
          Elijah&apos;s school project: a batch of 3D-printed spheres with an
          open lattice shell, printed in PEBA 90A filament on our Bambu Lab printer
          in the Archē studio. PEBA 90A is a flexible, rubber-like material.
          Here are the photos and a timelapse of the print.
        </p>

        <div className="flex flex-wrap gap-3">
          {[
            "3D Printing",
            "Bambu Lab",
            "PEBA 90A",
            "PVA Supports",
            "Lattice Structure",
            "School Project",
            "Family Build",
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Hero photo */}
      <section className="max-w-3xl mx-auto px-8 pb-12">
        <figure>
          <Image
            src="/lattice-spheres-plate.jpg"
            alt="A full build plate of orange 3D-printed lattice spheres inside the printer"
            width={1600}
            height={1200}
            className="rounded-2xl w-full"
            priority
          />
          <figcaption className="text-sm text-zinc-500 mt-3">
            A full plate of orange spheres, fresh off the print and still on
            the build plate.
          </figcaption>
        </figure>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Process */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">How It&apos;s Made</h2>
        <figure>
          <Image
            src="/lattice-spheres-render-process.webp"
            alt="Rendering of the workflow: a lattice sphere is designed, given support material, printed, soaked in water, and finished"
            width={1500}
            height={768}
            className="rounded-2xl w-full"
          />
          <figcaption className="text-sm text-zinc-500 mt-3">
            Concept rendering of the workflow (an illustration, not a photo).
          </figcaption>
        </figure>

        <ol className="mt-8 text-zinc-400 leading-relaxed space-y-3 list-decimal pl-5">
          <li>Design the lattice sphere in CAD.</li>
          <li>
            Add PVA support material underneath so the open shell can print
            without sagging. PVA is a water-soluble plastic.
          </li>
          <li>Print it layer by layer in PEBA 90A on the Bambu Lab printer.</li>
          <li>Soak the print in water to dissolve the PVA supports.</li>
          <li>Finish with a clean, open lattice sphere.</li>
        </ol>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Timelapse */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">Watch It Print</h2>
        <figure>
          <video
            className="rounded-2xl w-full bg-zinc-900"
            controls
            muted
            loop
            playsInline
            preload="metadata"
            poster="/lattice-spheres-poster.jpg"
          >
            <source src="/lattice-spheres-timelapse.mp4" type="video/mp4" />
            Your browser can&apos;t play this video.
          </video>
          <figcaption className="text-sm text-zinc-500 mt-3">
            Timelapse of a plate of blue spheres. Each one grows layer by
            layer from the base, and the open lattice only shows up as the
            shell closes in.
          </figcaption>
        </figure>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Closeup */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">Up Close</h2>
        <figure>
          <Image
            src="/lattice-spheres-closeup.jpg"
            alt="A blue and an orange 3D-printed lattice sphere sitting on a wooden table"
            width={1600}
            height={1200}
            className="rounded-2xl w-full"
          />
          <figcaption className="text-sm text-zinc-500 mt-3">
            One blue and one orange sphere. The honeycomb-style openings run
            all the way around, with a solid band where the print seam falls.
          </figcaption>
        </figure>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Concept rendering */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">The Concept</h2>
        <figure>
          <Image
            src="/lattice-spheres-render-ball.webp"
            alt="Rendering of a white lattice sphere with a solid seam band, sitting in front of a 3D printer"
            width={1500}
            height={750}
            className="rounded-2xl w-full"
          />
          <figcaption className="text-sm text-zinc-500 mt-3">
            Concept rendering of the finished sphere (an illustration, not a
            photo).
          </figcaption>
        </figure>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Family */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="text-sm text-red-800 font-medium mb-2">
            A family studio
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Archē Innovations is a family business. Projects like this one help
            our kids learn to design, build, and problem-solve as future
            innovators and engineers.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-zinc-800 text-center text-zinc-600 text-sm">
        © 2026 Archē Innovations — Small beginnings. Real solutions.
      </footer>
    </main>
  )
}

import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Elijah's Bouncy Ball Project: Airless Ball Manufacturing",
  description:
    "A family project that grew from a school marketplace request into repeatable batch production: printing airless lattice balls in PEBA 90A with soluble PVA supports on two Bambu Lab printers.",
  openGraph: {
    title: "Elijah's Bouncy Ball Project | Archē Innovations",
    description:
      "Airless ball manufacturing: from prototype to repeatable batch production. PEBA 90A lattice balls, soluble PVA supports, two printers.",
    images: ["/airless-batch-production.webp"],
  },
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-zinc-400"
    >
      {children}
    </svg>
  )
}

const sections = [
  {
    id: "challenge",
    n: "01",
    title: "The engineering challenge",
    blurb: "Material requirements, geometry and functional performance.",
    icon: (
      <Icon>
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </Icon>
    ),
  },
  {
    id: "process",
    n: "02",
    title: "Material and process development",
    blurb: "PEBA, lattice structures, nozzle selection and soluble supports.",
    icon: (
      <Icon>
        <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
        <path d="M8.5 2h7" />
        <path d="M7 16h10" />
      </Icon>
    ),
  },
  {
    id: "optimization",
    n: "03",
    title: "Manufacturing optimization",
    blurb: "Print-time comparisons and G-code-level analysis.",
    icon: (
      <Icon>
        <path d="m22 7-8.5 8.5-5-5L2 17" />
        <path d="M16 7h6v6" />
      </Icon>
    ),
  },
  {
    id: "results",
    n: "04",
    title: "Production and results",
    blurb: "Actual batch photographs and manufacturing videos.",
    icon: (
      <Icon>
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
      </Icon>
    ),
  },
  {
    id: "technical",
    n: "05",
    title: "Technical details",
    blurb: "Expandable engineering configuration and testing methodology.",
    icon: (
      <Icon>
        <path d="M4 21v-7" />
        <path d="M4 10V3" />
        <path d="M12 21v-9" />
        <path d="M12 8V3" />
        <path d="M20 21v-5" />
        <path d="M20 12V3" />
        <path d="M1 14h6" />
        <path d="M9 8h6" />
        <path d="M17 16h6" />
      </Icon>
    ),
  },
]

const stats = [
  { value: "100", label: "Unit target" },
  { value: "52%", label: "Estimated time reduction" },
  { value: "40 mm", label: "Diameter" },
]

const printTimes = [
  { setup: "H2C, 0.4 mm nozzle (initial)", time: "4h 24m", change: "baseline" },
  { setup: "H2C, 0.6 mm, durability", time: "2h 24m", change: "45.5% less" },
  {
    setup: "H2C, 0.6 mm, production (0.36 mm layers)",
    time: "2h 13m",
    change: "49.6% less",
  },
  { setup: "X2D, 0.6 mm, durability", time: "2h 07m", change: "51.9% less" },
]

const config = [
  ["Printers", "Bambu Lab H2C and X2D"],
  ["Material", "SainSmart PEBA 90A, with PVA supports"],
  ["Size", "Nominal 40 mm diameter (62.5% of the original 64 mm)"],
  ["Nozzle", "0.6 mm, standard flow"],
  ["Layer height", "0.30 mm (0.36 mm production alternative)"],
  ["PEBA nozzle temperature", "245 °C"],
  ["Walls", "Arachne wall generator, 3 walls"],
  ["Infill", "100% within the modeled solid lattice regions"],
  [
    "Supports",
    "PVA, snug, lower exterior only, 2-layer interface, prime tower enabled",
  ],
  ["Filament feeding", "External flexible-filament feed (TPU Assist setup)"],
  [
    "Drying",
    "PEBA 80 °C for 8 h or 65 °C for 15 h. Verify against your spool's manufacturer guidance.",
  ],
]

const divider = (
  <div className="max-w-3xl mx-auto px-8">
    <div className="border-t border-zinc-800" />
  </div>
)

export default function AirlessBallManufacturing() {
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

      {/* Summary card */}
      <section className="max-w-3xl mx-auto px-8 pt-12 pb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <div className="text-xs tracking-widest text-zinc-500 uppercase mb-4">
            Archē Innovations / Family Project
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Elijah&apos;s Bouncy Ball Project
          </h1>
          <p className="text-zinc-300 text-lg mb-1">Airless Ball Manufacturing</p>
          <p className="text-zinc-400 mb-8">
            From prototype to repeatable batch production.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-zinc-800 pt-8">
            {stats.map((s) => (
              <li key={s.label}>
                <div className="text-3xl font-semibold text-white">
                  {s.value}
                </div>
                <div className="text-sm text-zinc-400 mt-1">{s.label}</div>
              </li>
            ))}
          </ul>

          <p className="text-xs text-zinc-500 mt-6 leading-relaxed">
            100 is the production target, not a delivered count. The time
            reduction compares slicer estimates; see section 03.
          </p>
        </div>
      </section>

      {/* Contents */}
      <nav
        aria-label="Project sections"
        className="max-w-3xl mx-auto px-8 pb-12"
      >
        <ul className="divide-y divide-zinc-800 border-y border-zinc-800">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="flex items-start gap-4 py-5 hover:bg-zinc-950 transition"
              >
                {s.icon}
                <span>
                  <span className="block font-semibold text-white">
                    {s.n} — {s.title}
                  </span>
                  <span className="block text-sm text-zinc-400 mt-1">
                    {s.blurb}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {divider}

      {/* 01 Challenge */}
      <section
        id="challenge"
        className="max-w-3xl mx-auto px-8 py-12 scroll-mt-8"
      >
        <h2 className="text-2xl font-bold mb-6">01 — The engineering challenge</h2>
        <div className="text-zinc-400 leading-relaxed space-y-4">
          <p>
            A school marketplace project presented an interesting manufacturing
            challenge: produce 100 compact, resilient bouncy balls using a
            flexible polymer and an open lattice rather than a pressurized
            chamber.
          </p>
          <p>
            Archē Innovations adapted an existing airless tennis ball geometry
            and developed a process for printing it at a nominal 40 mm diameter,
            a 62.5% scale from the original 64 mm. The work combined material
            selection, printer-specific parameter development, soluble support
            strategies, and production planning across two additive
            manufacturing platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {[
            ["Material", "A flexible polymer with elastic recovery"],
            ["Geometry", "An open lattice in place of a pressurized chamber"],
            ["Performance", "Compact, resilient balls, built in batches"],
          ].map(([k, v]) => (
            <div
              key={k}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
            >
              <div className="text-sm text-red-500 font-medium mb-1">{k}</div>
              <p className="text-sm text-zinc-400">{v}</p>
            </div>
          ))}
        </div>

        <figure className="mt-8 relative">
          <Image
            src="/airless-concept-hero.webp"
            alt="Illustration of a white lattice ball with a solid seam band in front of a 3D printer (enhanced with AI, see note at bottom of page)"
            width={1500}
            height={750}
            className="rounded-2xl w-full"
          />
          <span
            className="absolute bottom-3 right-3 w-6 h-6 rounded-full bg-black/60 text-white text-sm leading-6 text-center"
            aria-hidden="true"
          >
            ✦
          </span>
        </figure>

        <p className="text-sm text-zinc-500 mt-6 leading-relaxed">
          Original lattice model: SainSmart airless tennis ball. Manufacturing
          adaptation and process development: Archē Innovations.
        </p>
      </section>

      {divider}

      {/* 02 Process */}
      <section
        id="process"
        className="max-w-3xl mx-auto px-8 py-12 scroll-mt-8"
      >
        <h2 className="text-2xl font-bold mb-6">
          02 — Material and process development
        </h2>
        <div className="text-zinc-400 leading-relaxed space-y-4">
          <p>
            PEBA (polyether block amide) was selected for its elastic recovery
            and potential for rebound. The lattice creates a lightweight
            structure capable of deforming without an inflated chamber. Filament
            drying and low-resistance feeding helped address the challenges of
            processing flexible material.
          </p>
          <p>
            A transition from 0.4 mm to 0.6 mm standard-flow nozzles reduced
            estimated print time substantially. The strength-oriented process
            used 0.30 mm layers, variable-width wall generation and fully filled
            modeled lattice members wherever supported by the slicer.
          </p>
          <p>
            Soluble PVA supports were placed beneath the lower surface to
            facilitate removal without aggressive mechanical trimming.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          {[
            "SainSmart PEBA 90A",
            "Blue and orange",
            "Soluble PVA supports",
            "0.6 mm nozzle",
            "0.30 mm layers",
            "H2C + X2D",
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-lg font-semibold mt-10 mb-4">The workflow</h3>
        <ol className="text-zinc-400 leading-relaxed space-y-3 list-decimal pl-5">
          <li>Start from an existing airless tennis ball model, scaled to 40 mm.</li>
          <li>Slice with PVA supports placed beneath the lower surface.</li>
          <li>
            Print in PEBA 90A with dual extrusion on the Bambu Lab H2C or X2D.
          </li>
          <li>Soak the print in water to dissolve the PVA supports.</li>
          <li>Finish with a clean, open lattice ball.</li>
        </ol>

        <figure className="mt-8 relative">
          <Image
            src="/airless-concept-workflow.webp"
            alt="Illustration of the workflow: a lattice model, support structure, printing, dissolving supports in water, and a finished orange ball (enhanced with AI, see note at bottom of page)"
            width={1500}
            height={768}
            className="rounded-2xl w-full"
          />
          <span
            className="absolute bottom-3 right-3 w-6 h-6 rounded-full bg-black/60 text-white text-sm leading-6 text-center"
            aria-hidden="true"
          >
            ✦
          </span>
        </figure>
      </section>

      {divider}

      {/* 03 Optimization */}
      <section
        id="optimization"
        className="max-w-3xl mx-auto px-8 py-12 scroll-mt-8"
      >
        <h2 className="text-2xl font-bold mb-6">
          03 — Manufacturing optimization
        </h2>

        <h3 className="text-lg font-semibold mb-3">Print-time comparison</h3>
        <p className="text-zinc-400 leading-relaxed mb-4">
          The 52% headline compares the initial H2C 0.4 mm configuration
          (4h 24m) with the X2D 0.6 mm durability configuration (2h 07m), for a
          single ball.
        </p>
        <ul className="border border-zinc-800 rounded-2xl divide-y divide-zinc-800 overflow-hidden">
          {printTimes.map((r) => (
            <li
              key={r.setup}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4"
            >
              <span className="text-zinc-300">{r.setup}</span>
              <span className="text-zinc-400 whitespace-nowrap">
                <span className="text-white font-medium">{r.time}</span>
                <span className="text-zinc-500"> · {r.change}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-zinc-500 mt-3">
          Estimated time per ball. Changes are relative to the initial H2C
          0.4 mm estimate.
        </p>

        <h3 className="text-lg font-semibold mt-10 mb-3">Scaling production</h3>
        <div className="text-zinc-400 leading-relaxed space-y-4">
          <p>
            Parallel production on the H2C and X2D allowed larger batches while
            preserving the same basic structural settings. The X2D&apos;s
            24-ball slice was estimated at 42h 33m; the H2C&apos;s planned
            48-ball plate was estimated at 88h 50m.
          </p>
        </div>

        <h3 className="text-lg font-semibold mt-10 mb-3">
          Engineering beyond the print
        </h3>
        <p className="text-zinc-400 leading-relaxed">
          A comparison of exported G-code identified differences in filament
          handling that help explain why the H2C took longer per unit.
          Retraction and recovery movements were particularly significant given
          the many short paths in the lattice. This analysis informed a proposed
          optimization that retained the existing structural settings.
        </p>

        <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="text-sm text-red-500 font-medium mb-2">
            How to read these numbers
          </div>
          <ul className="text-sm text-zinc-400 leading-relaxed space-y-2 list-disc pl-5">
            <li>All times are slicer estimates, not measured elapsed times.</li>
            <li>
              The comparison changes the printer and process settings together.
              It is not a controlled nozzle-only experiment.
            </li>
            <li>The proposed G-code optimization has not been validated yet.</li>
          </ul>
        </div>
      </section>

      {divider}

      {/* 04 Results */}
      <section
        id="results"
        className="max-w-3xl mx-auto px-8 py-12 scroll-mt-8"
      >
        <h2 className="text-2xl font-bold mb-6">04 — Production and results</h2>
        <p className="text-zinc-400 leading-relaxed mb-8">
          Successful orange and blue parts and batch printing were reported and
          photographed. The photos and videos below are from the project.
        </p>

        <figure>
          <Image
            src="/airless-batch-production.webp"
            alt="Twenty-four orange 3D-printed lattice balls arranged on a printer build plate"
            width={1600}
            height={1200}
            className="rounded-2xl w-full"
            priority
          />
          <figcaption className="text-sm text-zinc-500 mt-3">
            A 24-ball batch of orange PEBA 90A balls on the build plate.
          </figcaption>
        </figure>

        <figure className="mt-10">
          <Image
            src="/airless-finished-balls.webp"
            alt="One blue and one orange finished 3D-printed lattice ball on a wooden table"
            width={1600}
            height={1200}
            className="rounded-2xl w-full"
          />
          <figcaption className="text-sm text-zinc-500 mt-3">
            Finished blue and orange balls, up close.
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <figure>
            <video
              className="rounded-2xl w-full aspect-video object-cover bg-zinc-900"
              controls
              playsInline
              preload="none"
              poster="/airless-timelapse-orange-poster.jpg"
              aria-label="Timelapse of a plate of orange balls printing, with white PVA supports under each ball"
            >
              <source src="/airless-timelapse-orange.mp4" type="video/mp4" />
              Your browser can&apos;t play this video.
            </video>
            <figcaption className="text-sm text-zinc-500 mt-3">
              Timelapse: orange balls printing. The white PVA supports sit
              under each ball.
            </figcaption>
          </figure>
          <figure>
            <video
              className="rounded-2xl w-full aspect-video object-cover bg-zinc-900"
              controls
              playsInline
              preload="none"
              poster="/airless-timelapse-blue-poster.jpg"
              aria-label="Timelapse of a plate of blue balls printing"
            >
              <source src="/airless-timelapse-blue.mp4" type="video/mp4" />
              Your browser can&apos;t play this video.
            </video>
            <figcaption className="text-sm text-zinc-500 mt-3">
              Timelapse: a plate of blue balls growing layer by layer.
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="text-sm text-red-500 font-medium mb-2">
            What&apos;s still to come
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Quantitative rebound and fatigue measurements remain to be
            documented. No certification or specific lifetime is claimed.
          </p>
        </div>
      </section>

      {divider}

      {/* 05 Technical details */}
      <section
        id="technical"
        className="max-w-3xl mx-auto px-8 py-12 scroll-mt-8"
      >
        <h2 className="text-2xl font-bold mb-6">05 — Technical details</h2>

        <details className="group bg-zinc-900 border border-zinc-800 rounded-2xl">
          <summary className="cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden px-6 py-5 flex items-center justify-between gap-4">
            <span>
              <span className="block font-semibold text-white">
                Engineering configuration and testing methodology
              </span>
              <span className="block text-sm text-zinc-400 mt-1">
                Development settings and the planned validation tests.
              </span>
            </span>
            <span
              aria-hidden="true"
              className="text-zinc-400 transition group-open:rotate-180"
            >
              ▾
            </span>
          </summary>

          <div className="px-6 pb-6 border-t border-zinc-800 pt-6">
            <h3 className="text-lg font-semibold mb-3">Configuration</h3>
            <p className="text-sm text-zinc-500 mb-4">
              Development settings, not independently certified. Actual
              exported settings may differ.
            </p>
            <dl className="text-sm divide-y divide-zinc-800 border-y border-zinc-800">
              {config.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3"
                >
                  <dt className="text-zinc-300">{k}</dt>
                  <dd className="sm:col-span-2 text-zinc-400">{v}</dd>
                </div>
              ))}
            </dl>

            <h3 className="text-lg font-semibold mt-8 mb-3">
              Testing methodology (planned)
            </h3>
            <p className="text-sm text-zinc-500 mb-4">
              This is the validation plan. No results have been recorded yet,
              and no 100-cycle test has been performed.
            </p>
            <ul className="text-zinc-400 text-sm leading-relaxed space-y-2 list-disc pl-5">
              <li>
                Record measured diameter, mass, visual defects, support removal,
                compression recovery and repeated-impact condition.
              </li>
              <li>
                Drop each ball from a consistent 1 m height onto a fixed hard
                surface and measure the first rebound with slow-motion video.
              </li>
              <li>Repeat at multiple orientations.</li>
              <li>
                Approximate rebound energy ratio as rebound height divided by
                drop height. The coefficient of restitution is the square root
                of that ratio.
              </li>
              <li>
                Report the actual observations, sample size and conditions.
              </li>
            </ul>
          </div>
        </details>
      </section>

      {divider}

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3">
            Have a functional part or small-batch manufacturing challenge?
          </h2>
          <p className="text-zinc-400 mb-6">
            Discuss your project with Archē Innovations.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:admin@archeinnovations.net?subject=Manufacturing%20project"
              className="bg-red-800 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition"
            >
              Discuss your project
            </a>
            <Link
              href="/services/3d-printing"
              className="border border-zinc-700 hover:border-zinc-500 text-zinc-200 px-6 py-3 rounded-lg transition"
            >
              Get a 3D printing quote
            </Link>
          </div>
          <p className="text-sm text-zinc-500 mt-6 leading-relaxed">
            This one began as Elijah&apos;s school marketplace project. Archē
            Innovations is a family business, and projects like this help our
            kids grow as future innovators and engineers.
          </p>
        </div>
      </section>

      {/* AI note */}
      <p className="max-w-3xl mx-auto px-8 pb-8 text-xs text-zinc-500 text-center leading-relaxed">
        ✦ Enhanced with AI. Images marked ✦ are illustrations, not photos of
        actual equipment or parts.
      </p>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-zinc-800 text-center text-zinc-600 text-sm">
        © 2026 Archē Innovations — Small beginnings. Real solutions.
      </footer>
    </main>
  )
}

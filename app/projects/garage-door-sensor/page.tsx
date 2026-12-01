import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Garage Door Sensor (Bench Test)",
  description:
    "A bench-top test of an ESP32 microcontroller and a time-of-flight distance sensor that reports the garage door's state to Apple Home.",
}

export default function GarageDoorSensor() {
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
        <div className="text-sm text-red-800 font-medium mb-3">Smart Home</div>

        <h1 className="text-4xl font-bold mb-4">Garage Door Sensor</h1>

        <p className="text-zinc-400 text-lg mb-8">
          A small ESP32 sensor that watches the garage door with a
          time-of-flight distance sensor and shows its state in the Apple Home
          app. This page covers the bench-top test.
        </p>

        <div className="flex flex-wrap gap-3">
          {[
            "ESP32-C3",
            "Seeed Studio XIAO",
            "VL53L4CX",
            "I²C",
            "Apple Home",
            "Bench Test",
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

      {/* Bench photo */}
      <section className="max-w-3xl mx-auto px-8 pb-12">
        <figure>
          <Image
            src="/garage-door-bench-test.jpg"
            alt="A Seeed Studio XIAO ESP32 board and a VL53L4CX time-of-flight distance sensor wired together on a mini breadboard"
            width={1400}
            height={1109}
            className="rounded-2xl w-full"
            priority
          />
          <figcaption className="text-sm text-zinc-500 mt-3">
            On the bench: a XIAO ESP32 board wired to a VL53L4CX distance
            sensor on a mini breadboard.
          </figcaption>
        </figure>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Description */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">The Idea</h2>
        <div className="text-zinc-400 leading-relaxed space-y-4">
          <p>
            Knowing whether the garage door is open, closed, or moving is one of
            those small things that is worth getting right. The sensor
            measures distance with a beam of light, and the ESP32 turns that
            measurement into a door state that Apple Home can show.
          </p>
          <p>
            The VL53L4CX is a time-of-flight sensor. The board is marked for a
            range of 10 to 6000 mm and talks to the microcontroller over I²C.
            That is more than enough range for a garage.
          </p>
        </div>

        <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="text-sm text-red-800 font-medium mb-2">
            Bench test, not the final build
          </div>
          <p className="text-zinc-400 leading-relaxed">
            This is a breadboard prototype used to prove the idea, and it
            works. The final version is wired and mounted differently.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Hardware + Home app */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">On the Bench</h2>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <ul className="flex-1 text-zinc-400 space-y-2 list-disc pl-5">
            <li>Seeed Studio XIAO ESP32 microcontroller</li>
            <li>VL53L4CX time-of-flight distance sensor</li>
            <li>Mini breadboard and jumper wires</li>
            <li>USB-C power from a computer</li>
          </ul>
          <figure className="md:w-72 shrink-0">
            <Image
              src="/garage-door-home-app.png"
              alt="The Apple Home garage door tile showing Closing"
              width={588}
              height={348}
              className="rounded-2xl w-full"
            />
            <figcaption className="text-sm text-zinc-500 mt-3">
              The Apple Home tile reporting the door as it closes during
              testing.
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-8">
        <div className="border-t border-zinc-800" />
      </div>

      {/* Next */}
      <section className="max-w-3xl mx-auto px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">What&apos;s Next</h2>
        <p className="text-zinc-400 leading-relaxed">
          Next up is a custom enclosure for the components. A photo will be
          added here when it is finished.
        </p>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-zinc-800 text-center text-zinc-600 text-sm">
        © 2026 Archē Innovations — Small beginnings. Real solutions.
      </footer>
    </main>
  )
}

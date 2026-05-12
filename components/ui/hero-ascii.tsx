"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Ruler, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

const phoneDisplay = "613-879-6332";
const phoneHref = "tel:6138796332";

const stats = [
  "10 years experience",
  "Residential + commercial",
  "Ottawa area",
];

const serviceBars = [
  { label: "Drywall", height: 24 },
  { label: "Taping", height: 38 },
  { label: "Framing", height: 18 },
  { label: "Paint", height: 31 },
  { label: "Repairs", height: 14 },
  { label: "Basements", height: 42 },
];

export function HeroAscii() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 blueprint-grid opacity-80" />
        <motion.div
          className="absolute right-[-12%] top-24 hidden h-[68vh] w-[70vw] lg:block"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="relative h-full w-full border border-sky-300/20 bg-white/[0.03]">
            <div className="absolute inset-x-12 top-12 h-px bg-sky-300/30" />
            <div className="absolute inset-y-10 left-1/4 w-px bg-sky-300/20" />
            <div className="absolute inset-y-20 left-1/2 w-px bg-sky-300/25" />
            <div className="absolute inset-y-16 right-1/4 w-px bg-sky-300/20" />
            <div className="absolute bottom-16 left-10 right-28 h-28 skew-x-[-18deg] border border-white/15 bg-slate-900/70 shadow-2xl" />
            <div className="absolute bottom-24 left-20 right-44 h-2 bg-sky-300/40" />
            <div className="absolute right-28 top-24 h-64 w-44 border border-white/20 bg-slate-800/80">
              <div className="h-full w-full bg-[repeating-linear-gradient(90deg,transparent_0_42px,rgba(125,211,252,.22)_42px_44px)]" />
            </div>
            <div className="absolute right-44 top-14 font-mono text-[10px] uppercase tracking-[0.35em] text-sky-200/60">
              finish plane / wall board
            </div>
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/88 to-slate-950/30" />
      </div>

      <div className="absolute left-0 top-0 z-10 h-10 w-10 border-l-2 border-t-2 border-sky-300/35 md:h-14 md:w-14" />
      <div className="absolute right-0 top-0 z-10 h-10 w-10 border-r-2 border-t-2 border-sky-300/35 md:h-14 md:w-14" />
      <div className="absolute bottom-[5vh] left-0 z-10 h-10 w-10 border-b-2 border-l-2 border-sky-300/35 md:h-14 md:w-14" />
      <div className="absolute bottom-[5vh] right-0 z-10 h-10 w-10 border-b-2 border-r-2 border-sky-300/35 md:h-14 md:w-14" />

      <header className="absolute left-0 right-0 top-0 z-20 border-b border-white/15 bg-slate-950/35 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:py-4">
          <a className="flex min-w-0 items-center gap-3" href="#top" aria-label="Max Drywall Inc. home">
            <div className="font-heading text-xl font-black italic tracking-[0.16em] text-white md:text-2xl">
              MAX DRYWALL
            </div>
            <div className="h-4 w-px bg-white/35" />
            <span className="hidden font-mono text-[10px] font-bold uppercase tracking-widest text-white/55 sm:inline">
              Ottawa
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {["Services", "Work", "About", "Contact"].map((item) => (
              <a
                key={item}
                className="cursor-pointer rounded-md px-3 py-2 text-xs font-bold uppercase tracking-wider text-white/65 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                href={`#${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href={phoneHref}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-sky-300/30 px-3 text-sm font-bold text-white transition-colors hover:border-sky-300 hover:bg-sky-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{phoneDisplay}</span>
          </a>
        </div>
      </header>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-5 pb-[12vh] pt-28 md:px-6 lg:pt-20">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="mb-4 flex items-center gap-2 text-sky-200/80">
            <div className="h-px w-9 bg-sky-300" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.28em]">Ottawa / Renovation / 001</span>
            <div className="h-px flex-1 bg-sky-300/35" />
          </div>

          <div className="relative">
            <div className="dither-pattern absolute -left-4 top-1 hidden h-[92%] w-1 opacity-50 lg:block" />
            <h1 className="font-heading text-[2.45rem] font-black uppercase leading-[0.95] tracking-wider text-white sm:text-6xl lg:text-7xl">
              Clean Walls.
              <span className="block text-sky-100">Finished Spaces.</span>
            </h1>
          </div>

          <div className="my-5 hidden gap-1 opacity-40 lg:flex" aria-hidden="true">
            {Array.from({ length: 44 }).map((_, index) => (
              <div key={index} className="size-1 rounded-full bg-sky-100" />
            ))}
          </div>

          <p className="max-w-xl font-mono text-sm leading-7 text-slate-300 md:text-base">
            Drywall, taping, painting, basement finishing, repairs, and renovation work
            for Ottawa homeowners and commercial spaces. Professional finish work backed
            by 10 years of hands-on experience.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="border border-sky-300 bg-sky-600 text-white hover:bg-sky-500">
              <a href="#contact">
                Get a Free Estimate
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="border-white/25 bg-transparent text-white hover:bg-white hover:text-slate-950"
            >
              <a href="#work">View Work Categories</a>
            </Button>
          </div>

          <div className="mt-8 grid gap-2 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat}
                className="rounded-md border border-white/15 bg-white/[0.06] px-3 py-3 text-sm font-bold text-slate-100"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.08, duration: 0.45 }}
              >
                {stat}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-[5vh] left-0 right-0 z-20 border-t border-white/15 bg-slate-950/55 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3 font-mono text-[9px] font-bold uppercase tracking-widest text-white/55">
            <ShieldCheck className="size-4 text-sky-300" aria-hidden="true" />
            <span>Customer satisfaction focused</span>
          </div>
          <div className="hidden items-end gap-1 md:flex" aria-label="Service mix">
            {serviceBars.map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-1">
                <motion.div
                  className="w-2 rounded-t-sm bg-sky-300/50"
                  initial={{ height: 4 }}
                  animate={{ height: bar.height }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                />
                <span className="sr-only">{bar.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-widest text-white/55">
            <MapPin className="size-4 text-sky-300" aria-hidden="true" />
            <span>Ottawa Area</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-32 right-8 hidden items-center gap-2 text-sky-100/45 lg:flex">
        <Ruler className="size-4" aria-hidden="true" />
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">measure / frame / finish</span>
      </div>
    </section>
  );
}

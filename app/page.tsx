import { ArrowRight, Check, Phone } from "lucide-react";

import { EstimateForm } from "@/components/estimate-form";
import { MotionSection } from "@/components/motion-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeroAscii } from "@/components/ui/hero-ascii";

const phoneDisplay = "613-879-6332";
const phoneHref = "tel:6138796332";

const services = [
  ["Drywall & Taping", "Clean board installation, finishing, repairs, touch-ups, and smooth taping for new and existing spaces."],
  ["Basement Finishing", "Framing, drywall, paint, and trade coordination to turn unfinished basements into usable living space."],
  ["Painting & Repairs", "Interior painting, patching, surface prep, and refresh work for older or damaged properties."],
  ["Kitchen & Bath Updates", "Practical renovation support for high-use rooms that need better finishes, repairs, or upgrades."],
  ["Residential Renovations", "Reliable renovation work for homeowners who want one team to handle multiple parts of a project."],
  ["Commercial Projects", "Drywall, repair, and renovation services for offices, rental properties, and small commercial spaces."],
];

const workItems = [
  ["Basement finishing", "Framing, drywall, taping, paint", "from-stone-300 via-slate-500 to-slate-950"],
  ["Drywall repair", "Patching, sanding, smooth finish", "from-slate-100 via-slate-400 to-slate-800"],
  ["Kitchen upgrades", "Surface prep, walls, finish work", "from-sky-100 via-slate-500 to-slate-950"],
  ["Bathroom renovation", "Moisture-aware finish coordination", "from-cyan-100 via-slate-500 to-slate-900"],
];

const steps = [
  "Free estimate and consultation",
  "Clear project scope and timeline",
  "Professional renovation and finishing work",
  "Final walk-through focused on satisfaction",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <HeroAscii />

      <MotionSection id="services" className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-24">
        <div className="mb-9 max-w-3xl">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-wider text-sky-700">Services</p>
          <h2 className="font-heading text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
            One contractor for the work behind a cleaner finished space.
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            From a single drywall repair to a finished basement, Max Drywall handles the
            visible details and the prep work that makes them last.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, description]) => (
            <Card key={title} className="min-h-56 transition-shadow duration-200 hover:shadow-xl">
              <CardHeader>
                <Check className="size-5 text-sky-700" aria-hidden="true" />
                <CardTitle className="pt-4">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-7 text-slate-600">{description}</CardContent>
            </Card>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="work" className="bg-slate-950 px-5 py-20 text-white md:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 grid gap-8 md:grid-cols-[1.15fr_.85fr] md:items-end">
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-wider text-sky-300">Our Work</p>
              <h2 className="font-heading text-4xl font-bold leading-tight md:text-5xl">
                Built around real projects, before-and-after proof, and clean finishes.
              </h2>
            </div>
            <p className="leading-8 text-slate-300">
              The gallery is ready for Max Drywall’s project photos. These categories keep
              the site credible today and easy to expand as new work is photographed.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workItems.map(([title, tag, gradient]) => (
              <article
                key={title}
                className={`flex min-h-72 items-end rounded-md border border-white/15 bg-gradient-to-br ${gradient} p-5 shadow-[inset_0_-140px_90px_rgba(15,23,42,.72)] lg:min-h-96`}
              >
                <div>
                  <span className="text-xs font-extrabold text-slate-200">{tag}</span>
                  <h3 className="mt-2 font-heading text-2xl font-bold">{title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="about" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-6 md:py-24 lg:grid-cols-[1fr_.85fr] lg:items-center">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-wider text-sky-700">Why Choose Max Drywall</p>
          <h2 className="font-heading text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
            Professional, experienced, reliable renovation help in Ottawa.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-slate-600">
            Max Drywall Inc. works on residential and commercial properties, including
            renovations, repairs, touch-ups, and older spaces that need a cleaner modern
            finish. The focus is straightforward: understand the project, complete the work
            professionally, and leave the client satisfied with the result.
          </p>
          <Button asChild variant="link" className="mt-5">
            <a href="#contact">
              Request your estimate
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <Card className="shadow-2xl">
          <CardContent className="p-5">
            {steps.map((step, index) => (
              <div key={step} className="grid min-h-20 grid-cols-[54px_1fr] items-center gap-4 border-b border-slate-200 last:border-b-0">
                <span className="font-heading font-bold text-amber-600">{String(index + 1).padStart(2, "0")}</span>
                <p className="font-bold text-slate-950">{step}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </MotionSection>

      <MotionSection id="contact" className="mx-auto mb-8 grid max-w-6xl gap-10 rounded-md bg-slate-950 px-5 py-9 text-white md:grid-cols-[.8fr_1fr] md:p-14">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-wider text-sky-300">Free Estimate</p>
          <h2 className="font-heading text-4xl font-bold leading-tight md:text-5xl">
            Tell Max Drywall what you want to renovate, repair, or finish.
          </h2>
          <p className="mt-5 leading-8 text-slate-300">
            Phone is the fastest way to start. Use the form to collect project details for
            a future contact workflow or Vercel form integration.
          </p>
          <a
            className="mt-6 inline-flex cursor-pointer items-center gap-3 rounded-md border border-white/15 bg-white/10 p-4 transition-colors hover:border-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            href={phoneHref}
          >
            <Phone aria-hidden="true" />
            <span>
              <small className="block text-slate-300">Call today</small>
              <strong className="block text-lg">{phoneDisplay}</strong>
            </span>
          </a>
        </div>
        <EstimateForm />
      </MotionSection>

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-10 text-slate-600 md:flex-row md:items-center md:justify-between md:px-6">
        <p>Max Drywall Inc. serves Ottawa and surrounding areas.</p>
        <div className="flex gap-5 font-bold">
          <a className="cursor-pointer hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300" href={phoneHref}>
            {phoneDisplay}
          </a>
          <a className="cursor-pointer hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300" href="#top">
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}

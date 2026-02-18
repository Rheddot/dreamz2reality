import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  BadgeCheck,
  FileText,
  Wallet,
  CreditCard,
  LineChart,
  Clock,
  ArrowRight,
  Check,
  ChevronDown,
  HelpCircle,
  Phone,
  Mail,
} from "lucide-react";

/**
 * Dreamz 2 Reality — Landing Page (single file)
 * Tech: React + Tailwind + Framer Motion + lucide-react
 * Drop into a Next.js/Vite React project with Tailwind configured.
 */

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

function Pill({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>{children}</div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <div className="mb-3 flex justify-center">
          <Pill>
            <BadgeCheck className="h-4 w-4" />
            {eyebrow}
          </Pill>
        </div>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {subtitle ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-white/70 sm:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}

function Glow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-[-20%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute right-[-15%] top-[15%] h-[420px] w-[420px] rounded-full bg-white/5 blur-3xl" />
      <div className="absolute left-[-15%] bottom-[-10%] h-[420px] w-[520px] rounded-full bg-white/5 blur-3xl" />
    </div>
  );
}

function Nav() {
  const items = [
    { label: "How it works", href: "#how" },
    { label: "Funding options", href: "#options" },
    { label: "Inner Circle", href: "#inner-circle" },
    { label: "Why us", href: "#why" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-2xl border border-white/10 bg-white/5">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">Dreamz 2 Reality</div>
              <div className="text-[11px] text-white/60">Business Funding • Credit • Growth</div>
            </div>
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {items.map((it) => (
              <a key={it.href} href={it.href} className="text-sm text-white/70 transition hover:text-white">
                {it.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90 transition hover:bg-white/10 sm:inline-flex"
            >
              View pricing
            </a>
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-black transition hover:opacity-90"
            >
              Get pre‑qualified <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}

function Metric({ label, value, note }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
      {note ? <div className="mt-1 text-xs text-white/55">{note}</div> : null}
    </div>
  );
}

function Hero({ onStart }) {
  return (
    <div className="relative overflow-hidden">
      <Glow />
      <Container className="relative">
        <div className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={stagger}
            className="lg:col-span-7"
          >
            <motion.div variants={fadeUp} className="mb-5 flex flex-wrap gap-2">
              <Pill>
                <Clock className="h-4 w-4" /> Fast decisions
              </Pill>
              <Pill>
                <ShieldCheck className="h-4 w-4" /> Secure intake
              </Pill>
              <Pill>
                <LineChart className="h-4 w-4" /> Funding strategy
              </Pill>
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Turn your business <span className="text-white/90">dreamz</span> into <span className="text-white/90">reality</span> with the right funding 💼
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
              Access capital with a clear plan — whether you’re starting, scaling, or stabilizing cash flow. We help you
              match with funding options that fit your profile, timeline, and goals.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
              >
                Start the 60‑second pre‑qual <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#how"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
              >
                See how it works <ChevronDown className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 grid gap-3 sm:grid-cols-3">
              {["Soft‑pull pre‑qual options", "Step‑by‑step doc checklist", "Human review + guidance"].map((t) => (
                <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" />
                    <span>{t}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">Quick estimate</div>
                  <div className="mt-1 text-xs text-white/60">Not a commitment • For planning only</div>
                </div>
                <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-black/40">
                  <Wallet className="h-5 w-5 text-white" />
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <Metric label="Typical ranges" value="$5k – $500k+" note="Depends on revenue, time in business, and credit" />
                <Metric label="Common timelines" value="24–72 hours" note="Some products are same‑day once docs are complete" />
                <Metric label="Best for" value="Growth + working capital" note="Inventory, marketing, equipment, payroll" />
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="text-sm font-semibold text-white">What you’ll need (most deals)</div>
                <ul className="mt-3 grid gap-2 text-sm text-white/75">
                  {["Basic business info", "Last 3–6 months bank statements", "ID + business docs (if applicable)"].map(
                    (t) => (
                      <li key={t} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4" />
                        <span>{t}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <button
                onClick={onStart}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
              >
                Check eligibility <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-3 text-xs text-white/50">
                Disclaimer: Dreamz 2 Reality is not a bank. Funding amounts, terms, and approvals vary by provider.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: FileText,
      title: "Answer a few questions",
      desc: "We capture the basics: revenue, time in business, credit range, and what you need funding for.",
    },
    {
      icon: ShieldCheck,
      title: "Submit docs securely",
      desc: "We send a simple checklist and secure upload link. No messy back‑and‑forth.",
    },
    {
      icon: LineChart,
      title: "Get matched + funded",
      desc: "We shop the deal, explain your best options, and help you close with speed and clarity.",
    },
  ];

  return (
    <section id="how" className="py-16 sm:py-20">
      <Container>
        <SectionTitle
          eyebrow="Simple process"
          title="Three steps. Clear expectations."
          subtitle="You’ll always know what’s next — and what matters most for approval. ✅"
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-10 grid gap-5 md:grid-cols-3"
        >
          {steps.map((s) => (
            <motion.div key={s.title} variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-black/40">
                  <s.icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-base font-semibold text-white">{s.title}</div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function FundingOptions() {
  const cards = [
    {
      icon: CreditCard,
      title: "Business credit building",
      bullets: ["Set up profiles correctly", "Vendor & store credit strategy", "Improve fundability"],
    },
    {
      icon: Wallet,
      title: "Working capital",
      bullets: ["Fast approvals", "Flexible use", "For cash‑flow gaps"],
    },
    {
      icon: Building2,
      title: "Term loans & equipment",
      bullets: ["Structured payments", "Higher amounts", "Best for assets"],
    },
  ];

  return (
    <section id="options" className="py-16 sm:py-20">
      <Container>
        <SectionTitle
          eyebrow="Funding paths"
          title="Options that match your stage"
          subtitle="We’ll point you toward the smartest path — not just the fastest one. 🎯"
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-10 grid gap-5 md:grid-cols-3"
        >
          {cards.map((c) => (
            <motion.div key={c.title} variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <div className="text-base font-semibold text-white">{c.title}</div>
                <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-black/40">
                  <c.icon className="h-5 w-5 text-white" />
                </div>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-white/75">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-black/30 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-base font-semibold text-white">Not sure what you qualify for?</div>
              <div className="mt-1 text-sm text-white/70">Run the pre‑qual and we’ll tell you the best next move.</div>
            </div>
            <a
              href="#apply"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            >
              Start pre‑qual <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function InnerCircle() {
  const bullets = [
    "6‑month coaching container",
    "Step‑by‑step systems (offer, fulfillment, compliance)",
    "Lead gen + sales scripting + pricing",
    "Funding product mastery + lender relationships",
    "Weekly accountability + deal reviews",
    "Goal: $0 → $25k+ monthly revenue (results vary)",
  ];

  return (
    <section id="inner-circle" className="py-16 sm:py-20">
      <Container>
        <SectionTitle
          eyebrow="For entrepreneurs"
          title="Inner Circle Coaching • $30K Program"
          subtitle="Learn how to start and scale your own business funding company with hands‑on guidance for 6 months. 🚀"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          <div className="md:col-span-7 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold text-white">What you’ll build</div>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              We build your business like a real operation — positioning, process, deal flow, and client fulfillment.
              You’ll leave with a repeatable system to consistently close funding clients.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {bullets.map((b) => (
                <div key={b} className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white/80">
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" />
                    <span>{b}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 rounded-3xl border border-white/10 bg-black/30 p-6">
            <div className="text-base font-semibold text-white">Who it’s for</div>
            <ul className="mt-4 grid gap-3 text-sm text-white/75">
              {[
                "New entrepreneurs starting from scratch",
                "Funding pros who want a stronger system",
                "Salespeople ready to own the whole process",
                "Operators who want predictable monthly revenue",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-semibold text-white">Ready to apply?</div>
              <p className="mt-2 text-sm text-white/70">
                Spots are limited so we can stay hands‑on. Apply and we’ll schedule a quick fit call.
              </p>
              <a
                href="#apply"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
              >
                Apply for Inner Circle ($30K) <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-3 text-xs text-white/50">Revenue goals are targets — outcomes vary by effort, market, and execution.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function WhyUs() {
  const items = [
    { title: "Clarity over confusion", desc: "We explain tradeoffs (cost, speed, terms) so you choose with confidence." },
    { title: "Fundability-first strategy", desc: "We help you avoid common mistakes that get businesses auto‑declined." },
    { title: "Real support", desc: "You get a real person guiding the process — not a dead-end form." },
  ];

  return (
    <section id="why" className="py-16 sm:py-20">
      <Container>
        <SectionTitle
          eyebrow="Dreamz 2 Reality advantage"
          title="Funding is a strategy — not a scramble"
          subtitle="We build a clean path from today’s numbers to tomorrow’s approvals. 📈"
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-10 grid gap-5 md:grid-cols-3"
        >
          {items.map((it) => (
            <motion.div key={it.title} variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold text-white">{it.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{it.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          <div className="md:col-span-7 rounded-3xl border border-white/10 bg-black/30 p-6">
            <div className="text-base font-semibold text-white">What we typically optimize</div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {["Bank statement presentation", "Fundability signals", "Documentation readiness", "Offer comparison"].map(
                (t) => (
                  <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4" />
                      <span>{t}</span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="md:col-span-5 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold text-white">Trust & transparency</div>
            <ul className="mt-4 grid gap-3 text-sm text-white/75">
              {["No-pressure consult", "Clear fees before you commit", "Secure doc handling", "You stay in control"].map(
                (t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" />
                    <span>{t}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Pricing() {
  // NOTE: Replace with your real pricing.
  const tiers = [
    {
      name: "Inner Circle",
      price: "$30,000",
      note: "Normally $50,000 • Limited time",
      features: ["6‑month coaching", "Business buildout", "Deal flow systems", "Weekly calls + support"],
      cta: "Apply for Inner Circle",
      highlight: true,
    },
    {
      name: "Starter",
      price: "$0",
      note: "Pre‑qual + funding plan",
      features: ["60‑second intake", "Doc checklist", "Option recommendations"],
      cta: "Start free pre‑qual",
      highlight: false,
    },
    {
      name: "Done‑With‑You",
      price: "$499",
      note: "Hands‑on help + submission",
      features: ["1:1 strategy call", "Application packaging", "Offer comparison"],
      cta: "Talk to an advisor",
      highlight: true,
    },
    {
      name: "Done‑For‑You",
      price: "Custom",
      note: "End‑to‑end funding concierge",
      features: ["Priority processing", "Multi‑lender shopping", "Ongoing support"],
      cta: "Request concierge",
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-16 sm:py-20">
      <Container>
        <SectionTitle eyebrow="Simple pricing" title="Choose the level of support" subtitle="Start free — upgrade for more hands‑on help. 🧾" />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-10 grid gap-5 md:grid-cols-3"
        >
          {tiers.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              className={`rounded-3xl border p-6 ${t.highlight ? "border-white/20 bg-white/10" : "border-white/10 bg-white/5"}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-base font-semibold text-white">{t.name}</div>
                  <div className="mt-1 text-sm text-white/60">{t.note}</div>
                </div>
                {t.highlight ? (
                  <Pill>
                    <BadgeCheck className="h-4 w-4" /> Most popular
                  </Pill>
                ) : null}
              </div>

              <div className="mt-5 text-3xl font-semibold tracking-tight text-white">{t.price}</div>

              <ul className="mt-5 grid gap-2 text-sm text-white/75">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#apply"
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition ${
                  t.highlight ? "bg-white text-black hover:opacity-90" : "border border-white/10 bg-black/30 text-white/90 hover:bg-white/10"
                }`}
              >
                {t.cta} <ArrowRight className="h-4 w-4" />
              </a>

              <p className="mt-3 text-xs text-white/50">Replace pricing with your real offers and compliance language.</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function CaseStudies() {
  const studies = [
    {
      title: "From startup to consistent deals",
      result: "$27k/month within 5 months",
      desc: "Built outreach system, offer structure, and lender stack to create predictable deal flow.",
    },
    {
      title: "Scaling an existing broker",
      result: "3x revenue in 6 months",
      desc: "Refined positioning, pricing, and backend operations to increase close rates.",
    },
    {
      title: "First funding deal closed",
      result: "$8k commission first 45 days",
      desc: "Implemented lead gen playbook and sales framework from the program.",
    },
  ];

  return (
    <section id="case-studies" className="py-16 sm:py-20">
      <Container>
        <SectionTitle
          eyebrow="Proof"
          title="Case studies"
          subtitle="Real examples of what students have built. Outcomes vary based on execution."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {studies.map((s) => (
            <div key={s.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold text-white">{s.title}</div>
              <div className="mt-1 text-sm text-white/60">{s.result}</div>
              <p className="mt-3 text-sm text-white/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Will this hurt my credit?",
      a: "Pre‑qualification can often be done with limited impact, but approval steps vary by provider. We’ll explain what’s being checked before you proceed.",
    },
    {
      q: "Do I need time in business?",
      a: "Some options require 3–12 months, but there are paths for newer businesses depending on credit, industry, and structure.",
    },
    {
      q: "How fast can I get funded?",
      a: "Once documents are complete, some products can fund within 24–72 hours. Timelines depend on the product and provider.",
    },
    {
      q: "What documents do you usually ask for?",
      a: "Typically: basic business details, ID, and recent bank statements (often 3–6 months). Specific products may need more.",
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20">
      <Container>
        <SectionTitle eyebrow="Questions" title="FAQ" subtitle="If you’re unsure, start the pre‑qual — we’ll guide you. 🤝" />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/5">
          {faqs.map((f) => (
            <Disclosure key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Disclosure({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" onClick={() => setOpen((s) => !s)} className="w-full text-left">
      <div className="flex items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-2xl border border-white/10 bg-black/30">
            <HelpCircle className="h-5 w-5 text-white" />
          </div>
          <div className="text-sm font-semibold text-white">{q}</div>
        </div>
        <ChevronDown className={`h-5 w-5 text-white/70 transition ${open ? "rotate-180" : ""}`} />
      </div>
      {open ? <div className="px-5 pb-5 text-sm leading-relaxed text-white/70">{a}</div> : null}
    </button>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-white/80">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:ring-2 focus:ring-white/20"
      />
    </div>
  );
}

function Apply({ form, setForm, status, onSubmit }) {
  return (
    <section id="apply" className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl border border-white/10 bg-black/30 p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-2xl font-semibold tracking-tight text-white">Start your pre‑qualification</div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Lightweight intake to understand what you may qualify for. We’ll follow up with next steps and a clean
                checklist.
              </p>

              <div className="mt-6 grid gap-3">
                {["Takes ~60 seconds", "Clear next steps", "No spam — just guidance"].map((t) => (
                  <div key={t} className="flex items-start gap-2 text-sm text-white/75">
                    <Check className="mt-0.5 h-4 w-4" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-sm font-semibold text-white">Prefer to talk first?</div>
                <div className="mt-2 grid gap-2 text-sm text-white/75">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>Call: (xxx) xxx‑xxxx</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>Email: hello@dreamz2reality.com</span>
                  </div>
                </div>
                <div className="mt-3 text-xs text-white/50">Update placeholders with your real contact info.</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" value={form.name} onChange={(v) => setForm((s) => ({ ...s, name: v }))} placeholder="Your name" />
                  <Field label="Email" type="email" value={form.email} onChange={(v) => setForm((s) => ({ ...s, email: v }))} placeholder="you@company.com" />
                  <Field label="Phone" value={form.phone} onChange={(v) => setForm((s) => ({ ...s, phone: v }))} placeholder="(555) 555‑5555" />
                  <Field label="State" value={form.state} onChange={(v) => setForm((s) => ({ ...s, state: v }))} placeholder="GA" />
                  <Field label="Monthly revenue" value={form.revenue} onChange={(v) => setForm((s) => ({ ...s, revenue: v }))} placeholder="$" />
                  <Field label="Time in business" value={form.time} onChange={(v) => setForm((s) => ({ ...s, time: v }))} placeholder="e.g., 6 months" />
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-white/80">What do you need funding for?</label>
                  <textarea
                    value={form.purpose}
                    onChange={(e) => setForm((s) => ({ ...s, purpose: e.target.value }))}
                    rows={4}
                    className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="Inventory, marketing, payroll, equipment…"
                  />
                </div>

                <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90">
                  Submit pre‑qual <ArrowRight className="h-4 w-4" />
                </button>

                <p className="mt-3 text-xs text-white/50">
                  By submitting, you agree we can contact you about funding options. Replace with your compliance language.
                </p>

                {status ? (
                  <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white/80">{status}</div>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-2xl border border-white/10 bg-white/5">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">Dreamz 2 Reality</div>
              <div className="text-[11px] text-white/60">Business Funding • Credit • Growth</div>
            </div>
          </div>

          <div className="text-xs text-white/50">© {new Date().getFullYear()} Dreamz 2 Reality. All rights reserved.</div>
        </div>

        <div className="mt-4 text-xs leading-relaxed text-white/45">
          Disclaimer: Dreamz 2 Reality is not a lender or financial institution. We may connect you with third‑party
          funding providers. Terms, fees, and approvals vary. This site is for informational purposes and does not
          constitute financial advice.
        </div>
      </Container>
    </footer>
  );
}

export default function Dreamz2RealityLandingPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    revenue: "",
    time: "",
    purpose: "",
  });
  const [status, setStatus] = useState("");

  const missing = useMemo(() => {
    const req = ["name", "email", "phone"]; // keep lightweight
    return req.filter((k) => !String(form[k]).trim());
  }, [form]);

  function onStart() {
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onSubmit(e) {
    e.preventDefault();

    if (missing.length) {
      setStatus("Please add your name, email, and phone so we can follow up.");
      return;
    }

    // TODO: Wire this up to your CRM / form endpoint (HubSpot, HighLevel, Airtable, Zapier, etc.)
    // For now, we just show a success message.
    setStatus("✅ Submitted! We’ll review and reach out with next steps shortly.");
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Nav />
      <Hero onStart={onStart} />
      <HowItWorks />
      <FundingOptions />
      <InnerCircle />
      <WhyUs />
      <Pricing />
      <CaseStudies />
      <FAQ />
      <Apply form={form} setForm={setForm} status={status} onSubmit={onSubmit} />
      <Footer />
    </div>
  );
}

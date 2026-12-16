import {
  BadgeCheck,
  BrainCircuit,
  Cpu,
  FlaskConical,
  Globe2,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wallet,
} from "lucide-react";
import profilePhoto from "../assets/profile.jpg";
import { Badge, SectionHeader } from "./ui";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

const focus = [
  {
    icon: Wallet,
    title: "Solana on Devnet",
    text: "Building and testing Solana applications end to end — wallets, SPL tokens and on-chain prototypes.",
  },
  {
    icon: Sparkles,
    title: "On-chain markets",
    text: "Prediction markets, YES/NO positions, AMM mechanics and the liquidity lifecycle of on-chain trading.",
  },
  {
    icon: Cpu,
    title: "Rust & Anchor",
    text: "Learning through hands-on program work instead of tutorials that only skim the surface.",
  },
  {
    icon: ShieldCheck,
    title: "Security research",
    text: "Wallet security, privacy-pool concepts, shielded execution and post-quantum recovery experiments.",
  },
  {
    icon: FlaskConical,
    title: "Testing & delivery",
    text: "Devnet testing, manual QA, reproducible bug reports and documentation people can actually follow.",
  },
  {
    icon: Terminal,
    title: "Python & trading tools",
    text: "Scripting, data cleanup, research automation and MetaTrader 4/5 tooling for XAUUSD market research.",
  },
];

const stack = [
  { group: "Solana & Web3", items: ["Solana Devnet", "SPL tokens", "Rust", "Anchor", "Wallet flows"] },
  { group: "App development", items: ["TypeScript", "JavaScript", "Next.js", "APIs", "Responsive UI"] },
  { group: "Markets & data", items: ["MetaTrader 4/5", "MQL4/5", "Python", "pandas", "Market research"] },
  { group: "Workflow", items: ["Git", "GitHub", "Vercel", "Debugging", "Automation"] },
];

const background = [
  "Bachelor (Hons) Nursing Practice Development — Northumbria University, 2013",
  "Diploma in Medical Assisting — Kolej Pembantu Perubatan Seremban, 2008",
  "Healthcare work with Malaysia's Ministry of Health and specialist neuro-technical roles",
  "Languages: Bahasa Melayu and English",
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-x-clip border-y border-line bg-surface/40">
      <div
        className="pointer-events-none absolute top-0 right-0 -z-10 size-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "var(--brand)" }}
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeader
          eyebrow="About Me"
          icon={<BadgeCheck className="size-3.5" />}
          title="Hi, I'm Faiz — I build, test, and document"
          desc="A Malaysia-based independent developer and researcher focused on Solana, on-chain markets and Web3 security."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Profile card */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface p-6 text-center sm:p-8">
              <div className="relative mx-auto w-fit">
                <div
                  className="absolute -inset-2 rounded-[2rem] opacity-70 blur-xl"
                  style={{ background: "linear-gradient(135deg, var(--brand), var(--spark))" }}
                  aria-hidden
                />
                <img
                  src={profilePhoto}
                  alt="Portrait of Faiz Suhaimi, developer and researcher"
                  width={520}
                  height={520}
                  loading="lazy"
                  className="relative size-40 rounded-[1.75rem] border-2 border-surface object-cover shadow-xl sm:size-48"
                />
                <span className="absolute -right-1 -bottom-1 grid size-10 place-items-center rounded-full border-2 border-surface bg-ok text-white">
                  <BadgeCheck className="size-5" />
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold tracking-tight">Faiz Suhaimi</h3>
              <p className="mt-1 text-sm font-medium text-brand">
                Independent developer &amp; researcher
              </p>

              <ul className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
                <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-3 py-1.5 text-muted">
                  <MapPin className="size-3.5" /> Malaysia
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-3 py-1.5 text-muted">
                  <Globe2 className="size-3.5" /> Solana &amp; Web3
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-3 py-1.5 text-muted">
                  <Terminal className="size-3.5" /> Python
                </li>
              </ul>

              <p className="mt-5 text-sm leading-relaxed text-muted">
                Build on Solana. Test assumptions. Make the result understandable.
              </p>

              <a
                href="https://www.linkedin.com/in/faizsuhaimi36/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 dark:text-[#06101f]"
              >
                <LinkedInIcon className="size-4" /> Connect on LinkedIn
              </a>
              <p className="mt-3 text-[11px] leading-relaxed text-muted/80">
                Open to research collaborations, Devnet feedback and automation work.
              </p>
            </div>
          </div>

          {/* Story */}
          <div>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-xl font-bold">
                <BrainCircuit className="size-5 text-brand" /> My story
              </h3>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  I'm a Malaysia-based independent developer and researcher building and exploring
                  applications on{" "}
                  <strong className="font-semibold text-fg">Solana</strong>. I'm especially
                  interested in how on-chain programs and well-designed interfaces can make markets
                  easier to understand and use. My recent work includes Devnet prediction-market
                  prototypes, dynamic AMM experiments, and security-focused research around privacy
                  and post-quantum recovery concepts.
                </p>
                <p>
                  Before focusing more deeply on Solana and Web3, I worked on{" "}
                  <strong className="font-semibold text-fg">
                    XAUUSD trading automation, MetaTrader tools, Python research, and software QA
                  </strong>
                  . My healthcare background also shaped how I work: document carefully, question
                  assumptions, and explain important information clearly.
                </p>
                <p>
                  This site is where that habit pays off — every script here is written to be read,
                  copied and trusted, not just run.
                </p>
              </div>
            </div>

            <h3 className="mt-10 mb-4 flex items-center gap-2 text-xl font-bold">
              <Sparkles className="size-5 text-brand" /> Current focus
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {focus.map((f) => (
                <div key={f.title} className="card-hover rounded-2xl border border-line bg-surface p-5">
                  <span className="mb-3 grid size-10 place-items-center rounded-xl bg-brand/10 text-brand">
                    <f.icon className="size-5" />
                  </span>
                  <h4 className="font-bold tracking-tight">{f.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-10 mb-4 flex items-center gap-2 text-xl font-bold">
              <Terminal className="size-5 text-brand" /> Toolkit I work with
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {stack.map((s) => (
                <div key={s.group} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="text-sm font-bold">{s.group}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <Badge key={i} className="bg-surface2 text-muted">
                        {i}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <HeartHandshake className="size-5 text-brand" /> Background
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {background.map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ok" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <HeartHandshake className="size-5 text-brand" /> How I can help
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {[
                    "Solana & Web3 product research, prototyping and documentation",
                    "Devnet demos and usability feedback for on-chain apps",
                    "MT4/MT5 EA and indicator repair, customisation and dashboards",
                    "Python scripting, data cleanup and research automation",
                    "Manual software QA, usability reviews and reproducible bug reports",
                  ].map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-8 rounded-2xl border border-line bg-surface2/60 px-5 py-4 text-sm leading-relaxed text-muted">
              <strong className="text-fg">A note on scope:</strong> the areas above describe what I
              actively build and explore — they aren't a claim of expertise in every listed
              technology. Devnet projects are test-network prototypes, not production or mainnet
              financial products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Bug,
  Eye,
  FileText,
  GitPullRequest,
  GitFork,
  Radar,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Swords,
  Wrench,
} from "lucide-react";
import { awesomeGroups, awesomeLists } from "../data/resources";
import { Chip, EmptyState, SearchBox, SectionHeader } from "./ui";

const phases = [
  {
    icon: Eye,
    name: "1 · Reconnaissance",
    text: "Map the attack surface: domains, subdomains, technologies and exposed assets.",
    tools: ["Amass", "Subfinder", "httpx", "theHarvester", "Shodan"],
    script: "ssl-expiry",
  },
  {
    icon: Radar,
    name: "2 · Scanning",
    text: "Discover live hosts, open ports, services and known weaknesses.",
    tools: ["Nmap", "Nuclei", "Nikto", "OWASP ZAP"],
    script: "port-scanner",
  },
  {
    icon: Swords,
    name: "3 · Exploitation",
    text: "Safely validate that a weakness is real, inside an approved scope.",
    tools: ["Burp Suite", "sqlmap", "Metasploit", "ffuf"],
    script: "header-audit",
  },
  {
    icon: Bug,
    name: "4 · Analysis",
    text: "Understand malware, memory, traffic and artefacts to learn what happened.",
    tools: ["Wireshark", "Ghidra", "Volatility 3", "YARA"],
    script: "ssh-log-analyzer",
  },
  {
    icon: FileText,
    name: "5 · Reporting & Fix",
    text: "Write clear reports, prioritise by risk, then patch and retest.",
    tools: ["MITRE ATT&CK", "OWASP Top 10", "Trivy", "Semgrep"],
    script: "secret-scanner",
  },
];

const evalCriteria = [
  { t: "Maturity", d: "Years of steady commits, quick bug fixes, stable releases." },
  { t: "Support", d: "Active maintainers, good docs and a responsive community." },
  { t: "Integrations", d: "Official IDE, CI/CD and GitHub Actions support." },
  { t: "Scalability", d: "Pilot it on your biggest repo and measure time and memory." },
  { t: "Compliance", d: "Maps to OWASP Top 10, CWE, PCI, GDPR and exports reports." },
];

const devsecops = [
  { icon: GitFork, t: "Pre-commit", d: "Gitleaks + Ruff + Bandit stop secrets and obvious bugs locally." },
  { icon: GitPullRequest, t: "Pull request", d: "Semgrep & pip-audit run in CI and comment on the diff." },
  { icon: ShieldCheck, t: "Build", d: "Trivy / Grype scan images and IaC before they ship." },
  { icon: Radar, t: "Runtime", d: "ZAP baseline scans & Falco watch the deployed app." },
];

export function SecurityHub({ onOpenScript }: { onOpenScript: (id: string) => void }) {
  const [group, setGroup] = useState<string>("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return awesomeLists.filter(
      (l) =>
        (group === "all" || l.group === group) &&
        (!s || `${l.name} ${l.description}`.toLowerCase().includes(s))
    );
  }, [group, q]);

  return (
    <section id="security" className="relative overflow-hidden border-y border-line">
      <div
        className="absolute inset-x-0 top-0 -z-10 h-72 opacity-60"
        style={{ background: "radial-gradient(60% 100% at 50% 0%, color-mix(in srgb, var(--brand) 18%, transparent), transparent)" }}
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeader
          eyebrow="Security Hub"
          icon={<ShieldCheck className="size-3.5" />}
          title="From curious to capable: a practical security hub"
          desc="Everything you need to go from curious to capable, organised so you can find the right thing quickly: a five-stage testing workflow, the tools professionals use at each stage, a free DevSecOps pipeline and a directory of curated collections."
        />

        {/* Ethics banner */}
        <div className="mb-14 grid gap-4 rounded-2xl border border-warn/30 bg-gradient-to-br from-warn/10 via-transparent to-transparent p-6 md:grid-cols-[auto_1fr_auto] md:items-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-warn/15 text-warn">
            <Scale className="size-6" />
          </span>
          <div>
            <h3 className="text-lg font-bold">Hack ethically. Always get permission.</h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">
              Everything here is for learning, defence and authorised testing. Practise on your own lab,
              intentionally vulnerable apps, CTFs, or bug bounty programs with a clear scope. Unauthorised access
              is illegal and harmful.
            </p>
          </div>
          <a
            href="learn.html"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-warn/40 px-4 py-2.5 text-sm font-semibold text-warn transition hover:bg-warn/10"
          >
            Start with the learning path <ArrowUpRight className="size-4" />
          </a>
        </div>

        {/* Phases */}
        <h3 className="mb-2 flex items-center gap-2 text-xl font-bold">
          <ShieldAlert className="size-5 text-brand" /> The security testing workflow
        </h3>
        <p className="mb-6 text-sm text-muted">Pick a phase to see the tools professionals use and a matching starter script.</p>
        <div className="mb-16 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {phases.map((p) => (
            <div key={p.name} className="card-hover flex flex-col rounded-2xl border border-line bg-surface p-5">
              <span className="mb-3 grid size-10 place-items-center rounded-xl bg-brand/10 text-brand">
                <p.icon className="size-5" />
              </span>
              <h4 className="font-bold">{p.name}</h4>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{p.text}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tools.map((t) => (
                  <span key={t} className="rounded-md bg-surface2 px-2 py-0.5 text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>
              <button
                onClick={() => onOpenScript(p.script)}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
              >
                Starter script <ArrowUpRight className="size-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* DevSecOps + evaluation */}
        <div className="mb-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="mb-1 flex items-center gap-2 text-xl font-bold">
              <Wrench className="size-5 text-brand" /> A free DevSecOps pipeline
            </h3>
            <p className="mb-5 text-sm text-muted">Shift security left with open-source tools at every stage.</p>
            <ol className="relative space-y-4 border-l border-line pl-6">
              {devsecops.map((s) => (
                <li key={s.t} className="relative">
                  <span className="absolute top-0.5 -left-[39px] grid size-8 place-items-center rounded-full border border-line bg-bg text-brand">
                    <s.icon className="size-4" />
                  </span>
                  <p className="font-semibold">{s.t}</p>
                  <p className="text-sm text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="mb-1 flex items-center gap-2 text-xl font-bold">
              <BadgeCheck className="size-5 text-brand" /> How to choose a security tool
            </h3>
            <p className="mb-5 text-sm text-muted">Five questions to ask before adopting any open-source scanner.</p>
            <ul className="space-y-3">
              {evalCriteria.map((c, i) => (
                <li key={c.t} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand/10 text-xs font-bold text-brand">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed">
                    <strong className="font-semibold">{c.t}.</strong> <span className="text-muted">{c.d}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Awesome lists */}
        <div id="awesome" className="scroll-mt-24">
          <h3 className="mb-2 flex items-center gap-2 text-xl font-bold">
            <GitFork className="size-5 text-brand" /> Curated collections directory
          </h3>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted">
            {awesomeLists.length} community-curated collections, grouped by topic. We read through each one
            and summarised what is actually inside it and how to mine it, so you can pick the right
            collection before you open it.
          </p>
          <div className="mb-6 flex flex-col gap-4">
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
              <Chip active={group === "all"} onClick={() => setGroup("all")} count={awesomeLists.length}>
                All
              </Chip>
              {awesomeGroups.map((g) => (
                <Chip
                  key={g}
                  active={group === g}
                  onClick={() => setGroup(g)}
                  count={awesomeLists.filter((l) => l.group === g).length}
                >
                  {g}
                </Chip>
              ))}
            </div>
            <SearchBox value={q} onChange={setQ} placeholder="Search lists: osint, malware, iot…" className="sm:max-w-md" />
          </div>

          {list.length === 0 ? (
            <EmptyState title="No lists found" hint="Try a different keyword." onReset={() => { setGroup("all"); setQ(""); }} />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {list.map((l) => (
                <div
                  key={l.url}
                  className="card-hover flex flex-col rounded-2xl border border-line bg-surface p-5"
                >
                  <div className="mb-3 flex items-start gap-3">
                    <GitFork className="mt-0.5 size-5 shrink-0 text-brand" />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold tracking-tight">{l.name}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{l.description}</p>
                    </div>
                  </div>

                  {l.contents && (
                    <div className="mb-3">
                      <p className="mb-1.5 text-xs font-semibold tracking-wider text-muted uppercase">
                        What&apos;s inside
                      </p>
                      <p className="text-sm leading-relaxed text-muted">{l.contents}</p>
                    </div>
                  )}

                  {l.howto && (
                    <div className="mb-4 rounded-xl border border-line bg-surface2 p-3.5">
                      <p className="text-xs font-semibold tracking-wider text-fg uppercase">How to use it</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{l.howto}</p>
                    </div>
                  )}

                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    Open the collection <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

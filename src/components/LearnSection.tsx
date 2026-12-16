import { useMemo, useState } from "react";
import { ArrowUpRight, Flag, GraduationCap, Map as MapIcon, Target } from "lucide-react";
import { learnResourcesEnriched } from "../data/resources";
import { downloadResources, labResources } from "../data/learnDetail";
import { Badge, Chip, SectionHeader, difficultyStyle } from "./ui";

const path = [
  { t: "Python fundamentals", d: "Variables, loops, functions, files, modules. Build 3 small scripts from this site.", link: "scripts.html" },
  { t: "Networking & Linux", d: "TCP/IP, DNS, HTTP and the command line. Break nothing, observe everything.", link: "tools.html" },
  { t: "Web security basics", d: "OWASP Top 10 and PortSwigger Academy labs. Practise on DVWA and Juice Shop.", link: "learn.html" },
  { t: "Automate & tool-build", d: "Write your own recon, log-analysis and audit tools in Python.", link: "scripts.html" },
  { t: "Compete & contribute", d: "CTFs, bug bounty programs and open-source security projects.", link: "security.html" },
];

const types = ["Practice", "Course", "Book", "Reference", "Cheat sheet", "Community"] as const;

export function LearnSection() {
  const [type, setType] = useState<string>("all");
  const [free, setFree] = useState(false);

  const list = useMemo(
    () => learnResourcesEnriched.filter((r) => (type === "all" || r.type === type) && (!free || r.free)),
    [type, free]
  );

  return (
    <section id="learn" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Learning Resources"
        icon={<GraduationCap className="size-3.5" />}
        title="A free path from zero to confident"
        desc="Follow a proven order of learning, then dive into the best labs, books and communities — each with what you will be able to do afterwards and a hands-on exercise to try it."
      />

      <h3 className="mb-5 flex items-center gap-2 text-xl font-bold">
        <MapIcon className="size-5 text-brand" /> Suggested roadmap
      </h3>
      <ol className="mb-16 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {path.map((p, i) => (
          <li key={p.t} className="relative rounded-2xl border border-line bg-surface p-5">
            <span className="mb-3 grid size-9 place-items-center rounded-full bg-brand text-sm font-extrabold text-white dark:text-[#06101f]">
              {i + 1}
            </span>
            <h4 className="font-bold">{p.t}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.d}</p>
            <a href={p.link} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              Explore <ArrowUpRight className="size-3.5" />
            </a>
          </li>
        ))}
      </ol>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Chip active={type === "all"} onClick={() => setType("all")} count={learnResourcesEnriched.length}>
          All
        </Chip>
        {types.map((t) => (
          <Chip key={t} active={type === t} onClick={() => setType(t)} count={learnResourcesEnriched.filter((r) => r.type === t).length}>
            {t}
          </Chip>
        ))}
        <label className="ml-auto flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm select-none">
          <input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} className="size-4 accent-[var(--brand)]" />
          Free only
        </label>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {list.map((r) => (
          <article key={r.name} className="flex flex-col rounded-2xl border border-line bg-surface">
            <div className="p-5 pb-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge className="bg-brand/10 text-brand">
                  <Flag className="size-3" /> {r.type}
                </Badge>
                <Badge className={difficultyStyle[r.level]}>{r.level}</Badge>
                <Badge className={r.free ? "bg-ok/12 text-ok" : "bg-surface2 text-muted"}>{r.free ? "Free" : "Paid / freemium"}</Badge>
              </div>
              <h3 className="text-lg font-bold tracking-tight">{r.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.description}</p>

              {r.outcome && (
                <div className="mt-4 rounded-xl border border-ok/25 bg-ok/5 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ok uppercase">
                    <Target className="size-3.5" /> What you will be able to do
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.outcome}</p>
                </div>
              )}

              {r.exercise && (
                <div className="mt-3 rounded-xl border border-line bg-surface2 p-3.5">
                  <p className="text-xs font-semibold tracking-wider text-fg uppercase">Try it</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.exercise}</p>
                </div>
              )}

              {r.notes && r.notes.length > 0 && (
                <div className="mt-3">
                  <p className="mb-1.5 text-xs font-semibold tracking-wider text-muted uppercase">
                    Good to know
                  </p>
                  <ul className="space-y-2">
                    {r.notes.map((n) => (
                      <li key={n} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {r.stuck && (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <strong className="font-semibold text-fg">Stuck?</strong> {r.stuck}
                </p>
              )}
            </div>

            {(downloadResources.has(r.name) || labResources.has(r.name)) && (
              <div className="mt-auto border-t border-line px-5 py-3.5">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  {downloadResources.has(r.name) ? "Download it" : "Open the lab"}{" "}
                  <ArrowUpRight className="size-3.5" />
                </a>
                <p className="mt-1 text-xs text-muted">
                  {downloadResources.has(r.name)
                    ? "This one is software you have to fetch to use it — everything else you need is written up right here."
                    : "The hands-on exercise has to run inside this lab environment, so it links out — the briefing is on this page."}
                </p>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

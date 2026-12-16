import { useMemo, useState } from "react";
import { ArrowUpRight, Flag, GraduationCap, Map as MapIcon } from "lucide-react";
import { learnResources } from "../data/resources";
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
    () => learnResources.filter((r) => (type === "all" || r.type === type) && (!free || r.free)),
    [type, free]
  );

  return (
    <section id="learn" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Learning Resources"
        icon={<GraduationCap className="size-3.5" />}
        title="A free path from zero to confident"
        desc="Follow a proven order of learning, then dive into the best labs, books and communities on the internet."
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
        <Chip active={type === "all"} onClick={() => setType("all")} count={learnResources.length}>
          All
        </Chip>
        {types.map((t) => (
          <Chip key={t} active={type === t} onClick={() => setType(t)} count={learnResources.filter((r) => r.type === t).length}>
            {t}
          </Chip>
        ))}
        <label className="ml-auto flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm select-none">
          <input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} className="size-4 accent-[var(--brand)]" />
          Free only
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover group flex flex-col rounded-2xl border border-line bg-surface p-5"
          >
            <div className="mb-2 flex items-start justify-between gap-3">
              <h4 className="font-bold tracking-tight">{r.name}</h4>
              <ArrowUpRight className="size-4 shrink-0 text-muted transition group-hover:text-brand" />
            </div>
            <p className="flex-1 text-sm leading-relaxed text-muted">{r.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <Badge className="bg-brand/10 text-brand">
                <Flag className="size-3" /> {r.type}
              </Badge>
              <Badge className={difficultyStyle[r.level]}>{r.level}</Badge>
              <Badge className={r.free ? "bg-ok/12 text-ok" : "bg-surface2 text-muted"}>{r.free ? "Free" : "Paid / freemium"}</Badge>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

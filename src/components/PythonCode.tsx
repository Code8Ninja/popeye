import { memo, useMemo } from "react";

const KEYWORDS = new Set(
  "and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case".split(
    " "
  )
);
const CONSTS = new Set(["True", "False", "None", "self", "cls"]);
const BUILTINS = new Set(
  "print len range str int float list dict set tuple open sum min max sorted enumerate zip map filter isinstance any all abs type bool bytes input iter next reversed getattr hasattr super Exception OSError ValueError KeyboardInterrupt".split(
    " "
  )
);

const RX =
  /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|[rRbBfFuU]{0,2}"(?:\\.|[^"\\\n])*"|[rRbBfFuU]{0,2}'(?:\\.|[^'\\\n])*')|(@[A-Za-z_][\w.]*)|\b(\d[\d_]*(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/g;

type Tok = { t: string; c?: string };

function tokenize(code: string): Tok[] {
  const out: Tok[] = [];
  let last = 0;
  let prevWord = "";
  for (const m of code.matchAll(RX)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push({ t: code.slice(last, idx) });
    last = idx + m[0].length;
    if (m[1]) out.push({ t: m[0], c: "text-[#7d8aa0] italic" });
    else if (m[2]) out.push({ t: m[0], c: "text-[#9ad0ff]" });
    else if (m[3]) out.push({ t: m[0], c: "text-[#d2a8ff]" });
    else if (m[4]) out.push({ t: m[0], c: "text-[#79c0ff]" });
    else {
      const w = m[5];
      const next = code.slice(last).match(/^\s*(.)/)?.[1];
      let c: string | undefined;
      if (KEYWORDS.has(w)) c = "text-[#ff7b8a]";
      else if (CONSTS.has(w)) c = "text-[#79c0ff]";
      else if (prevWord === "def" || prevWord === "class") c = "text-[#e2b6ff] font-semibold";
      else if (BUILTINS.has(w)) c = "text-[#ffb870]";
      else if (next === "(") c = "text-[#e2b6ff]";
      out.push({ t: w, c });
      prevWord = w;
      continue;
    }
    prevWord = "";
  }
  if (last < code.length) out.push({ t: code.slice(last) });
  return out;
}

function PythonCodeBase({
  code,
  lineNumbers = true,
  className = "",
}: {
  code: string;
  lineNumbers?: boolean;
  className?: string;
}) {
  const tokens = useMemo(() => tokenize(code), [code]);
  const lines = useMemo(() => code.replace(/\n$/, "").split("\n").length, [code]);

  return (
    <div className={`flex font-mono text-[12.5px] leading-[1.7] ${className}`}>
      {lineNumbers && (
        <div
          aria-hidden
          className="sticky left-0 shrink-0 bg-[#0b0e14] py-4 pr-3 pl-4 text-right text-[#4a5468] select-none"
        >
          {Array.from({ length: lines }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
      )}
      <pre className={`m-0 flex-1 py-4 pr-5 text-[#d6deeb] ${lineNumbers ? "pl-1" : "pl-5"}`}>
        <code>
          {tokens.map((tk, i) =>
            tk.c ? (
              <span key={i} className={tk.c}>
                {tk.t}
              </span>
            ) : (
              tk.t
            )
          )}
        </code>
      </pre>
    </div>
  );
}

export const PythonCode = memo(PythonCodeBase);

import { useState } from "react";
import { Check, Copy, Plus, Sparkles, X } from "lucide-react";
import { generateChecklist, type BlueprintConfig } from "@/lib/blueprint";
import { useLocalStorage } from "@/hooks/use-local-storage";

const OPTIONS = {
  frontend: ["React", "Vue", "HTML/CSS/JS"],
  backend: ["Node.js/Express", "Python/FastAPI", "Python/Flask"],
  database: ["PostgreSQL", "MySQL", "MongoDB"],
  auth: ["JWT", "Session cookies", "OAuth (Google)"],
  hosting: ["Render", "Vercel + Railway", "Netlify + Heroku"],
} as const;
const LABEL: Record<keyof typeof OPTIONS, string> = { frontend: "Frontend", backend: "Backend", database: "Database", auth: "Authentication", hosting: "Hosting" };

const DEFAULT: BlueprintConfig = {
  title: "Community Event Booking", frontend: "React", backend: "Node.js/Express", database: "PostgreSQL", auth: "JWT", hosting: "Render",
  entities: ["users", "events", "bookings"],
  endpoints: ["POST /api/auth/register", "GET /api/events", "POST /api/bookings"],
};
const inputCls = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function ListEditor({ label, items, onChange, placeholder }: { label: string; items: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  const [v, setV] = useState("");
  const add = () => { const t = v.trim(); if (t && !items.includes(t)) onChange([...items, t]); setV(""); };
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <div className="mt-1.5 flex gap-2">
        <input aria-label={`New ${label}`} value={v} placeholder={placeholder} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} className={`${inputCls} font-mono`} />
        <button type="button" aria-label={`Add ${label}`} onClick={add} className="grid size-9 shrink-0 place-items-center rounded-md border border-border hover:bg-muted"><Plus className="size-4" /></button>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {items.map((i) => (
          <span key={i} className="inline-flex items-center gap-1 rounded border border-border bg-muted px-2 py-1 font-mono text-xs">
            {i}<button type="button" aria-label={`Remove ${i}`} onClick={() => onChange(items.filter((x) => x !== i))}><X className="size-3" /></button>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Blueprint() {
  const [cfg, setCfg] = useLocalStorage<BlueprintConfig>("plp-blueprint", DEFAULT);
  const [checks, setChecks] = useLocalStorage<Record<string, boolean>>("plp-blueprint-checks", {});
  const [generated, setGenerated] = useState<ReturnType<typeof generateChecklist> | null>(null);
  const [copied, setCopied] = useState(false);
  const all = generated?.flatMap((g) => g.items) ?? [];
  const doneCount = all.filter((i) => checks[i]).length;

  const copy = async () => {
    if (!generated) return;
    const md = `# ${cfg.title}\n\n` + generated.map((g) => `## ${g.phase}\n` + g.items.map((i) => `- [${checks[i] ? "x" : " "}] ${i}`).join("\n")).join("\n\n");
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">// capstone blueprint</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Plan your capstone project</h2>
      <p className="mt-2 text-muted-foreground">Configure your stack, entities and endpoints, then generate a step-by-step implementation checklist.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <form onSubmit={(e) => { e.preventDefault(); setGenerated(generateChecklist(cfg)); }} className="space-y-5 rounded-xl border border-border bg-card p-5">
          <div>
            <label htmlFor="bp-title" className="text-sm font-medium">Project title</label>
            <input id="bp-title" value={cfg.title} onChange={(e) => setCfg({ ...cfg, title: e.target.value })} className={`${inputCls} mt-1.5`} />
          </div>
          {(Object.keys(OPTIONS) as (keyof typeof OPTIONS)[]).map((k) => (
            <fieldset key={k}>
              <legend className="text-sm font-medium">{LABEL[k]}</legend>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {OPTIONS[k].map((o) => (
                  <button type="button" key={o} aria-pressed={cfg[k] === o} onClick={() => setCfg({ ...cfg, [k]: o })}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium ${cfg[k] === o ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>{o}</button>
                ))}
              </div>
            </fieldset>
          ))}
          <ListEditor label="Database entities" items={cfg.entities} onChange={(entities) => setCfg({ ...cfg, entities })} placeholder="e.g. reviews" />
          <ListEditor label="Core endpoints" items={cfg.endpoints} onChange={(endpoints) => setCfg({ ...cfg, endpoints })} placeholder="e.g. DELETE /api/bookings/:id" />
          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <Sparkles className="size-4" /> Generate checklist
          </button>
        </form>

        <div className="rounded-xl border border-border bg-card p-5">
          {!generated ? (
            <div className="grid h-full min-h-64 place-items-center text-center text-sm text-muted-foreground">Your implementation checklist will appear here.</div>
          ) : (
            <>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold">{cfg.title || "Capstone project"}</h3>
                  <p className="font-mono text-xs text-muted-foreground">{cfg.frontend} · {cfg.backend} · {cfg.database} · {cfg.auth}</p>
                </div>
                <button onClick={copy} className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs hover:bg-muted">
                  {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />} {copied ? "Copied" : "Copy as Markdown"}
                </button>
              </div>
              <p className="mt-3 text-sm">{doneCount}/{all.length} steps done</p>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary transition-all" style={{ width: `${all.length ? (doneCount / all.length) * 100 : 0}%` }} /></div>
              <div className="mt-5 space-y-5">
                {generated.map((g) => (
                  <div key={g.phase}>
                    <p className="font-mono text-xs font-semibold uppercase text-primary">{g.phase}</p>
                    <ul className="mt-2 space-y-1">
                      {g.items.map((i) => (
                        <li key={i}>
                          <label className="flex cursor-pointer items-start gap-2.5 rounded px-1 py-1 text-sm hover:bg-muted">
                            <input type="checkbox" checked={!!checks[i]} onChange={() => setChecks((p) => ({ ...p, [i]: !p[i] }))} className="mt-0.5 size-4 shrink-0 accent-primary" />
                            <span className={checks[i] ? "text-muted-foreground line-through" : ""}>{i}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Check, ChevronDown, RotateCcw } from "lucide-react";
import { CATEGORIES, MODULES, moduleStatus, type Category } from "@/lib/curriculum";
import { useLocalStorage } from "@/hooks/use-local-storage";

type StatusFilter = "all" | "not_started" | "in_progress" | "completed";
const STATUS_LABEL: Record<Exclude<StatusFilter, "all">, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  completed: "Completed",
};
const TOTAL = MODULES.reduce((n, m) => n + m.lessons.length, 0);

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
      {children}
    </button>
  );
}

export function Curriculum() {
  const [done, setDone] = useLocalStorage<Record<string, boolean>>("plp-progress", {});
  const [cat, setCat] = useState<Category | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [openId, setOpenId] = useState<string | null>("m1");

  const completed = Object.values(done).filter(Boolean).length;
  const pct = Math.round((completed / TOTAL) * 100);
  const visible = MODULES.filter((m) => (cat === "all" || m.category === cat) && (status === "all" || moduleStatus(m, done) === status));

  return (
    <section id="curriculum" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">// curriculum</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Four modules. One full stack.</h2>

      <div className="mt-8 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">Your progress</p>
            <p className="text-2xl font-bold"><span data-testid="progress-pct">{pct}%</span> <span className="text-sm font-normal text-muted-foreground">· {completed}/{TOTAL} lessons</span></p>
          </div>
          <button onClick={() => setDone({})} className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs hover:bg-muted">
            <RotateCcw className="size-3.5" /> Reset
          </button>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Overall progress">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Chip active={cat === "all"} onClick={() => setCat("all")}>All categories</Chip>
          {CATEGORIES.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}
        </div>
        <div className="flex flex-wrap gap-2">
          <Chip active={status === "all"} onClick={() => setStatus("all")}>Any status</Chip>
          {(Object.keys(STATUS_LABEL) as (keyof typeof STATUS_LABEL)[]).map((s) => <Chip key={s} active={status === s} onClick={() => setStatus(s)}>{STATUS_LABEL[s]}</Chip>)}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {visible.length === 0 && <p className="text-sm text-muted-foreground">No modules match these filters.</p>}
        {visible.map((m) => {
          const n = m.lessons.filter((l) => done[l.id]).length;
          const st = moduleStatus(m, done);
          const isOpen = openId === m.id;
          return (
            <article key={m.id} className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-muted-foreground">MODULE 0{m.number} · {m.category}</p>
                  <h3 className="mt-1 text-lg font-semibold">{m.title}</h3>
                </div>
                <span className={`h-fit shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${st === "completed" ? "bg-primary text-primary-foreground" : st === "in_progress" ? "bg-warning/20 text-warning-foreground" : "bg-muted text-muted-foreground"}`}>
                  {STATUS_LABEL[st]}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{m.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {m.tags.map((t) => <span key={t} className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{t}</span>)}
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary transition-all" style={{ width: `${(n / m.lessons.length) * 100}%` }} />
              </div>
              <button onClick={() => setOpenId(isOpen ? null : m.id)} aria-expanded={isOpen} className="mt-4 flex w-full items-center justify-between text-sm font-medium">
                {n}/{m.lessons.length} lessons complete
                <ChevronDown className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <ul className="mt-3 space-y-1.5">
                  {m.lessons.map((l) => {
                    const d = !!done[l.id];
                    return (
                      <li key={l.id}>
                        <button onClick={() => setDone((p) => ({ ...p, [l.id]: !d }))} aria-pressed={d}
                          className="flex w-full items-center gap-3 rounded-md border border-border px-3 py-2 text-left text-sm hover:bg-muted">
                          <span className={`grid size-5 shrink-0 place-items-center rounded border ${d ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                            {d && <Check className="size-3.5" />}
                          </span>
                          <span className={`min-w-0 ${d ? "text-muted-foreground line-through" : ""}`}>{l.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

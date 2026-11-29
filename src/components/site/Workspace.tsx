import { useState } from "react";
import { Pencil, Plus, Trash2, X, Check, PanelRightClose, PanelRightOpen } from "lucide-react";
import { handleRequest, seedDb, type ApiLogEntry, type ApiRequest, type Db, type Priority, type Task, type TaskStatus } from "@/lib/fake-api";

const STATUS: Record<TaskStatus, string> = { todo: "To do", in_progress: "In progress", done: "Done" };
const METHOD_CLS: Record<string, string> = {
  GET: "bg-syntax-fn/15 text-syntax-fn",
  POST: "bg-primary/15 text-primary",
  PUT: "bg-warning/20 text-warning-foreground",
  DELETE: "bg-destructive/15 text-destructive",
};
const inputCls = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring";

export function Workspace() {
  const [db, setDb] = useState<Db>(seedDb);
  const [log, setLog] = useState<ApiLogEntry[]>([]);
  const [filter, setFilter] = useState<TaskStatus | "all">("all");
  const [showInspector, setShowInspector] = useState(true);
  const [tab, setTab] = useState<"request" | "table" | "log">("request");
  const [form, setForm] = useState({ title: "", owner: "", priority: "medium" as Priority });
  const [editing, setEditing] = useState<{ id: number; title: string } | null>(null);
  const [error, setError] = useState("");

  const call = (req: ApiRequest) => {
    const t0 = performance.now();
    const out = handleRequest(db, req);
    setDb(out.db);
    const entry: ApiLogEntry = { id: Date.now() + Math.random(), at: new Date().toLocaleTimeString(), request: req, response: out.response, sql: out.sql, ms: Math.max(1, Math.round(performance.now() - t0 + 8 + Math.random() * 30)) };
    setLog((l) => [entry, ...l].slice(0, 25));
    return out.response;
  };

  const create = (e: React.FormEvent) => {
    e.preventDefault();
    const r = call({ method: "POST", path: "/api/tasks", body: { ...form } });
    if (r.status >= 400) setError((r.body as { error: string }).error);
    else { setError(""); setForm({ title: "", owner: "", priority: "medium" }); }
  };
  const changeFilter = (f: TaskStatus | "all") => {
    setFilter(f);
    call(f === "all" ? { method: "GET", path: "/api/tasks" } : { method: "GET", path: "/api/tasks", query: { status: f } });
  };
  const tasks = filter === "all" ? db.tasks : db.tasks.filter((t) => t.status === filter);
  const last = log[0];

  return (
    <section id="workspace" className="border-y border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">// live workspace</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Full-stack CRUD, in real time</h2>
            <p className="mt-2 text-muted-foreground">Every click sends a simulated HTTP request. Watch the API respond and the table change.</p>
          </div>
          <button onClick={() => setShowInspector((s) => !s)} className="inline-flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm hover:bg-muted">
            {showInspector ? <PanelRightClose className="size-4" /> : <PanelRightOpen className="size-4" />}
            <span className="hidden sm:inline">{showInspector ? "Hide" : "Show"} inspector</span>
          </button>
        </div>

        <div className={`mt-8 grid gap-6 ${showInspector ? "lg:grid-cols-2" : ""}`}>
          <div className="rounded-xl border border-border bg-card p-5">
            <form onSubmit={create} className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr_auto]">
              <input aria-label="Task title" placeholder="Task or capstone entry…" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} />
              <input aria-label="Owner" placeholder="Owner" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} className={inputCls} />
              <select aria-label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })} className={inputCls}>
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
              </select>
              <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
                <Plus className="size-4" /> Add
              </button>
            </form>
            {error && <p className="mt-2 text-sm text-destructive">{error}</p>}

            <div className="mt-4 flex flex-wrap gap-2">
              {(["all", "todo", "in_progress", "done"] as const).map((f) => (
                <button key={f} onClick={() => changeFilter(f)} aria-pressed={filter === f}
                  className={`rounded-full border px-3 py-1 text-xs ${filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
                  {f === "all" ? "All" : STATUS[f]}
                </button>
              ))}
            </div>

            <ul className="mt-4 space-y-2">
              {tasks.length === 0 && <li className="rounded-md border border-dashed border-border p-6 text-center text-sm text-muted-foreground">No tasks here yet.</li>}
              {tasks.map((t: Task) => (
                <li key={t.id} className="rounded-lg border border-border p-3">
                  {editing?.id === t.id ? (
                    <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const r = call({ method: "PUT", path: `/api/tasks/${t.id}`, body: { title: editing.title } }); if (r.status < 400) setEditing(null); }}>
                      <input aria-label="Edit title" autoFocus value={editing.title} onChange={(e) => setEditing({ id: t.id, title: e.target.value })} className={inputCls} />
                      <button aria-label="Save" className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground"><Check className="size-4" /></button>
                      <button type="button" aria-label="Cancel" onClick={() => setEditing(null)} className="grid size-9 shrink-0 place-items-center rounded-md border border-border"><X className="size-4" /></button>
                    </form>
                  ) : (
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                      <div className="min-w-0">
                        <p className={`truncate text-sm font-medium ${t.status === "done" ? "text-muted-foreground line-through" : ""}`}>{t.title}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">#{t.id} · {t.owner} · <span className={t.priority === "high" ? "text-destructive" : ""}>{t.priority}</span></p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <select aria-label={`Status of ${t.title}`} value={t.status} onChange={(e) => call({ method: "PUT", path: `/api/tasks/${t.id}`, body: { status: e.target.value as TaskStatus } })}
                          className="rounded-md border border-input bg-background px-2 py-1.5 text-xs">
                          {(Object.keys(STATUS) as TaskStatus[]).map((s) => <option key={s} value={s}>{STATUS[s]}</option>)}
                        </select>
                        <button aria-label={`Edit ${t.title}`} onClick={() => setEditing({ id: t.id, title: t.title })} className="grid size-8 place-items-center rounded-md hover:bg-muted"><Pencil className="size-3.5" /></button>
                        <button aria-label={`Delete ${t.title}`} onClick={() => call({ method: "DELETE", path: `/api/tasks/${t.id}` })} className="grid size-8 place-items-center rounded-md text-destructive hover:bg-destructive/10"><Trash2 className="size-3.5" /></button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {showInspector && (
            <div id="inspector" className="scroll-mt-20 overflow-hidden rounded-xl border border-border bg-code font-mono text-xs text-code-foreground">
              <div className="flex items-center gap-1 border-b border-code-border p-2">
                {(["request", "table", "log"] as const).map((t) => (
                  <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={`rounded px-3 py-1.5 ${tab === t ? "bg-code-border text-code-foreground" : "text-code-muted hover:text-code-foreground"}`}>
                    {t === "request" ? "HTTP" : t === "table" ? "DB: tasks" : `Log (${log.length})`}
                  </button>
                ))}
                <span className="ml-auto flex items-center gap-1.5 pr-2 text-code-muted"><span className="size-2 animate-pulse rounded-full bg-primary" /> live</span>
              </div>
              <div className="max-h-[480px] overflow-auto p-4">
                {tab === "request" && (last ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded px-2 py-0.5 font-bold ${METHOD_CLS[last.request.method]}`}>{last.request.method}</span>
                      <span>{last.request.path}{last.request.query ? `?${new URLSearchParams(last.request.query).toString()}` : ""}</span>
                      <span className={`ml-auto rounded px-2 py-0.5 font-bold ${last.response.status < 300 ? "bg-primary/15 text-primary" : "bg-destructive/15 text-destructive"}`} data-testid="status-code">
                        {last.response.status} {last.response.statusText}
                      </span>
                    </div>
                    <p className="text-code-muted">{last.ms}ms · {last.at}</p>
                    {last.request.body && (<div><p className="mb-1 text-code-muted">Request body</p><pre className="whitespace-pre-wrap break-all rounded bg-code-border/50 p-3">{JSON.stringify(last.request.body, null, 2)}</pre></div>)}
                    <div><p className="mb-1 text-code-muted">Response JSON</p><pre className="whitespace-pre-wrap break-all rounded bg-code-border/50 p-3 text-syntax-str">{JSON.stringify(last.response.body, null, 2)}</pre></div>
                    <div><p className="mb-1 text-code-muted">SQL executed</p><pre className="whitespace-pre-wrap break-all rounded bg-code-border/50 p-3 text-syntax-fn">{last.sql}</pre></div>
                  </div>
                ) : <p className="text-code-muted">Add, edit, filter or delete a task to see the HTTP request here.</p>)}
                {tab === "table" && (
                  <table className="w-full min-w-[420px] text-left">
                    <thead className="text-code-muted"><tr>{["id", "title", "owner", "status", "priority"].map((h) => <th key={h} className="border-b border-code-border py-2 pr-3 font-normal">{h}</th>)}</tr></thead>
                    <tbody>
                      {db.tasks.map((t) => (
                        <tr key={t.id} className="animate-in fade-in">
                          <td className="border-b border-code-border py-2 pr-3 text-primary">{t.id}</td>
                          <td className="max-w-[160px] truncate border-b border-code-border py-2 pr-3">{t.title}</td>
                          <td className="border-b border-code-border py-2 pr-3">{t.owner}</td>
                          <td className="border-b border-code-border py-2 pr-3">{t.status}</td>
                          <td className="border-b border-code-border py-2 pr-3">{t.priority}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {tab === "log" && (
                  <ul className="space-y-1.5">
                    {log.length === 0 && <li className="text-code-muted">No requests yet.</li>}
                    {log.map((l) => (
                      <li key={l.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
                        <span className={`w-14 rounded px-1.5 py-0.5 text-center font-bold ${METHOD_CLS[l.request.method]}`}>{l.request.method}</span>
                        <span className="truncate">{l.request.path}</span>
                        <span className={l.response.status < 300 ? "text-primary" : "text-destructive"}>{l.response.status}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

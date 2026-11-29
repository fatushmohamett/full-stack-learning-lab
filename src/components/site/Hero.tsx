import { ArrowRight, Code2, Database, Lock, Server } from "lucide-react";

const PILLARS = [
  { icon: Code2, label: "Responsive frontends" },
  { icon: Server, label: "REST APIs" },
  { icon: Database, label: "Data modeling" },
  { icon: Lock, label: "Auth & deployment" },
];

export function Hero() {
  return (
    <section id="overview" className="relative overflow-hidden border-b border-border">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" /> Power Learn Project · Specialization
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Full Stack 1: ship <span className="text-primary">end-to-end</span> web apps.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Go from responsive frontend interfaces to REST APIs, database modeling, authentication and cloud deployment, and practise each layer right here.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#curriculum" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
              Explore Modules <ArrowRight className="size-4" />
            </a>
            <a href="#workspace" className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold hover:bg-muted">
              Launch Workspace
            </a>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PILLARS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="size-4 shrink-0 text-primary" /> {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-card font-mono text-xs shadow-elegant sm:text-sm">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="size-3 rounded-full bg-destructive" />
            <span className="size-3 rounded-full bg-warning" />
            <span className="size-3 rounded-full bg-primary" />
            <span className="ml-2 text-muted-foreground">server.js</span>
          </div>
          <pre className="overflow-x-auto p-4 leading-relaxed"><code>
<span className="text-syntax-key">const</span> app = express();{"\n"}
app.use(express.json());{"\n"}
app.use(<span className="text-syntax-fn">authenticate</span>);{"\n\n"}
app.<span className="text-syntax-fn">get</span>(<span className="text-syntax-str">"/api/tasks"</span>, <span className="text-syntax-key">async</span> (req, res) =&gt; {"{"}{"\n"}
{"  "}<span className="text-syntax-key">const</span> rows = <span className="text-syntax-key">await</span> db.<span className="text-syntax-fn">query</span>({"\n"}
{"    "}<span className="text-syntax-str">"SELECT * FROM tasks"</span>{"\n"}
{"  "});{"\n"}
{"  "}res.<span className="text-syntax-fn">status</span>(<span className="text-primary">200</span>).<span className="text-syntax-fn">json</span>(rows);{"\n"}
{"}"});{"\n\n"}
app.<span className="text-syntax-fn">listen</span>(<span className="text-primary">3000</span>);
          </code></pre>
        </div>
      </div>
    </section>
  );
}

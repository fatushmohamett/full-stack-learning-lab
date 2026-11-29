import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, Terminal } from "lucide-react";

const LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#workspace", label: "Live Workspace" },
  { href: "#inspector", label: "API & DB Demo" },
  { href: "#projects", label: "Projects" },
];

export function Header() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("plp-theme");
    setDark(saved ? saved === "dark" : true);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("plp-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3">
        <a href="#overview" className="flex min-w-0 items-center gap-2 font-mono text-sm font-semibold">
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
            <Terminal className="size-4" />
          </span>
          <span className="truncate">PLP<span className="text-primary">/</span>fullstack-1</span>
        </a>
        <div className="flex items-center gap-1">
          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
          <button aria-label="Toggle theme" onClick={() => setDark((d) => !d)} className="grid size-9 place-items-center rounded-md border border-border hover:bg-muted">
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button aria-label="Open menu" onClick={() => setOpen((o) => !o)} className="grid size-9 place-items-center rounded-md border border-border hover:bg-muted lg:hidden">
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-4 py-2 lg:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 text-sm hover:bg-muted">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

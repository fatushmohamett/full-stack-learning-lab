import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Curriculum } from "@/components/site/Curriculum";
import { Workspace } from "@/components/site/Workspace";
import { Blueprint } from "@/components/site/Blueprint";

const TITLE = "PLP Full Stack 1 — Interactive Specialization Showcase";
const DESC = "Explore the Power Learn Project Full Stack 1 track: curriculum tracker, live CRUD workspace with API & DB inspector, and a capstone planner.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Curriculum />
        <Workspace />
        <Blueprint />
      </main>
      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        Power Learn Project · Full Stack 1 Specialization showcase
      </footer>
    </div>
  );
}

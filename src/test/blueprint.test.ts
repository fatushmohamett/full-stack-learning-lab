import { describe, expect, it } from "vitest";
import { generateChecklist } from "@/lib/blueprint";

const base = { title: "Shop", frontend: "React", backend: "Express", database: "PostgreSQL", auth: "JWT", hosting: "Render", entities: ["users", "orders"], endpoints: ["GET /api/orders"] };

describe("capstone checklist", () => {
  it("adds one database step per entity and one API step per endpoint", () => {
    const g = generateChecklist(base);
    expect(g.find((x) => x.phase.includes("Database"))?.items.filter((i) => i.includes("table"))).toHaveLength(2);
    expect(g.find((x) => x.phase.includes("API"))?.items[0]).toContain("GET /api/orders");
  });
  it("uses collections instead of tables for MongoDB", () => {
    const g = generateChecklist({ ...base, database: "MongoDB" });
    expect(g.find((x) => x.phase.includes("Database"))?.items[0]).toContain("collection");
  });
});

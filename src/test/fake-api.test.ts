import { describe, expect, it } from "vitest";
import { handleRequest, seedDb } from "@/lib/fake-api";

describe("simulated REST API", () => {
  it("POST creates a task with 201 and a new id", () => {
    const { db, response } = handleRequest(seedDb(), { method: "POST", path: "/api/tasks", body: { title: "New" } });
    expect(response.status).toBe(201);
    expect(db.tasks).toHaveLength(4);
    expect(db.tasks.at(-1)?.id).toBe(4);
  });
  it("POST without a title is rejected with 400", () => {
    const { db, response } = handleRequest(seedDb(), { method: "POST", path: "/api/tasks", body: { title: " " } });
    expect(response.status).toBe(400);
    expect(db.tasks).toHaveLength(3);
  });
  it("PUT updates and DELETE removes", () => {
    const a = handleRequest(seedDb(), { method: "PUT", path: "/api/tasks/3", body: { status: "done" } });
    expect(a.response.status).toBe(200);
    expect(a.db.tasks.find((t) => t.id === 3)?.status).toBe("done");
    const b = handleRequest(a.db, { method: "DELETE", path: "/api/tasks/3" });
    expect(b.db.tasks.some((t) => t.id === 3)).toBe(false);
  });
  it("GET a missing task returns 404", () => {
    expect(handleRequest(seedDb(), { method: "GET", path: "/api/tasks/99" }).response.status).toBe(404);
  });
});

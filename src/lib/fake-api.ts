export type TaskStatus = "todo" | "in_progress" | "done";
export type Priority = "low" | "medium" | "high";
export interface Task {
  id: number;
  title: string;
  owner: string;
  status: TaskStatus;
  priority: Priority;
  created_at: string;
}
export interface Db {
  tasks: Task[];
  nextId: number;
}
export type Method = "GET" | "POST" | "PUT" | "DELETE";
export interface ApiRequest {
  method: Method;
  path: string;
  body?: Partial<Omit<Task, "id" | "created_at">>;
  query?: Record<string, string>;
}
export interface ApiResponse {
  status: number;
  statusText: string;
  body: unknown;
}
export interface ApiLogEntry {
  id: number;
  at: string;
  request: ApiRequest;
  response: ApiResponse;
  sql: string;
  ms: number;
}

const STATUS_TEXT: Record<number, string> = {
  200: "OK",
  201: "Created",
  204: "No Content",
  400: "Bad Request",
  404: "Not Found",
};
const res = (status: number, body: unknown): ApiResponse => ({
  status,
  statusText: STATUS_TEXT[status] ?? "",
  body,
});
const STATUSES: TaskStatus[] = ["todo", "in_progress", "done"];
const PRIORITIES: Priority[] = ["low", "medium", "high"];

export const seedDb = (): Db => ({
  nextId: 4,
  tasks: [
    { id: 1, title: "Design REST endpoints for capstone", owner: "Amina", status: "done", priority: "high", created_at: "2026-11-20T09:00:00.000Z" },
    { id: 2, title: "Model users & projects tables", owner: "Brian", status: "in_progress", priority: "medium", created_at: "2026-11-22T10:30:00.000Z" },
    { id: 3, title: "Add JWT auth middleware", owner: "Chen", status: "todo", priority: "high", created_at: "2026-11-25T14:15:00.000Z" },
  ],
});

/** Pure simulated REST handler: returns the new db state, response and the equivalent SQL. */
export function handleRequest(db: Db, req: ApiRequest, now = new Date().toISOString()): { db: Db; response: ApiResponse; sql: string } {
  const match = /^\/api\/tasks(?:\/(\d+))?$/.exec(req.path);
  if (!match) return { db, response: res(404, { error: "Route not found" }), sql: "-- no query" };
  const id = match[1] ? Number(match[1]) : undefined;

  if (req.method === "GET") {
    if (id !== undefined) {
      const t = db.tasks.find((x) => x.id === id);
      return { db, response: t ? res(200, t) : res(404, { error: `Task ${id} not found` }), sql: `SELECT * FROM tasks WHERE id = ${id};` };
    }
    const status = req.query?.["status"];
    const list = status ? db.tasks.filter((t) => t.status === status) : db.tasks;
    return { db, response: res(200, { count: list.length, data: list }), sql: status ? `SELECT * FROM tasks WHERE status = '${status}';` : "SELECT * FROM tasks;" };
  }

  if (req.method === "POST") {
    if (id !== undefined) return { db, response: res(400, { error: "POST must target /api/tasks" }), sql: "-- no query" };
    const title = req.body?.title?.trim() ?? "";
    if (!title) return { db, response: res(400, { error: "title is required" }), sql: "-- validation failed" };
    const task: Task = {
      id: db.nextId,
      title,
      owner: req.body?.owner?.trim() || "Unassigned",
      status: STATUSES.includes(req.body?.status as TaskStatus) ? (req.body?.status as TaskStatus) : "todo",
      priority: PRIORITIES.includes(req.body?.priority as Priority) ? (req.body?.priority as Priority) : "medium",
      created_at: now,
    };
    return {
      db: { tasks: [...db.tasks, task], nextId: db.nextId + 1 },
      response: res(201, task),
      sql: `INSERT INTO tasks (title, owner, status, priority) VALUES ('${task.title}', '${task.owner}', '${task.status}', '${task.priority}');`,
    };
  }

  if (id === undefined) return { db, response: res(400, { error: "id is required" }), sql: "-- no query" };
  const existing = db.tasks.find((x) => x.id === id);
  if (!existing) return { db, response: res(404, { error: `Task ${id} not found` }), sql: `-- id ${id} not found` };

  if (req.method === "PUT") {
    if (req.body?.title !== undefined && !req.body.title.trim()) return { db, response: res(400, { error: "title cannot be empty" }), sql: "-- validation failed" };
    const updated: Task = { ...existing, ...req.body, id, created_at: existing.created_at } as Task;
    const sets = Object.entries(req.body ?? {}).map(([k, v]) => `${k} = '${String(v)}'`).join(", ");
    return {
      db: { ...db, tasks: db.tasks.map((t) => (t.id === id ? updated : t)) },
      response: res(200, updated),
      sql: `UPDATE tasks SET ${sets || "id = id"} WHERE id = ${id};`,
    };
  }

  return { db: { ...db, tasks: db.tasks.filter((t) => t.id !== id) }, response: res(200, { deleted: id }), sql: `DELETE FROM tasks WHERE id = ${id};` };
}

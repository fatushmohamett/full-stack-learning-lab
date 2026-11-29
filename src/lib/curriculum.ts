export type Category = "Frontend" | "Backend" | "Database" | "Security & DevOps";
export interface Lesson { id: string; title: string }
export interface Module {
  id: string;
  number: number;
  title: string;
  category: Category;
  summary: string;
  tags: string[];
  lessons: Lesson[];
}

export const MODULES: Module[] = [
  {
    id: "m1", number: 1, title: "Modern Frontend Engineering", category: "Frontend",
    summary: "Semantic markup, modern CSS layouts and component-driven UIs with React.",
    tags: ["HTML5", "CSS3", "Responsive UI", "JavaScript", "React"],
    lessons: [
      { id: "m1-l1", title: "Semantic HTML5 & accessibility" },
      { id: "m1-l2", title: "Flexbox, Grid & mobile-first CSS" },
      { id: "m1-l3", title: "Modern JavaScript (ES6+, async/await)" },
      { id: "m1-l4", title: "React components, props & state" },
      { id: "m1-l5", title: "Milestone: responsive portfolio site" },
    ],
  },
  {
    id: "m2", number: 2, title: "Backend & RESTful API Design", category: "Backend",
    summary: "Build robust APIs with Node.js/Express or Python/FastAPI.",
    tags: ["Node.js", "Express", "FastAPI", "Middleware", "Errors"],
    lessons: [
      { id: "m2-l1", title: "HTTP, REST verbs & status codes" },
      { id: "m2-l2", title: "Routing & controllers" },
      { id: "m2-l3", title: "Middleware & request validation" },
      { id: "m2-l4", title: "Centralized error handling" },
      { id: "m2-l5", title: "Milestone: CRUD REST API" },
    ],
  },
  {
    id: "m3", number: 3, title: "Database Architecture & CRUD", category: "Database",
    summary: "Model data in SQL and NoSQL, design relationships and write efficient queries.",
    tags: ["SQL", "MySQL/PostgreSQL", "MongoDB", "Relations", "Queries"],
    lessons: [
      { id: "m3-l1", title: "Relational modeling & normalization" },
      { id: "m3-l2", title: "One-to-many & many-to-many relations" },
      { id: "m3-l3", title: "NoSQL documents & schemas" },
      { id: "m3-l4", title: "Joins, indexes & aggregation" },
      { id: "m3-l5", title: "Milestone: API connected to a database" },
    ],
  },
  {
    id: "m4", number: 4, title: "Auth, Security & Deployment", category: "Security & DevOps",
    summary: "Secure your app, protect routes, collaborate with Git and ship to the cloud.",
    tags: ["JWT", "Sessions", "Protected routes", "Git", "Cloud hosting"],
    lessons: [
      { id: "m4-l1", title: "Password hashing & JWT/session auth" },
      { id: "m4-l2", title: "Protected routes & role checks" },
      { id: "m4-l3", title: "Git branching & pull requests" },
      { id: "m4-l4", title: "Env variables & CI/CD" },
      { id: "m4-l5", title: "Milestone: deploy the capstone" },
    ],
  },
];

export const CATEGORIES: Category[] = ["Frontend", "Backend", "Database", "Security & DevOps"];

export function moduleStatus(m: Module, done: Record<string, boolean>): "not_started" | "in_progress" | "completed" {
  const n = m.lessons.filter((l) => done[l.id]).length;
  return n === 0 ? "not_started" : n === m.lessons.length ? "completed" : "in_progress";
}

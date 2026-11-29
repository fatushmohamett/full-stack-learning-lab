export interface BlueprintConfig {
  title: string;
  frontend: string;
  backend: string;
  database: string;
  auth: string;
  hosting: string;
  entities: string[];
  endpoints: string[];
}
export interface ChecklistGroup { phase: string; items: string[] }

export function generateChecklist(c: BlueprintConfig): ChecklistGroup[] {
  const title = c.title.trim() || "Capstone project";
  const sql = !/mongo/i.test(c.database);
  return [
    { phase: "1. Setup", items: [
      `Create a Git repository for "${title}" with main and dev branches`,
      `Scaffold the ${c.frontend} client and ${c.backend} server`,
      "Add .env files and keep secrets out of version control",
    ] },
    { phase: "2. Database", items: [
      ...c.entities.map((e) => sql ? `Create the ${e} table with primary key and timestamps` : `Define the ${e} collection schema with validation`),
      sql ? "Add foreign keys for relationships between entities" : "Decide which data to embed vs. reference",
      `Connect ${c.backend} to ${c.database} and add seed data`,
    ] },
    { phase: "3. API", items: [
      ...c.endpoints.map((e) => `Implement ${e} with validation and correct status codes`),
      "Add centralized error-handling middleware",
      "Test every endpoint with Postman or Thunder Client",
    ] },
    { phase: "4. Auth & security", items: [
      `Implement sign-up and login with ${c.auth}`,
      "Hash passwords with bcrypt before storing them",
      "Protect private routes on both client and server",
    ] },
    { phase: "5. Frontend", items: [
      `Build responsive pages in ${c.frontend} for each entity`,
      "Show loading, empty and error states",
    ] },
    { phase: "6. Deploy", items: [
      `Deploy to ${c.hosting} with production environment variables`,
      "Write a README with setup steps, screenshots and live link",
    ] },
  ];
}

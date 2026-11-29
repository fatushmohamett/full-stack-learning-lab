# Full Stack Learning Lab

Build a clean, modern, and fully responsive full-stack web application showcasing and demonstrating the Power Learn Project (PLP) Full Stack 1 specialization track.



Key features and sections:

1. Header & Hero Section:

- Clean navigation bar with links (Overview, Curriculum, Live Workspace, API & DB Demo, Projects).

- Hero section introducing the Full Stack 1 specialization (building end-to-end web applications from responsive frontend interfaces to REST APIs, database modeling, authentication, and deployment) with quick action buttons ("Explore Modules", "Launch Workspace").



2. Full Stack 1 Curriculum & Progress Tracker:

- Interactive module cards covering core Full Stack 1 pillars:

  * Module 1: Modern Frontend Engineering (HTML5, CSS3, Responsive UI, JavaScript/React)

  * Module 2: Backend & RESTful API Design (Node.js/Express or Python/FastAPI, routing, middleware, error handling)

  * Module 3: Database Architecture & CRUD Operations (SQL & NoSQL schemas, relationships, queries)

  * Module 4: Authentication, Security & Deployment (JWT/session auth, protected routes, Git workflow, cloud hosting)

- Allow users to filter modules by category/status and mark lessons or milestones as "Completed" with an automatic progress bar update saved in local storage.



3. Interactive Full-Stack Workspace (Live CRUD + Simulated REST API & DB Inspector):

- A working full-stack demo workspace where users can create, read, update, filter, and delete project tasks or student capstone entries.

- Include a clean split-view or toggleable "API & Database Inspector" panel that shows the live simulated HTTP request (`GET`, `POST`, `PUT`, `DELETE`), status code (`200 OK`, `201 Created`), JSON payload, and database table state updating in real time as the user interacts with the UI.



4. Capstone Project Blueprint & Checklist:

- A structured project planner section where learners can configure a full-stack capstone project (project title, tech stack selection, database entities, and core endpoints) and generate a ready-to-use implementation checklist.



Design & Technical Standards:

- High-contrast, clean developer-focused aesthetic (modern dark/light theme toggle, crisp typography, clear cards, mobile-first responsiveness).

- Zero broken external image or icon links—use clean inline SVG icons and self-contained state/data so the app works immediately.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://full-stack-learning-lab.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4f6fb5dd-d2da-418c-aa0c-53c3866a8ad0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

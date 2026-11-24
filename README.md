<div align="center">

<img src="https://raw.githubusercontent.com/Studio1HQ/Studio1HQ/main/assets/banners/debug-service.webp" alt="Debug Service Express Demo: A small Express user API with a planted bug for debugging practice" width="100%" />

<br />
<br />

# Debug Service Express Demo

### A small Express user API with a planted bug for debugging practice

A minimal Express service with user routes, controller, service and in-memory store layers. The user lookup contains a deliberate bug, so the repo works as an exercise for debugging with an AI coding agent.

<br />

[![Built by Studio1](https://img.shields.io/badge/Built_by_Studio1-f97316?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNjAgMTYwIiBmaWxsPSJub25lIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMzVDMCAxNi42ODA3IDE0LjA3NDQgMS42NDg0NCAzMiAwLjEyNjk1M1YxNDFINTEuMDUyM0M1Mi40MzA4IDEzNy4zNDQgNTQuNzQ0NiAxMzMuNjg5IDU3Ljk5MzggMTMwLjAzM0M2MS4xNDQ2IDEyNi41MDggNjQuNjg5MiAxMjMuNDQgNjguNjI3NyAxMjAuODI5QzcyLjU2NjIgMTE4LjM0OSA3Ni4zNTY5IDExNi43ODIgODAgMTE2LjEyOVY4Ni43NTQ0Qzc1LjQ3MDggODcuOTI5MiA3MS4zODQ2IDg5LjY5MTkgNjcuNzQxNSA5Mi4wNDE1QzY0IDk0LjUyMjUgNjAuNzUwOCA5Ny40NiA1Ny45OTM4IDEwMC44NTRDNTYuNTM0NSAxMDIuNzIgNTUuMjU0NSAxMDQuNjU5IDU0LjE1MzkgMTA2LjY3MVYwSDEyNUMxNDQuMzMgMCAxNjAgMTUuNjY5OSAxNjAgMzVWMTI1QzE2MCAxNDQuMzMgMTQ0LjMzIDE2MCAxMjUgMTYwSDEyNFYxOEgxMDQuOTQ4QzEwMy41NjkgMjEuNjgxNiAxMDEuMjU1IDI1LjM2MjggOTguMDA2MiAyOS4wNDQ0Qzk0Ljg1NTQgMzIuNTk0MiA5MS4zMTA4IDM1LjY4NDEgODcuMzcyMyAzOC4zMTRDODMuNDMzOCA0MC44MTIgNzkuNjQzMSA0Mi4zODk2IDc2IDQzLjA0NzRWNzIuNjMwNEM4MC41MjkyIDcxLjQ0NzMgODQuNjE1NCA2OS42NzI0IDg4LjI1ODUgNjcuMzA1N0M5MiA2NC44MDc2IDk1LjI0OTIgNjEuODQ5MSA5OC4wMDYyIDU4LjQzMDdDOTkuNDY1NSA1Ni41NTEzIDEwMC43NDUgNTQuNTk4NiAxMDEuODQ2IDUyLjU3MjNWMTYwSDM1QzE1LjY3IDE2MCAwIDE0NC4zMyAwIDEyNVYzNVoiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4K)](https://studio1hq.com)

[More examples](https://github.com/Studio1HQ) &nbsp;·&nbsp; [studio1hq.com](https://studio1hq.com)

</div>

<br />

## Overview

A small Express service that stores users in memory. It is layered the way many real services are, with routes, a controller, a service and a data module, and it contains a planted bug. Use it as a debugging exercise: reproduce the failure, trace it through the layers and fix it, by hand or with an AI coding agent.

The service is intentionally tiny, so the whole request path fits in a few files.

## Features

- **User routes**: `GET /users/:id` fetches a user and `POST /users` creates one.
- **Layered structure**: routes, controller, service and an in-memory `db` module.
- **ES modules**: the project uses `"type": "module"`.
- **A known bug**: `fetchUserById` in `src/services/userService.js` is commented as assuming the id is a number.

## Tech stack

| Layer | Tool |
| --- | --- |
| Runtime | [Node.js](https://nodejs.org) |
| Framework | [Express](https://expressjs.com) 4 |
| Storage | In-memory object (`src/utils/db.js`) |

## Getting started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
git clone https://github.com/Studio1HQ/debug-service.git
cd debug-service
npm install
```

### Run

```bash
npm start
```

The server listens on [http://localhost:3000](http://localhost:3000). Try the routes:

```bash
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Ada"}'
curl http://localhost:3000/users/<id from the previous response>
```

The second request fails. Find out why.

## How it works

```text
src/index.js                       Starts the server
src/server.js                      Express app, JSON body parsing, /users mount, port 3000
src/routes/userRoutes.js           GET /:id and POST /
src/controllers/userController.js  getUser and createUser
src/services/userService.js        fetchUserById and saveUser
src/utils/db.js                    In-memory users array
```

`saveUser` creates a user with `id: Date.now().toString()` and pushes it to the array. `fetchUserById` receives the id from `req.params`, which is always a string, and calls a number method on it. That mismatch is the planted bug.

Users are stored in memory and are lost when the server restarts.

## Resources

- [Express documentation](https://expressjs.com): routing and middleware.

<br />

---

<div align="center">

<a href="https://studio1hq.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Studio1HQ/website/main/brand/studio1-logo-on-dark.svg" />
    <img src="https://raw.githubusercontent.com/Studio1HQ/website/main/brand/studio1-logo-on-light.svg" alt="Studio1" width="160" />
  </picture>
</a>

Built by **[Studio1](https://studio1hq.com)**, the technical content and DevRel partner for devtool teams.<br />
Browse more open-source examples at [github.com/Studio1HQ](https://github.com/Studio1HQ).

[![Website](https://img.shields.io/badge/studio1hq.com-0b0807?style=for-the-badge&logo=googlechrome&logoColor=white)](https://studio1hq.com)
[![Book a call](https://img.shields.io/badge/Book_a_strategy_call-f97316?style=for-the-badge&logo=googlecalendar&logoColor=white)](https://cal.com/studio1/collab)
[![X](https://img.shields.io/badge/%40Studio1HQ-141414?style=for-the-badge&logo=x&logoColor=white)](https://x.com/Studio1HQ)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/studio1hq/)

<sub><a href="https://studio1hq.com">studio1hq.com</a> · Technical content, docs, video and DevRel for devtools</sub>

</div>

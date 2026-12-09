# bi-web-workshop
# BI Web Workshop

A full-stack web development workshop project built with **HTML, CSS, vanilla JavaScript**, and a **Node.js + Express** backend.

## Features

### Frontend (`frontend/`)
- **Home (`index.html`)** — Navigation bar and interactive user profile card with local toggling and random user fetching via the `randomuser.me` API.
- **Manage Users (`manage-users.html`)** — Full CRUD dashboard connected to the Express backend with search by ID, gender filtering, add/edit/delete modals, and random user lookup.
- **Ask Gemini (`ask-gemini.html`)** — Single-file streaming AI chat client using the Gemini API (`localStorage` key storage, SSE streaming, Markdown rendering with `marked` and `DOMPurify`).
- **Codeforces Stats (`codeforces-stats.html`)** — Competitive programming profile analytics with rating history, problem tags, verdict breakdown, and activity heatmap via the Codeforces API and Chart.js.
- **LeetCode Stats (`leetcode-stats.html`)** — LeetCode profile lookup with animated progress rings and difficulty bars.
- **Quip Posts (`quip-posts.html`)** — Micro-post feed with mood cards, tag filtering, favorites, and light/dark mode.

### Backend (`server.js`)
Express server serving static files from `frontend/` and an in-memory REST API:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/users` | Get all users |
| `GET` | `/api/users/randomuser` | Get a random user |
| `GET` | `/api/users/:id` | Get a user by ID |
| `POST` | `/api/users` | Create a new user |
| `PATCH` | `/api/users/:id` | Update a user |
| `DELETE` | `/api/users/:id` | Delete a user |

## Getting Started

```bash
npm install
node server.js
```

Then open `http://localhost:3000` in your browser.

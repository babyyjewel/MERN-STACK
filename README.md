# Job Tracker — MERN Stack

A beginner-friendly, single-page application for tracking job applications. Built with MongoDB, Express, React and Node.js.

## Features
- Add, view, edit and delete applications (CRUD).
- Track company, job role and status: Applied, Interview, Offer or Rejected.
- Store applications in MongoDB.
- Responsive layout, basic validation and API error handling.

## Project structure
```text
MERN-STACK/
├── client/              # React + Vite frontend
│   ├── src/
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/              # Express + Mongoose backend
│   ├── index.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Run locally
Prerequisites: Node.js 22 LTS (or compatible newer version), npm, and a running local MongoDB instance or a MongoDB Atlas connection string.

Clone the repository:
```bash
git clone https://github.com/babyyjewel/MERN-STACK.git
cd MERN-STACK
```

Open a terminal in the project directory:
```bash
cd server
npm install
cp .env.example .env
npm run dev
```
For Windows PowerShell use `Copy-Item .env.example .env` instead of `cp` if needed. If using Atlas, replace `MONGODB_URI` in `.env` with your own connection string; never commit credentials. Keep port 5000 for the development proxy.

Open a second terminal in the project directory:
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173 in your browser.

## REST API
| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/jobs` | List applications |
| POST | `/api/jobs` | Create an application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

Example POST/PUT JSON body:
```json
{"company":"Example Tech","role":"React Developer","status":"Applied"}
```

## Learning goals
Practice React hooks and forms, Express REST routes, MongoDB persistence, and connecting a frontend to a backend using fetch. This starter project was generated with ChatGPT as a learning aid.

## Scope
This is a local, single-user learning project without login or authorization. Do not expose it publicly with personal data until authentication and authorization are added. Possible future features include searching, filtering, authentication and deployment.

# TaskForge Frontend

A production-ready React + TypeScript application that delivers kanban task management, team collaboration, real-time notifications, and analytics dashboards. The UI is built with Material UI, React Router, Redux Toolkit, React Query, and React Hook Form.

## Features

- ✅ Authentication flows (login/signup) with form validation and protected routes
- ✅ Kanban board with drag-and-drop style interactions, filters, and task creation modal
- ✅ Real-time notification center with websocket fallback + unread counts
- ✅ Team collaboration widgets (chat, availability, upcoming tasks)
- ✅ Project analytics dashboard with charts, metrics, and risk indicators
- ✅ Global state with Redux Toolkit + server state via React Query
- ✅ Error boundaries, responsive layouts, and Material UI theming
- ✅ Jest + React Testing Library unit tests and MSW-ready API layer
- ✅ Dockerfile for containerized builds and deployment

## Tech Stack

- React 18, TypeScript, Vite
- Material UI, notistack
- React Router v7
- Redux Toolkit + React Query
- React Hook Form + Zod validation
- Axios-based API client with env-driven configuration
- Recharts for analytics visualization
- Jest + React Testing Library

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`. Edit `.env.development` (copy from `.env.example`) to point to your FastAPI backend.

### Environment Variables

Create `.env` or `.env.development` with:

```
VITE_API_URL=http://localhost:8000/api
VITE_WS_URL=ws://localhost:8000/ws/notifications
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Execute Jest unit tests |
| `npm run test:watch` | Watch mode for tests |
| `npm run test:coverage` | Generate coverage report |

## Testing

Jest is configured with `@testing-library/react` helpers in `src/test-utils.tsx`. Run `npm run test` or `npm run test:coverage`.

## Docker

Build and run the optimized production image:

```bash
cd frontend
docker build -t taskforge-frontend .
docker run -p 4173:4173 taskforge-frontend
```

The container builds the Vite bundle and serves it via Nginx.

## Project Structure

```
src/
├── components/        # Reusable UI (kanban, analytics, layout, forms)
├── pages/             # Route-level screens
├── routes/            # Router + protected routes
├── store/             # Redux store + slices + typed hooks
├── services/          # API client + domain services (auth/board/analytics)
├── hooks/             # Custom hooks (auth, notifications, board data)
├── config/            # Environment helpers
├── theme/             # Material UI theme
├── utils/             # Formatters + mock data
└── types/             # Shared TypeScript models
```

## Production Hardening Checklist

- Connect to the FastAPI backend by updating `VITE_API_URL`/`VITE_WS_URL`
- Wire Redux actions/mutations to live endpoints inside `services`
- Expand test coverage for new features
- Configure CI (lint + test + build) before deploying

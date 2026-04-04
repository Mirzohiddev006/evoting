# 🗳 EVote — Electronic Voting System Frontend

A production-ready frontend for an Electronic Voting System built with React + TypeScript.

## 🚀 Tech Stack
- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (utility-first styling + CSS variables for theming)
- **React Router v7** (lazy-loaded pages, role-based guards)
- **@tanstack/react-query** (server state, polling for live results)
- **Zustand** (auth + theme state with persistence)
- **React Hook Form** + **Zod** (form validation)
- **Recharts** (Pie, Bar, Area charts)
- **jsPDF** (PDF export)
- **react-hot-toast** (notifications)
- **lucide-react** (icons)

## 📁 Project Structure
```
src/
  api/          # axios client + auth/polls/votes/users APIs
  components/
    ui/          # Button, Input, Card, Badge, Modal, Skeleton...
    shared/      # Navbar, PollCard, MetricCard, RouteGuards
  lib/           # utils, mockData
  pages/
    auth/        # Login, Register
    user/        # Dashboard, PollDetail, Results, Profile
    admin/       # AdminDashboard, Polls, PollForm, Users, Stats
  store/         # authStore (Zustand), themeStore
  types/         # TypeScript interfaces
```

## 🔑 Demo Accounts
| Role  | Email               | Password    |
|-------|---------------------|-------------|
| Admin | alice@example.com   | any 6+ chars |
| User  | bob@example.com     | any 6+ chars |

## ✨ Features
- **Auth**: JWT login/register, route guards (admin/user roles)
- **Dashboard**: Active polls grid, search + filter by status
- **Voting**: Single-option vote, duplicate vote prevention
- **Live Results**: Auto-refreshes every 10s, pie + bar charts + progress bars
- **Admin Panel**: CRUD polls, start/stop, manage users, promote to admin
- **PDF Export**: Export results as PDF via jsPDF
- **Dark/Light Mode**: Persisted theme toggle
- **Responsive**: Mobile-first design

## 🛠 Development
```bash
npm install
npm run dev
```

## 🏗 Production Build
```bash
npm run build
```

## 🔌 Backend Integration
Replace mock API functions in `src/api/*.api.ts` with real Axios calls using the `apiClient` instance from `src/api/client.ts`. JWT token injection and 401 handling are already wired.

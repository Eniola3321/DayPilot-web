# DayPilot AI — Frontend Client

A clean, responsive, ChatGPT-inspired personal productivity assistant built with **React.js**, **Vite**, **Tailwind CSS**, and **JavaScript**.

---

## 🌟 Overview

**DayPilot AI** combines natural language AI assistance with four core productivity tools:
1. **AI Chat Hub**: Natural language assistant powered by Google Gemini via the Express backend.
2. **Daily Planner**: Task management with priorities, categories, due dates, and automated AI daily schedule generation.
3. **Study Assistant**: Academic comprehension booster that explains complex topics, generates revision quiz questions, builds study roadmaps, and saves study notes.
4. **Business Assistant**: Income and expense tracking ledger with gross sales, operating costs, net profit, and AI financial assessment.
5. **Smart Reminders**: Alert manager with upcoming, overdue, and completed status tracking.

---

## 🛠️ Technology Stack

- **Framework**: React 19 (JavaScript)
- **Bundler & Dev Server**: Vite 8
- **Styling**: Tailwind CSS v4 with `@tailwindcss/vite`
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Markdown Rendering**: React Markdown

---

## 📁 Project Structure

```
daypilot-frontend/
├── public/
├── src/
│   ├── assets/                 # Brand icons and images
│   ├── components/
│   │   ├── business/           # Business Assistant form & transaction cards
│   │   │   ├── BusinessRecordForm.jsx
│   │   │   └── BusinessRecordList.jsx
│   │   ├── chat/               # ChatGPT-inspired conversation components
│   │   │   ├── ChatInput.jsx
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   └── SuggestionPrompts.jsx
│   │   ├── common/             # Reusable UI library
│   │   │   ├── Button.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── layout/             # Application shell & drawer
│   │   │   ├── Header.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   ├── MobileSidebar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── planner/            # Daily Planner task components
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── reminders/          # Smart reminder cards & forms
│   │   │   ├── ReminderForm.jsx
│   │   │   └── ReminderList.jsx
│   │   └── study/              # Study prompt and AI result components
│   │       ├── StudyForm.jsx
│   │       └── StudyResult.jsx
│   ├── context/
│   │   └── AuthContext.jsx     # Google OAuth & session management
│   ├── hooks/
│   │   └── useAuth.js          # Authentication hook
│   ├── pages/
│   │   ├── Business.jsx        # Business ledger & AI insights
│   │   ├── Chat.jsx            # Natural language AI conversation hub
│   │   ├── Login.jsx           # Clean Google OAuth login page
│   │   ├── Overview.jsx        # Personalized dashboard & quick stats
│   │   ├── Planner.jsx         # Daily planner & AI daily schedule
│   │   ├── Reminders.jsx       # Alert scheduler & filters
│   │   ├── Settings.jsx        # User profile, preferences & sign out
│   │   └── Study.jsx           # Study tutor & saved notes
│   ├── services/
│   │   ├── aiService.js        # AI planning, study & business endpoints
│   │   ├── api.js              # Centralized Axios client & interceptors
│   │   ├── authService.js      # Auth & Google OAuth service
│   │   ├── businessService.js  # Business transactions & summaries
│   │   ├── reminderService.js  # Reminders CRUD
│   │   ├── studyService.js     # Saved notes CRUD
│   │   └── taskService.js      # Tasks CRUD
│   ├── utils/
│   │   ├── formatCurrency.js   # Localized currency formatting
│   │   └── formatDate.js       # Date, time & relative time helpers
│   ├── App.jsx                 # Routing configuration
│   ├── index.css               # Tailwind CSS theme & custom scrollbars
│   └── main.jsx                # Application root entry
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
# Backend API Base URL
VITE_API_URL=http://localhost:3800
```

> **Security Note**: Never place Google client secrets, MongoDB connection strings, or JWT secrets in the frontend environment file.

---

## 🚀 Local Development Setup

### 1. Prerequisites
- Node.js `v18+` (recommended `v20` or `v22`)
- npm `v9+`
- DayPilot backend running (default port `3800`)

### 2. Installation
```bash
# Navigate to the frontend directory
cd DayPilot-Web

# Install dependencies
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## 🔒 Authentication Flow (Google OAuth)

1. The user visits `/login` and clicks **Continue with Google**.
2. The browser is directed to the backend endpoint `${VITE_API_URL}/api/v1/auth/google`.
3. Google handles authentication and redirects back to backend callback `${VITE_API_URL}/api/v1/auth/google/callback`.
4. The backend verifies the user, generates a JWT token, and redirects to frontend `${FRONTEND_REDIRECT_URI}?token=<JWT_TOKEN>`.
5. `AuthContext` detects the token in the URL query string, securely saves it to `localStorage`, strips the token query parameter from the browser history for clean URL presentation, and invokes `GET /api/v1/auth/me` to authenticate the user.
6. The Axios request interceptor attaches `Authorization: Bearer <token>` to all subsequent API requests.
7. If any request returns a `401 Unauthorized`, the interceptor clears the token and triggers automatic logout.

---

## 📡 Backend Endpoints Used

| Feature | Method | Endpoint | Description |
|---|---|---|---|
| **Auth** | `GET` | `/api/v1/auth/google` | Initiates Google OAuth consent flow |
| **Auth** | `GET` | `/api/v1/auth/me` | Fetches authenticated user profile |
| **Auth** | `POST` | `/api/v1/auth/logout` | Ends backend session |
| **Tasks** | `GET` | `/api/v1/tasks` | Retrieves user tasks (supports `priority`, `category`, `completed`, `search`) |
| **Tasks** | `POST` | `/api/v1/tasks` | Creates a new task |
| **Tasks** | `PATCH` | `/api/v1/tasks/:id` | Updates task title, description, priority, category, dueDate, completed |
| **Tasks** | `DELETE` | `/api/v1/tasks/:id` | Deletes a task by ID |
| **AI Planner** | `POST` | `/api/v1/plans/generate-plan` | Analyzes pending tasks and generates time-blocked schedule |
| **AI Planner** | `GET` | `/api/v1/plans` | Retrieves saved daily schedules |
| **AI Planner** | `GET` | `/api/v1/plans/:id` | Retrieves single plan by ID |
| **Study** | `POST` | `/api/v1/study/explain` | Generates AI topic explanation (`topic`, `level`, `notes`) |
| **Study** | `POST` | `/api/v1/study/questions` | Generates 5 revision quiz questions (`topic`, `content`) |
| **Study** | `POST` | `/api/v1/study/plans` | Generates structured study roadmap (`topic`, `availableHours`) |
| **Study Notes** | `GET` | `/api/v1/study/notes` | Retrieves saved study notes |
| **Study Notes** | `POST` | `/api/v1/study/notes` | Saves study note with AI explanation and questions |
| **Study Notes** | `DELETE` | `/api/v1/study/notes/:id` | Deletes study note by ID |
| **Business** | `GET` | `/api/v1/business/records` | Retrieves records (supports `type`, `category`, `startDate`, `endDate`) |
| **Business** | `POST` | `/api/v1/business/records` | Logs new transaction (`type`, `title`, `amount`, `currency`, `category`, `transactionDate`) |
| **Business** | `GET` | `/api/v1/business/summary` | Calculates total sales, expenses, and net profit |
| **Business** | `POST` | `/api/v1/business/insights` | Generates AI business intelligence assessment |
| **Business** | `DELETE` | `/api/v1/business/records/:id` | Deletes a business record by ID |
| **Reminders** | `GET` | `/api/v1/reminders` | Retrieves reminders (supports `upcoming`, `overdue`, `completed`) |
| **Reminders** | `POST` | `/api/v1/reminders` | Creates a new reminder (`title`, `description`, `remindAt`) |
| **Reminders** | `PATCH` | `/api/v1/reminders/:id` | Updates reminder date, title, or completion status |
| **Reminders** | `DELETE` | `/api/v1/reminders/:id` | Deletes a reminder by ID |

---

## 🔍 Missing or Incompatible Backend Features & Handled Deviations

1. **General Conversational Chat Endpoint**:
   - The backend does not expose a free-form `POST /api/v1/chat` endpoint.
   - **Frontend Solution**: DayPilot AI's chat acts as an intelligent assistant hub that maps user prompts and intents to the backend's specialized Gemini AI endpoints (`/plans/generate-plan`, `/study/explain`, `/study/questions`, `/study/plans`, `/business/insights`) with direct action links to view and manage generated items in their respective tools.
2. **Business Record Editing**:
   - The backend `business.routes.ts` does not implement a `PATCH /records/:id` endpoint (only `POST`, `GET`, `DELETE`).
   - **Frontend Solution**: Full create and delete operations are implemented without attempting non-existent update requests.
3. **User Preferences Update Endpoint**:
   - The backend user model has a `preferences` field (`timezone`, `dailyGoal`), but no dedicated update route is implemented in `userRoute.ts` or `auth.routes.ts`.
   - **Frontend Solution**: Display user preferences cleanly in the Settings page and fall back gracefully to browser local timezone and default goals.

---

## 🚢 Deployment Instructions

### Deploying on Vercel

1. Push your code to GitHub.
2. In the [Vercel Dashboard](https://vercel.com), click **Add New Project** and select your repository.
3. Set the **Framework Preset** to **Vite**.
4. Set the **Root Directory** to `DayPilot-Web` (if within a monorepo).
5. In **Environment Variables**, add:
   ```
   VITE_API_URL=https://your-backend-domain.com
   ```
6. Click **Deploy**.
7. In your backend `.env`, update `FRONTEND_REDIRECT_URI` and `CLIENT_URL` to match your Vercel deployment URL (e.g. `https://daypilot.vercel.app`).

### Deploying on Render (Static Site)

1. In the [Render Dashboard](https://dashboard.render.com), click **New +** and choose **Static Site**.
2. Connect your GitHub repository.
3. Configure settings:
   - **Root Directory**: `DayPilot-Web`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add the **Environment Variable**:
   ```
   VITE_API_URL=https://your-backend-api.onrender.com
   ```
5. In **Redirects / Rewrites**, add a rewrite rule for Single-Page Application (SPA) routing:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Action**: `Rewrite`
6. Click **Create Static Site**.
7. Update `FRONTEND_REDIRECT_URI` on your backend Render service to match your frontend static site URL.

---

## 📄 License
MIT

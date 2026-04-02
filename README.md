# Task Management Dashboard (Frontend)

This is the frontend component of the Lead Web Task Management application. It is a React-based single-page application built using Vite, Tailwind CSS, and Shadcn UI components.

## Features

- **User Authentication:** Secure login and registration flows.
- **Task Management:** Create, view, update, and delete tasks.
- **Filtering & Pagination:** Efficiently search through tasks, sort them by priority or status, and navigate through paginated results.
- **Responsive Navigation:** Interactive and responsive sidebar UI.

## Prerequisites

- Node.js (v18 or higher recommended)
- The backend API server must be running (defaults to `http://localhost:5001/api`).

## Getting Started

### 1. Install Dependencies
Navigate into the frontend directory and install the necessary modules:
```bash
npm install
```

### 2. Start the Development Server
Run Vite's development server to launch the frontend:
```bash
npm run dev
```

By default, the server runs on `http://localhost:8080` or `http://localhost:8081` (depending on availability). Open your browser and navigate to the provided local URL to view the application.

## Project Structure

- `src/components/` - Contains all reusable UI components (form elements, modals, standard Shadcn UI components).
- `src/lib/` - Utility functions including the central API request handler (`api.ts`).
- `src/pages/` - Includes top-level layout pages like `Dashboard.tsx`.

## Connecting to the Backend

If your backend is running on a port other than `5001`, ensure you update the `API_BASE` configuration in `src/lib/api.ts`:
```typescript
const API_BASE = "http://localhost:5001/api"; 
```

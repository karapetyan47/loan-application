# Loan Application

A multi-step loan application built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **React 19** + **TypeScript** — UI framework
- **Vite** — Build tool with HMR
- **Tailwind CSS v4** — Styling
- **Zustand** — State management
- **React Hook Form** + **Zod** — Form handling & validation
- **TanStack React Query** — Server state management
- **React Router v7** — Client-side routing
- **i18next** — Internationalization (EN / RU)
- **vite-plugin-pwa** — Service Worker for API caching

## Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

The project uses a `.env` file at the root. Default values:

```env
VITE_APP_SERVER_URL='https://dummyjson.com'
VITE_CACHE_NAME='api-cache-v1'
VITE_APP_PORT=5173
VITE_APP_PREVIEW_PORT=4173
```

| Variable                | Description                                                      |
| ----------------------- | ---------------------------------------------------------------- |
| `VITE_APP_SERVER_URL`   | API base URL for all HTTP requests                               |
| `VITE_CACHE_NAME`       | Service Worker cache bucket name. Bump to invalidate cached data |
| `VITE_APP_PORT`         | Dev server port                                                  |
| `VITE_APP_PREVIEW_PORT` | Preview server port                                              |

### 3. Run in development mode

```bash
npm run dev
```

Opens at `http://localhost:5173` (or the port configured in `.env`).

> **Note:** The Service Worker is enabled in dev mode via `vite-plugin-pwa` dev options, but for full cache testing use preview mode.

### 4. Build for production

```bash
npm run build
```

This runs TypeScript compilation (`tsc -b`) followed by Vite build. Output goes to `dist/`.

### 5. Run in preview mode (production build)

```bash
npm run build
npm run preview
```

Opens at `http://localhost:4173`. This serves the production bundle and is the best way to test the Service Worker caching behavior.

## Available Scripts

| Script              | Description                         |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start dev server with HMR           |
| `npm run build`     | Type-check and build for production |
| `npm run preview`   | Serve the production build locally  |
| `npm run typecheck` | Run TypeScript type-checking only   |
| `npm run lint`      | Run ESLint                          |
| `npm run lint:fix`  | Run ESLint with auto-fix            |
| `npm run format`    | Format all files with Prettier      |

## Project Structure

```
src/
├── components/          # UI components (Atomic Design)
│   ├── atoms/           # Button, Input, Select, Slider, etc.
│   ├── molecules/       # FormField, StepIndicator
│   ├── organisms/       # PersonalDataForm, AddressEmploymentForm, etc.
│   └── templates/       # FormStepperLayout, GlobalLayout, ErrorBoundary
├── core/                # App-wide configuration
│   ├── envs/            # Environment variables
│   ├── httpClient/      # React Query client setup
│   └── serviceWorker/   # SW registration
├── helpers/             # Utility functions (formatCurrency)
├── hooks/               # Custom React hooks
│   └── api/
│       ├── query/       # useWorkplaces (GET categories)
│       └── mutation/    # useRequestLoan (POST loan application)
├── i18n/                # Internationalization config & locales
├── schemas/             # Zod validation schemas
├── services/            # HTTP services
│   ├── HttpService/     # Abstract base HTTP class
│   ├── DummyJsonService/# Concrete API implementation
│   └── StorageService/  # LocalStorage wrapper
├── stores/              # Zustand stores
│   ├── loanApplicationStore/  # Form data & step validation
│   └── themeStore/            # Dark/light theme
├── service-worker.ts    # Service Worker (API cache)
├── main.tsx             # Entry point
├── App.tsx              # Root component & routing
└── index.css            # Global styles & design tokens
```

## Test Cases

### Form Flow

| #   | Test Case                                  | Steps                                                 | Expected Result                                        |
| --- | ------------------------------------------ | ----------------------------------------------------- | ------------------------------------------------------ |
| 1   | **Complete happy path**                    | Fill step 1 → step 2 → step 3 → submit                | Success modal appears with name and loan details       |
| 2   | **Validation on step 1**                   | Leave required fields empty, click Next               | Inline error messages shown for each field             |
| 3   | **Phone mask**                             | Type digits into the phone field                      | Input is auto-formatted as `0XXX XXX XXX`              |
| 4   | **Step skipping prevention**               | Navigate directly to `/step/3` without filling step 1 | Redirected to step 1 (last valid step)                 |
| 5   | **Back navigation preserves data**         | Fill step 1, go to step 2, click Back                 | Step 1 form is pre-filled with previously entered data |
| 6   | **Back from step 2 preserves step 2 data** | Partially fill step 2, click Back, then Next again    | Step 2 form retains the data you entered               |

### API & Error Handling

| #   | Test Case                  | Steps                                 | Expected Result                                       |
| --- | -------------------------- | ------------------------------------- | ----------------------------------------------------- |
| 7   | **Workplaces load**        | Navigate to step 2                    | Workplace dropdown populates with categories from API |
| 8   | **Workplaces error state** | Simulate network error or bad API URL | Error message shown with "Retry?" link                |
| 9   | **Loan submission error**  | Simulate failed POST request          | Toast notification: "Oops! Something went wrong"      |

### Service Worker (test in preview mode)

| #   | Test Case              | Steps                                                               | Expected Result                                   |
| --- | ---------------------- | ------------------------------------------------------------------- | ------------------------------------------------- |
| 10  | **SW registration**    | Open DevTools → Application → Service Workers                       | Service worker is registered and active           |
| 11  | **API cache hit**      | Load step 2 (categories), reload page, check Network tab            | Categories served from SW cache (faster response) |
| 12  | **Offline support**    | Load step 2 once, go offline (DevTools → Network → Offline), reload | Categories still load from cache                  |
| 13  | **Cache invalidation** | Change `VITE_CACHE_NAME` in `.env`, rebuild and reload              | Old cache is deleted, new cache is created        |

### Internationalization

| #   | Test Case                | Steps                                   | Expected Result                 |
| --- | ------------------------ | --------------------------------------- | ------------------------------- |
| 14  | **Switch to Russian**    | Select "Русский" from language dropdown | All UI text switches to Russian |
| 15  | **Language persistence** | Switch language, refresh page           | Selected language is preserved  |

### Theming

| #   | Test Case                   | Steps                                 | Expected Result                                        |
| --- | --------------------------- | ------------------------------------- | ------------------------------------------------------ |
| 16  | **Toggle dark mode**        | Click the theme toggle icon in header | UI switches between light and dark themes              |
| 17  | **Theme persistence**       | Toggle theme, refresh page            | Selected theme is preserved                            |
| 18  | **OS preference detection** | Clear localStorage, use OS dark mode  | App auto-detects and applies dark theme on first visit |

### LocalStorage Persistence

| #   | Test Case                    | Steps                                   | Expected Result                                  |
| --- | ---------------------------- | --------------------------------------- | ------------------------------------------------ |
| 19  | **Data persists on refresh** | Fill step 1, refresh the page           | Form data is restored from localStorage          |
| 20  | **Reset clears storage**     | Complete the flow, click Close on modal | All stored data is cleared, redirected to step 1 |

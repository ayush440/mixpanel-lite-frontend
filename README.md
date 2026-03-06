# Mixpanel Lite

A lightweight analytics dashboard built with React and TypeScript.

## Setup and Run Instructions

1.  **Install dependencies**:
    ```bash
    pnpm install
    ```

2.  **Run in development mode**:
    ```bash
    pnpm dev
    ```

3.  **Build for production**:
    ```bash
    pnpm build
    ```

4.  **Run tests**:
    ```bash
    pnpm test
    ```

## Features

- **Mock Authentication**: Secure login using `editor@demo.com` / `password123`.
- **Protected Routes**: Dashboard is accessible only to authenticated users.
- **URL-based State**: Filters are synced with the URL search parameters for shareable views.
- **Data Visualization**: Interactive time-series charts using Recharts.
- **Top-N Analysis**: Breakdown table showing distribution across various dimensions (State, City, Store ID, Device ID).
- **CSV Export**: Export filtered table data to CSV format.
- **Deterministic Mock Data**: All data is generated locally using a seeded random generator, ensuring consistency across refreshes.
- **Simulated Real-world Conditions**: Artificial latency (300ms) and random error simulation (10% probability).

## Implementation Details

### No-Backend Approach
The application uses deterministic utility functions (`src/utils/dataGenerator.ts`) to generate data on-the-fly based on filter parameters. This ensures that the same filters always produce the same data without needing a database.

### Authentication
Authentication is managed using **Zustand** with the `persist` middleware, storing the auth state in `localStorage`. Protected routes are implemented using a wrapper component in `src/App.tsx`.

### URL State Management
Filter values (`projectId`, `from`, `to`, `event`, `breakdown`) are stored in URL search parameters using `react-router-dom`'s `useSearchParams`. This makes the dashboard views fully shareable and persistent across refreshes.

### State and Data Modeling
- **Auth State**: Managed by Zustand (`src/hooks/useAuth.ts`).
- **Dashboard State**: Managed locally in the `Dashboard` component, derived from URL parameters.
- **Data Models**: Defined in `src/utils/dataGenerator.ts` and `src/fixtures/index.ts`.

## Trade-offs and Assumptions

- **Local Storage for Auth**: Used for simplicity in this lite version. In a production app, HTTP-only cookies and proper JWT validation would be used.
- **Client-side CSV Generation**: Suitable for small to medium datasets. For very large datasets, this would ideally be handled on the server.
- **Simulated Errors**: Added a 10% error probability to demonstrate error handling UI. Users can click "Refresh" to retry.
- **Tailwind CSS**: Used for rapid UI development and clean styling.

## Time Spent
- Setup & Scaffolding: 20 mins
- Auth & Routing: 20 mins
- Data Generation Logic: 30 mins
- UI Components & Charts: 40 mins
- URL State & CSV Export: 20 mins
- Testing & Docs: 30 mins
- **Total**: ~3 hours


# Job Application Tracker Pro

Job Application Tracker Pro is a production-style React frontend for managing a job search pipeline. It helps job seekers track applications, interview stages, rejections, offers, contacts, notes, salary information, and analytics in a polished SaaS dashboard interface.

## Tech Stack

- React.js with functional components
- React Router DOM for routed pages
- Bootstrap 5 for form and button foundations
- Context API with `useReducer` for application state
- Local Storage for browser persistence
- Chart.js with `react-chartjs-2` for analytics
- Vite for fast local development and production builds
- Lucide React for professional interface icons

## Features

### Login

The app includes a frontend login flow:

- Sign in with name, email, and password
- Validates email format and minimum password length
- Stores the signed-in user in Local Storage
- Protects dashboard, application list, and detail routes
- Provides a sidebar user chip and logout button

This is intentionally local-only authentication for a frontend project. A production backend could replace the current Local Storage session with API-backed authentication later.

### Dashboard

The dashboard summarizes the health of the job search with:

- Total applications
- Interviews scheduled
- Rejections
- Offers received
- Offer success rate
- Status distribution chart
- Monthly applications chart
- Recent application activity

### Applications Management

The applications page supports complete CRUD workflows:

- Add a new application
- Edit existing application details
- Delete an application
- View a dedicated details page
- Track company, role, status, date, location, salary, contact details, job URL, and notes

### Search and Filtering

Users can quickly narrow the pipeline by:

- Searching by company name
- Filtering by application status
- Filtering by role
- Resetting all filters

### Status Workflow

Each application can move through these statuses:

- Applied
- Interview Scheduled
- Technical Round
- HR Round
- Rejected
- Offer Received

### Form Validation

The application form validates important fields before saving:

- Company is required
- Role is required
- Status must be valid
- Applied date is required
- Contact email must be a valid email address when provided
- Job URL must start with `http://` or `https://` when provided
- Salary cannot be negative

### Toast Notifications

The app shows toast notifications when users add, update, or delete an application. Toasts are managed through a dedicated Context API provider.

### Empty and Loading States

The interface includes user-friendly states for:

- No applications yet
- No applications matching filters
- Saving an application
- Missing detail pages
- Unknown routes

### Responsive Design

The UI adapts across desktop, tablet, and mobile:

- Sidebar collapses into a compact top navigation on smaller screens
- Metric cards reflow into fewer columns
- Charts stack vertically
- Tables support horizontal scrolling on narrow devices
- Forms and modal actions become mobile-friendly

## Project Structure

```text
src/
 ├── components/
 │   ├── auth/
 │   │   └── ProtectedRoute.jsx
 │   ├── applications/
 │   │   ├── ApplicationFilters.jsx
 │   │   ├── ApplicationForm.jsx
 │   │   ├── ApplicationModal.jsx
 │   │   └── ApplicationTable.jsx
 │   ├── dashboard/
 │   │   └── DashboardCharts.jsx
 │   ├── layout/
 │   │   └── AppShell.jsx
 │   └── ui/
 │       ├── EmptyState.jsx
 │       ├── LoadingState.jsx
 │       ├── MetricCard.jsx
 │       ├── PageHeader.jsx
 │       ├── StatusBadge.jsx
 │       └── ToastContainer.jsx
 ├── context/
 │   ├── ApplicationContext.jsx
 │   ├── AuthContext.jsx
 │   └── ToastContext.jsx
 ├── hooks/
 │   └── useApplicationFilters.js
 ├── pages/
 │   ├── ApplicationDetailsPage.jsx
 │   ├── ApplicationsPage.jsx
 │   ├── DashboardPage.jsx
 │   ├── LoginPage.jsx
 │   └── NotFoundPage.jsx
 ├── services/
 │   └── storageService.js
 ├── utils/
 │   ├── analytics.js
 │   ├── constants.js
 │   ├── formatters.js
 │   └── validators.js
 ├── App.jsx
 ├── main.jsx
 └── styles.css
```

## Architecture

### State Management

Application records are managed in `ApplicationContext.jsx` with React Context and `useReducer`. The context exposes:

- `applications`
- `addApplication`
- `updateApplication`
- `deleteApplication`
- `getApplicationById`

This keeps page components focused on user interaction instead of state mutation details.

`AuthContext.jsx` manages the local signed-in user, exposes login/logout actions, and powers protected routes through `ProtectedRoute.jsx`.

### Persistence

`storageService.js` handles Local Storage reads and writes. On first load, the app uses sample data so the dashboard immediately demonstrates real product behavior. After users make changes, the app persists their data in the browser under a namespaced storage key.

The same service stores the local user session under a separate namespaced key.

### Analytics

`analytics.js` calculates dashboard metrics and chart datasets from the application list. This keeps Chart.js components presentation-focused.

### Filtering

`useApplicationFilters.js` owns filter state and derives the filtered application list. It also builds the role filter options dynamically from existing applications.

### Validation

`validators.js` centralizes form validation rules so form behavior remains predictable and testable.

### UI Components

Shared components such as `MetricCard`, `StatusBadge`, `PageHeader`, `EmptyState`, and `ToastContainer` keep the interface consistent and reusable.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Routes

- `/login` - Local sign-in page
- `/dashboard` - Analytics and summary dashboard
- `/applications` - Application CRUD, search, and filters
- `/applications/:id` - Detailed view for one application

## Product Notes

Job Application Tracker Pro is intentionally designed like a real job seeker workspace:

- It starts with meaningful sample records so the experience is useful immediately.
- It supports the complete job application lifecycle from applied to offer.
- It stores data locally so users can refresh and return without a backend.
- It uses professional dashboard patterns that scale beyond the demo data.

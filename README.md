# Cliniq — Clinic Appointment Management

Cliniq is a responsive clinic appointment management application designed for front desk staff to manage customer appointments, monitor appointment statuses, and prevent scheduling conflicts.

This project was developed as a frontend technical assessment.

## Live Demo

https://cliniq.vercel.app/

## Features

### Appointment Management

- View appointments sorted by date and start time.
- Search appointments by customer name or phone number.
- Filter appointments by date and status.
- Create new appointments with inline validation.
- Automatically calculate appointment end times based on treatment duration.
- Prevent overlapping appointments for the same doctor.
- Manage appointment status transitions.
- Confirm appointment cancellation before updating the status.

### Dashboard and User Experience

- Appointment summary cards.
- Responsive desktop table and mobile card layouts.
- Desktop dialog and mobile bottom sheet.
- Loading, empty, and API error states.
- Success and error notifications.
- Persistent mock data using localStorage.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| shadcn/ui | UI components |
| Base UI | Accessible UI primitives |
| Lucide React | Icons |
| TanStack Query | Data fetching and mutation management |
| React Hook Form | Form state management |
| Zod | Schema validation |
| MSW | Mock REST API |
| Vitest | Unit testing |

## Getting Started

### Prerequisites

- Node.js 22.13+ (22.x) or Node.js 24
- npm

### Installation

```bash
git clone https://github.com/Khantapat-dev/cliniq-appointment-management.git
cd cliniq-appointment-management
npm ci
```

### Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Available Scripts

| Command | Description |
|---|---|
| npm run dev | Start the development server |
| npm run build | Create a production build |
| npm run start | Start the production server |
| npm run lint | Run ESLint |
| npm run typecheck | Check TypeScript types |
| npm run test | Run unit tests |
| npm run test:watch | Run unit tests in watch mode |

## Application Architecture

```text
UI Components
      |
Custom Hooks / TanStack Query
      |
API Service Layer
      |
MSW Mock API
      |
Business Validation
      |
Mock Database / localStorage
```

The application separates UI rendering, data fetching, API communication, business rules, and data persistence.

Business validation functions are shared between the appointment form and mock API handlers to reduce duplicated logic and maintain consistent behavior.

## Mock API

The application uses Mock Service Worker (MSW) to intercept HTTP requests and simulate a REST API.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/appointments | Retrieve appointments |
| GET | /api/doctors | Retrieve doctors |
| GET | /api/treatments | Retrieve treatments |
| POST | /api/appointments | Create an appointment |
| PATCH | /api/appointments/:id | Update appointment status |

Mock data is persisted in browser localStorage.

No external backend, database server, or environment variables are required.

## Business Rules

### Appointment Validation

- Customer name is required.
- Phone numbers must contain exactly 10 digits and start with 0.
- Appointments cannot be scheduled in the past.
- Clinic operating hours are 10:30–19:30.
- Appointment end times must not exceed closing time.
- End times are calculated using treatment duration.
- A doctor cannot have overlapping active appointments.
- Cancelled appointments do not block available time slots.
- Adjacent appointments are allowed.

All scheduling rules use the Asia/Bangkok time zone.

### Overlap Detection

Two appointment intervals overlap when:

```ts
newStart < existingEnd && newEnd > existingStart
```

This approach uses half-open time intervals, allowing one appointment to start exactly when another appointment ends.

### Appointment Status Workflow

```mermaid
flowchart LR
    Pending --> Confirmed
    Confirmed --> Arrived
    Pending --> Cancelled
    Confirmed --> Cancelled
```

Arrived and cancelled appointments are treated as terminal states.

Cancellation requires user confirmation.

## Testing

Run all unit tests:

```bash
npm run test
```

The test suite covers:

- Identical and overlapping appointment intervals.
- Fully contained and enclosing intervals.
- Adjacent appointment boundaries.
- Different doctors and appointment dates.
- Cancelled appointments.
- Past appointment dates and times.
- Clinic operating hours.
- Invalid doctor and treatment references.
- Phone number and form schema validation.

Time-dependent validation tests use a fixed reference date to ensure deterministic results.

### Test Results

All 32 unit tests passed successfully during local development.

| Test Suite | Tests | Result |
|---|---:|---|
| Appointment Overlap | 13 | Passed |
| Business Validation | 11 | Passed |
| Schema Validation | 8 | Passed |
| **Total** | **32** | **Passed** |

Run tests in watch mode:

```bash
npm run test:watch
```

## Error State Simulation

In development mode, API failures can be simulated using the browser console:

```js
localStorage.setItem("cliniq-mock-error", "true");
location.reload();
```

To restore normal API behavior:

```js
localStorage.removeItem("cliniq-mock-error");
```

Use the retry button to reload the appointment list.

## Reset Mock Data

To restore the initial sample data:

```js
localStorage.removeItem("cliniq-database-v1");
location.reload();
```

This removes locally created appointments and status changes.

## Technical Decisions

**Why MSW?**

MSW provides realistic HTTP request and response behavior without requiring a separate backend server. It also allows the service layer to remain independent of the mock implementation.

**Why TanStack Query?**

TanStack Query manages asynchronous data fetching, loading states, error states, mutations, and cache synchronization.

**Why React Hook Form and Zod?**

React Hook Form simplifies form state management, while Zod provides declarative runtime validation and integrates with TypeScript.

**Why separate business logic from UI components?**

Pure business logic functions are easier to test, maintain, and reuse across the application.

**Why localStorage?**

Browser-local persistence allows appointment changes to survive page refreshes without requiring a database or backend deployment.

## Assumptions and Limitations

- This is a frontend assessment, not a production healthcare system.
- Authentication and authorization are outside the assessment scope.
- Mock data is stored separately in each browser.
- Data is not synchronized across users, browsers, or devices.
- The mock API is not a real server-side security boundary.
- Pending and confirmed appointments can be cancelled.
- Arrived and cancelled appointments cannot transition to another status.
- Resizing across the desktop/mobile breakpoint while editing an appointment may reset unsaved form values.
- The provided sample appointment dates are fixed. New appointments must use valid future dates and times.

## Implementation Status

- [x] Appointment listing, sorting, searching, and filtering
- [x] Responsive desktop and mobile layouts
- [x] Appointment creation and end-time calculation
- [x] Inline form validation
- [x] Doctor scheduling conflict detection
- [x] Appointment status management
- [x] Cancellation confirmation
- [x] Loading, empty, and error states
- [x] TypeScript data models
- [x] Overlap detection unit tests

All core and additional assessment requirements have been implemented.

The application has been deployed to Vercel and is available for demonstration.

Production features such as authentication, database integration, and multi-user booking synchronization remain outside the assessment scope.

## Author

Khantapat Tangthanapanich

GitHub: https://github.com/Khantapat-dev

# Policy Dashboard

Angular 15 insurance policy management dashboard with JWT authentication, reactive forms, and real-time validation — designed to consume the Insurance Quote API.

## Tech Stack
- **Frontend:** Angular 15, TypeScript
- **Forms:** Reactive Forms with custom validators
- **HTTP:** HttpClient with JWT interceptor
- **Routing:** Angular Router with auth guard
- **State:** RxJS BehaviorSubject for auth state

## Features
- JWT login with token expiry checking
- `AuthInterceptor` — automatically attaches Bearer token to all API requests; redirects to login on 401
- `AuthGuard` — protects all routes from unauthenticated access
- Policy list with live search + status filter
- Quote generation form with:
  - Cross-field date range validation
  - Past-date validation
  - Real-time inline error messages
  - Cover level selection with pricing breakdown

## Getting Started

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200`. The app will redirect to `/login`.

> **API Backend:** Start the InsuranceQuoteAPI project first. Update `src/environments/environment.ts` if your API runs on a different port.

## Project Structure

```
PolicyDashboard/
└── src/app/
    ├── core/
    │   ├── guards/           # AuthGuard
    │   ├── interceptors/     # JWT AuthInterceptor (auto 401 redirect)
    │   └── services/         # AuthService, PolicyService
    ├── features/
    │   ├── auth/login/       # Login component with reactive form
    │   └── policies/
    │       ├── policy-list/  # List with search/filter
    │       └── policy-form/  # Quote generation + cover selection
    └── shared/models/        # TypeScript interfaces
```

## Key Implementation Details

### JWT Auth Interceptor
Attaches `Authorization: Bearer <token>` to every outbound request. On 401 response, automatically logs the user out and redirects to login — no per-component error handling needed.

### Reactive Form Validators
The quote form uses both field-level and cross-field validators:
- `futureDateValidator` — rejects past inception dates
- `dateRangeValidator` — form-level validator ensuring expiry > inception

### Auth State Management
`AuthService` exposes a `currentUser$` Observable backed by a `BehaviorSubject`, allowing components to reactively respond to login/logout events.

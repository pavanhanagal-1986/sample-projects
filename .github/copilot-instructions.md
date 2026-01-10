# Copilot Instructions

> **Note**: This file provides guidance for AI coding agents working in this repository.
> Generated: January 9, 2026 | Updated for Angular 17

## Project Overview

**Employee Management System** - An Angular-based web application that displays a list of employees with their details (name, age, phone number, position). Uses Angular components, services, and RxJS for reactive programming. Bootstrap 5 provides responsive design.

## Technology Stack

- **Language**: TypeScript (ES2022)
- **Framework**: Angular 17 (Standalone Components)
- **Styling**: Bootstrap 5.3 + Custom CSS
- **State Management**: RxJS Observables
- **Build Tool**: Angular CLI + Webpack
- **Package Manager**: npm

## Architecture Overview

### Directory Structure
```
src/
├── app/
│   ├── models/
│   │   └── employee.model.ts    # Employee interface
│   ├── services/
│   │   └── employee.service.ts  # API service (providedIn: 'root')
│   ├── components/
│   │   ├── employee-list/       # Main list component (standalone)
│   │   └── (app.component)      # Root component (standalone)
│   ├── app.component.ts         # Root component
│   └── app.component.html       # Root template
├── main.ts                      # Bootstrap file
├── index.html                   # Main HTML
└── styles.css                   # Global styles
dist/                           # Built application (generated)
```

### Component Responsibilities

- **EmployeeService**: Provides `getAllEmployees()` and `getEmployeeById()` methods returning RxJS Observables. Returns mock data with 1-second delay to simulate API calls. Decorated with `@Injectable({ providedIn: 'root' })` for automatic singleton.
- **EmployeeListComponent**: Fetches data from service in `ngOnInit()`, manages loading/error states, displays data in responsive table (desktop) and card (mobile) layout.
- **AppComponent**: Root standalone component that imports EmployeeListComponent and provides navigation/footer.

### Data Flow
1. Angular bootstraps `AppComponent` via `main.ts`
2. `AppComponent` renders navbar, `EmployeeListComponent`, and footer
3. `EmployeeListComponent.ngOnInit()` calls `EmployeeService.getAllEmployees()`
4. Service returns Observable with 1-second delay
5. Component subscribes and updates template when data arrives
6. Template uses `*ngIf` for loading/error states, `*ngFor` to render lists

## Developer Workflows

### Development Server
```bash
npm start
# or
ng serve --open
```
Runs on **http://localhost:4200** with hot reload on file changes.

### Build
```bash
npm run build
# or
ng build
```
Compiles and bundles for production in `dist/` directory.

### Watch Mode
```bash
npm run watch
```
Recompile on file changes without serving.

## Code Conventions

### Angular Patterns
- **Standalone Components**: All components use `standalone: true` with explicit imports
- **Service Injection**: Services injected via constructor with `private service: ServiceName` syntax
- **RxJS Observables**: All async operations use Observables, not Promises
- **OnInit Lifecycle**: Data loading happens in `ngOnInit()`, not constructor
- **Type Safety**: Strict TypeScript with all types explicitly declared
- **Template Directives**: Use `*ngIf`, `*ngFor`, `[property]`, `(event)` syntax

### Error Handling
- Service methods return Observables with error handling via `error` callback in `subscribe()`
- UI displays error messages via template `*ngIf="errorMessage"`
- Loading states managed with `isLoading` boolean property
- Angular's built-in sanitization prevents XSS (no manual HTML escaping needed for {{}} bindings)

### Naming Conventions
- **camelCase** for variables, methods, properties
- **PascalCase** for classes, interfaces, components
- **kebab-case** for file and component selectors (e.g., `employee-list.component.ts`)
- **.component.ts/.html/.css** suffixes for component files
- **.service.ts** suffix for services
- **.model.ts** suffix for interfaces/types

## File Organization & Key Entry Points

| File | Purpose |
|------|---------|
| `src/main.ts` | Bootstrap application with `bootstrapApplication(AppComponent)` |
| `src/index.html` | Main HTML with `<app-root></app-root>` |
| `src/app/app.component.ts` | Root component, imports EmployeeListComponent |
| `src/app/components/employee-list.component.ts` | Main list display component |
| `src/app/services/employee.service.ts` | API service with mock data |
| `src/app/models/employee.model.ts` | Employee interface definition |
| `src/styles.css` | Global styles (Bootstrap + custom) |
| `angular.json` | Angular CLI configuration |
| `tsconfig.json` | TypeScript compiler options |

## Integration Patterns

### Component-Service Communication
- **Dependency Injection**: Service injected into component constructor
- **Observables**: Components subscribe to service methods: `this.service.getData().subscribe({ next: (data) => {...} })`
- **Unsubscribe**: Use `async` pipe in templates or `takeUntil()` pattern to prevent memory leaks (if not using async pipe)
- **Error Handling**: Error callback in subscribe: `.subscribe({ next: data => {}, error: err => {} })`

### Module Organization
- **Standalone Components**: No NgModule needed; components self-declare dependencies
- **Service Injection**: `{ providedIn: 'root' }` makes service available application-wide
- **Imports in Components**: Each component imports its dependencies (CommonModule for *ngIf/*ngFor, etc.)

### Reactive Data Flow with RxJS
```typescript
// Service returns Observable
getAllEmployees(): Observable<Employee[]> {
  return of(employees).pipe(delay(1000));
}

// Component subscribes
this.employeeService.getAllEmployees().subscribe({
  next: (data) => { this.employees = data; },
  error: (err) => { this.errorMessage = err.message; },
  complete: () => { this.isLoading = false; }
});
```

## Critical Context

### Type Safety
- Angular strict mode via `strict: true` in `tsconfig.json`
- All component properties and method parameters typed
- RxJS types: `Observable<T>` fully typed
- No `any` types except where absolutely necessary

### Performance
- 1-second delay in service simulates real API; easily replaceable with `HttpClient`
- Bootstrap and Font Awesome loaded from CDN
- Angular's change detection runs automatically; no manual DOM manipulation
- Responsive breakpoints use Bootstrap's built-in media queries

### Responsive Design
- **Desktop (md and above)**: Shows table view via `d-none d-md-block` Bootstrap class
- **Mobile (below md)**: Shows card view via `d-md-none` Bootstrap class
- No custom media queries needed; Bootstrap 5 handles responsive layout

### Security
- Angular sanitizes all property bindings (e.g., `{{ employee.name }}`)
- Event bindings like `[href]="'tel:' + employee.phoneNumber"` are safe
- No `[innerHTML]` used; if needed, use `DomSanitizer` service

## Future Extension Points

When expanding this project:

1. **Real API**: Replace `of(employees).pipe(delay(...))` with `this.http.get('/api/employees')`
2. **HttpClient**: Inject `HttpClient` in service, import `HttpClientModule` in root
3. **Add/Edit/Delete**: Add POST/PUT/DELETE methods to service, create form component
4. **Routing**: Use `RouterModule` with `routes` array for navigation between pages
5. **Forms**: Use `ReactiveFormsModule` or `FormsModule` for form handling
6. **State Management**: Implement NgRx for complex state or Akita for simpler state
7. **Testing**: Add Jasmine unit tests (karma.conf.js) and Cypress E2E tests
8. **Interceptors**: Add HTTP interceptors for auth headers, error handling
9. **Guards**: Implement route guards for authentication/authorization



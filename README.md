                               
# Angular User Dashboard — System Test

## Overview

Small Angular v17+ standalone application demonstrating:

* Standalone API (`bootstrapApplication`)
* Signals + RxJS for state management
* Combined API calls with `forkJoin`
* Angular v17 control flow syntax (`@if`, `@for`, `@empty`) with required `track`
* Responsive CSS Grid layout implemented in SCSS (3 columns on desktop, 1 column on mobile)

## Run instructions

1. Ensure you have Node.js (>=18 recommended) and the Angular CLI (v17) installed:

   ```bash
   npm install -g @angular/cli@^17
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Run the app (development):

   ```bash
   npm start
   ```

   This runs `ng serve` and opens `http://localhost:4200/`.

## Where CSS Grid responsiveness is implemented

The CSS Grid layout for the user cards is implemented in:

* `src/app/user-dashboard.component.scss`

  * Desktop: `grid-template-columns: repeat(3, 1fr);`
  * Mobile breakpoint: `@media (max-width: 600px) { grid-template-columns: 1fr; }`

## Signals and RxJS usage (brief)

* `userList` is an Angular `signal<User[]>` that stores the current list of users. It is only updated once both mock API calls complete, ensuring a single update point.
* `loading` is a `signal<boolean>` that starts as `true`. While `loading()` is `true`, the template shows a `Loading data...` message using the Angular v17 `@if` syntax.
* `UserService` exposes two methods returning `Observable<User[]>`: `fetchRestUsers()` and `fetchGraphQLUsers()`. Each uses `of(mockUsers).pipe(delay(...))` to simulate network latency.
* The component uses `forkJoin([rest$, gql$])` to run both Observables in parallel and wait for both to complete. On success, `userList.set(combinedUsers)` is called and `loading.set(false)` — this ensures Signals and RxJS work together: RxJS handles async operations; Signals hold the reactive local state that templates read from.

## Files of interest

* `src/app/user.ts` — `User` interface (`id`, `name`, optional `email`, `source: 'REST'|'GraphQL'`)
* `src/app/user.service.ts` — Mock API methods returning `Observable<User[]>` with delays
* `src/app/user-dashboard.component.ts` — Standalone component, Signals, `forkJoin`, template using `@if`, `@for`, `@empty`

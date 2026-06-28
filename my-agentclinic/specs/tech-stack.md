# AgentClinic Technology Stack

## Architecture

AgentClinic uses a full-stack Next.js application so the browser interface and server behavior share one popular TypeScript codebase.

## Standard stack

- **Language:** TypeScript with strict type checking
- **Application framework:** Next.js using the App Router
- **User interface:** React with responsive, component-based styling
- **Server:** Next.js Server Components, Server Actions, and Route Handlers as appropriate
- **Package manager:** npm
- **Browser support:** Current stable releases of major modern browsers

The persistence technology will be selected when the roadmap reaches persistent data. Until then, domain and service boundaries must avoid coupling the application to a particular database.

## Project structure

- `src/app/` contains Next.js routes, layouts, route boundaries, and route composition.
- `src/components/` contains reusable, domain-neutral interface and layout components.
- `src/features/<domain>/` owns domain-specific components, validation, services, actions, and repository interfaces.
- `src/lib/` contains genuinely cross-cutting infrastructure and utilities, not miscellaneous domain code.
- Unit and component tests are colocated with the application modules they verify.
- `test/` contains shared test setup and fixtures; `e2e/` contains browser journeys.
- `visual-history/` contains curated capture specifications, while `docs/visual-history/` contains the committed captures.
- `specs/`, `docs/`, and `scripts/` contain product specifications, durable documentation, and development automation.

Application dependencies flow from `src/app` to `src/features` to `src/lib`. Routes and features may consume shared components, but shared components and cross-cutting libraries must not import routes or feature internals. Route-specific code stays colocated with its route until reuse is demonstrated. New directories are created only when a phase needs them; generated output and editor metadata remain uncommitted.

## Engineering standards

- Validate all data at server boundaries and return actionable errors.
- Keep domain behavior outside presentation components.
- Prefer server rendering; add client-side JavaScript only where interaction requires it.
- Use semantic HTML and meet WCAG 2.2 AA expectations for keyboard access, focus, labels, and contrast.
- Store environment-specific values in environment variables and never commit secrets.
- Require formatting, linting, type checking, and automated tests in the normal development workflow.
- Test domain behavior with unit tests and critical user journeys with browser-level tests.
- At the completion of each roadmap phase, capture and commit deterministic desktop and narrow-viewport screenshots of meaningful application states to preserve a visual development history.
- Preserve change-driving user prompts, concise outcomes, and related commits in the dated project history without recording informational prompts, secrets, or internal model reasoning.

## Decision criteria

New dependencies must solve a demonstrated need, support TypeScript well, be actively maintained, and reduce more complexity than they add. Technology choices should favor reliability, understandable demos, and a low setup burden.

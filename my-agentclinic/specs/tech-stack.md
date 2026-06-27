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

## Engineering standards

- Validate all data at server boundaries and return actionable errors.
- Keep domain behavior outside presentation components.
- Prefer server rendering; add client-side JavaScript only where interaction requires it.
- Use semantic HTML and meet WCAG 2.2 AA expectations for keyboard access, focus, labels, and contrast.
- Store environment-specific values in environment variables and never commit secrets.
- Require formatting, linting, type checking, and automated tests in the normal development workflow.
- Test domain behavior with unit tests and critical user journeys with browser-level tests.
- At the completion of each roadmap phase, capture and commit deterministic desktop and narrow-viewport screenshots of meaningful application states to preserve a visual development history.

## Decision criteria

New dependencies must solve a demonstrated need, support TypeScript well, be actively maintained, and reduce more complexity than they add. Technology choices should favor reliability, understandable demos, and a low setup burden.

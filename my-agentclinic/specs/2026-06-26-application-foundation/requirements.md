# Application Foundation Requirements

## Context

This feature implements Phase 1 of the AgentClinic roadmap. The repository currently contains a bare TypeScript entry point; it does not yet provide a web application, home page, development quality gates, automated tests, or a documented local workflow.

The implementation must follow the project [mission](../mission.md) and [technology stack](../tech-stack.md). In particular, the result must be a reliable, demo-ready, accessible full-stack Next.js baseline that future phases can extend without replacing its foundations.

## Scope

### Application baseline

- Replace the placeholder TypeScript program with a Next.js application using the App Router, React, and strict TypeScript.

### Minimal home page

- Provide the `/` route as a runnable home page that identifies AgentClinic and explains that it helps AI agents get relief from the humans they support.
- Identify AI agents and clinic staff as the product's intended users without presenting controls for workflows that belong to later roadmap phases.
- Use a single semantic `main` region, one `h1`, a concise supporting content hierarchy, readable contrast, visible keyboard focus, and responsive behavior suitable for current stable modern browsers.
- Remain readable without horizontal scrolling at narrow and desktop viewport widths.
- Keep the page intentionally small; it proves the application runs and communicates the premise but does not implement the Phase 2 navigation shell, reusable visual primitives, or full design system.

### Developer workflow

- Standardize on Node.js 24 LTS and npm, with the expected runtime version recorded in the repository.
- Commit the npm lockfile and document reproducible installation with `npm ci`.
- Provide npm scripts named `dev`, `build`, `start`, `lint`, `typecheck`, `format`, `format:check`, `test`, `test:run`, and `test:e2e`.
- Document local installation, development, verification, production build, and production start commands.

### Quality tooling

- Configure ESLint for Next.js and TypeScript.
- Configure Prettier and a non-mutating formatting check.
- Preserve strict TypeScript checking and provide an explicit `typecheck` command.
- Configure Vitest and Testing Library for component-level tests.
- Configure Playwright for browser smoke testing, including automatic startup of the local application under test.

## Decisions

- Use current compatible stable releases of Next.js, React, and the selected development tools; the lockfile records the resolved versions.
- Prefer Server Components and server rendering. Client Components are allowed only when browser interaction requires them.
- The initial automated checks cover the home page and toolchain rather than speculative domain behavior.
- The browser smoke test must use accessibility-oriented selectors and fail on unexpected browser console errors.

## Out of scope

- Phase 2 navigation, reusable visual primitives, and full loading, empty, or error-state design
- Agent, ailment, therapy, appointment, or dashboard features
- Authentication, authorization, persistence, APIs, and deployment configuration
- A complete brand system or production content

## Completion criteria

This feature is complete when a new contributor can install dependencies, start AgentClinic locally, view the home page with its purpose and intended users, run every required quality check, build the production application, and execute the browser smoke test using only the documented workflow.

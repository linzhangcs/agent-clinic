# Application Foundation Plan

Implement the task groups in order. Each group must leave the repository runnable, and its checks must pass before work begins on the next group.

## 1. Establish the Next.js application

1. Replace the placeholder entry point and compiler-only package setup with a Next.js App Router structure.
2. Configure strict TypeScript and record Node.js 24 LTS as the supported runtime.
3. Add `dev`, `build`, and `start` scripts and confirm both development and production startup paths work with a temporary root route.

## 2. Build the minimal AgentClinic home page

1. Replace the temporary root route with the home page defined in `requirements.md`.
2. Present the AgentClinic name, its purpose, and the intended agent and clinic-staff users without implying that later clinic workflows are available.
3. Use a single semantic main region, one level-one heading, and a concise content hierarchy.
4. Add responsive styling with readable contrast and visible keyboard focus while avoiding the Phase 2 navigation shell and design system.
5. Verify that the page renders correctly at narrow and desktop viewport widths without horizontal scrolling.

## 3. Add static quality gates

1. Configure ESLint for Next.js and TypeScript and add the `lint` script.
2. Configure Prettier and add the `format` and `format:check` scripts.
3. Add an explicit non-emitting `typecheck` script while retaining strict compiler settings.
4. Run formatting, linting, type checking, and a production build; resolve all failures before continuing.

## 4. Add automated verification

1. Configure Vitest, Testing Library, and the browser-like unit-test environment.
2. Add a home-page test that verifies its primary heading, purpose, and audience content.
3. Configure Playwright with a managed local web server and add the `test:e2e` script.
4. Add a browser smoke test that loads the home page, verifies its accessible heading, purpose, and responsive layout, and reports unexpected console errors.
5. Provide `test` for watch mode and `test:run` for a single deterministic unit-test run.

## 5. Document and verify the workflow

1. Update the project documentation with prerequisites, clean installation, local development, all quality checks, and production build/start instructions.
2. Document the one-time Playwright browser installation step.
3. Run the complete merge gate from `validation.md` in a clean dependency state.
4. Confirm the implementation contains no Phase 2 navigation or product-domain functionality.

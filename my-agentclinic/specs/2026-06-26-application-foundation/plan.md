# Application Foundation Plan

Implement the task groups in order. Each group must leave the repository runnable, and its checks must pass before work begins on the next group.

## 1. Establish the Next.js application

1. Replace the placeholder entry point and compiler-only package setup with a Next.js App Router structure.
2. Configure strict TypeScript and record Node.js 24 LTS as the supported runtime.
3. Add the minimal accessible, responsive AgentClinic landing page described in the requirements.
4. Add `dev`, `build`, and `start` scripts and confirm both development and production startup paths work.

## 2. Add static quality gates

1. Configure ESLint for Next.js and TypeScript and add the `lint` script.
2. Configure Prettier and add the `format` and `format:check` scripts.
3. Add an explicit non-emitting `typecheck` script while retaining strict compiler settings.
4. Run formatting, linting, type checking, and a production build; resolve all failures before continuing.

## 3. Add automated verification

1. Configure Vitest, Testing Library, and the browser-like unit-test environment.
2. Add a landing-page test that verifies its primary heading and purpose content.
3. Configure Playwright with a managed local web server and add the `test:e2e` script.
4. Add a browser smoke test that loads the landing page, verifies its accessible heading and purpose, and reports unexpected console errors.
5. Provide `test` for watch mode and `test:run` for a single deterministic unit-test run.

## 4. Document and verify the workflow

1. Update the project documentation with prerequisites, clean installation, local development, all quality checks, and production build/start instructions.
2. Document the one-time Playwright browser installation step.
3. Run the complete merge gate from `validation.md` in a clean dependency state.
4. Confirm the implementation contains no Phase 2 navigation or product-domain functionality.

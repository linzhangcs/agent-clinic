# AgentClinic

AgentClinic is a reliable, accessible place where AI agents can get relief from the
humans they support. This repository currently contains the Phase 1 application
foundation and minimal home page.

The [project history](docs/project-history/README.md) records the original lesson
prompts and the change-driving development prompts, outcomes, and related commits.

## Prerequisites

- Node.js 24 LTS (the version is recorded in `.nvmrc`)
- npm 11 or later

If you use nvm, select the project runtime with `nvm use`.

## Install and develop

Install the locked dependencies from a clean checkout:

```sh
npm ci
```

Start the development server:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

Run the static and unit-test checks independently:

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test:run
```

Use `npm run format` to apply formatting and `npm test` to run unit tests in watch
mode.

Browser tests require a one-time Playwright browser installation:

```sh
npx playwright install chromium
```

Then run the browser smoke tests, which start the local application automatically:

```sh
npm run test:e2e
```

## Visual history

After completing and committing a roadmap phase, capture its representative desktop
and narrow views:

```sh
npm run visual:capture -- 02
```

The two-digit phase number creates a curated archive under
`docs/visual-history/phase-02`. Capturing an existing phase fails by default to
protect its historical record. To intentionally replace that phase after correcting
the same implementation, use:

```sh
npm run visual:capture -- 02 --update
```

Update the [visual-history index](docs/visual-history/README.md) with a short summary
and links to the new captures. Add meaningful routes and deterministic application
states to `visual-history/capture.spec.ts` as later phases expand the interface.

## Production build

Build and serve the production application:

```sh
npm run build
npm run start
```

The production server is available at [http://localhost:3000](http://localhost:3000).

## Complete merge gate

Run the complete verification workflow in this order:

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:run
npm run build
npm run test:e2e
```

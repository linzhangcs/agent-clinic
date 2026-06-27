# Application Foundation Validation

The feature can be merged only when every check below passes from the AgentClinic repository root using the supported Node.js runtime.

## Automated merge gate

Run these commands in order:

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:run
npm run build
npm run test:e2e
```

All commands must exit successfully without ignored errors, warnings treated as failures, changed tracked files, or manually skipped tests.

## Application checks

1. `npm run dev` starts the application using the documented local URL.
2. The landing page renders an `AgentClinic` level-one heading and a concise description of the product's purpose.
3. The page remains readable without horizontal scrolling at narrow and desktop viewport sizes.
4. Heading order and landmark structure are semantic, interactive elements are keyboard reachable, and keyboard focus is visible.
5. The Playwright smoke test observes no unexpected browser console errors while loading the page.
6. `npm run start` serves the application after `npm run build`.

## Documentation checks

1. A new contributor can identify the required Node.js and npm versions.
2. The documented commands cover clean installation, development, formatting, linting, type checking, unit tests, browser tests, production build, and production start.
3. Playwright's one-time browser installation requirement is stated explicitly.

## Scope checks

- The implementation follows `specs/mission.md` and `specs/tech-stack.md`.
- No navigation shell, clinic workflow, data model, persistence layer, authentication, or deployment provider is introduced.
- No secrets, generated dependency directories, test reports, or local environment files are committed.

## Merge decision

The feature is mergeable when the automated gate passes, the application and documentation checks are confirmed, the branch contains only foundation work, and review identifies no unresolved correctness, accessibility, or reliability issue.

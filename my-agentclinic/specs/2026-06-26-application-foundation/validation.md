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
2. The `/` home page renders an `AgentClinic` level-one heading, explains the product's purpose, and identifies AI agents and clinic staff as its intended users.
3. The home page does not present navigation or controls for agent intake, ailments, therapies, appointments, or dashboards.
4. The page remains readable without horizontal scrolling at narrow and desktop viewport sizes.
5. The page has one semantic `main` region and one `h1`; any interactive elements are keyboard reachable with visible focus.
6. Unit tests verify the home page's heading, purpose, and audience content.
7. The Playwright smoke test verifies the home page at narrow and desktop viewport widths and observes no unexpected browser console errors.
8. `npm run start` serves the application after `npm run build`.

## Documentation checks

1. A new contributor can identify the required Node.js and npm versions.
2. The documented commands cover clean installation, development, formatting, linting, type checking, unit tests, browser tests, production build, and production start.
3. Playwright's one-time browser installation requirement is stated explicitly.

## Visual history checks

1. The visual-history index describes the Phase 1 application foundation.
2. The Phase 1 archive includes deterministic home-page captures at desktop and narrow viewport widths.
3. Normal unit and browser test commands do not modify the committed visual-history archive.

## Scope checks

- The implementation follows `specs/mission.md` and `specs/tech-stack.md`.
- The home page remains minimal: no navigation shell, clinic workflow, data model, persistence layer, authentication, or deployment provider is introduced.
- No secrets, generated dependency directories, test reports, or local environment files are committed.

## Merge decision

The feature is mergeable when the automated gate passes, the application and documentation checks are confirmed, the branch contains only foundation work, and review identifies no unresolved correctness, accessibility, or reliability issue.

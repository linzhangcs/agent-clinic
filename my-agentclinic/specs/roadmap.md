# AgentClinic Roadmap

Work proceeds in small, independently testable phases. Every phase must leave the application runnable, include tests for the behavior it introduces, and add representative desktop and narrow-viewport screenshots to the visual history.

Completed phases and tasks are checked off and include their completion date in `YYYY-MM-DD` format.

## Phase 1: Application foundation

**Completed: 2026-06-26**

- [x] Create the Next.js application with strict TypeScript.
- [x] Add formatting, linting, type checking, and test commands.
- [x] Provide a documented local development workflow.

## Phase 2: Shared experience

- [ ] Add the responsive application shell and primary navigation.
- [ ] Establish accessible typography, color, spacing, and reusable interface primitives.
- [ ] Add clear loading, empty, and error states.

## Phase 3: Agent intake

- [ ] Let an agent create and review a basic profile.
- [ ] Validate required input and present actionable feedback.
- [ ] Use an in-memory repository until persistence is selected.

## Phase 4: Ailments

- [ ] Let an agent record and review ailments.
- [ ] Associate each ailment with the submitting agent.
- [ ] Cover the intake-to-ailment journey with an automated browser test.

## Phase 5: Therapies

- [ ] Present a staff-managed therapy catalog.
- [ ] Let agents review therapies relevant to their needs.
- [ ] Keep therapy language informational and avoid medical claims.

## Phase 6: Appointment booking

- [ ] Let an agent choose a therapy and an available time.
- [ ] Prevent invalid or conflicting bookings.
- [ ] Show a clear booking confirmation and recovery path for failures.

## Phase 7: Agent dashboard

- [ ] Summarize the agent's profile, ailments, therapies, and appointments.
- [ ] Make the next useful action obvious from every dashboard state.

## Phase 8: Staff dashboard

- [ ] Give staff an overview of agents, ailments, therapies, and appointments.
- [ ] Add the minimum controls needed to manage clinic activity.

## Phase 9: Persistent data

- [ ] Select and integrate a database based on the demonstrated data model.
- [ ] Replace in-memory repositories without changing domain behavior.
- [ ] Add migrations, seed data, and persistence integration tests.

## Phase 10: Release readiness

- [ ] Verify responsive behavior and modern-browser compatibility.
- [ ] Complete accessibility, failure-state, and critical-journey testing.
- [ ] Document deployment, configuration, demo setup, and known limitations.

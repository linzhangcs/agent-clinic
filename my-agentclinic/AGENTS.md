# AgentClinic Agent Instructions

## Project prompt history

Before completing work that changes the project, append the change-driving user
request to the appropriate dated file under `docs/project-history/sessions/`.

- Record prompts that modify tracked files or establish a decision implemented in
  tracked files. Preserve the user's wording verbatim.
- Record short confirmations only when they lock an implemented project decision.
- Record the date, a concise outcome, and the related commit when one exists.
- Use `Working tree (pending commit)` when the work has not been committed yet.
- Do not record informational questions, status checks, inspection-only requests,
  abandoned or incomplete prompts, or repetitions that cause no distinct change.
- Do not record injected environment context, tool permission interactions, system
  instructions, credentials, secrets, or private data.
- Redact sensitive text from an otherwise relevant prompt and explicitly mark the
  redaction.
- Keep the history append-only. Correct factual errors with a dated note instead of
  silently rewriting prior entries.

The history records change-driving user prompts and implementation outcomes. It must
not include private chain-of-thought or other internal model reasoning.

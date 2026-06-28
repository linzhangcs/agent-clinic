---
name: changelog
description: Maintain the my-agentclinic root CHANGELOG.md from Git commits, grouped under YYYY-MM-DD headings. Use when the user invokes $changelog, requests a changelog update, or wants to prepare the project changelog before merging. Create the changelog from all project-scoped commits when missing and update it idempotently when it exists.
---

# Maintain the changelog

1. From the `my-agentclinic` project root, run:

   ```bash
   python3 .agents/skills/changelog/scripts/changelog.py
   ```

2. Review `CHANGELOG.md` and its diff. Improve new bullet wording when needed, but
   preserve each `<!-- commit: ... -->` marker and the generated-section markers.
   Those markers prevent duplicate entries and allow additional commits from the
   same date to be detected.

3. Run the consistency check:

   ```bash
   python3 .agents/skills/changelog/scripts/changelog.py --check
   ```

4. Report any non-changelog uncommitted changes because they are not represented in
   the commit-based changelog. Do not commit or merge unless the user separately
   requests it.

The script scopes Git history to commits that touch `my-agentclinic`, even though the
Git repository root is its parent. It creates date sections newest-first and preserves
manually edited bullet text across later runs.

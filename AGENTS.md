# AGENTS.md

## References
- Start with `README.md` and `PLANNING.md` for project context, assigned task ID, status, dependencies, acceptance criteria and owner. An open checklist item is not authorization to start work.
- Read `docs/requirements/00-overview.md` (scope, SR-01–21 and P5-01–05 in sections 14–19). Read only relevant system specs, shared rules and cross-system dependencies for the task; use `docs/erd/` and `docs/data-dictionary/` when needed.
- `docs/SOURCE_OF_TRUTH.md` identifies the canonical Google Docs and snapshot revision. Section 19 defines the active V5.1 scope. Latest approved rules override historical baselines; `archive/` is historical. GitHub snapshots do not sync automatically. If sources conflict or required information is missing, flag it; never invent or silently change requirements.
- Use the Overview Website and App Prototype V2 linked in README to understand intended workflows. They are explanatory/demo material, not authoritative requirements or proof of production behavior.

## Working rules
- Work only within the user's authorized scope. Keep changes small; avoid unnecessary features, dependencies, duplicate documentation and speculative work.
- `prototype/` is for the clickable demo; `overview/` is for the team handoff website. Demo uses mock data only, no real payments, personal data, production authentication, backend or database unless separately approved. Temporary demo styling is not final UX/UI.
- Do not change approved requirements, ERD, Data Dictionary or SQL without explicit approval. Legacy physical SQL is not aligned with Logical V2; see `docs/verification/Final_UX_Handoff_Readiness_Report.md` for unresolved findings and testing limits. Implementation tasks marked On hold need separate approval.
- Keep the repository private. The currently deployed Production website is public by design; do not publish new internal documents or deploy without approval. Never commit secrets, credentials or generated dependencies. Check build contents before any authorized public deployment.
- Inspect existing files and pending changes before editing. Preserve teammates' work; use the agreed branch/PR workflow. Do not merge, overwrite unrelated files, or assign tasks to people without authorization.
- Verify changed behavior and relevant build/tests before reporting success; state what was not tested. Update only documentation affected by the change, including actual run instructions when available.

## Task workflow and handoff
1. Identify the authorized task and applicable Planning ID; confirm scope, expected output and dependencies from the user's instructions. If a required decision is missing, flag the blocker rather than guessing.
2. Read the relevant approved requirements and source files. Reuse existing artifacts; do not repeat completed work.
3. Make the smallest useful change within scope. Keep project rules and mock/demo limitations intact.
4. Verify links, consistency, changed behavior and tests as applicable. Never claim runtime verification from static design review or mark untested scenarios as passed.
5. Report the task ID, changed files/PR, evidence, related FR/BR if applicable, and remaining limitations. If authorized, update the relevant Planning row to In review (or Blocked with reason). Keep the checklist and status consistent; Done/check-off requires the human reviewer or explicit approval backed by evidence. Do not approve your own work, invent owners or deadlines, or start unassigned work.

`PLANNING.md` is the team status record; avoid copying its live checklist into other files. Human owners remain responsible for reviewing AI-generated output against the project requirements and academic rubric.

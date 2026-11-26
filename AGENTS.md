# AGENTS.md

## References
- Start with `docs/requirements/00-overview.md` (scope, SR-01–21 and P5-01–05 in sections 14–18). Read only relevant system specs, shared rules and cross-system dependencies for the task; use `docs/erd/` and `docs/data-dictionary/` when needed.
- `docs/SOURCE_OF_TRUTH.md` identifies the canonical Google Docs and snapshot revision. Latest approved rules override historical baselines; `archive/` is historical. If sources conflict or required information is missing, flag it; never invent or silently change requirements.

## Working rules
- Work only within the user's authorized scope. Keep changes small; avoid unnecessary features, dependencies, duplicate documentation and speculative work.
- `prototype/` is for the clickable demo; `overview/` is for the team handoff website. Demo uses mock data only, no real payments, personal data, production authentication, backend or database unless separately approved. Temporary demo styling is not final UX/UI.
- Do not change approved requirements, ERD, Data Dictionary or SQL without explicit approval. Legacy physical SQL is not aligned with Logical V2; see `docs/verification/Final_UX_Handoff_Readiness_Report.md` for unresolved findings and testing limits.
- Keep the repository private. Do not publish internal documents or deploy without approval. Never commit secrets, credentials or generated dependencies.
- Verify changed behavior and relevant build/tests before reporting success; state what was not tested. Update only documentation affected by the change, including actual run instructions when available.

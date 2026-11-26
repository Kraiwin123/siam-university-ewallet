# AGENTS.md

## Scope
Siam University E-Wallet is a coursework prototype with simulated transactions. Read docs/requirements/00-overview.md and all relevant system specs before work. The canonical Google Docs is https://docs.google.com/document/d/1Z-irx8Y9m6eMHk7Guuxth5lG3RAvHHeCA1q_YN9_0aQ/edit?tab=t.0 . SR-01–21 and P5-01–05 take precedence over historical baseline statements. Never silently invent or change approved requirements; document conflicts and seek approval. Archive is not current requirements.

## Rules
- Only perform expressly approved work. This import does not authorize building either app or web overview.
- prototype/ and overview/ are reserved for future work; demo only with mock data, no production auth, payments, DB, APIs or actual personal data. UI style is undecided; do not lock branding or navigation based on a temporary demo.
- Logical V2: 233 FR, 281 BR, 49 entities, 401 attributes, 92 FK, 9 ERD, 6 roles, 40 permissions. Old physical SQL 48 tables is not aligned; no SQL changes until approved. Runtime, rubric and individual closure of 163 findings unverified.
- Keep repository private; do not publish internal docs or deployments without approval. No secrets or tokens in Git; no node_modules. Use scoped commits and verify work; distinguish mock from tested behavior.

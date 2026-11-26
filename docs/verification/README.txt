SIAM UNIVERSITY E-WALLET | LOGICAL DESIGN V2
Correction Phase 4, 26 November 2026
Google Docs: https://docs.google.com/document/d/1Z-irx8Y9m6eMHk7Guuxth5lG3RAvHHeCA1q_YN9_0aQ/edit?tab=t.0
Open Siam_EWallet_Logical_ERD_V2.html for nine diagrams; standalone SVG and DOT under ERD/.
Data Dictionary: HTML and CSV; Relationship_Register_V2.csv contains all direct FK.
49 entities, 401 attributes, 92 FK; 312 NOT NULL, 89 nullable. 233 FR, 281 BR.
Logical design only. Original SQL (48 tables, 394 columns, 89 FK), seed and tests unchanged.
Physical FK arrows show possible relation cardinality; business minima/conditional limits are in ERD notes and Google Docs SR-01–21. Integrated ERD is PK/FK only; system diagrams show owned full attributes and external reference keys.
No runtime tests, application or UX implementation.

Phase 5 handoff: open 00_READ_ME_FIRST.md. Data Dictionary notes updated only; diagram sources unchanged. See Google Docs Section 18. Conditional pass; original 163 IDs not individually verified.

# Data, privacy and prototype boundaries

## Data categories

### Fictional corporate demonstration dataset

`src/supervisor/demoCorporateData.ts` contains a sample cohort of 42 fictional admissions, tasks, training assignments, follow-ups and adaptation check-ins. It exists to demonstrate dashboard layouts and plausible HR operations tables. It is not sourced from an employer, customer or research study.

### Fictional employee profiles

`src/game/employeeProfiles.ts` contains nine fictional Aurora employees. Their biographies, employment histories, skills, fun facts and connections were written for the game. They do not represent real people and are not copied from LinkedIn profiles.

### Fictional commercial scenario

The month-end close uses fictional companies, contracts and ACV values. These are scenario inputs for decision-making practice, not real customers, sales opportunities or financial results.

### Game-session reports

The game records interaction and decision evidence generated during a simulation, such as missions, clues, choices, time and month-close answers. These reports are stored in browser `localStorage` and can be downloaded or imported as JSON.

## Interpretation limits

- A game choice is evidence of an action in a specific simulation, not a conclusive measure of a person's professional competency.
- A check-in score is a sample self-reported signal, not a diagnosis or performance rating.
- Do not use the prototype to rank, screen or make employment decisions about people.
- Operational benefits such as lower rework, lower manager workload, higher retention or faster autonomy are hypotheses to evaluate in a pilot, not results already demonstrated by this project.

## Current technical limits

- No backend or centralized database.
- No authentication, role-based authorization or organization-level data isolation.
- Browser-local storage only; no cross-device sync.
- No audit trail, retention workflow or deletion workflow.
- The supervisor route is not secret protection. A separate path is not a security boundary.

## Before a real pilot

Implement identity and access management, tenant isolation, encryption in transit and at rest, least-privilege roles, audit logging, data minimization, retention/deletion rules, incident handling and a privacy review. Define legal basis, purpose, notices and controller/operator responsibilities with the organization before processing real employee data. Assess the applicable LGPD requirements with qualified privacy/legal stakeholders.

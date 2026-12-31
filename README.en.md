# THE FIRST DAY

![THE FIRST DAY — Onboarding & People Experience](docs/assets/portfolio-banner.svg)

**A better path through onboarding and the first days at work.**

THE FIRST DAY is a portfolio prototype for a corporate onboarding platform. It combines a gamified employee experience with a supervisor dashboard for tracking onboarding activities, social connections, follow-ups and adaptation check-ins.

> **Status:** portfolio/demo prototype. It is not production-ready and has no backend, authentication or enterprise-system integrations.

## Product experiences

- **First week — Os Estagiários:** a 2D top-down office, receptionist cutscene, nine fictional coworkers, missions, clues, conversations, team challenges and a timed customer event.
- **Aurora employee network:** fictional employee profiles with work history, skills, fun facts and internal connections.
- **Month-end close:** a second scenario with three fictional B2B opportunities and 15 decisions across three business days.
- **Supervisor Dashboard:** overview, socialization, follow-up, adaptation check-ins, operational-impact measurement plan and imported game-session reports.

All employee profiles, companies, contract values, targets and corporate dashboard sample data are fictional. The dashboard's sample dataset is not evidence of real product outcomes.

## Tech stack

React 18 · TypeScript · Vite · Lucide React · CSS · browser localStorage.

## Run locally

Requirements: Node.js LTS (Node 20+ recommended) and npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```

To access the development server from a phone on the same Wi-Fi network:

```bash
npm run dev:mobile
```

## Project structure

```text
src/
├── App.tsx
├── brand/                  # Brand, HUD and start screen
├── components/game/        # Cutscenes, dialogue, missions and challenges
├── game/                   # State, content, rules and 2D world
│   └── world/
└── supervisor/             # Supervisor dashboard and data adapters

docs/                       # Architecture, privacy, demo script and roadmap
```

See [Architecture](docs/ARCHITECTURE.md), [Data & Privacy](docs/DATA-AND-PRIVACY.md), and [Demo Script](docs/DEMO-SCRIPT.md).

## Data, privacy and limitations

- The corporate dashboard dataset (42 sample admissions, tasks, check-ins and rates) is fictional and explicitly for demonstration.
- Game reports record actions within a simulation; they are not definitive employee-performance or competency assessments.
- Expected benefits such as reduced rework or faster time-to-productivity must be measured in a real pilot. They are not established outcomes of this prototype.
- Session reports are stored in browser `localStorage` and can be exported/imported as JSON. There is no cross-device synchronization.
- The separate supervisor URL is routing only, not access control. There is no authentication, authorization, backend, centralized database or tenant isolation.
- A production deployment would require security controls, governance, retention/deletion policies and an LGPD assessment.

## Ownership and license

Confirm ownership and permissions with every project contributor before making this repository public. Review third-party asset and dependency licenses. **No open-source license is granted at this time.** Do not add a license without authorization from all rights holders.

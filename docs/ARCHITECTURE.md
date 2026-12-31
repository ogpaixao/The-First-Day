# Architecture overview

## Application entry

`src/main.tsx` initializes React and loads the game and brand styles. `src/App.tsx` selects between the employee experience and the supervisor dashboard based on the current path.

## Employee experience

- `src/game/state.ts` contains the game state, reducer actions and report construction.
- `src/game/content.ts` defines characters, conversations and team challenges.
- `src/game/experience.ts` defines clues, interactive objects and mission progress.
- `src/game/world/` renders the top-down office, map, paths and avatars.
- `src/components/game/` contains the reception cutscene, dialogue, mission drawer, diary, challenges, employee network and month-end close.
- `src/game/employeeProfiles.ts` contains fictional employee profiles for the Aurora network.
- `src/game/monthCloseQuestions.ts` defines the 15 month-end decision questions.
- `src/game/reportStorage.ts` stores and merges session reports in browser localStorage.

## Supervisor Dashboard

- `src/supervisor/SupervisorApp.tsx` composes the supervisor workspace.
- `src/supervisor/components/` contains the overview, socialization, follow-up, adaptation, impact and game-data views.
- `src/supervisor/demoCorporateData.ts` contains the fictional corporate sample dataset.
- `src/supervisor/adapter.ts` adapts game reports to the dashboard's data model.
- `src/supervisor/components/ImportExportModal.tsx` handles report import/export.

## Data flow

```mermaid
flowchart TD
    A[Game state / reducer] --> B[Session report]
    B --> C[Browser localStorage]
    B --> D[JSON export]
    D --> E[Supervisor import]
    C --> F[Supervisor reads local reports]
    E --> G[Report adapter]
    F --> G
    G --> H[Game data views]
    I[Fictional corporate sample dataset] --> J[Corporate dashboard views]
```

The corporate sample dataset and game-session reports are intentionally kept separate. The current implementation is a front-end prototype, not a centralized HR platform.

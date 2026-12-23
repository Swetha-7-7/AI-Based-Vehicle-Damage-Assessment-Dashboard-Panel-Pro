# PanelPro

Vehicle damage assessment workspace for the frontend technical assessment.

## Run locally

Requires Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. On Windows PowerShell, use `npm.cmd` if the npm PowerShell launcher is unavailable.

```bash
npm run build
npm run preview
npm test
```

Sign in using `swetha@panelpro.in` and `Panel@123`, or select **Continue with demo account**. A second demo account is `manager@panelpro.in` with the same password. The signed-in profile is held in Redux and persisted in this browser. Use the account menu to sign out.

## Features

- Dashboard with date-range selection, calculated KPIs, damage distribution, inspection activity and recent records.
- Vehicle image upload or drag and drop, preview, and a 5 MB size limit.
- Deterministic mock damage analysis with panel-level repair estimates.
- JSON-driven inspection form with required fields, format checks and conditional pickup and insurance fields.
- Inspection search, status and severity filters, pagination, detail dialog, status updates and downloadable text quotes.
- Reusable widgets that can be shown, hidden and reordered in Widget settings.
- Demo sign-in and sign-out with the current profile in Redux.
- Redux Toolkit for shared session, inspection and widget state, asynchronous mock API calls and browser-local persistence.

## Architecture

```text
src/
  api/mockApi.js          Promise-based mock API boundary
  components/             Shared forms, charts, icons and inspection tables
  data/                   Seed inspections and select options
  pages/                  Dashboard, inspections, assessment and settings
  redux/                  Store, session, inspection thunks and widget slice
  schema/                 Form and widget configuration
  utils/helpers.js        Date formatting, statistics and simulated analysis
public/vehicle.svg         Lightweight dashboard illustration
tests/                    Offline unit tests
```

React components are written in JavaScript files with JSX syntax. Vite compiles the syntax in .js files. Routes are lazy-loaded, charts use CSS and SVG, and derived dashboard data is memoized. The store persists only changed inspection and widget references.

## Mock API and data flow

The app loads seed records through `mockApi.listInspections()`. The assessment screen calls `mockApi.analyzeImage(file)`, then dispatches the `createInspection` thunk to create a record. The sign-in form calls the mock API and stores only the returned profile in Redux. Passwords are not stored in Redux or browser storage. The mock API resolves after a short delay to demonstrate asynchronous loading. Redux holds the resulting workspace state. Replace the methods in `src/api/mockApi.js` with backend requests when a service is available.

## Assumptions and limitations

- The primary user is a workshop administrator reviewing vehicle assessments.
- Analysis is a deterministic simulation based on file name and size. It does not examine image pixels or run a trained model.
- Estimates use illustrative INR prices and exclude taxes. They require technician review.
- Uploaded images are previewed locally and are not retained after leaving the screen. Inspection data and widget preferences are stored in the current browser only.
- Sign-in is a frontend-only simulation with public demo credentials. It does not provide production authentication or authorization. The mock workspace has no shared backend or multi-user synchronization. Clearing browser storage removes local changes.
- Seed dates are relative to the first load. Persisted records retain their dates.

## AI assistance

OpenAI Codex assisted with implementation, styling, documentation and offline checks for this revision. Review the code and validate the demo before submission.



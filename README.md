# Sentinel Flow

Sentinel Flow is a security operations dashboard concept for incident triage, detection coverage, and response planning. It is built as a polished React + TypeScript portfolio project to demonstrate frontend engineering, product thinking, and cybersecurity workflow design.

[Live demo](https://l0ngdrag0n.github.io/sentinel-flow/) / [Repository](https://github.com/L0ngDrag0n/sentinel-flow)

![Sentinel Flow dashboard](docs/preview.png)

## Highlights

- Live incident queue with severity filtering and selected-incident detail view
- SOC-style metrics for triage time, detection mapping, asset coverage, and alert noise reduction
- Response plan checklist for containment-oriented analyst workflows
- Investigation timeline and detection coverage health indicators
- Responsive layout tested at desktop and mobile widths

## Tech Stack

- React
- TypeScript
- Vite
- Lucide React icons
- CSS modules-style component styling with responsive breakpoints

## Run Locally

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
```

Both checks pass on the current version.

## Why This Project Exists

This project is designed for a professional GitHub portfolio. It shows how security data can be organized into a useful analyst interface, while also keeping the codebase simple enough to review quickly.

## Future Improvements

- Add mock API data loading for incidents and detection coverage
- Add charting for alert volume and response time trends
- Add persisted filters and analyst notes
- Add unit tests for filtering and incident selection behavior

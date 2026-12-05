# Simple Loan EMI Calculator (Credit Samadhaan Sample Task)

A fast, responsive Loan EMI Calculator built with **React**, **Tailwind CSS**, and **Lucide Icons**, designed in line with the editorial tone and visual identity of [Credit Samadhaan's CIBIL Score Improvement Guide](https://creditsamadhaan.com/guides/how-to-improve-cibil-score/).

## Features

- **Instant EMI Calculation:** Calculates monthly EMI, total interest payable, and total repayment live as you adjust inputs — including safe handling of `0%` no-cost EMI edge cases.
- **Dual Input Controls:** Synced range sliders and editable numeric inputs with Indian Rupee (`₹` / `en-IN`) formatting, loan type presets (Home, Car, Personal, Education), and a seamless **Years ↔ Months** tenure switcher.
- **Visual Principal vs. Interest Breakdown:** Custom lightweight SVG donut chart showing Principal vs. Interest share of total outflow.
- **Tenure Trade-Off Comparison:** Side-by-side comparison of shorter vs. longer tenures so borrowers can weigh monthly cash-flow comfort against total interest saved.
- **CIBIL & Cash-Flow Readiness (FOIR Check):** Optional take-home income and existing EMI check that highlights whether the resulting EMI burden stays comfortable — helping prevent missed payments and Days Past Due (DPD) marks on your CIBIL report.
- **Amortization Schedule & CSV Export:** Toggle between Yearly and Monthly schedules and export the full repayment schedule as CSV.
- **Shareable State:** Copy a formatted text summary or shareable URL (`?amount=...&rate=...&months=...`).

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (`lucide-react`)
- **Vitest** for EMI math & edge-case tests

## Local Development

```bash
npm install
npm run dev
```

## Run Tests & Production Build

```bash
npm test
npm run build
```

## Deploy to Vercel

This project uses standard Vite (`dist/` output) and includes a `vercel.json` configuration:

1. Push this repository to GitHub (or import the folder via Vercel CLI: `npx vercel`).
2. In Vercel, import the repo — Framework Preset will auto-detect **Vite**, Build Command `npm run build`, Output Directory `dist`.
3. Click **Deploy**.

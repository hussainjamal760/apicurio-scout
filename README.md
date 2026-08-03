# Apicurio Scout 🛰️

A lightweight, high-density AI-assisted contribution assistant for **Apicurio Registry**. It checks proposed issues or pull requests against recent repository work (updated in the last 30 days) to prevent duplicate efforts.

---

## The Origin & The Problem 💡

This tool was born out of a real-world open-source contribution scenario. 

### The Context
Contributor `@hussainjamal760` submitted a pull request resolving a critical authorization gap in the Apicurio Registry. However, another contributor had already submitted a broader fix in **PR #9153** (covering additional paths and tests). As a result, the maintainers had to close the duplicate PR to keep the codebase clean.

Here is the feedback from Apicurio Registry maintainer **Eric Wittmann**:

> **EricWittmann** commented 4 hours ago:
> *"Thanks for the contribution @hussainjamal760 — the analysis and fix are correct, and we appreciate the thorough responses to review feedback.*
>
> *Unfortunately, we're going to close this in favor of #9153, which covers the same authorization gap but also includes the updateGroupById path, a dedicated OwnershipTransferAuthorizer bean, and unit + integration tests.*
>
> *Apologies for the duplication — we know it's frustrating to put work into a PR only to have it superseded. We're working on auto-assignment of issues so that contributors can see when someone is already working on a problem before starting their own fix."*

### Why Apicurio Scout Exists
While the core maintainers (**Eric Wittmann** and **Carles Arnal**) work on a native auto-assignment system to resolve this problem globally, **Apicurio Scout** serves as a **temporary, high-utility assistant** to prevent parallel/overlapping work in the meantime.

---

## How It Works 🛠️

Apicurio Scout analyzes proposed contributions against the live GitHub status of `Apicurio/apicurio-registry`:

```
[Proposed Title + Description] 
              │
              ▼
[GitHub Search API] (Fetches open/closed work updated in the last 30 days)
              │
              ▼
[Set-Based Keyword Matcher] (Excludes boilerplate templates, scores titles & descriptions)
              │
              ▼
[Groq AI Semantic Analysis] (Llama 3.1 analyzes deep context matching & differences)
              │
              ▼
[Brutalist Report Matrix] (Highlights duplicates, overlaps, differences, and recommendations)
```

---

## Key Features ✨
- **Brutalist, High-Density Developer UI**: Designed matching high-performance terminal environments with zero fluff and maximum information density.
- **Sets-Based Scoring Heuristic**: Overlap is calculated using unique word sets to eliminate score inflation from long descriptions and repetitive templates.
- **Closed-Work Scanning**: Searches both open and closed/merged issues and PRs (meaning it would have successfully flagged closed PRs like `#9153` before code was written!).
- **Secure Key Storage**: Groq API keys are handled completely on the frontend via the browser's `localStorage` and sent over request headers—keeping deployment stateless and credentials secure.

---

## Tech Stack 💻
- **Frontend**: Next.js (App Router) + TypeScript + Tailwind CSS v4
- **Backend**: Node.js + Express + TypeScript + Groq SDK
- **Data Source**: GitHub REST Search API

---

## Getting Started Locally 🚀

### 1. Backend Server Setup
Navigate to the `backend/` directory, configure your server settings, and boot the API:
```bash
cd backend
npm install
npm run dev
```

### 2. Frontend Next.js Setup
Navigate to the `frontend/` directory, install packages, and boot the dev server:
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) and input your Groq API Key when prompted by the modal overlay.

---

## Vercel Deployment ☁️

This repository is optimized to be deployed as two separate Vercel projects:

1. **Backend**: Point to the `backend` folder as the root directory. Vercel will automatically configure the serverless function handler through `backend/vercel.json`.
2. **Frontend**: Point to the `frontend` folder as the root directory, set the preset to **Next.js**, and add the `NEXT_PUBLIC_BACKEND_URL` environment variable pointing to your deployed backend.

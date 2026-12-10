# FundingAssessmentTool

Full-stack application designed to evaluate multi-company R&D or innovation projects.

![Form](./screenshots/form.png)
**1. User fills a form for the project idea**
![Advanced settings](./screenshots/advanced-settings.png)
**2. Every detail is customizable**
![Results](./screenshots/results.png)
**3. User gets detailed feedback on the idea and likelihood of funding**

## Table of Contents

- [Concept](#concept)
- [Overview](#overview)
- [Key Features](#key-features)
  - [Frontend](#frontend)
  - [Multi-Company Assessment](#multi-company-assessment)
  - [Financial Data Input](#financial-data-input)
  - [Funding History](#funding-history)
  - [Enhanced PRH Company Search](#enhanced-prh-company-search)
  - [AI-Assisted Text Analysis](#ai-assisted-text-analysis)
  - [Configurable Rule Engine](#configurable-rule-engine)
- [Score Aggregation](#score-aggregation)
- [Tech Stack](#tech-stack)
- [Running the Project](#running-the-project)
  - [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)

## Concept

The tool combines deterministic financial rules, historical funding data, and AI-powered text interpretation to provide clear feedback on project readiness and potential fit for public funding.  
The overall assessment result is **not** intended as a prediction or guarantee of funding. Instead, the tool’s value comes from helping users identify potential weaknesses, highlight strengths, and better understand how an application may be perceived.

## Overview

Users provide project details, company information, financial data, and textual descriptions. These inputs are analyzed through a combination of structured rule-based logic and AI-driven interpretation, resulting in a clear and readable summary of strengths, risks, and alignment with common funding criteria.

The system mirrors many patterns used in real-world evaluation processes by public funding organizations. While it cannot cover every nuance of actual decision-making, it is designed to be highly customizable, extendable, and adaptable to different assessment styles.

This tool has been developed in collaboration with **Solita Oy** and **Tampere University of Applied Sciences (TAMK)**.

## Key Features

### Frontend

The UI is a responsive, form-driven interface with:

- Live input validation and autocomplete
- Finnish and English localization
- Light and dark mode support
- About page that make it easy to understand how the tool works

### Multi-Company Assessment

Users can define one or multiple participating companies, each with:

- Business ID
- Budget and requested funding
- Role description
- Financial inputs when applicable
- Additional context such as whether the company should be treated as a startup or an R&D-driven organization

### Financial Data Input

Finland has no public API for company financials, so the tool provides two user-friendly alternatives:

- Direct manual entry
- Smart parsing of pasted financial data copied directly from sources like Kauppalehti

### Funding History

Historical funding information is sourced from Business Finland.  
Because there is no official API for this data either, the repository includes:

- A local dataset stored in the backend (`server/businessFinlandFundingData.json`)
- A Playwright-based automation script for downloading updated funding files from the Business Finland website (`pnpm generate-funding-data`)

This keeps funding history data easily and reliably up to date.

### Enhanced PRH Company Search

Company autocomplete and Business ID lookups rely on the existing PRH API.  
The backend improves the raw responses by applying custom sorting, filtering, and name selection logic to provide more relevant results to end users.

### AI-Assisted Text Analysis

An LLM, through any OpenAI compatible API, assists with evaluating:

- Project description (strategic fit, novelty)
- Company role descriptions (clarity, relevance)

The AI component is used only where interpretive text analysis adds meaningful value. It does not replace the rule-based evaluation.

### Configurable Rule Engine

All rules and weights can be adjusted, including:

- Financial ratio thresholds
- Funding risk parameters
- Category-level weightings

This enables tailoring the strictness of the evaluation or exploring alternative scoring models.

## Score Aggregation

Scores are combined using configurable weighted averages.  
Company-level scores are scaled according to each company’s relative budget share, ensuring balanced multi-company evaluation.

## Tech Stack

- Frontend: React, TypeScript, Vite
- Backend: Express, TypeScript, deployed as a Vercel serverless function (`api/index.ts`)
- Validation & Shared Models: Zod
- OpenAPI: Live API documentation generated from Zod schemas
- Automation: Playwright script for funding data retrieval (`scripts/generate-funding-data.ts`)
- Tooling: pnpm, Vitest, Oxlint, Oxfmt, Lefthook

## Project Structure

```
api/       Vercel function entry, serves every /api/* request
server/    Backend: Express app, assessment rules, company search, AI client
shared/    Zod schemas and types shared by the frontend and the backend
src/       Frontend React app
scripts/   Funding data generator
```

## Running the Project

Requires Node.js 24+ and pnpm.

Install dependencies (also installs the Git hooks):

```
pnpm install
```

Development mode (the Vite dev server serves the API as well):

```
pnpm dev
```

Other scripts:

```
pnpm build        # production build of the frontend
pnpm test         # run tests
pnpm lint         # oxlint
pnpm format       # oxfmt
pnpm typecheck    # tsc
```

## Deployment

The project deploys to Vercel as is: the frontend is built with Vite and served
statically, and `api/index.ts` runs the Express app as a serverless function
(see `vercel.json`). Set the AI variables below in the project's environment variables.

### Environment Variables

AI analysis works with any OpenAI compatible chat completions API, such as
OpenAI, OpenRouter, Ollama, LM Studio or llama.cpp. Create `.env` in the project
root with any of the following, all optional:

```
# Defaults to https://api.openai.com/v1
AI_BASE_URL=http://localhost:11434/v1
# Sent as a bearer token when set
AI_API_KEY=
# Sent as the model when set
AI_MODEL=
```

Without `AI_BASE_URL` and `AI_API_KEY` the AI analysis is simply skipped. The
model must support structured outputs (`response_format` with a JSON schema).

## API Documentation

OpenAPI documentation is available at runtime:

```
http://localhost:5173/api/docs
```

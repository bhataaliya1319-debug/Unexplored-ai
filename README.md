# UNEXPLORED — starter project

A dark futuristic AI chat starter built with Next.js App Router. The web interface is the first milestone; Android (Capacitor) and Windows (Tauri) packaging come after the web app is stable.

## Requirements
- Node.js 20.9+ (use a current supported LTS release)
- npm

## Run locally
1. Extract this folder.
2. Open a terminal in the `unexplored` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your provider API key to `.env.local` (never put it in browser code or commit it).
6. Run `npm run dev`.
7. Open http://localhost:3000.

Without an API key, the interface loads but chat replies will show a setup message.

## AI provider
This starter uses OpenRouter's OpenAI-compatible chat-completions endpoint. Choose a model available to your account by setting `OPENROUTER_MODEL`. Free model names, availability, and rate limits can change. A free provider key is not a promise of unlimited free usage.

## Important before public launch
This is a prototype, not a production-ready public service. Before allowing public accounts, add authentication, database-backed conversation storage, per-user rate limits, abuse prevention, provider budget caps, privacy controls, logging/monitoring, and appropriate safety handling. Keep all provider keys on the server.

## Planned milestones
1. Web chat MVP (current starter)
2. Streaming replies, conversation history, model selector
3. Accounts, database, usage quotas, safety and privacy controls
4. Android packaging with Capacitor
5. Windows desktop packaging with Tauri
6. Research, study, code and image tools

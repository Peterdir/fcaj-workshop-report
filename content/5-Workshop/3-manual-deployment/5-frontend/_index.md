---
title: "Frontend UI"
date: 2026-12-10
weight: 5
chapter: false
pre: " <b> 5.3.5 </b> "
draft: true
params:
  owner: "Nhật Anh"
  contributors: ["Duy"]
  report_section: "5.3.5"
---

## Purpose and frontend structure

The frontend uses React 19, Vite 6 and Tailwind CSS 4. The Agent Portal manages conversations; the Simulator produces labeled Shopee/Zalo/WebChat test traffic. `auth.js` handles Cognito SRP/tokens, `apiClient.js` handles REST/WS and `useInbox.js` coordinates UI state. Navigation uses hashes: `/#login`, `/#inbox`, `/#simulator`.

## Cloud build preparation

1. Record the frontend commit, install with `npm.cmd ci` and run `npm.cmd test`.
2. Create `.env.production.local` from `.env.example`. Set `VITE_USE_MOCK=false`, the REST URL to the public CloudFront base URL including `/prod`, WS to the direct `wss://…/prod` endpoint and pool/client IDs to the correct Region. Match `VITE_AGENT_LIST` to agent identities; keep AI/fault UI disabled unless approved in the project scope.
3. Enable `VITE_SIMULATOR_WEBHOOK_AUTH` only when the protected simulator route is available. Never place app-client secrets, bot tokens or origin secrets in `VITE_*` variables, which are included in the frontend bundle.
4. Run `npm.cmd run build`. The `prebuild` configuration check rejects mock/placeholder builds; do not bypass it for deployment.
5. Hand `dist/`, commit, public configuration and build date to Duy. Upload in section 5.3.6 after the edge setup is ready.

## Synchronization and failures

The frontend encodes conversation IDs containing `#`. WS obtains a fresh ticket for every connection, pings every five minutes, reconnects with backoff and resynchronizes REST state. Three event types update inbound messages, outbound messages and conversations. A send action retains its requestId; SENDING/UNKNOWN are not treated as FAILED for automatic retry.

## Evidence to add

The AWS-hosted build has not been confirmed. Add real login, labeled Portal/Simulator, two-tab updates, reconnect/logout and the commit matching CloudFront content. Local mock behavior does not establish AWS integration.

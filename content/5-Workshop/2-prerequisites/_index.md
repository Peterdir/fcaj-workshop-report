---
title: "Prerequisites"
date: 2026-12-10
weight: 2
chapter: false
pre: " <b> 5.2. </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Nhật Anh","Duy"]
  report_section: "5.2"
---

## Required inputs

An AWS account with assigned permissions, a confirmed Region, budget/alerts, a Telegram bot, agent identities and access to both application repositories. The source configures Lambda for Node.js 22.x/arm64. Report authoring itself does not create resources or enter secrets.

## Preparation

1. Record account, Region, environment and owner; confirm Sydney or Singapore before using ARNs and URLs. The v3 design manages CloudFront-scoped WAF in `us-east-1`.
2. Vi prepares Cognito/IAM/SSM/budget, Hoài Nam data/queues/REST, Trung Nam logging and Duy bot/WS/hosting. Create log groups before invoking Lambda where required by dependencies.
3. Install Git and a Node version compatible with repository engines. Use `npm.cmd ci` with the lockfile, backend `npm.cmd run check` and frontend `npm.cmd test`. Record commands, versions and dated results instead of reusing historical test results.
4. Separate local mock, manual-demo and cdk-test. CDK uses separate bot/data/secrets/endpoints. Keep tokens/passwords/JWTs/tickets out of Git.

## Integration checklist

| Input | Handoff | Report status |
| --- | --- | --- |
| Security | Pool/client IDs, role ARNs, parameter paths without secret values | Awaiting complete confirmation |
| Data/API | Four tables, queue/mapping, REST origin, authorizer/CORS | Awaiting evidence |
| Edge | Public CloudFront API URL, OAC/WAF and origin guard | Incomplete |
| WS | Correct connection and management URLs | Initial setup recorded; integration pending |
| Frontend | Commit and cloud build with correct public configuration | Awaiting deployment evidence |

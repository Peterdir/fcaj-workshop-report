---
title: "Week 9 worklog"
date: 2026-11-27
weight: 9
chapter: false
draft: false
pre: " <b> 1.9. </b> "
---

## Week 9 objectives

**Period:** 23/11/2026 – 27/11/2026

- Kick off the **OmniInbox** group project, finalize project scope, and assign responsibilities across team members.
- Collaborate with the team to finalize the Serverless architecture in Sydney (`ap-southeast-2`) + CloudFront/WAF Global, monthly cost estimation, risk assessment, and Proposal document.

## Tasks carried out this week

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Mon | - Team kickoff meeting: finalize the **OmniInbox** topic and scope (live Telegram channel + 3 simulated channels: Shopee, Zalo, WebChat)<br>- Confirm individual responsibilities (assigned to Telegram Bot & Webhook, WebSocket API & `omni-ws-handler`, `omni-outbound-sender`, and S3/CloudFront hosting) | 23/11/2026 | 23/11/2026 | [Proposal](../../2-proposal/) |
| Tue | - Analyze system requirements, inbound/outbound message flows, delivery states (`SENDING`, `SENT`, `FAILED`, `UNKNOWN`), and WebSocket ticket authentication<br>- Align on AWS Serverless services in Sydney (`ap-southeast-2`) with CloudFront and AWS WAF Global | 24/11/2026 | 24/11/2026 | [AWS Serverless Architecture](https://aws.amazon.com/architecture/serverless/) |
| Wed | - Review and refine the OmniInbox architecture diagram, API contracts, and inter-module handoff parameters with team members | 25/11/2026 | 25/11/2026 | [Proposal](../../2-proposal/) |
| Thu | - Join the team cost estimation on AWS Pricing Calculator (baseline **\$8.45/month** before tax, **\$10/month** AWS Budgets alert at 80% and 100%) and risk matrix review (SQS/DLQ retry, WAF origin protection, Cognito/IAM) | 26/11/2026 | 26/11/2026 | [AWS Pricing Calculator](https://calculator.aws/#/estimate?id=2ec318ee48e87a4d9bcf951d3d545e9e7c58b79f) |
| Fri | - Finalize the team Proposal document<br>- Inspect shared backend/frontend repositories and verify local unit tests before Week 10 deployment<br>- Update weekly worklog | 27/11/2026 | 27/11/2026 | Team repository & docs |

## Week 9 achievements

- Aligned with the team on OmniInbox scope, member boundaries, and API/WebSocket integration contracts.
- Completed the Serverless architecture design, cost estimation (\$8.45/month baseline), risk assessment, and Proposal document on schedule.
- Verified local backend/frontend build and unit tests in preparation for AWS deployment in Weeks 10–11.

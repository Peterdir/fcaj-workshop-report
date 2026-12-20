---
title: "Week 11 worklog"
date: 2026-12-11
weight: 11
chapter: false
draft: false
pre: " <b> 1.11. </b> "
---

## Week 11 objectives

**Period:** 07/12/2026 – 11/12/2026

- Verify WebSocket real-time push and Telegram two-way messaging after IAM `ManageConnections` scoping.
- Deploy frontend hosting using private Amazon S3, Origin Access Control (OAC), and Amazon CloudFront, write technical blogs, and prepare bilingual workshop documentation and authentication test evidence.

## Tasks carried out this week

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Mon | - After `execute-api:ManageConnections` permissions are added for the WebSocket API, verify one-time ticket auth (`wscat`), `PING`/`PONG`, and `clientType` filtering<br>- Register the Telegram Webhook with `X-Telegram-Bot-Api-Secret-Token` and test live two-way Telegram ↔ Portal messaging | 07/12/2026 | 07/12/2026 | [WebSocket IAM](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-control-access-iam.html)<br><https://core.telegram.org/bots/api> |
| Tue | - Create a private Amazon S3 bucket in Sydney (`ap-southeast-2`) with Block Public Access enabled<br>- Complete AWS Support account verification for CloudFront, create the CloudFront distribution with OAC, and configure the `/prod/*` API origin behavior and `x-omni-origin-verify` custom header with the team | 08/12/2026 | 08/12/2026 | [Amazon CloudFront OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) |
| Wed | - Upload the frontend Vite build (`dist/`), run CloudFront invalidations, and fix the `AccessDenied` error on `/#login` (default root object and bucket policy)<br>- Coordinate production CORS configuration with the REST API owner | 09/12/2026 | 09/12/2026 | Team repository & docs |
| Thu | - Coordinate authentication test cases with the team (missing/reused/expired WebSocket ticket `401`, invalid Telegram webhook secret `403`)<br>- Write technical blogs and capture clean, redacted screenshots for Workshop sections `5.3.4` and `5.3.6` | 10/12/2026 | 10/12/2026 | [Blogs Posted](../../3-blogsposted/) |
| Fri | - Draft bilingual VI/EN workshop instructions for assigned modules and review deployed configurations against the architecture diagram with the team<br>- Update weekly worklog | 11/12/2026 | 11/12/2026 | [Workshop](../../5-workshop/) |

## Week 11 achievements

- Verified one-time WebSocket ticket authentication, real-time event push, and live two-way Telegram messaging across the Serverless pipeline.
- Deployed the private S3 + OAC + CloudFront distribution serving both static frontend assets and uncached `/prod/*` API/webhook routes over HTTPS.
- Resolved CloudFront account verification and `/#login` `AccessDenied` issues, completed technical blogs, and handed over bilingual documentation and evidence screenshots for sections `5.3.4` and `5.3.6`.

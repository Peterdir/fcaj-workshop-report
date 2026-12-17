---
title: "Week 11 worklog"
date: 2026-12-11
weight: 11
chapter: false
draft: true
pre: " <b> 1.11. </b> "
---

## Week 11 objectives

**Period:** 07/12/2026 – 11/12/2026

- Complete the technical blog post on 09/12/2026.
- Deploy assigned project components (Telegram Bot, WebSocket API, outbound Lambda, S3/CloudFront hosting) and gather evidence for the workshop report.

## Tasks carried out this week

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Mon – Tue | - Study DynamoDB query optimization and confirm required inputs/IAM permissions with the team before deployment | 07/12/2026 | 08/12/2026 | <https://000039.awsfcaj.com><br>Team documentation |
| Wed | - Write the technical blog post sharing AWS knowledge learned during the internship<br>- Set up Telegram Bot, store token in SSM Parameter Store, and deploy WebSocket API (`omni-ws-handler`) | 09/12/2026 | 09/12/2026 | Team documentation<br><https://core.telegram.org/bots/api> |
| Thu – Fri | - Deploy `omni-outbound-sender` Lambda and configure S3 private + OAC + CloudFront for the frontend<br>- Capture screenshots, document assigned sections in Hugo format, and update worklog | 10/12/2026 | 11/12/2026 | Team documentation<br><https://docs.aws.amazon.com/> |

## Week 11 achievements

- Finished writing the technical blog post on 09/12/2026.
- Stored the Telegram Bot token in SSM Parameter Store and deployed `omni-ws-handler`, the WebSocket API, and `omni-outbound-sender` on AWS.
- Set up a private S3 bucket with OAC and CloudFront distribution to host the frontend build.
- Documented assigned workshop sections (Telegram, WebSocket, outbound, hosting) with screenshots and aligned them with the team repository.

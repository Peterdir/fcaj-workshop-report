---
title: "Week 8 worklog"
date: 2026-11-20
weight: 8
chapter: false
draft: true
pre: " <b> 1.8. </b> "
---

## Week 8 objectives

**Period:** 16/11/2026 – 20/11/2026

- Focus on the Serverless Chat workshop to gain a solid grasp of API Gateway WebSocket before applying it to OmniInbox.

## Tasks carried out this week

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Mon – Thu | - Complete the Serverless Chat workshop using API Gateway WebSocket (`$connect`, `$disconnect`, storing `connectionId` in DynamoDB, and pushing messages back via Management API) | 16/11/2026 | 19/11/2026 | <https://000117.awsfcaj.com/> |
| Fri | - Take notes on applying the WebSocket flow to OmniInbox (connection tickets, event broadcasting)<br>- Update worklog | 20/11/2026 | 20/11/2026 | Team documentation |

## Week 8 achievements

- Understood the API Gateway WebSocket connection lifecycle and how to track `connectionId` records in DynamoDB.
- Successfully tested pushing realtime events from Lambda back to connected clients.
- Noted key considerations for OmniInbox WebSocket design (handling stale connections and filtering events by client type).

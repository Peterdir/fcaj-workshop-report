---
title: "Auth & Security"
date: 2026-12-10
weight: 2
chapter: false
pre: " <b> 5.4.2 </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Trung Nam","Hoài Nam","Duy"]
  report_section: "5.4.2"
---

## Test scope

Test Cognito-protected REST, one-use WS tickets, webhook secrets and edge/origin controls. The source evidence records a 401 for a WS connection without a ticket; this does not establish valid, expired or reused ticket behavior.

![WebSocket rejects a missing ticket](/images/5-Workshop/5-4-2/03-websocket-missing-ticket-401.png)

| Case | Condition | Expected outcome | Actual |
| --- | --- | --- | --- |
| A01 | Missing/invalid/expired REST JWT | Rejected without conversation data | Pending |
| A02 | WS without a ticket | 401 | Recorded in source screenshot |
| A03 | New, reused and expired tickets | First valid use succeeds; reuse/expiry rejected | Pending |
| A04 | Missing/wrong Telegram secret | No enqueue | Pending |
| A05 | Another agent replies to an owned conversation | Conflict matching deployed code | Pending |
| E01 | Direct public S3 request | Blocked; CloudFront OAC read succeeds | Pending |
| E02 | `/prod/*` through CloudFront | Correct origin/stage; API JSON/status preserved | Pending |
| E03 | Controlled request matching a WAF test rule | Recorded WAF Block without disrupting valid webhooks | Pending |
| E04 | Direct REST origin request with valid JWT but missing/wrong origin header | Origin guard rejects before business handling | Pending |
| E05 | Repeated dynamic requests after a data change | No API cache; errors remain JSON/status, not HTML 200 | Pending |

Block Public Access and an attached role alone do not establish OAC/least privilege. Add policies, actions/resources, Web ACL association and request evidence. The current checkout lacks the v3 origin guard; identify the guarded deployed package before marking E04 passed. Do not save secret header values, JWTs or tickets.

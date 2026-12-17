---
title: "Message Flow"
date: 2026-12-10
weight: 1
chapter: false
pre: " <b> 5.4.1 </b> "
draft: true
params:
  owner: "Nhật Anh"
  contributors: ["Duy","Trung Nam"]
  report_section: "5.4.1"
---

## Objective and prerequisites

Verify Telegram → Portal → Telegram, two-agent synchronization and simulated-channel labeling. Requires a cloud build, Cognito users, registered webhook, SQS mapping and working WS. No evidence currently establishes the following cases as passed.

| ID | Action | Expected outcome | Actual |
| --- | --- | --- | --- |
| M01 | Send a uniquely marked Telegram message | One inbound message, correct conversation, UI updates without refresh | Unverified |
| M02 | Assign and reply | Telegram receives reply; SENT and OUTBOUND_MESSAGE recorded | Unverified |
| M03 | Change assignment/status across two agents | CONVERSATION_UPDATED on both UIs; suitable 409 on conflict | Unverified |
| M04 | Resolve, then send a new customer message | Conversation reopens according to deployed logic | Unverified |
| M05 | Use each Simulator channel | Simulated label; outbound deliveredVia=simulator | Unverified |
| M06 | Disconnect WS, send during outage, reconnect | New ticket and REST resync recover missed messages | Unverified |

Record date, config/commit, test markers, both sides’ screenshots and sanitized logs. Use test customer data. Separate mock and cloud results; code support does not establish M01–M06 as passed.

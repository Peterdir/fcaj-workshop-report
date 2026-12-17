---
title: "Retry & DLQ"
date: 2026-12-10
weight: 3
chapter: false
pre: " <b> 5.4.3 </b> "
draft: true
params:
  owner: "Hoài Nam"
  contributors: ["Trung Nam"]
  report_section: "5.4.3"
---

## Source behavior

The normalizer claims idempotency by channel/sender/message ID, transitions PROCESSING → DONE and writes message/conversation data transactionally. Local code uses a 20-second stale lock; SAM defaults are 10-second timeout, 60-second visibility and maxReceiveCount 5. Record the actual manual deployment version/configuration separately.

Outbound uses requestId, conditional claims and SENDING/SENT/FAILED/UNKNOWN states. Telegram delivery is outside a DynamoDB transaction; an uncertain timeout must not trigger an unconditional retry.

| Case | Controlled test | Observation | Status |
| --- | --- | --- | --- |
| R01 | Resubmit the same inbound payload | No duplicate completed business processing/message | Not run on AWS |
| R02 | Same message_id across different Telegram chats | Distinct customers are not conflated | Not run on AWS |
| R03 | Fail one batch record | Only that record appears in batchItemFailures | Not run on AWS |
| R04 | Inject a fault in a test environment | Retry, DLQ, alarm and redrive after correction | Not run on AWS |
| R05 | Repeat a requestId | No new send action beyond the idempotency behavior | Not run on AWS |
| R06 | Retry FAILED and attempt SENDING/UNKNOWN | FAILED is claimed; uncertain cases blocked | Not run on AWS |

Collect record counts, logs and before/after states as well as UI evidence. Disable fault injection afterward; do not redrive the entire production queue for demonstration. Keep unit-test and AWS results separate.

---
title: "OmniInbox project proposal"
date: 2026-12-10
weight: 2
chapter: false
draft: true
pre: " <b> 2. </b> "
---

# OmniInbox — Customer support on AWS

## 1. Summary and problem

Small stores often switch between several applications to read and answer customer messages. A team of roughly two agents needs a shared conversation list to reduce missed messages, duplicate replies and unclear ownership. OmniInbox proposes one Agent Portal with real-time updates and conversation assignment.

## 2. Objectives and scope

Implement ingestion, history, assignment, replies and status tracking using a serverless architecture. Telegram is the real integration. Shopee, Zalo and WebChat are simulated to demonstrate channel normalization; their production APIs are not claimed as integrated. Two agents and 6,000 monthly messages are assumptions in plan v3, not measured traffic.

Amazon Bedrock reply suggestions are optional and separate from core acceptance criteria. CDK recreation follows the manual baseline in an isolated environment.

## 3. Proposed solution

| Area | Components | Responsibility |
| --- | --- | --- |
| Frontend | React 19, Vite 6, Tailwind 4 | Agent Portal and Customer Simulator |
| Edge | Private S3/OAC, CloudFront, Global WAF | Web delivery; uncached REST/webhook behavior |
| Authentication | Cognito | Agent login and protected REST authorizer |
| Inbound | API Gateway, ingest Lambda, SQS/DLQ, normalizer | Webhooks, decoupling, deduplication and normalization |
| Storage | Four DynamoDB tables | Conversations, messages, idempotency/tickets and connections |
| Realtime/outbound | WS API, WS handler, API handler, outbound Lambda | Tickets, events, assignment and Telegram replies |
| Operations | SSM, IAM, CloudWatch/SNS, CloudTrail | Secrets, permissions, logs/alarms and management audit trail |

The browser calls Cognito and WebSocket directly. Two CloudFront origins and WAF are the v3 target design; the origin guard must be verified in deployed code. Duy’s manual record dated 9 December uses Sydney, while the original design uses Singapore. Consistent placement of all resources has not been confirmed.

## 4. Delivery and responsibilities

Manual deployment with continuous evidence collection → testing/demo/baseline measurements → cost and clean-up documentation → isolated CDK recreation. Vi owns architecture/security/cost; Hoài Nam owns inbound/data/REST; Duy owns Telegram/WS/outbound/hosting; Nhật Anh owns frontend; Trung Nam owns observability/QA/editing. Individual contributions require supporting evidence.

## 5. Acceptance criteria

- Real two-way Telegram messaging on AWS, distinguished from local mock behavior.
- Two agents receive WS updates; reconnect obtains a new ticket and resynchronizes history.
- Cognito, one-use tickets, webhook secrets, role permissions and origin guard are tested.
- Dedupe, retry, DLQ and outbound states match the deployed code/version.
- Step-by-step screenshots, a demo video/link, measured p50/p95 with methodology, cost analysis and clean-up runbook.

These are target criteria, not confirmed outcomes.

## 6. Budget and risks

Plan v3 records a **USD 8.50/month** core estimate, **USD 0.06** optional AI and a **USD 10/month** budget. No Calculator export or Billing evidence has been supplied to verify these figures, and Sydney pricing has not been confirmed. These are attributed planning figures, not a current quote or actual spend. Section 5.5 will add sources, pricing dates, assumptions, taxes/credits and optimization comparisons.

Main risks include code/document/Region drift, duplicate external Telegram delivery, direct-origin access, missed events during reconnect and costs outside the baseline. Mitigations include inventory/version records, UNKNOWN delivery states, direct-origin testing, REST resynchronization, alarms and residual-resource checks.

## 7. Expected deliverables

A bilingual FCAJ report, 22-page workshop outline, frontend/backend source, sanitized evidence and recreation/clean-up runbooks. The Workshop records exact steps and results as evidence becomes available.

---
title: "Introduction"
date: 2026-12-10
weight: 1
chapter: false
pre: " <b> 5.1. </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Hoài Nam","Duy","Nhật Anh"]
  report_section: "5.1"
---

## Problem and scope

OmniInbox gives a small support team one place to track, assign and answer conversations. Telegram is the only real channel; Shopee, Zalo and WebChat are simulated. Bedrock AI is optional. Two agents and 6,000 messages per month are v3 planning assumptions.

## Components and data flow

1. The browser loads the site through CloudFront → private S3/OAC. In v3, WAF is attached to CloudFront and uncached `/prod/*` traffic is forwarded to Regional API Gateway.
2. Ingest validates webhooks, enqueues to SQS and acknowledges queuing. The normalizer processes batches and uses idempotency plus DynamoDB transactions to save messages and update conversations. Failed records are returned in `batchItemFailures`; configured repeated failures reach the DLQ.
3. Agents sign in with Cognito, fetch REST data, request a ticket through `POST /ws-ticket` and connect directly to WebSocket. Events are `NEW_MESSAGE`, `OUTBOUND_MESSAGE` and `CONVERSATION_UPDATED`.
4. Outbound derives the channel/recipient from the conversation, sends through Telegram or records simulated delivery, persists the outcome and broadcasts. Reconnect reloads REST data to recover missed events.

| Table | Key / purpose |
| --- | --- |
| OmniConversations | `conversationId`; `gsi-all-by-time` for time-ordered listing |
| OmniMessages | `conversationId` + `messageId`; message history |
| OmniIdempotency | `messageKey`; deduplication and WS tickets, cleanup TTL |
| OmniWSConnections | `connectionId`; connections and `clientType`, TTL |

## Architecture evidence

No team-authored architecture diagram was present in the sources inspected. Add the editable source and AWS-icon export after inventory review. A conceptual diagram does not establish production deployment.

The original design uses Singapore; Duy’s WS/S3 record from 9 December uses Sydney. Keep each evidence item’s Region until the environment is reconciled. CloudFront/WAF and origin guarding require deployment evidence; the local source lacks the origin guard described in v3.

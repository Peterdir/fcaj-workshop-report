---
title: "Week 10 worklog"
date: 2026-12-04
weight: 10
chapter: false
draft: false
pre: " <b> 1.10. </b> "
---

## Week 10 objectives

**Period:** 30/11/2026 – 04/12/2026

- Deploy assigned OmniInbox infrastructure components in Sydney (`ap-southeast-2`): Telegram Bot & SSM Bot Token, WebSocket API (`omni-ws-handler`), and outbound delivery (`omni-outbound-sender`).
- Synchronize deployment steps with team handoffs (Cognito, SSM Parameter Store, IAM Roles, DynamoDB tables, and REST API).

## Tasks carried out this week

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Mon | - Review `omni-ws-handler` and `omni-outbound-sender` source code, environment variables, and local tests<br>- Align on Sydney (`ap-southeast-2`) deployment conventions and Cognito configuration with the team | 30/11/2026 | 30/11/2026 | Team repository & docs |
| Tue | - Create the OmniInbox Telegram Bot via BotFather and review Telegram Bot API (`setWebhook`, `sendMessage`, `X-Telegram-Bot-Api-Secret-Token`)<br>- Build and verify deployment ZIP packages for `omni-ws-handler` and `omni-outbound-sender` | 01/12/2026 | 01/12/2026 | <https://core.telegram.org/bots/api> |
| Wed | - Store the Telegram Bot Token securely in SSM Parameter Store (`SecureString` encrypted with KMS) in coordination with the team's SSM setup | 02/12/2026 | 02/12/2026 | [SSM Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html) |
| Thu | - Receive Lambda and API Gateway IAM Roles; deploy `omni-ws-handler` Lambda (Node.js 22.x / arm64)<br>- Create API Gateway WebSocket API (`$connect`, `$disconnect`, two-way `$default`) and deploy the `prod` stage with throttling and CloudWatch access logging | 03/12/2026 | 03/12/2026 | [API Gateway WebSocket](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api.html) |
| Fri | - Deploy `omni-outbound-sender` Lambda with its IAM Role and environment variables<br>- Hand over WebSocket API ID and endpoint for IAM `ManageConnections` scoping and frontend integration; update weekly worklog | 04/12/2026 | 04/12/2026 | [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) |

## Week 10 achievements

- Created the Telegram Bot and stored the Bot Token securely in SSM Parameter Store (`SecureString`) without exposing secrets in code or chat.
- Deployed `omni-ws-handler` and the API Gateway WebSocket `prod` stage with throttling and CloudWatch access logging.
- Deployed `omni-outbound-sender` and handed over WebSocket API details to the team for permission scoping and integration in Week 11.

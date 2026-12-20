---
title: "Self-evaluation"
date: 2026-12-17
weight: 6
chapter: false
draft: false
pre: " <b> 6. </b> "
---

During my internship with the **AWS First Cloud AI Journey (FCAJ)** program from **01/10/2026** to **18/12/2026**, I had the chance to practice AWS services hands-on, moving from foundational services (IAM, VPC, EC2, S3, RDS) to a Serverless architecture. In our team project **OmniInbox**, I was responsible for **Telegram Bot & SSM Parameter Store setup, the WebSocket API (`omni-ws-handler`), the outbound Lambda (`omni-outbound-sender`), and frontend hosting with private S3 + OAC + CloudFront**, as well as capturing evidence and documenting sections `5.3.4` and `5.3.6`.

Working on a real team deployment gave me a much better understanding of how AWS services connect in practice compared to isolated labs—especially reading logs, verifying IAM permissions, troubleshooting CloudFront/S3 issues, and coordinating configuration handoffs with teammates.

Below is my personal self-evaluation across the internship criteria:

| No. | Criteria | Description | Good | Fair | Average |
| --- | --- | --- | :---: | :---: | :---: |
| 1 | **Professional knowledge & skills** | Applying AWS Serverless services to assigned components and handling live configurations | ☐ | ✅ | ☐ |
| 2 | **Ability to learn** | Studying FCAJ labs, AWS Docs, and Telegram Bot API independently and applying them to the project | ✅ | ☐ | ☐ |
| 3 | **Proactiveness** | Troubleshooting deployment blockers independently (AWS Support verification for CloudFront, fixing `/#login` `AccessDenied`) | ✅ | ☐ | ☐ |
| 4 | **Sense of responsibility** | Completing assigned components, gathering screenshots, and handing over configurations to the team | ✅ | ☐ | ☐ |
| 5 | **Discipline** | Following program rules, maintaining weekly worklogs, and staying on track for submission | ✅ | ☐ | ☐ |
| 6 | **Progressive mindset** | Incorporating team feedback on Region alignment, screenshot hygiene, and Hugo documentation | ✅ | ☐ | ☐ |
| 7 | **Communication** | Exchanging inputs and outputs with teammates handling IAM, REST API, frontend, and QA | ☐ | ✅ | ☐ |
| 8 | **Teamwork** | Coordinating Telegram, WebSocket, and CloudFront/WAF integration and resolving Git conflicts cleanly | ✅ | ☐ | ☐ |
| 9 | **Professional conduct** | Respecting teammates and protecting secrets/tokens (never sharing tokens in chat or screenshots) | ✅ | ☐ | ☐ |
| 10 | **Problem-solving skills** | Narrowing down issues using CloudWatch Logs, `wscat`, and step-by-step configuration checks | ☐ | ✅ | ☐ |
| 11 | **Contribution to project** | Deploying and documenting the Telegram, WebSocket, outbound, and S3/CloudFront hosting components | ✅ | ☐ | ☐ |
| 12 | **Overall** | Overall assessment of the 12-week internship | ✅ | ☐ | ☐ |

### Areas for Improvement

- **Align cross-team dependencies earlier:** Early in deployment, we still had to pause and re-verify several parameters (Region, origin URLs, IAM roles); next time I should confirm a shared configuration sheet upfront.
- **Faster troubleshooting and doc lookup:** Diagnosing AWS-specific configuration issues (such as CloudFront behaviors, default root objects, and OAC/IAM permissions) still took noticeable time; I want to rely more on official AWS Docs and CLI checks alongside the Console.
- **Documenting alongside deployment:** Capturing clean screenshots and taking structured notes right after each step will avoid piling documentation work into the final week.

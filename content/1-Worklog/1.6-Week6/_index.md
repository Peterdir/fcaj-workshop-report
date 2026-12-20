---
title: "Week 6 worklog"
date: 2026-11-06
weight: 6
chapter: false
draft: false
pre: " <b> 1.6. </b> "
---

## Week 6 objectives

**Period:** 02/11/2026 – 06/11/2026

- Master user authentication with Amazon Cognito and secrets/configuration management with AWS Systems Manager Parameter Store and AWS KMS.
- Understand audit logging with AWS CloudTrail.

## Tasks carried out this week

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Mon – Wed | - Practice user authentication with Amazon Cognito (User Pool, App Client, sign-in flow, JWT token inspection, Cognito Authorizer) | 02/11/2026 | 04/11/2026 | <https://000081.awsfcaj.com/> |
| Thu | - Study AWS KMS and AWS Systems Manager Parameter Store (`SecureString` parameters for storing secrets outside source code) | 05/11/2026 | 05/11/2026 | <https://000031.awsfcaj.com/> |
| Fri | - Learn AWS CloudTrail basics (Management Events, Event History, auditing configuration changes)<br>- Update weekly worklog | 06/11/2026 | 06/11/2026 | <https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html> |

## Week 6 achievements

- Configured an Amazon Cognito User Pool and understood how clients obtain and attach JWT tokens to API requests.
- Learned how to store sensitive tokens and secrets as encrypted `SecureString` parameters in SSM Parameter Store with KMS.
- Understood how CloudTrail tracks API-level management activities across an AWS account.

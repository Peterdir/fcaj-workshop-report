---
title: "Cost Optimization"
date: 2026-12-10
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
draft: true
params:
  owner: "Vi"
  contributors: ["Hoài Nam","Duy","Trung Nam"]
  report_section: "5.5"
---

## Estimate basis

Plan v3 records two agents, 6,000 monthly messages, **USD 8.50/month** core, **USD 0.06** optional AI and a **USD 10/month** budget. These are attributed planning figures, not validated Calculator/Billing results in the inspected sources. They are not current quotes, commitments or actual spend. The final estimate must reflect Sydney if that is the confirmed manual environment.

## Calculator inputs to complete

| Area | Inputs to record | Verified estimate |
| --- | --- | --- |
| API Gateway REST/WS | Requests, WS messages, connection minutes | Pending |
| Lambda | Invocations, memory, duration and architecture per function | Pending |
| DynamoDB | Reads/writes, transactions, storage, GSI, PITR | Pending |
| SQS | Requests, payload, polling/retries | Pending |
| S3/CloudFront | Storage, requests, transfer and pricing plan | Pending |
| WAF | Web ACL/rules/requests | Pending |
| Cognito/SSM/CloudWatch/SNS/CloudTrail | Usage, logs, retention, alarms and audit storage | Pending |
| Optional Bedrock | Model/Region, tokens per call and call volume | Not enabled/verified |

Add Calculator URL/export, pricing date, Region, assumptions, inclusions/exclusions, tax and credits/free-tier treatment. Include actual resources such as WAF and GSI rather than omitting them to reduce the total.

## Actual spend and optimization

Billing covers the real demo period, unlike a monthly estimate. Record period, usage, credits/free tier and isolated CDK-test costs. Billing evidence is not yet available.

Proposed experiments include Lambda memory/duration, log retention, SQS polling, appropriate TTL and CloudFront plan selection. Arm64/on-demand/SSM caching are source design choices, not measured savings. Report savings only with equivalent before/after workload and latency/error checks. A budget is an alert, not an automatic spending cap.

---
title: "Clean Up"
date: 2026-12-10
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
draft: true
params:
  owner: "Trung Nam"
  contributors: ["Vi","Hoài Nam","Duy","Nhật Anh"]
  report_section: "5.6"
---

## Runbook scope

This is a **draft procedure, not an executed deletion record**. Keep manual-demo for submission/review needs. Owners must review the resource ledger, shared/retained resources and backup requirements before execution.

## Dependency order

1. Save sanitized evidence/build/config and required data. Mark keep/delete per environment, stop Simulator/test ingress and remove the correct bot’s webhook when ending the demo.
2. Stop edge traffic. Disable the distribution and wait until deletion is allowed; disassociate WAF before deleting its ACL. Remove OAC/bucket policy only after checking remaining consumers and shared ownership.
3. Disable mappings/triggers, review queue/DLQ messages and delete demo APIs/stages, functions and integrations according to the ledger.
4. Preserve required data before deleting queues/tables. Check backups/PITR and retained data. For versioned S3, account for versions and delete markers before calling a bucket empty.
5. Remove dedicated Cognito, SSM and IAM resources after consumers stop. Revoke/rotate the bot token when retiring it; owners decide shared-secret retention.
6. Export required logs/audit data before removing dedicated log groups, alarms, filters, SNS, CloudTrail/storage and budgets. Check access-log buckets and WAF-related `us-east-1` resources where applicable.

## Verification

Reconcile every ledger ID across Sydney, Singapore and related Regions; record deletion/retention/reason/owner. Review retained resources and Billing/Usage after reporting delays. Deleting core Lambdas does not prove zero remaining cost. CDK bootstrap/test resources are checked separately in 5.7.3.

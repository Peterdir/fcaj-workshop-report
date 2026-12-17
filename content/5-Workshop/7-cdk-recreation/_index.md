---
title: "AWS CDK"
date: 2026-12-10
weight: 7
chapter: false
pre: " <b> 5.7. </b> "
draft: true
params:
  owner: "Vi"
  contributors: []
  report_section: "5.7"
---

## Recreation objective

CDK is planned to reproduce the verified manual configuration in an isolated `cdk-test` environment with separate data, bot, secrets, endpoints and names. No CDK app was present in the inspected infra directory; `infra/template.yaml` is SAM and does not establish CDK recreation.

Begin after the manual baseline, inventory/evidence, test/cost and reviewed clean-up runbook. Do not replace or remove manual-demo during the experiment.

{{% children /%}}

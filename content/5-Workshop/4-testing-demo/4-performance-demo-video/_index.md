---
title: "Metrics & Demo"
date: 2026-12-10
weight: 4
chapter: false
pre: " <b> 5.4.4 </b> "
draft: true
params:
  owner: "Trung Nam"
  contributors: ["Nhật Anh"]
  report_section: "5.4.4"
---

## Planned measurement method

Measure Lambda duration from CloudWatch REPORT separately from client-to-UI end-to-end latency. Record Region, code version, memory, workload, test window, sample count and clock synchronization. Separate warm/cold and real/simulated traffic; Lambda duration is not E2E latency.

Export sanitized raw samples from the latency tracker/CloudWatch. Explain percentile calculation, sample size, failures/timeouts and exclusions. Optimization comparisons use the same workload and change one variable at a time.

| Metric | Baseline | After optimization | Source |
| --- | --- | --- | --- |
| E2E p50/p95 | Unmeasured | Unmeasured | Awaiting data |
| Lambda duration p50/p95 | Unmeasured | Unmeasured | Awaiting REPORT |
| Errors/timeouts and sample size | Unmeasured | Unmeasured | Awaiting logs |

## Demo video script

Scope → login → Telegram inbound → assignment/reply → second agent update → labeled Simulator → reconnect/resync → performed failure/alarm tests → cost/cleanup. Show commit and date, redact sensitive information. No verified video or production link is available yet; add after recording and review.

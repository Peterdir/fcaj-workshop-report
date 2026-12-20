---
title: "Event 3: FCAJ Community Day 14/11"
date: 2026-11-14
weight: 3
chapter: false
draft: false
pre: " <b> 4.3. </b> "
---

# Event Recap: "First Cloud AI Journey: Community Day 14/11"

**Date:** 14/11/2026

The FCAJ Community Day on 14/11 focused on taking AI applications from local prototypes to production enterprise systems on AWS, along with a deeper look at core AI Agent architecture (identity, context, and memory).

## Speakers
- **Khang Duong** – FCAJ member
- **Nguyen Quoc Bao** – Cloud Engineer, AWS First Cloud AI Journey
- **Huynh An Khung** – AI Engineer, FPT Software

---

## Key Takeaways

### 1. From Prototype to Production: Enterprise AI on the Cloud
One analogy that stuck with me was comparing a **home kitchen, a restaurant chain, and a central kitchen** to explain the difference between a Prototype, Enterprise AI, and Cloud Computing. In a classroom or demo setting, accuracy is usually the main focus. In production with real users, you have to balance four pillars: Security, Scalability, Reliability, and Cost.

On AWS, services like Lambda, IAM, KMS, Amazon Bedrock (with Guardrails), and Bedrock AgentCore help handle infrastructure and safety controls. On the cost side, routing simple tasks to smaller models and caching repeated queries avoids paying top-tier model pricing for everything.

### 2. Core Components of an AI Agent (AgentCore)
The second talk broke down what makes an AI Agent reliable in practice:
- **Identity & access (AgentCore Identity):** separating inbound authentication (users talking to the agent) from outbound authorization (the agent calling external tools or APIs).
- **Context engineering:** combining system prompts, RAG documents, tools, message history, and memory cleanly so the agent has the right information without noise.
- **Memory management (AgentCore Memory):** distinguishing short-term memory (current session context) from long-term memory (user preferences and extracted facts reused across sessions), while keeping storage, updates, and data privacy under control.

---

## Personal Takeaways & Application

- Getting a demo working locally is only the first step; non-functional requirements like IAM least privilege, data protection, and cost control have to be designed in from the start.
- For future LLM or agent projects, matching model size to task complexity, using caching, and adding observability are essential to keep latency and bills predictable.
- Separating short-term and long-term memory is a clean way to keep conversations personalized without stuffing entire histories into every prompt.

## Reflection

This session gave me a much clearer picture of the gap between calling an AI API in a demo and running an enterprise system reliably. Using everyday analogies to explain architectural trade-offs made the technical concepts easy to follow and remember.

---

## Event Photos

![Event 3 photo 1](/images/4-EventParticipated/4.3-Event3/event3-1.jpg)

![Event 3 photo 2](/images/4-EventParticipated/4.3-Event3/event3-2.jpg)

![Event 3 photo 3](/images/4-EventParticipated/4.3-Event3/event3-3.jpg)

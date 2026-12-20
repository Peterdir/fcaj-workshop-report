---
title: "Blogs Posted"
date: 2026-12-19
weight: 3
chapter: false
draft: false
pre: "<b>3. </b>"
---

### Blog 1 – Optimizing a serverless backend for 3 million requests a month

Our team compared two configurations for an online store in the Singapore Region using AWS Pricing Calculator. Four changes brought the estimated monthly cost down from **USD 62.26 to USD 12.73**. The article explains why we also chose DynamoDB on-demand capacity despite a USD 0.37 increase.

### Blog 2 – The frontend works, so why is the API returning HTML?

A product request returns `200 OK`, yet React fails to parse the JSON. Our team traces the response from API Gateway through CloudFront to explain why the browser receives `index.html` and how to preserve API errors when the frontend and API share a domain.

### Blog 3 – How Amazon CloudFront reduces origin load during a game launch like GTA VI

If 10,000 players request the same chunk of a game while the cache is empty, how many requests reach the origin? Our team looks at traffic from the GTA VI launch and uses an AWS example to explain how CloudFront combines requests and caches data across multiple tiers to reduce the load on Amazon S3.

{{% children /%}}

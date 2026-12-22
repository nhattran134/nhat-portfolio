---
title: 'AWS Cost Dashboard'
description: 'A cost dashboard for many AWS accounts, rebuilt from billing data by a GitLab pipeline, with no server to run.'
tags: ['AWS', 'FinOps', 'Python', 'GitLab CI', 'EKS']
date: '2026-05-01'
flow: ['Assume role', 'Cost Explorer', 'Billing export', 'EKS inventory', 'Build pages', 'GitLab Pages']
---

## Overview

A dashboard that shows an enterprise team where its AWS money goes. A Python script collects billing data across the accounts and writes static pages; a GitLab CI schedule runs it and publishes the result.

## Technical Highlights

- Reads Cost Explorer, the detailed billing export and the EKS API through assumed roles
- One filter by business segment for the cost, daily trend, compute, account and top-resource panels
- Click a day to see which accounts made up its cost
- Savings Plan coverage and reserved instance spend per account, with the services most likely behind the uncovered part
- Untagged spend, top resources, and the split between production and non-production
- EKS panels for node group schedules, and for clusters on versions that cost extra in extended support

## Role

Designed and built it.

---
title: 'AWS Landing Zone & FinOps'
description: 'A multi-account AWS foundation in Terraform: Control Tower, guardrails, security services and cost dashboards.'
tags: ['AWS', 'Control Tower', 'FinOps', 'Terraform']
date: '2026-01-01'
---

## Overview

A multi-account AWS foundation for a bank, built with Control Tower and kept in Terraform.

## Technical Highlights

- Nested organisational units, each enrolled in the Control Tower baseline
- Service control policies and tag policies as code
- GuardDuty, Security Hub and Inspector managed for the whole organisation
- CUDOS, CORA and cost anomaly dashboards, plus one for container costs
- GitLab CI pipelines that run Terraform in each environment

## Impact

- Business units could see their own cloud spend directly for the first time

## Role

Designed the foundation and built the Control Tower, security and dashboard code. The environments were a team effort.

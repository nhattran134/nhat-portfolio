---
title: 'Multi-Cloud Terraform Pipeline'
description: 'Reusable Terraform pipeline for AWS and Azure that plans every workspace, then scans and applies only those with changes.'
tags: ['Terraform', 'GitHub Actions', 'AWS', 'Azure', 'OPA']
date: '2026-02-01'
flow: ['Discover', 'Resolve Backend', 'Validate', 'Plan', 'Scan', 'Apply']
---

## Overview

A reusable Terraform pipeline with validate, plan, scan and apply stages for AWS and Azure.

## Technical Highlights

- Plans the workspaces in parallel, then scans and applies only the ones whose plan has changes
- OIDC sign-in to both clouds, with no stored credentials
- Checkov and Trivy after the plan, plus the team's own OPA policies when they are set
- Apply waits for an approval, and the run fails if an environment has no approver set
- Terratest suites for AWS and Azure
- Semantic versions, with a changelog for each release

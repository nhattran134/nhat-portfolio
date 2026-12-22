---
title: 'Monorepo CI/CD Pipeline'
description: 'Reusable CI/CD for a large .NET monorepo: 35 components, each with its own version, and one promotion path from development to production.'
tags: ['GitHub Actions', '.NET', 'Azure', 'GitOps', 'Release Please']
date: '2026-03-01'
flow: ['Find changes', 'Build', 'Scan', 'Publish', 'Promote', 'Deploy']
---

## Overview

A complete CI/CD system for an enterprise .NET monorepo with 35 separately versioned components, most of them Azure Functions and WebJobs. The logic lives in one shared blueprint: 13 reusable workflows and 32 actions. The newest parts, release bundles, the scan before promotion and the rollback guard, run first in two smaller repositories.

## Technical Highlights

- **Only what changed:** the pipeline finds the changed projects and builds them in parallel
- **A version per component:** Release Please gives each project its own semantic version and changelog
- **Build once:** the package that was tested is the one that moves up, checked by its SHA-256 digest and scanned again before promotion
- **State in Git:** one file per environment records what runs there, and a promotion is a pull request against it
- **Release bundles:** components that belong together are promoted together
- **Rollback:** one component or a whole bundle, stopped if the environment has changed since the rollback was prepared
- **Quality and security:** SonarQube analysis per project, and Trivy scans

## Impact

- Moved the build, scan and deploy logic into one shared blueprint
- Gave each component its own release cadence

## Role

Designed and built it.

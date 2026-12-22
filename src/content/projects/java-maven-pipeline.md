---
title: 'Java Maven Microservice Pipeline'
description: 'Reusable pipelines for Java Maven microservices on GitHub Actions and GitLab CI: build, scan, sign, promote and roll back.'
tags: ['GitHub Actions', 'GitLab CI', 'Java', 'Kubernetes', 'Supply Chain Security']
date: '2026-04-01'
flow: ['Build', 'Scan', 'Push image', 'Deploy', 'Release', 'Promote']
---

## Overview

Two reusable pipelines for Java Maven microservices, one on GitHub Actions and one on GitLab CI. A service adds a short file to its repository and gets the whole path from build to production.

## On GitHub Actions

- Maven builds with cached dependencies and SonarQube analysis
- Images built with Jib, so a service needs no Dockerfile
- Trivy scans the image before the push; Trivy and Qualys scan it again before production
- The image that passed is the one that gets the release tag and moves up, never a rebuild
- Each deploy is a pull request to the service's Helm chart, and production waits for a reviewer
- Rollback sits in the same run: approve it, and the pipeline opens the revert

## On GitLab CI

- Optional image signing with Cosign and an AWS KMS key
- Results of the code, dependency and image scans attached to the image as signed evidence
- When signing is on, a normal release stops if the signature or the image scan result is missing

## Role

I wrote most of the GitHub Actions pipeline. The GitLab one is a team blueprint: I added the scan before the push, the signing and the evidence check.

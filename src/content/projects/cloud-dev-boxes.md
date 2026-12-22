---
title: 'Cloud Dev Boxes for Coding Agents'
description: 'One sandboxed dev box per engineer on Amazon EKS, where coding agents work with short-lived credentials in that engineer’s name.'
tags: ['AI Agents', 'Kubernetes', 'gVisor', 'GitOps', 'Security']
date: '2026-12-16'
flow: ['Profile file', 'Merge request', 'Argo CD', 'Dev box', 'Credential issuer', 'GitLab or model']
---

## Overview

A coding agent needs a machine of its own, close to the tools and apart from the engineer’s laptop. This platform gives each engineer one dev box on Amazon EKS. It has run in a non-production cluster since December 2026, with boxes for its first two engineers.

## From a file to a dev box

1. A new engineer is one small profile file in Git. A pipeline checks it and a person merges it.
2. Argo CD creates the engineer's namespace, box and disk from a Helm chart.
3. The engineer connects with ordinary SSH, carried over HTTPS through the platform's gateway.
4. Claude Code and the GitLab command line are ready to use, and model calls go through LiteLLM by default.

## How each box is isolated

- **Its own kernel:** each box runs under gVisor by default, on dedicated nodes, and cannot reach the cloud's instance metadata.
- **No shared keys:** the box proves which box it is with its own service-account token. The [credential issuer](/projects/credential-issuer) answers with an eight-hour model key, or a GitLab token to clone and push as the owner.
- **A personal budget:** calls through LiteLLM count against the engineer's own budget, and the key cannot manage other keys or users.
- **Files that stay:** work lives on a volume that Argo CD and Helm are told never to delete.
- **Office hours:** boxes stop overnight to save cost and start again on weekday mornings.

## Role

Design and most of the build: the Helm chart, the image, the profile repository and the credential side. A teammate contributed to the chart.

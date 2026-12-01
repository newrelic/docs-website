---
title: 'Autopilot connects to the AWS DevOps Agent'
summary: 'Autopilot now runs a parallel investigation with the AWS DevOps Agent. Both agents work at the same time — Autopilot covers the application layer, the AWS DevOps Agent covers AWS infrastructure — and merge findings into one answer in Ask AI.'
releaseDate: '2026-11-30'
learnMoreLink: 'https://docs.newrelic.com/docs/agentic-ai/autopilot/connect-to-aws-devops-agent/'
---

Autopilot now connects to the AWS DevOps Agent so both agents investigate an incident at the same time. Autopilot covers the application layer — error rates, latency, traces, deployments — while the AWS DevOps Agent covers AWS infrastructure: IAM policy chains, Aurora and RDS configuration, CloudTrail activity, VPC subnet exhaustion, and more. When the AWS DevOps Agent finishes, Autopilot merges both sets of findings into one answer in the Ask AI panel.

## Key Capabilities

* **Parallel investigation:** When an alert fires, Autopilot starts its own application-layer analysis and simultaneously calls the AWS DevOps Agent if it detects an AWS infrastructure signal or its confidence in the root cause falls below a threshold.
* **Merged findings with attribution:** Each finding is labeled by source — New Relic Findings or AWS DevOps Agent Findings — so you know where every conclusion came from.
* **Three outcome types:** Autopilot resolves the merge into one of three states: Corroborated (both agents agree), Conflicting (agents disagree — both positions shown, no winner picked), or Connected (agents found different parts of the same causal chain, e.g., Autopilot found a deployment; the AWS DevOps Agent found it exhausted memory, causing pod evictions, causing the error spike).
* **Thread continuity:** Follow-up questions in the same Ask AI thread reach the same in-progress AWS DevOps Agent task. No need to restart the investigation.
* **No auto-remediation:** Autopilot surfaces the AWS DevOps Agent's recommendations for you to review. It never executes them automatically.

## Prerequisites

In AWS:

* AWS DevOps Agent enabled in your AWS account.
* An agent space created for the AWS accounts you want Autopilot to investigate. Note the agent space ID and AWS region.
* A service credential (IAM Identity Center, Amazon Cognito, or IAM service account) with these four permissions: devops:ListAgentSpaces, devops:RunAgent, devops:GetAgentExecutionStatus, devops:GetAgentSpace.
* A bearer token generated at the Operator scope. Read-only tokens cause silent investigation failures. Tokens expire after up to 60 days.
* New Relic MCP server connected to the AWS DevOps Agent as a tool. If your team already did this, skip it.

In New Relic:

* Autopilot set up in your organization.
* Organization Manager role to configure agent connections.

## Getting Started

* In New Relic, click Ask AI, click ..., then click Configure.
* Enable Agent connectors and join the preview for your account.
* Under AWS DevOps Agent, enter your bearer token, AWS region, and agent space ID.
* Click Test and save. New Relic confirms it can reach your agent space. The connection is live for all Autopilot runs in that account.

One connection covers the entire account — engineers don't configure it individually.

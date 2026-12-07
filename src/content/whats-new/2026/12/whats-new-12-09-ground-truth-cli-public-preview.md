---
title: 'Ground Truth CLI is now in Public Preview'
summary: 'Bring New Relic Ground Truth and the built-in Autopilot AI agent to your terminal to query telemetry, investigate services, and get AI-assisted root-cause analysis without leaving the command line.'
releaseDate: '2026-12-09'
learnMoreLink: 'https://docs.newrelic.com/docs/agentic-ai/ground-truth-cli/overview/'
---

During an incident, switching between your terminal and a browser costs time and context. The New Relic Ground Truth CLI brings Ground Truth's operational context and New Relic's built-in Autopilot AI agent directly into your terminal. You can query telemetry, run investigations, and get AI-assisted root-cause analysis based on your New Relic data without leaving your command line.

The CLI collects command/error telemetry (operation, durationMs, exitCode, errorKind, CLI version, OS/arch, and account/org context) to improve reliability and understand usage—without capturing prompts, NRQL text, entity names, file paths, or credentials—and that users can opt out via GROUNDTRUTH_TELEMETRY=off or config.

The Ground Truth CLI is now available in Public Preview. Any organization that meets the [requirements](https://docs.newrelic.com/docs/agentic-ai/ground-truth-cli/install/#prerequisites) can opt in, with no invitation needed.


## What you can do with the Ground Truth CLI

With the Ground Truth CLI, you can:

- **Ask about your services:** Run `groundtruth ask "Is checkout-service healthy?"` for an answer in plain language, or open an interactive chat that keeps the context of your earlier questions.
- **Investigate a problem:** Run `groundtruth investigate` to gather golden signals, related services, recent changes, open incidents, and log signals. Ground Truth then explains them, with the data behind each conclusion.
- **Check the numbers yourself:** Run read-only NRQL queries and entity searches directly, without involving the AI.
- **Save, compare, and share investigations:** Save an investigation as an evidence bundle, compare it with another, and send it to a teammate. Viewing a bundle works offline.
- **Stay in the terminal:** Run `groundtruth` to open the full-screen workspace. You can watch what the agent is doing step by step and review approval requests in place. The CLI approves and sends nothing until you choose, and the default choice is Deny.
- **Automate and extend:** Use JSON output and exit codes in scripts and CI pipelines, and install skills for AI coding assistants such as Claude Code.

## Controls

The CLI uses the same Autopilot agent as the New Relic UI, with the same knowledge and memories. It doesn't run local programs on Ground Truth's behalf, and it denies anything that needs your approval by default. The browser view and the sign-in page listen only on your own computer.

## Requirements

To use the Ground Truth CLI, you need:

- **Pricing:** Advanced compute (advanced CCU) pricing.
- **Autopilot:** Autopilot turned on for your organization.
- **Permissions:** A role with Autopilot access, plus read access to run NRQL queries and entity searches for each account you query.
- **Operating system:** macOS, Linux, or Windows, on Intel/AMD or ARM.

Autopilot usage through the CLI isn't billed during Public Preview.

## Get started

1. Install the CLI:
   - **macOS, Linux, or WSL:** Use Homebrew (`brew install --cask newrelic/tap/groundtruth`) or the install script.
   - **Windows PowerShell:**
     ```powershell
     irm https://github.com/newrelic/ground-truth-cli-releases/releases/latest/download/install.ps1 | iex
     ```
2. Run `groundtruth init` to create a profile and sign in.
3. Run `groundtruth doctor` to check your setup.

To look around first, run `groundtruth demo`. It opens a sample investigation that needs no account, API key, or network connection.

Learn more about the [Ground Truth CLI](https://docs.newrelic.com/docs/agentic-ai/ground-truth-cli/overview/), or [get started](https://docs.newrelic.com/docs/agentic-ai/ground-truth-cli/install/) today.

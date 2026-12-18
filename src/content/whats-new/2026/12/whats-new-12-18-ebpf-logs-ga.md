---
title: 'eBPF logs is now generally available: application logs with no log forwarder'
summary: 'The eBPF agent you already run for APM and network telemetry now collects your application logs too, linked to traces, with no log forwarder and no code changes.'
releaseDate: '2026-12-18'
learnMoreLink: 'https://docs.newrelic.com/docs/ebpf/logs/'
---

eBPF logs is now generally available. With eBPF agent 1.8.2 or higher, the agent that collects your APM and network telemetry also collects your application logs. You don't need a separate log forwarder, a logging library, or changes to your code.

## One agent instead of two

- **One fewer agent to manage:** no log forwarder, such as Fluent Bit, to deploy, scale, and patch on every node.
- **Context with no configuration:** every log is tied to its service, host, container, and Kubernetes details.
- **A smaller attack surface:** no logging plugins, and fewer third-party dependencies to track for CVEs.

## Collect logs wherever your applications write them

The agent collects stdout, stderr, and `.log` files by default. You can also turn on syslog, journald, and logs your applications send over TCP, UDP, or HTTP, including over TLS.

## Go from a log to the request that wrote it

When your application writes a log while it handles an HTTP request, the agent adds the request's `trace.id` and `span.id`. Go from an error log straight to its trace, and from a trace to every log the request wrote.

## No duplicate logs

By default (`reportLogs: "auto"`), the eBPF agent doesn't report logs for entities that already have a New Relic APM agent or OpenTelemetry agent attached, so you don't pay to ingest the same logs twice. Set `reportLogs` to `"true"` to always collect logs, or `"false"` to turn log collection off.

## Get started

Upgrade to eBPF agent 1.8.2 or higher using the [`nr-ebpf-agent` Helm chart](https://github.com/newrelic/helm-charts/tree/master/charts/nr-ebpf-agent). For log sources, settings, and limits, see [eBPF logs](https://docs.newrelic.com/docs/ebpf/logs/).

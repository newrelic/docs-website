---
title: 'eBPF agent adds WebSocket monitoring and separates service discovery from monitoring'
summary: 'Monitor long-lived WebSocket connections with no code changes. The eBPF agent continues to discover and monitor every service on your hosts, and service discovery now runs independently of telemetry collection.'
releaseDate: '2026-12-03'
learnMoreLink: 'https://docs.newrelic.com/docs/ebpf/overview/'
---

The New Relic eBPF agent 1.8.1 brings WebSocket monitoring for real-time applications, industry-first among leading eBPF observability tools. It also continues to discover and monitor the services automatically, and in this release service discovery runs independently of telemetry collection.

## WebSocket monitoring

Real-time applications such as chat, trading feeds, multiplayer games, and notifications run on long-lived WebSocket connections. HTTP request and response metrics can't see inside those connections. The eBPF agent now monitors WebSocket traffic with no code changes, SDKs, or client instrumentation:

- **Connection lifecycle:** Opens, closes, active connections, connection duration, and close codes.
- **Message and frame traffic:** Messages and frames sent and received, bytes sent and received, average message and frame size, and a breakdown by frame type.
- **Connection health:** Ping round-trip time and pong turnaround time.
- **Fragmentation:** How many frames make up each message.


## Discover and monitor every service automatically

The eBPF agent finds the services running in your operating environments by observing their network traffic, then monitors them, with no per-service setup. For each service, it identifies:

- **What it is:** Service name, protocol (such as HTTP, HTTP/2, MySQL, PostgreSQL, Redis, Kafka, AMQP, MongoDB, and Thrift), and whether the service acts as a client or a server.
- **Where it runs:** Host, container, and Kubernetes details.

To see the services the eBPF agent has discovered and is monitoring, go to **All Capabilities > eBPF Observability** in New Relic.

In this agent release, service discovery runs independently of telemetry collection. This lays the groundwork for more flexible ways to discover and monitor your environment. Update now to get ready.

## Get started

Upgrade to eBPF agent 1.8.1 or higher using the [`nr-ebpf-agent` Helm chart](https://github.com/newrelic/helm-charts/tree/master/charts/nr-ebpf-agent). For all configuration options, see [values.yaml](https://github.com/newrelic/helm-charts/blob/master/charts/nr-ebpf-agent/values.yaml).

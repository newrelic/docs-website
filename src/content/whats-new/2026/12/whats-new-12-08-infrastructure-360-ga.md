---
title: 'See what you run, how it connects, and what changed with Infrastructure 360'
summary: 'Infrastructure 360 is now generally available for AWS and Azure. Find the cause of infrastructure incidents faster, know who is affected, and close monitoring gaps.'
releaseDate: '2026-12-08'
learnMoreLink: 'https://docs.newrelic.com/docs/infrastructure/infrastructure-360/introduction-infrastructure-360/'
---

Infrastructure 360 is now generally available for AWS and Azure.

When something breaks in the cloud, the first questions are always the same: what changed, what does it affect, and are we even monitoring it? Infrastructure 360 answers them in New Relic, next to the metrics, logs, and traces you already use. You can tell quickly whether an incident came from your code or your infrastructure, and know where to look next.

## Key highlights

Infrastructure 360 helps you do the following:

- **Get to the root cause faster**: Use APM-to-infrastructure and infrastructure-to-infrastructure relationships. Infrastructure 360 maps how your resources connect, from load balancers and gateways to VMs, nodes, and pods, and on to storage and databases. See whether the infrastructure behind a broken application has problems, or which applications are affected when infrastructure goes down.
- **Answer "what changed?" without leaving New Relic**: Configuration changes appear as change tracking markers on each resource's charts, next to its metrics and alerts. Open the Configuration Explorer to see which settings changed, when, and who changed them. You no longer need to dig through cloud audit logs during an outage.
- **See everything you run, and how well it's monitored, in one view**: Infrastructure 360 discovers unmonitored Kubernetes clusters, hosts, serverless compute, and other resources in your connected AWS accounts and Azure subscriptions. See which resources have deeper integration through the New Relic agent or OpenTelemetry, and which send only basic cloud metrics. This helps reduce your blind spots.

## Get started

1. Connect your AWS accounts and Azure subscriptions with the standard New Relic cloud integrations.
2. Install the New Relic infrastructure agent or OpenTelemetry Collector on your compute, and the New Relic Kubernetes integration on your Amazon EKS and Azure AKS clusters, to get full metrics, events, logs, and traces.
3. Go to **one.newrelic.com > Infrastructure > Infrastructure 360**.

[Learn more](https://docs.newrelic.com/docs/infrastructure/infrastructure-360/introduction-infrastructure-360/)

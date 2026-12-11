---
title: New Relic MCP tool reference
metaDescription: "Complete reference for all tools available in New Relic's Model Context Protocol server, organized by category."
translate:
  - jp
freshnessValidatedDate: 2026-12-08
---

New Relic's MCP server provides specialized tools that enable AI agents to access and analyze your observability data. This reference guide organizes all available tools by category.

## How to use MCP tools [#how-to-use]

MCP tools are invoked through natural language queries in your AI development environment. You don't need to memorize exact tool names or parameters. Just describe what you want to know about your New Relic data.

**Example queries:**
- "What entities are in my account?"
- "Show me recent alerts for my web application"
- "What are the top errors from the last hour?"
- "Run an NRQL query to analyze performance"

The AI agent in your development tool will automatically select the appropriate MCP tools and format the results for you.

## Filter tools with `include-tags` [#filter-tools]

Some tools appear in multiple categories (for example, `analyze_deployment_impact` is relevant to both `incident-response` and `advanced-analysis`) because they are tagged with multiple relevant tags.

You can dynamically filter the tools your supported MCP client receives by sending the `include-tags` `HTTP` header with your requests. This allows you to request only specific subsets of tools, which is helpful for reducing the tool corpus and helping to improve the efficiency and accuracy of whatever AI model is being used for the inquiry.

The available tags you can use for filtering correspond directly to the category headers in this reference: `discovery`, `data-access`, `alerting`, `incident-response`, `performance-analytics`, `advanced-analysis`, `gap-analysis`, as well as `monitoring-analysis`.

### Example implementation [#example]

```json
"servers": {
    "new-relic-mcp-server": {
        "url": "https://mcp.newrelic.com/mcp/",
        "type": "http",
        "headers": {
            "include-tags": "discovery,alerting"
        }
    }
}
```

In this example, the AI agent will only be presented with tools categorized under discovery (for example, `get_entity`) and alerting (for example, `list_alert_policies`), ensuring that the model focuses only on the most relevant functions for its current task.

<Callout variant="important">
  **Security and access:** When your AI agent invokes any tool listed here (for example, `get_entity`, `analyze_deployment_impact`, `execute_nrql_query`), the action it performs is strictly governed by the permissions granted to the New Relic user OAuth profile (API key for Antigravity CLI and Cursor) that was configured during setup. The tool can only access the data, entities, and accounts that your corresponding user account has been granted access to via New Relic's Role-Based Access Control (RBAC). If your OAuth profile or API key lacks permissions for a specific action (for example, viewing alerts or executing NRQL), the tool call will fail with a permission error.
</Callout>

<Callout variant="important">
  Some tools require OAuth authentication and are not available with an API key. See the [OAuth-only tools](#oauth-only-tools) section for details.
</Callout>

<Callout variant="tip">
  **Rate limits:** The MCP server allows up to 2,000 tool calls per hour per user. These limits may vary. If your use case requires a higher limit, contact [New Relic Support](https://support.newrelic.com/s/).
</Callout>

<Callout variant="tip">
  **Billing:** Most MCP tools are metered as [Core Compute Units (CCUs)](/docs/licenses/license-information/product-definitions/new-relic-one-pricing-definitions/#compute-capacity-unit) against your existing Core Compute allocation. Four AI-powered analysis tools (`natural_language_to_nrql_query`, `generate_alert_insights_report`, `generate_user_impact_report`, `analyze_deployment_impact`) are metered as [Advanced Compute Capacity Units (aCCUs)](/docs/licenses/license-information/product-definitions/new-relic-one-pricing-definitions/#compute-capacity-unit) and require the Advanced Compute add-on.
</Callout>

## Entity and account management (tag: discovery) [#entity-account]

- `convert_time_period_to_epoch_ms`: Convert a time period (for example, "last 30 minutes") to epoch milliseconds.
- `get_dashboard`: Fetch details about a specific dashboard.
- `get_entity`: Fetch New Relic entities by GUID or search by name pattern.
- `list_related_entities`: List entities 1 hop away (related) from a given entity `GUID`.
- `list_available_new_relic_accounts`: List all account `IDs` available to the user.
- `list_dashboards`: List all dashboards for a New Relic account.
- `get_notebook`: Fetch a notebook by `GUID`. Returns its text and NRQL queries. For details, see [Use notebooks with AI agents](/docs/query-your-data/explore-query-data/notebooks/introduction-notebooks/#notebooks-mcp).
- `search_entity_with_tag`: Search for entities using a specific tag key and value.
- `search_notebooks`: Search notebooks by name or creator user ID. Returns notebook `GUIDs`. For details, see [Use notebooks with AI agents](/docs/query-your-data/explore-query-data/notebooks/introduction-notebooks/#notebooks-mcp).
- `list_metric_names`: Discover all available metric names (dimensional and legacy timeslice) reported by an entity or account.
- `analyze_kafka_related_entities`: Map a Kafka entity (a producer or consumer service, topic, broker, cluster, or host) to its cluster, brokers, topics, producer and consumer services, and broker hosts.
- `get_retention_policy_and_namespaces`: Fetch the data retention policy for an account, including the retention period for each data namespace (such as APM, Browser, Mobile, Lambda, and custom events), subscription limits, and any retention rules applied.
- `get_user_id`: Look up the ID of the current user.
- `list_support_cases`: List your support cases and check the status of each one. Supports pagination for long lists.

## Data Access (tag: data-access) [#data-access]

- `execute_nrql_query`: Execute an NRQL query against NRDB.
- `natural_language_to_nrql_query`: Execute a query by converting a natural language request into an NRQL query, executing it, and returning the results.

## Alerts and monitoring (tag: alerting) [#alerts]

- `list_alert_conditions`: List alert condition details for a specific alert policy.
- `search_incident`: List all alert events (both open and close events) with flexible filtering.
- `list_alert_policies`: List alert policies for the specified account, optionally filtering by policy name.
- `list_recent_issues`: Lists all open issues in New Relic for the specified account.
- `list_synthetic_monitors`: List all synthetic monitors (automated tests that check your services' availability and performance).
- `list_synthetic_monitor_results`: Return individual synthetic check run rows (timings, errors, locations) for a monitor over a time window.
- `get_synthetic_check_statistics`: Aggregate synthetic check success rates, failure counts, and duration percentiles across monitors or locations.

## Alert event response (tag: incident-response) [#alertevents]
- `analyze_deployment_impact`: Analyze the performance impact of a deployment on a specific entity.
- `generate_alert_insights_report`: Generate an alert intelligence analysis report for a specific issue.
- `generate_user_impact_report`: Generate an end-user impact analysis report for a specific issue.
- `list_entity_error_groups`: Fetch error groups for a specific entity from the Errors Inbox within a time window.
- `list_change_events`: List a history of change events from New Relic for the application identified by its entity `GUID`.
- `get_error_statistics`: Compute aggregate error counts, first/last seen timestamps, and optional time-series trends from `TransactionError` events, with flexible filtering and faceting by error class, message, app, `HTTP` status, and more.
- `search_errors`: Return raw error events matching filters like message, class, `HTTP` status, or trace `ID`.

## Performance analytics  (tag: performance-analytics) [#performance]

- `analyze_entity_logs`: Analyze application logs to identify error patterns, anomalous behavior, and recurring issues.
- `analyze_golden_metrics`: Analyze golden metrics (key health indicators: throughput, response time, error rate, and saturation).
- `analyze_threads`: Analyze thread metric data for a given entity including thread state, CPU usage, and memory consumption.
- `analyze_transactions`: Analyze transactions for a specific entity within a time window, identifying slow and error-prone transactions, including P95 and P99 latency metrics (the response time thresholds for the slowest 5% and 1% of requests).
- `list_garbage_collection_metrics`: List garbage collection and memory metrics for a given account and entity.
- `list_recent_logs`: List recent logs from New Relic for the specified account and entity `GUID`.
- `list_entity_performance_risk_groups`: Fetch performance risks groups for a specific entity from the Performance Risks Inbox within a time window.
- `get_metric_statistics`: Fetch aggregated metric values (average, sum, percentiles, rate) for a given dimensional or timeslice metric.
- `get_log_statistics`: Return aggregate log counts, breakdowns by level and attribute, and trends over a time window.
- `get_distributed_trace_details`: Returns full span attributes, anomalies, and span links for a specific entity or individual span within a trace.
- `analyze_kafka_health`: Assess the health of a Kafka cluster, broker, topic, or consumer application by checking consumer lag, under-replicated and offline partitions, and broker and controller state. Works with the New Relic on-host integration, OpenTelemetry, Amazon MSK, and Confluent Cloud, and reports which signals could not be measured.
- `analyze_kafka_client_metrics`: Analyze the Kafka client metrics of a producer or consumer application, such as request and fetch latency, I/O wait time, records-consumed rate, and poll timing.

## Advanced analysis (tag: advanced-analysis) [#advanced-analysis]

- `analyze_deployment_impact`: Analyze the performance impact of a deployment on a specific entity.
- `generate_alert_insights_report`: Generate an alert intelligence analysis report for a specific issue.
- `generate_user_impact_report`: Generate an end-user impact analysis report for a specific issue.
- `natural_language_to_nrql_query`: Convert a natural language request into an NRQL query, execute it, and return results.

## Gap analysis (tags: gap-analysis and monitoring-analysis) [#gap-analysis]

`analyze_github_newrelic_gaps`: Check your project files for missing New Relic instrumentation. It reports on four areas: the New Relic config file, APM agent, Browser agent, and Change Tracking. To use it, install the New Relic GitHub App and enable gap analysis during setup. For details, refer to [Find instrumentation gaps](#instrumentation-gaps).

### Find instrumentation gaps [#instrumentation-gaps]

`analyze_github_newrelic_gaps` reads files from your project and reports where New Relic monitoring may be missing. Your MCP client reads the files and sends them to the tool when you ask about monitoring gaps.

The tool reports on four areas:

* **New Relic config file:** Whether a config file that includes an [entity name](/docs/new-relic-solutions/new-relic-one/core-concepts/what-entity-new-relic/#reserved-attributes) exists in the project root. The entity name in the config file must exactly match the entity name in New Relic that reports data for that repository.
* **APM agent:** Whether the service reports data to New Relic APM.
* **Browser agent:** Whether the Browser agent snippet is in your HTML or templates.
* **Change Tracking:** Whether the [Change Tracking GitHub Action](https://github.com/newrelic/deployment-marker-action) is in your CI/CD workflows.

The tool reports each area in one of these states:

<table>
  <thead>
    <tr>
      <th style={{ width: "220px" }}>
        State
      </th>
      <th>
        Meaning
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>`Not Implemented`</td>
      <td>Not found: no implementation and no instrumentation</td>
    </tr>
    <tr>
      <td>`Implemented & Working`</td>
      <td>Found and configured correctly</td>
    </tr>
    <tr>
      <td>`Implemented & Broken`</td>
      <td>Found monitoring, but no matching entity name detected in New Relic, which suggests a misconfiguration</td>
    </tr>
    <tr>
      <td>`Dismissed`</td>
      <td>Previously dismissed with a `dismissed` label on the GitHub issue</td>
    </tr>
  </tbody>
</table>

#### Prerequisites [#gap-prerequisites]

Before you invoke the tool, you need:

* The New Relic GitHub App, installed from [GitHub Marketplace](https://github.com/marketplace/new-relic-observability), with gap analysis enabled during setup
* A configured [New Relic MCP server](/docs/agentic-ai/mcp/setup) that uses OAuth authentication, because the tool isn't available with an API key
* A New Relic config file in the project root that includes your entity name

In some cases, the tool checks enrollment using the New Relic API key you configured. If those credentials have the permissions to view the target repository, then the tool conducts the analysis. This permission check runs in some cases before the tool processes any files.

#### Run the tool [#gap-run]

Ask your MCP client about monitoring gaps, for example:

* "Are we missing any New Relic instrumentation in this project?"
* "Audit this codebase for observability gaps and suggest what to set up."

Your client reads the `.github/workflows/*.yml` files, `package.json`, `pyproject.toml`, and New Relic config files, and sends them with the repository name. The files must total 5 MBs or less. The tool reads them in memory and provides the response back to your MCP client. New Relic doesn't store or log the responses from the tool.

#### Review the results [#gap-results]

The response includes:

* **Gaps:** For each gap, the type (`apm`, `browser`, `change_tracking`, or `nr_config`), the state, and the reason.
* **Summary:** The number of gaps in the `Not Implemented` or `Implemented & Broken` state.
* **Recommendations:** Suggested `gh issue create` commands and a hint for assigning issues to GitHub Copilot.
* **Metadata:** The repository name, linked entity GUID, language, agent version, and analysis time.

To act on the results, run the suggested commands to create one GitHub issue per gap. If GitHub Copilot Enterprise is enabled, you can assign each issue to Copilot to generate a fix PR. Review the PR before you merge it, then run the tool again to confirm the monitoring gap is closed.

#### Limitations [#gap-limitations]

The tool has these limitations:

* Supports repositories with a single service only, not monorepos with several services.
* When using Autopilot, supports repos on GitHub.com only.
* Detects APM for Python only, not .NET, Node.js, PHP, Ruby, Java, or Go.
* Checks for the Change Tracking GitHub Action only. If you send deployment markers another way, Change Tracking shows as not detected. Add the `dismissed` label to the resulting issue to stop it from appearing again.
* Doesn't analyze Terraform, Helm, Kubernetes manifests, or mobile SDKs.
* Results vary by AI model and harnesses. More capable models and harnesses tend to find more gaps and make better recommendations.
* Entity name in the configuration file must match the entity in New Relic for the service (whether browser or application) it represents.

## Skills [#skills]

Skills are pre-built workflows that combine multiple MCP tools to help you investigate and resolve common observability scenarios. Skills are hosted in the [New Relic skills hub repository](https://github.com/newrelic/nr-skills-hub).

Customers can download these skills and configure them according to their specific AI agent.

Available skills:

| Skill | Description |
|---|---|
| Discover trace ID | Locates a trace ID relevant to a given request or incident |
| apm-error-investigation | Guides investigation of APM error groups |
| NL2NRQL | Converts natural language questions into executable NRQL queries |
| Kafka | An intelligent diagnostics tool that analyzes an account’s New Relic telemetry to investigate Kafka performance issues and alerts down to the root cause. It natively supports data from nri-kafka, OpenTelemetry, AWS MSK, and Confluent Cloud. |

## OAuth-only tools [#oauth-only-tools]

The following tools require OAuth authentication and are not available when using an API key.

**AI-powered analysis tools:** These tools are metered as [Advanced Compute Capacity Units (aCCUs)](/docs/licenses/license-information/product-definitions/new-relic-one-pricing-definitions/#compute-capacity-unit).
- `natural_language_to_nrql_query`
- `generate_alert_insights_report`
- `generate_user_impact_report`
- `analyze_deployment_impact`

**Gap analysis tool:** `analyze_github_newrelic_gaps`. For details, refer to [Find instrumentation gaps](#instrumentation-gaps).

**Entity and account management tools:**

- `search_notebooks`
- `get_notebook`

For details, refer to [Use notebooks with AI agents](/docs/query-your-data/explore-query-data/notebooks/introduction-notebooks/#notebooks-mcp).

**Preview tools:** See [Preview tools](#preview-tools). These also require OAuth.

## Preview tools [#preview-tools]

The following tools are available at GA as preview features. They are read-only and provided for evaluation. Pricing will be determined after GA.

- `search_traces`: Search for the traces of a specific entity within a time window, ranked by duration, error count, or backend time.
- `analyze_trace_anomaly`: Analyze traces of a specific entity to identify the transaction or error class responsible for slow, failing, or high-volume traces.
- `analyze_service_dependencies`: Analyze a specific entity's service dependencies, mapping upstream and downstream connections and flagging which ones are unhealthy.


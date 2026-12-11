---
title: 'Search and reuse your notebooks from any AI agent with the New Relic MCP server'
summary: 'The New Relic MCP server has two new tools, search_notebooks and get_notebook, that let AI agents find your notebooks and reuse the NRQL queries in them.'
releaseDate: '2026-12-10'
learnMoreLink: 'https://docs.newrelic.com/docs/query-your-data/explore-query-data/notebooks/introduction-notebooks/#notebooks-mcp'
---

Your AI agent can now find and read New Relic notebooks. It can reuse the NRQL queries your team has already written instead of starting from scratch.

The New Relic MCP server has two new tools: `search_notebooks` and `get_notebook`. Notebooks hold real investigations: the questions your team asked, the NRQL queries that answered them, and the accounts where the data lives. With these tools, AI agents such as Claude Code, Cursor, and GitHub Copilot can use that work as a starting point.

## What you can do

* **Find past investigations.** Use `search_notebooks` to search notebooks by name or by creator. Search for a topic like "latency", "errors", or "deploy" to find notebooks your team has already built. The tool returns notebook GUIDs.
* **Read a notebook's text and queries.** Use `get_notebook` with a GUID to get the notebook's text and NRQL queries. Your agent can see how an earlier investigation went and what each query showed.
* **Start from queries that already work.** Your agent can reuse or adapt queries that have already run against your accounts. It doesn't have to guess event types, attributes, or which account to query.
* **Follow a proven approach.** When a problem comes back, your agent can follow the steps your team took last time.

## Example prompts

* "Find notebooks about checkout latency and show me the queries they use."
* "Has anyone on my team investigated Kafka consumer lag? Reuse their queries for the last 24 hours."
* "List the notebooks I created and summarize what each one covers."

## Get started

Both tools are part of the **Entity and account management** (`discovery`) tool set in the New Relic MCP server. They require OAuth authentication, and they return only the notebooks you can already read in New Relic. Basic and core users can't read notebooks.

[Learn more](https://docs.newrelic.com/docs/query-your-data/explore-query-data/notebooks/introduction-notebooks/#notebooks-mcp)

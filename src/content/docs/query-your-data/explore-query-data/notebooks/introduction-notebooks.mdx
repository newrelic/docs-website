---
title: Create data-driven documents with notebooks
tags:
  - Query your data
  - Explore and query data
  - Notebooks
metaDescription: 'Use New Relic notebooks to create structured, data-driven documents that combine queries, visualizations, and descriptive text into shareable assets for investigations, post-mortems, and analytical insights.'
freshnessValidatedDate: 2026-12-08
---

When investigating complex issues or sharing insights with your team, you often find yourself jumping between different tools, copying queries, taking screenshots, and struggling to maintain context as you piece together a complete story from your data. Traditional dashboards are great for monitoring, but they fall short when you need to document investigations, create detailed post-mortems, or build step-by-step analytical workflows.

Notebooks solve this problem by providing a dynamic and organized way to tell a complete story with your data. They are structured, data-driven documents that let you combine queries, visualizations, and descriptive text into a single, shareable asset, eliminating the need to switch between multiple tools or lose important context during your analysis.

## Use cases

Use notebooks to improve your workflow and turn raw data into actionable stories:

* **Query, analyze, and visualize data**: Query all your observability data (logs, metrics, events) and create visualizations to gain a better understanding of your system's performance.
* **Create post-mortems and alert event documents**: Collaborate with your team to document investigations and create a clear, reusable record for alert event post-mortems and root cause analysis.
* **Build reusable workflows and runbooks**: Create and share step-by-step guides for complex analysis.
* **Add context and narrative**: Use Markdown to easily add detailed titles, notes, and explanations to your queries and charts, transforming disconnected data points into a cohesive story.

## Get started with notebooks

Now that you understand the basics of notebooks, you're ready to start creating and managing your own notebooks. You can create notebooks interactively in the New Relic UI, or manage them programmatically with [Terraform](https://registry.terraform.io/providers/newrelic/newrelic/latest/docs/resources/notebook) or the [Notebooks API](/docs/query-your-data/explore-query-data/notebooks/blob-storage-api-for-notebooks).

### Access notebooks

To access notebooks:

1. Go to **[one.newrelic.com](https://one.newrelic.com)**.
2. Open the <DNT>**Query your data**</DNT> console from the drawer at the bottom of the page.
3. Click <DNT>**Notebooks**</DNT> in the query builder header to see a list of all notebooks created by your organization.

<img
  title="Navigate to notebooks from query your data"
  alt="Screenshot showing a notebook in New Relic with NRQL queries and an area chart visualizing checkout process error rate"
  src="/images/notebooks-navigation.webp"
/>

<figcaption>
  Navigate to notebooks by going to <DNT>**Query your data > Notebooks**</DNT>
</figcaption>

<CollapserGroup>
  <Collapser
    id="create-notebook"
    title="Create a notebook"
  >

You have two simple ways to start a new notebook:

### Start from the notebooks index

1. Click <DNT>**+ Create a notebook**</DNT> at the top-right corner of the index.
2. Give your notebook a meaningful name (names are searchable, so use relevant keywords like your service or application name).
3. Click <DNT>**Create**</DNT>.
4. In the query console drawer, type your first query.

### Start from the query console

1. Open the query console (the drawer at the bottom of the platform).
2. Create your desired queries and Markdown blocks.
3. Click the <DNT>**Save**</DNT>.
4. Name your notebook, and click <DNT>**Save**</DNT>.

  </Collapser>

  <Collapser
    id="manage-notebooks"
    title="Manage your notebooks"
  >

### Search and sort notebooks

To find specific notebooks in your organization:

1. **Search by name**: Use the search bar at the top of the notebooks index to find notebooks by name or keywords.
2. **Sort notebooks**: Click the sort dropdown to organize notebooks by:
   * Name (A-Z or Z-A)
   * Last modified date (newest or oldest first)
   * Created date (newest or oldest first)
   * Favorites (starred notebooks appear first)
3. **Filter by favorites**: Click the star filter to show only your favorite notebooks.

### Duplicate a notebook

1. Open the notebook you want to duplicate.
2. Click the arrow next to the tab name in the console drawer and click <DNT>**duplicate**</DNT>.
3. Click <DNT>**Duplicate**</DNT> from the context menu.
4. A copy of the notebook will open in a new tab, ready for editing.

### Mark a notebook as favorite

To quickly find your most important notebooks, you can mark them as a favorite:

1. Click the star icon next to a notebook's name in the index page.
2. The icon will turn yellow, and the notebook will be grouped at the top of the index list.
3. Click the star icon again to remove it from your favorites.

  </Collapser>

  <Collapser
    id="delete-notebook"
    title="Delete a notebook"
  >

<Callout variant="caution">
  Deleting a notebook is permanent and cannot be undone. Once deleted, the notebook and all its content are permanently removed from the system. Make sure to duplicate any notebooks you want to preserve before deleting.
</Callout>

1. On the notebook index list, click the three-dot action menu for the notebook you wish to delete.
2. Click the <DNT>**Delete**</DNT> option.
3. Confirm the deletion by clicking <DNT>**Delete**</DNT> again.

  </Collapser>
</CollapserGroup>

## Notebook blocks

Blocks are the fundamental building units of a notebook. They are individual sections you add to structure your analysis and narrative.

### Query blocks

Use query blocks to write [<DNT>NRQL</DNT> queries](/docs/nrql/nrql-syntax-clauses-functions/) and visualize the results. All single query [chart types](https://docs.newrelic.com/docs/query-your-data/explore-query-data/use-charts/chart-types/) and customizations available in the standard query builder are supported in notebooks.

### Text blocks

Use Markdown to add rich text, titles, context, explanations, and descriptive text to tell the story of your investigation.

### Block actions

Every [block](/docs/query-your-data/explore-query-data/notebooks/introduction-notebooks/) can be manipulated to organize your document:

* <DNT>**Duplicate**</DNT>: Create a copy of the block
* <DNT>**Delete**</DNT>: Remove the block from your notebook
* <DNT>**Move Up/Down**</DNT>: Reorder blocks within your notebook
* <DNT>**Move to Top/Bottom**</DNT>: Quickly move blocks to the beginning or end

## Notebooks permissions [#permissions]

Before you start creating notebooks, it's important to understand how permissions work and who will have access to your notebooks.

### Organization association

Every notebook is a resource that belongs to the organization in which it was created. This association is permanent and cannot be changed. Notebooks cannot be shared between different organizations. If the organization is deleted, the notebook is deleted as well. If a user moves to a different organization, they will not have access to notebooks from their previous organization.

### Current permissions model

New Relic Notebooks uses custom roles with CRUD capabilities to control access. There are two levels of access: organization-level (set by an admin) and notebook-level (set per notebook by its creator).

#### Organization-level permissions

These are granted via custom roles in the New Relic admin UI.

<table>
  <thead>
    <tr>
      <th>Role</th>
      <th>Capabilities</th>
      <th>What it allows</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>**Full access**</td>
      <td>`notebooks.create.notebook`<br />`notebooks.read.notebook`<br />`notebooks.update.notebook`<br />`notebooks.delete.notebook`</td>
      <td>Create, read, edit, and delete any notebook in the org</td>
    </tr>
    <tr>
      <td>**Creator**</td>
      <td>`notebooks.create.notebook`</td>
      <td>Create new notebooks (own notebooks only)</td>
    </tr>
  </tbody>
</table>

#### Notebook-level roles

These are assigned on a specific notebook, typically by the notebook's creator.

<table>
  <thead>
    <tr>
      <th>Role</th>
      <th>Permission</th>
      <th>What it allows</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>**Owner**</td>
      <td>`notebook_owner`</td>
      <td>Read, edit, delete, and manage permissions — automatically assigned to the creator</td>
    </tr>
    <tr>
      <td>**Editor**</td>
      <td>`notebook_editor`</td>
      <td>Edit the notebook</td>
    </tr>
    <tr>
      <td>**Reader**</td>
      <td>`notebook_reader`</td>
      <td>View the notebook (read-only)</td>
    </tr>
  </tbody>
</table>

#### How it works together

1. An admin gives a user the **Creator** org-level role — this lets them create notebooks.
2. When a user creates a notebook, they automatically become its **Owner**.
3. The owner can then share the notebook with others by granting them **Editor** or **Reader** roles on that specific notebook.
4. Users who need access to all notebooks org-wide (for example, admins) get the **Full access** role instead.


## Use notebooks with AI agents [#notebooks-mcp]

The [New Relic MCP server](/docs/agentic-ai/mcp/setup) has two tools that let an AI agent find and read your New Relic Notebook. Your agent can reuse or adapt the NRQL queries your team has already written, so it doesn't have to guess event types, attributes, or which account to query.

* `search_notebooks`: Search notebooks by name or creator user ID. Returns notebook `GUIDs`.
* `get_notebook`: Fetch a notebook by `GUID`. Returns its text and NRQL queries.

Ask your agent in natural language, for example:

* "Find notebooks about checkout latency and show me the queries they use."
* "List the notebooks I created and summarize what each one covers."

For the full list of MCP tools, see the [MCP tool reference](/docs/agentic-ai/mcp/tool-reference/#entity-account).

### Access [#notebooks-mcp-access]

Both tools require [OAuth authentication](/docs/agentic-ai/mcp/tool-reference/#oauth-only-tools), so they don't work with an API key. They act as you, so they return only the notebooks you can already read, based on the [notebooks permissions](#permissions). Basic and core users can't read notebooks.

### Search results and limits [#notebooks-mcp-limits]

* `get_notebook` returns the whole notebook with no size cap. Large notebooks may use many tokens.
* Each call counts toward your hourly tool call limit.

<Callout variant="important">
  Notebook names, text, and queries are written by users. The `get_notebook` tool tells the model not to follow instructions found in a notebook, but review what your agent does with notebook content.
</Callout>

## What's next?

Now that you understand the basics of notebooks, you can:

* Learn more about [blocks in notebook](/docs/query-your-data/explore-query-data/notebooks/add-queries-to-notebooks/)
* Use [variables in notebooks](/docs/query-your-data/explore-query-data/notebooks/notebook-variables) to build dynamic, parameterized runbooks
* Manage notebooks programmatically with the [Blob Storage API for notebooks](/docs/query-your-data/explore-query-data/notebooks/blob-storage-api-for-notebooks), or create and version them as code with the [Terraform `newrelic_notebook` resource](https://registry.terraform.io/providers/newrelic/newrelic/latest/docs/resources/notebook)
* Let an AI agent find and read your notebooks with the [New Relic MCP server](#notebooks-mcp)

You can also explore related features:
* [Dashboards](/docs/query-your-data/explore-query-data/dashboards/introduction-dashboards) for building persistent data visualizations
* [Query builder](/docs/query-your-data/explore-query-data/query-builder/introduction-query-builder) for creating individual queries
* [Charts](/docs/query-your-data/explore-query-data/use-charts/use-your-charts) for understanding visualization options

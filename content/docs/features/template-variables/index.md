---
title: Variables and environment overrides
linkTitle: Variables and overrides
weight: 14
description: Choose where values live, set collection overrides, and see which value a request uses.
---

Write a variable as `{{name}}` in an address, query value, header, authorization field, or supported request body. For example, `{{baseUrl}}/products` uses the base address supplied by `baseUrl`. Names are case sensitive and can contain Latin letters, digits, and underscores. Start the name with a letter or underscore.

## Value order {#pick-the-scope}

Schemo uses the first enabled match in this order.

| Priority | Where to set the value |
| --- | --- |
| 1 | In the top-level collection's **Variables** tab, on a row for the active environment. |
| 2 | In **Manage environments…**, under the active environment. These values apply across collections. |
| 3 | In the nearest folder's **Variables** tab, then in each parent up to the collection. **All** in the collection table is the collection default. |
| 4 | In **Manage environments… → Global variables**. These values apply across the workspace. |

The environment menu in the title bar sets the active environment for the workspace. **No environment** uses collection and folder defaults, then global variables. An unsaved request outside a collection uses the active environment's shared values and global variables.

Values can refer to other variables. For example, set `baseUrl` to `http://{{host}}:{{port}}` and use `{{baseUrl}}/products` in a request. Schemo leaves any unresolved reference or cycle as text and expands up to ten levels.

## Collection overrides

Use a collection override when two APIs need different values for the same name in one environment. For example, keep a default `baseUrl` on the **All** row in **Catalog API → Variables**, and give Catalog API its own `baseUrl` under **Staging**.

To follow the example, [import the Catalog API spec]({{< relref "/guides/import-openapi#import-and-inspect" >}}).

1. Create **Staging** in **Manage environments…**, then open **Catalog API → Variables** and select **Staging** in the filter.
2. Add a `baseUrl` row with the staging address, such as `https://staging.catalog.example`, and press **Enter**. The table shows the **Staging** and **All** rows together.
3. Select **Staging** in the title bar, then open a request in the collection and hover over `{{baseUrl}}` to check the source.

{{< screenshot name="collection-overrides" alt="The Catalog API Variables tab with a default baseUrl and an override for Staging" >}}

The filter controls the table and where new rows are added. Use the title bar to choose the environment for sending requests. To move a variable, select its **Environment** cell and choose another environment or **All environments**. If the destination already has that name, Schemo asks whether to replace it. Rows in read-only environments are locked. Secret values can live in a named environment, a collection override, or **Global variables**.

## Check a value

Hover over a `{{name}}` token to see its value and source. The tooltip masks secrets. **Alt-click** (**Option-click** on macOS) jumps to the relevant variable table. Double-click a token to select it with its braces.

{{< screenshot name="variable-source" alt="The baseUrl tooltip shows the staging address and its source, Environment Staging · Catalog API" >}}

## Missing variables {#fix-a-missing-variable}

A variable that no scope defines is shown in red, and a warning icon appears at the end of the address bar. Select the icon to see which variables are missing and where they appear in the request.

With a writable environment selected in the title bar, select **Add** for one name or **Add all** for the list. This opens the environment editor so you can fill in the values. Add a collection override instead when the value should apply only to this collection. Check spelling and the row's checkbox if a name you expect is missing. Unresolved references remain as `{{name}}` when you send a request.

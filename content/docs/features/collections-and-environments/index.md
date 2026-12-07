---
title: Collections and environments
nav_title: Collections & environments
weight: 3
description: Save requests in collections and reuse them across environments.
---

Save related requests in a collection. Use folders to group them and put shared authorization or variables at the collection or folder level.

## Create a collection

1. In the sidebar, select **+** beside **Collections** and create **JSONPlaceholder**.
2. Return to the request from [Quick start]({{< relref "/docs/getting-started/quick-start" >}}).
3. Use the save icon beside **Send**, select the collection, and name the request **List posts**.

## Organise requests {#organise-requests-in-the-sidebar}

- Open a collection's context menu to add a folder, run it, or jump to its authorization and variables.
- Drag a request or folder to reorder it or move it into another collection. Use **Move to** in the context menu when the destination is easier to find by name.
- Use **Rename** or **Duplicate** from the same menu. Hold **Cmd/Ctrl** while opening a saved request to keep it in its own tab.

## Collection overview

Open a collection and select **Overview**. Use **Filter by name or path** and the **Method** menu to narrow the list. You can select several methods at once, and requests are grouped by folder.

After **Run all**, the table shows the status and time from the collection run. Select a row to open the request with its result if available. Select a folder name to open its overview.

{{< screenshot name="collection-overview" alt="The Catalog API collection overview filtered to GET requests, with requests grouped by folder and the last response status and time" >}}

## Environment setup {#use-an-environment-variable}

1. Open the title-bar environment menu and choose **Manage environments…**. You can also press **Cmd/Ctrl + E**.
2. Select **New environment**, enter **Demo**, and press **Enter**.
3. In the last row, enter `baseUrl` and `https://jsonplaceholder.typicode.com`. Press **Enter** to add the variable and choose **Use** to activate **Demo**.
4. In **List posts**, set the address below, save the request, and send it.

   ```text
   {{baseUrl}}/posts?userId=1
   ```

Select an environment in the title bar to use its values. The **In use** label in the editor marks the active environment. You can open and edit another environment while the active selection stays in use.

## Edit variables {#reuse-settings}

{{< screenshot name="environment-editor" alt="The Environments window with Global variables, named environments, and the Name and Value table" >}}

- Click a **Name** or **Value** cell to edit it. **Enter** saves the edit, **Tab** moves forward, and **Escape** cancels. Clear a row's checkbox to skip it during substitution.
- Use the lock to **Make it a secret** and the eye to show or hide the value. Search matches names and regular values. The environment table shows the search field when it has nine or more rows.
- Use **Edit as text** to paste multiple rows as `Name: Value`, one variable per line. Use **Cmd/Ctrl + /** to disable a line. Leave a secret's displayed mask in place to keep its value.
- Choose **Collection variables** in the left pane to open a collection's **Variables** tab filtered to the environment you are viewing. Use that tab for [collection overrides]({{< relref "/docs/features/template-variables#collection-overrides" >}}).

## Manage environments

Drag environments in the left pane to reorder the title-bar menu. Use **Name** and **Color** above the table to identify an environment. The **⋯** menu contains duplication, merging, and [file import and export]({{< relref "/docs/features/import-and-export#import-environment-variables" >}}).

- **Duplicate** makes a writable copy with the shared values, collection overrides, and secrets.
- **Merge with** adds the source's variables and overrides to the destination and removes the source environment. The destination keeps its values for matching names.
- **Read-only** locks the environment's values in the editor while keeping them available to requests. Choose **Allow changes** to unlock them.

---
title: Import and export
weight: 7
description: Bring in Postman, Insomnia, OpenAPI, HAR, and cURL, and share collections as files or commands.
---

Open **Import** with **Cmd/Ctrl + O**, from the command palette, or from **File → Import…** in the app menu. To import into an existing collection, open the collection's menu in the sidebar and choose **Import into the collection…**.

{{< screenshot name="import-sources" alt="The Import dialog listing Another workspace, Published page, Schemo, Postman, Insomnia, OpenAPI, HAR, and cURL" >}}

## Choose a source

| Source | Input | What it brings in |
| --- | --- | --- |
| **Another workspace** | Collections selected in Schemo | Copies the selected collections from another workspace into the active one. |
| **Published page** | Page URL | Recreates a collection someone [published with Schemo Cloud]({{< relref "/docs/integrations/cloud#publish-a-collection" >}}) from the requests and variables on the page. |
| **Schemo** | JSON file | Restores the saved collections and environments in a Schemo export. |
| **Postman** | JSON file or link | Reads v2.0 and v2.1 collections, environments, and globals. See [Migrate from Postman]({{< relref "/guides/migrate-from-postman" >}}). |
| **Insomnia** | JSON or YAML file | Reads Insomnia v4 and v5 exports. Base values become collection defaults and named sub-environments supply collection overrides. |
| **OpenAPI** | YAML or JSON file or link | Creates a collection from Swagger 2.0 or OpenAPI 3.0 or 3.1, with requests for its operations. |
| **HAR** | HAR file | Recreates the recorded requests as editable requests. Use the original recording to review past responses and timings. |
| **cURL** | Pasted commands | Creates requests from one or more `curl` commands. |

For file input, drag the file into the dialog or choose it. For URL input, paste the address and press **Enter**.

OpenAPI import reads parameters, supported authorization, and request bodies where the spec supplies them. Schemo resolves `$ref` entries within the spec. Bundle any external references into the document before importing. For a worked example, see [Start a collection from an OpenAPI URL]({{< relref "/guides/import-openapi" >}}).

{{< screenshot name="import-openapi" alt="The OpenAPI import preview showing four requests from a URL and a new Catalog API collection as the destination" >}}

## Import destination {#choose-where-it-goes}

**Where** controls where collections appear in the active workspace. Choose **New collection** to add them at the top level, or choose an existing collection or folder to nest the imported collections under it. When copying from **Another workspace**, the top-level choice is **As separate collections**. The import button shows how many requests will be added when importing a file, link, or pasted command.

Imports match named environments without regard to case or surrounding spaces. Schemo adds missing names and keeps existing values in each set. It creates an environment if no match exists and uses a separate environment with an **(import)** suffix for a read-only match.

## Update from OpenAPI

Open a collection's menu and choose **Update**. Schemo reads the linked file or URL. Choose a source if the collection has none, or select **Replace** to review a different source.

**Changes** lists affected requests, collection settings, and environments. Clear a row to skip it and expand a row to inspect the differences. For a conflict, choose **Mine** to keep your edit or **From the file** to take the spec's value. **All conflicts** applies that choice across the review. Other changes in a selected row can still be applied. Save open request edits before selecting **Update**.

Follow [Update a collection from OpenAPI]({{< relref "/guides/update-from-openapi" >}}) to accept a new parameter while keeping your request name.

## Imported fields

Open **Params** or **Headers** on an imported request to read the descriptions alongside the values. When the spec describes a response, open the imported example and select **Fields** to read its status description and schema. **Body** shows the example payload.

OpenAPI tags group requests in folders. When the document declares a tag order, Schemo uses that order in the collection.

## Before you send

- Check the active environment and hover over `{{baseUrl}}` to verify the address. OpenAPI uses the first server for the collection default. Additional usable servers supply `baseUrl` overrides in named environments. Fill in the collection default if the spec leaves its address open.
- Fill in required values in **Params**, including any [path parameters]({{< relref "/docs/protocols/http#fill-a-path-parameter" >}}).
- Review **Authorization** and fill in redacted secrets or missing credentials.
- Re-select upload files and local schemas if their saved paths are unavailable on this machine.

## Paste cURL {#paste-a-single-command}

You do not need the dialog for one request. Paste a `curl` command into the address field of a request tab and Schemo fills in the method, query parameters, headers, and body. See [Import a cURL request]({{< relref "/guides/import-curl" >}}).

## Export a collection

Open the collection's menu and choose **Export**, or press **Cmd/Ctrl + Shift + E**.

{{< screenshot name="export-formats" alt="The Export dialog for Catalog API with Schemo, Postman, OpenAPI 3.1, Insomnia, and cURL formats and the Include secret values option" >}}

| Format | Use it to |
| --- | --- |
| **Schemo** (`.json`) | Move saved requests, folders, scripts, examples, descriptions, and the collection's environment overrides. |
| **Postman** (`.json`) | Open the collection in Postman. |
| **OpenAPI 3.1** (`.yaml`) | Describe the API for other tools. |
| **Insomnia** (`.json`) | Open the collection in Insomnia. |
| **cURL** (text) | Get one command per request. |

Choose **Copy** to put the export on the clipboard or **Save…** to write a file. **Include secret values** is off by default. Use the environment manager to export shared environment values or workspace globals separately.

## Copy one request

Open the menu on the arrow beside **Send** to copy the link or the request as cURL, fetch (JS), wget, HTTPie, or PowerShell. In the sidebar, a request's menu also offers **Copy as cURL** and **Copy the address**.

Schemo lists any omissions after copying. An unresolved variable stays as `{{name}}`. Copying uses an OAuth token already held in Schemo, and getting a new token is a separate action. For **Digest auth**, add the credentials in the tool that will run the request.

File contents stay on disk. For a **Binary file** body, cURL and PowerShell refer to the local file by path. For **Form data** with a file, cURL and HTTPie include the text fields and the file path. Update the path if you run the command on another machine. If the chosen format omits the upload, use one of these formats or add the upload to the generated code.

## Import variables {#import-environment-variables}

1. Open **Manage environments…** and select a writable environment or **Global variables**.
2. Choose **⋯ → Import…** and pick a file. The manager reads `.env` files, Postman Environment and Globals files, and variable values from Schemo and Insomnia exports.
3. Review the added rows. The import adds missing names and keeps values already in the selected table.

To try it with the Catalog API, save these lines in a `catalog.env` file and import it into a new environment.

```dotenv
baseUrl=http://127.0.0.1:8787
API_KEY=catalog-demo
```

Names containing `TOKEN`, `SECRET`, `PASSWORD`, `KEY`, or `AUTH` are imported from `.env` as secrets. Select **Use** and send `GET {{baseUrl}}/account` with the header `X-API-Key: {{API_KEY}}`. Expect **200 OK** from the [Catalog API]({{< relref "/guides/catalog-api" >}}).

## Export variables

Open an environment or **Global variables** and choose **⋯ → Export…**. Schemo writes the current table as a Postman Environment or Globals JSON file. Secret rows retain their names and types with empty values. Collection overrides travel with the collection in Schemo format.

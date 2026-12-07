---
title: Update a collection from OpenAPI
nav_title: Update from OpenAPI
description: Review a spec revision, keep your request name, and test the new parameter.
track: build
weight: 5
---

Update a collection in place when the API spec changes. In this walkthrough, you keep your own name for a request and add a new query parameter from the revised spec.

## Keep a local edit

1. Start the [Catalog API]({{< relref "/guides/catalog-api" >}}) and [import the original spec]({{< relref "/guides/import-openapi#import-and-inspect" >}}) into a new collection.
2. In the sidebar, open the menu for **List products**, choose **Rename**, and enter **List audio products**. Save any open edits to requests in the collection before updating.

## Review the update

1. Open the collection menu and choose **Update**. Schemo reads the linked spec and opens **Update from OpenAPI**.
2. Select **Replace → By link**, enter `http://127.0.0.1:8787/openapi-next.json`, and select **Load**. This revision renames the operation to **Browse products** and adds a `limit` query parameter.
3. Expand **List audio products** to review the difference. Keep the row selected and choose **Mine** for the name conflict. The new parameter can still be added because it does not conflict with your edit.

{{< screenshot name="spec-review" alt="Update from OpenAPI showing the local request name, the name from the spec, and the new limit parameter" >}}

4. Select **Update**. The collection keeps **List audio products** and remembers the revised spec URL for the next update.

## Send the request

1. Select **No environment** in the title bar to use the collection's local API address.
2. Open **List audio products**. In **Params**, enable `category` and `limit` and set them to `audio` and `1`.
3. Select **Send**. Expect **200 OK** and one product, **Studio Headphones**.

{{< screenshot name="updated-request" alt="List audio products with category audio, limit 1, and a successful response containing Studio Headphones" >}}

See [Import and export]({{< relref "/docs/features/import-and-export#update-from-openapi" >}}) for how to review changes across a collection.

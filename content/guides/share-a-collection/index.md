---
title: Share a collection someone can run
nav_title: Share a runnable collection
description: Publish a collection, send a request from its page, and open it in Schemo.
track: share
weight: 31
---

Give someone a link where they can read your API documentation, send a request, and take the collection into Schemo. Use a Schemo Cloud plan that includes [publication]({{< relref "/docs/integrations/cloud#publish-a-collection" >}}).

## Prepare one request

1. Save a GET request to a staging API that the reader's browser can reach over HTTPS. Use a read-only endpoint with a result you can recognise.
2. Select your staging environment and verify the base URL. Send the request in Schemo, then use **To examples** to save the successful response. Add a short **Description** with the input and the expected result.
3. Check that the API allows browser requests from the published page's origin, including requests with an `Authorization` header. Have a test bearer token ready for the reader.

## Publish the collection

1. Open the collection and select **Share**. Choose **Link only** and select the staging environment.
2. Review the publication preview, then select **Publish**.
3. Open **Published → Open page** and choose your request in the page's sidebar.

{{< screenshot page="/docs/integrations/cloud" name="share-published" alt="The Published menu with the page link and Open page action" >}}

## Run it in the browser

1. Select **Try it**. If the page offers several environments, select the staging environment.
2. Enter your test bearer token in **Token**. Fill in any parameters needed by the endpoint and select **Send**.
3. Open **Your response**. Check the status and body against your saved example. Select **Forget** to remove the token from this browser.

{{< screenshot name="reader-try" alt="The Catalog API page with an audio category, a masked test token, and a live 200 response under Your response" >}}

**Try it** sends the request from your browser. If you see a connection error, verify that the API is reachable and accepts requests from the page's origin. You can also open the collection in Schemo and send the request there.

## Open it in Schemo

Select **Open in Schemo** in the page header. In the desktop import dialog, choose where the requests should go and confirm. To share the collection with someone using another client, open the download menu beside **Open in Schemo**. Pages containing only HTTP requests also offer **OpenAPI 3.1** and **Postman Collection v2.1**.

See [Page updates]({{< relref "/docs/integrations/cloud#keep-a-page-up-to-date" >}}) for publishing changes to the same link.

---
title: Schemo Cloud
weight: 3
description: Sign in to sync workspaces across devices and publish collection documentation.
---

Schemo works without an account. Sign in to a Schemo Cloud server when you want your collections and environments on other devices, to share a workspace with a team, or to publish a collection as a web page.

## Sign in

1. Select **Not signed in** at the bottom of the sidebar, then choose **Sign in…**.
2. Select **Continue in the browser**. To use your company's own server, open **Custom server** first, enter its address, and select **Apply**.

{{< screenshot name="sign-in" alt="The Sign in to Schemo dialog with Continue in the browser, Continue without an account, and Custom server" >}}

3. The browser opens the server's sign-in page, and Schemo shows a code. Sign in, check that the code in the browser matches the one in Schemo, and allow the sign-in.

{{< screenshot name="sign-in-code" alt="The sign-in dialog waiting for browser confirmation, with a device code and Open the browser again" >}}

Schemo continues on its own and shows **The account is connected.** If the browser did not open, select **Open the browser again**.

## Sync

After sign-in, your workspaces sync with the server. The status bar shows whether the active workspace is **synced** or **local only**.

Open **Settings → Account** to see the sync state, the plan, and the devices signed in to the account.

{{< screenshot name="account-settings" alt="Account settings with Everything is synced, the sync switches, and the Team plan" >}}

| Setting | Effect |
| --- | --- |
| **Sync this device** | Turn off to keep working without sending or receiving changes. Changes made offline go out once sync is back on. |
| **Run history** | Syncs the results of collection runs. |
| **Secret values** | Stores secret variable values encrypted on the server. When off, secrets stay on this device and must be entered again on others. |

**Sync now** starts an exchange at once. If the server cannot be reached, the status says so and the changes wait on this device.

Use [Troubleshoot sync]({{< relref "/support/sync" >}}) to look up a refusal, permission error, or conflict in **Settings → Account**.

## Publish collection {#publish-a-collection}

Publishing turns a collection into a documentation page on the web. It needs a plan that includes publication.

1. Open the collection and select **Share**.
2. Choose **Access**: **Link only**, **Public** (listed in the catalogue and search engines), or **With a password**.
3. Choose one or more environments for the page. For each one, collection overrides take priority over shared values. Schemo checks the requests and lists any secrets that will be left out.
4. Select **Publish**.

{{< screenshot name="share-draft" alt="The Publish to the web popover with Access set to Link only and the Catalog local environment" >}}

The button now reads **Published**. Its popover shows the page address with a copy button, **Open page**, and the access setting.

{{< screenshot name="share-published" alt="The Published popover with the page address, Open page, Access, and Publication settings" >}}

## Read a published page

Use the sidebar or page search to find a request. The page shows its parameters and available examples, with a copy button for the request sample. For supported HTTP requests, **Try it** lets readers edit inputs and send the request from their browser with their own bearer token. The API must allow requests from the page's origin.

**Open in Schemo** opens the collection import dialog in the desktop app. The adjacent download menu offers a Schemo snapshot. Collections containing only HTTP requests also offer OpenAPI and Postman downloads.

Follow [Share a collection someone can run]({{< relref "/guides/share-a-collection" >}}) to publish a staging request and try it from the reader's side.

## Page updates {#keep-a-page-up-to-date}

Open **Publications** in the sidebar and select a collection in the header. **Summary** shows the page link, views, readers, imports, **Try it** runs, and the most opened requests. Use **7 days**, **30 days**, or **Year** to change the reporting period.

{{< screenshot name="publications" alt="Publications Summary for Catalog API with a views chart, most opened requests, and changes waiting to be published" >}}

Use **Changes** to review what differs from the published page. Select the update button to publish the next version.

{{< screenshot name="publication-changes" alt="The Changes tab in Publications with a new request waiting to be published" >}}

## Version history

Under **Versions**, select **Restore** next to an earlier version to put it back on the page. The latest 20 versions are kept.

{{< screenshot name="publication-versions" alt="The Versions tab showing v2 on the page and a Restore button for v1" >}}

## Page settings

Under **Access**, choose who can open the page and set a password if needed.

{{< screenshot name="publication-access" alt="The Access tab with who can see the page and a button to copy its link" >}}

Under **Page view**, choose the environments and whether to show descriptions, examples, and scripts.

{{< screenshot name="publication-page-view" alt="The Page view tab with an environment picker and options for Description, Examples, and Scripts" >}}

**Actions → Unpublish** takes the page down and deletes its statistics and version history. The collection stays in Schemo.

See [Workspaces]({{< relref "/docs/features/workspaces" >}}) for team workspaces and [Local data]({{< relref "/support/local-data" >}}) for how local and synced data are kept.

---
title: Cookies
weight: 11
description: Inspect response cookies and manage the workspace cookie jar.
---

The response **Cookies** tab shows cookies associated with the exchange. Use it to check a session or diagnose a request that behaves differently after sign-in.

## Session cookies {#inspect-a-session-cookie}

1. Start the [Catalog API]({{< relref "/guides/catalog-api" >}}).
2. Send `GET http://127.0.0.1:8787/session`.
3. Open **Cookies** in the response. The server returns `catalog_session` for the local host. Compare the cookie entry with the `Set-Cookie` header under **Headers**.

{{< screenshot name="session-cookie" alt="The Cookies tab showing the catalog_session cookie returned by the Catalog API" >}}

## Undo cookie changes

If a response changed the stored cookies, its **Cookies** tab offers **Undo these changes** next to the cookie manager button. Use it to roll back the cookie jar changes from that response. The server keeps its own session state. If a later response set a different value for the same cookie, that newer value takes precedence.

Try it after the first `GET /session` from a fresh workspace. Check that `catalog_session` was added, select **Undo these changes**, then open the cookie manager to confirm the cookie is gone.

## Cookie manager {#manage-stored-cookies}

Schemo keeps cookies from responses in the workspace's cookie jar and sends them with later requests to the same domain. To open the cookie manager, select a cookie row in the response **Cookies** tab, or select the cookie icon in the response toolbar. The manager opens at the domain of that response.

{{< screenshot name="cookie-manager" alt="The cookie manager showing the catalog_session cookie stored for 127.0.0.1" >}}

The list on the left shows each domain and how many cookies it holds. For the selected domain you can:

- **Stop saving its cookies.** Under **Cookies from responses**, choose **Don't save**. Responses from that domain still show their cookies, but the jar no longer stores them.
- **Edit a cookie.** Edit its name or value in the table and press **Enter**. Use the pencil icon for the domain, path, expiry, **SameSite**, **Secure**, and **HttpOnly**.
- **Delete a cookie.** Select the cross icon on its row.
- **Delete the domain.** Select **Delete domain** to remove all its cookies and its **Don't save** setting. If the server sends cookies again, the domain comes back.

Use the last **Name** and **Value** row to add a cookie to the selected domain. Choose **New cookie** in the left pane to set its domain and other attributes when you create it. A domain with a leading dot, such as `.example.com`, also covers its subdomains. Leave **Expires** empty for a session cookie. The table shows **Session** and Schemo removes the cookie when you quit.

## Cookie settings {#send-a-request-without-stored-cookies}

To test an HTTP request without the cookie jar, turn off **Send cookies from the store** under **Settings → Requests**. A `Cookie` header that you add to the request yourself is still sent.

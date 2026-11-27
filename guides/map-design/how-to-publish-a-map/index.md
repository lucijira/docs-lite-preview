# Publish changes

> How saving and publishing map and dataset changes works.

When you edit a map or a dataset in your MapTiler account, your changes are first **saved** as a working draft. Apps and websites that use the map or dataset don't see them until you **publish** the changes. This lets you work on your changes without breaking anything that's already live.

## Saved vs published {#saved-vs-published}

- **Saved changes** (shown as **Unpublished changes**) are what you see in your account and when someone opens the map's shareable preview link.
- **The last published version** is what all apps and websites using the map or dataset show.

When a map has unpublished changes, its page in your account shows both versions side by side, so you can compare them before publishing.

When you duplicate a map, the duplicate is published right away, so you can start using it immediately.

## Publish your changes {#publish}

You can publish in two places:

- **In Map Designer:** click **Publish** next to **Save**.
- **In your account:** open the map or dataset and click **Publish changes**. The button only shows up when there's something to publish.

![Save and publish map edits](./map-save.png)

Publishing replaces the last published version everywhere the map or dataset is used. Each publish also creates a new version in the document's history, so you can go back to an earlier version if needed.

## When changes show up {#delay}

When you publish changes to a map or dataset, they usually go live on our side within a few minutes. But people who opened the map before may still see the previous version for a while, because their browser keeps a copy of the map in its cache.

### How long it takes {#how-long}

- **On our side:** Published changes usually go live within a few minutes.
- **In browsers that loaded the map before:** The browser can keep showing the previous version for **a few hours**. After that, it loads the new version.
- **New maps:** There's nothing cached yet, so a new map is available right away.

We can't clear the cache in other people's browsers, so there's no way to speed this up for your users. If you're planning a big change, keep the delay in mind, for example by publishing outside your app's peak hours.

### Check your changes instantly {#check}

To see the published version on your own device without waiting, open the map in a **private (incognito) window**. A newly opened private window starts with an empty cache, so it doesn't show a copy your browser saved earlier.

Alternatively, force a full reload of the page with the map: `Ctrl + F5` or `Cmd + Shift + R` will usually do the trick.

## What's next

When your map is published, you can use it on a website or in an app, embed it, or use it in a GIS application. 👉 [How to use your map](/guides/using-map/)

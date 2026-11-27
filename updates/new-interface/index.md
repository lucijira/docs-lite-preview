# New MapTiler interface

> Intro to the new MapTiler interface and features for existing users.

> [!IMPORTANT] Beta
> The new interface is scheduled to replace the old one in early 2027. Until then, you can use both and switch between them anytime.
>
> - **Same account, same live content.** The new interface isn't a test environment. Both interfaces show the same maps and data, so changing them in one also changes them in the other.
> - **Your existing maps and data** are in your *First project* in the new interface. Any new content created in the old interface lands there too.
>
> Open the [**new interface**](https://cloud.maptiler.com/projects/) now, or go back to the [old interface](https://cloud.maptiler.com/maps/) and the [old docs](https://docs.maptiler.com/).

We've completely reworked the interface of your MapTiler account and added some major new features. The biggest change is **projects**: instead of keeping maps and data in separate sections by type, you can now group them by purpose. You can also use the same map or dataset in several projects and still maintain it in one place.

This page shows you what's where, what happened to your existing maps and data, and how to organize them.

## What's new {#whats-new}

In the new UI, the **Maps**, **Tiles**, and **Data** sections are gone. You'll find all your existing maps and datasets in your `First project`.

There's also new terminology:

- **Dataset** is any file that contains [map data](/guides/how-maps-work/map-data/): vector or raster tileset, vector data file (GeoJSON), image, terrain (quantized mesh), 3D Gaussian splat model, and other types.
- **Document** is the umbrella term for *maps* and *datasets*. MapTiler's documents live in [Catalog](/guides/getting-started/catalog/); you can also upload or create your own.

## Find your way around

The side panel in your account takes you to:

- **[Projects](/guides/getting-started/projects/)** – groups of documents that belong together. Each of your own maps and datasets lives in one.
- **[Credentials](/guides/developer/credentials/)** – your API keys and service tokens. You can now assign them to projects.
- **All documents** – every map and dataset across all projects. One place to search them or filter by multiple criteria.

## Organize your content {#where-is-my-content}

To get your documents from `First project` into new projects, you have three options:

- **Move** – the document leaves `First project` and lives in the new one.
- **Add** – the same document remains in both `First project` and the new project. You can add it to as many projects as you like, and when you edit the document, it changes everywhere.
- **Copy** – a new independent copy in the new project, separate from the original document.

Moving fits most of your own maps and datasets. To learn what each option does with Catalog and custom documents, see 👉 [Add, move, and copy documents](/guides/getting-started/projects/#actions).

> [!TIP]
> You can keep some or all content in `First project` and just rename it to better fit your needs: click the three-dot button **...** and select **Rename**.

### Move maps

To move your maps to a new project:

1. Open your `First project`.
2. Click the three-dot button **...** on your map to show the menu and select **Move to project**.
3. In the project selection drop-down, click **Add new project** and give it a name. Confirm and click **Move**.

Repeat for all maps you want to have in a different project. To move *multiple maps at once*, select them first: hover over each map and check the box.

### Move datasets

When you move your maps, the datasets they use move automatically too, so you don't have to handle them separately. To move any remaining datasets (that aren't used by a map), follow the same steps as for maps.

Note that you can't move a dataset that a map staying in `First project` still uses. In that case, we offer to [add](/guides/getting-started/projects/#actions) the dataset to the new project instead, so it stays in both.

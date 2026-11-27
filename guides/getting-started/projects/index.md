# Projects

> What projects are and how to organize them.

Projects let you group your maps and [datasets](/guides/how-maps-work/map-data/) of any kind (together called *documents*) by what they belong to. You decide what goes together: one project per customer, per app, or per team. Projects are simple, single-level groups, so there are no folders inside folders to get lost in.

You can use one document in several projects and still maintain it in one place. Each project also has its own API keys, so you can keep unrelated work apart.

Some common ways to use projects:

- Freelance developers: one project per customer
- Cartographers and GIS experts: one project per map or data project
- Companies: one project per environment (production, testing) or per team (developers, designers, data people)

## Catalog vs custom documents {#document-types}

A project can hold two kinds of documents:

- **[Catalog documents](/guides/getting-started/catalog/)** – ready-made maps and datasets from MapTiler. We maintain them, so they keep receiving our style and data fixes automatically. You can't edit Catalog datasets. When you edit a Catalog map, you get your own [copy](#actions) that replaces it in your projects and no longer receives our updates.
- **Your own documents** – maps you've customized and data you've uploaded or created. You have full control over them, and they only change when you edit them.

Each of your own documents has a home in at least one project. It can't exist outside a project.

## Create a project {#create}

1. In the side panel, select **Projects**.
2. Click **New project** and give it a name.

A new project starts empty. To fill it, click **+ Add** in the project and choose:

- **Map** – pick a ready-made map from [Catalog](/guides/getting-started/catalog/).
- **Dataset** – pick a ready-made dataset from Catalog to enrich your maps.
- **Upload** – [upload your own data](/guides/adding-data/upload-files/).
- **Blank map** – design a new map from scratch in [Map Designer](/guides/map-design/editor/). This is an advanced task, and most maps are easier to make by customizing a Catalog map.
- **Blank dataset** – draw your own points, lines, and areas in the [Vector Data Editor](/guides/vector-data-editor/).

When you save a blank map or dataset, it's added to the project you started it from.

You can also [add, move, or copy](#actions) documents from your other projects.

## Add, move, copy documents {#actions}

To add, move, or copy a document, open its menu **...** and pick an option. Each option works a little differently for Catalog documents and your own documents:

| Action | Catalog documents | Custom documents |
|---|---|---|
| **Add to project** | Adds the Catalog document to another project, where it keeps receiving our updates. Each Catalog document can be in a project only once. | Adds the same document to another project. When you edit it, it changes in all projects where you use it. |
| **Move to project** | Moves the document to another project. It keeps receiving our updates. | Moves the document to another project, so it's no longer in the current one. |
| **Copy to project** | **Maps:** creates your own independent copy that no longer receives our style updates.<br>**Datasets:** not possible. | Creates a new, independent copy in another project. Changes to the copy don't affect the original, and vice versa. |

A few rules apply:

- **Maps take their datasets along.** When you add a map to a project, its datasets are added too. When you move a map, its datasets move with it, unless other maps in the current project still use them. Those datasets stay and are also added to the new project.
- **Datasets that maps use stay put.** You can't move a dataset away from a project where maps still use it. We offer to add it to the other project instead.
- **Documents used in several projects** can be moved only from inside a specific project, not from **All documents**.

To create a copy within the same project, use **Duplicate** instead of **Copy to project**.

## Upload a new version {#replace}

When your data or map style changes, you can upload a new version of a document instead of adding a new one. Open the document's menu **...** and select **Replace**.

The document keeps its name, type, and URL. This means that all maps, apps, and websites that use it pick up the new version automatically, without any changes on your side. 

The new file must contain the same kind of data, have the same structure, and be in the same [format](/guides/adding-data/upload-formats-and-limits/#replace).

## Remove from project vs delete {#remove-delete}

- **Remove from project** takes a document out of one project but keeps it in the others. It's available only for documents used in more than one project, and only from inside the project you want to remove it from.
- **Delete** removes the document from all your projects at once. You can't delete datasets that maps still use, or documents marked as *Live*.
    - **Your own documents** are deleted from your account.
    - **Catalog documents** are only removed from your projects. You'll still find them in [Catalog](/guides/getting-started/catalog/) and can add them again anytime.

> [!WARNING]
> When you delete one of your own documents, it stops working in all apps and websites that use it.

## Project credentials {#credentials}

Each project has its own API keys. To see them, open the project menu **...** and select **Credentials**. To manage all keys, go to [Credentials](/guides/developer/credentials/) in the side panel.

## Delete a project {#delete-project}

When you delete a project:

- Documents used in other projects stay there.
- API keys assigned to the project stay available in **Credentials**.
- Documents that are only in this project are deleted. Before you confirm, we show which of them are marked as *Live*.

# Catalog

> Understand MapTiler's Catalog of ready-made maps and datasets.

Catalog is MapTiler's collection of ready-made **maps** and **[datasets](/guides/how-maps-work/map-data/)**. We create, host, and maintain all Catalog documents, so you can use them out of the box and rely on them staying up to date. 

## Catalog maps {#maps}

Catalog maps are our professionally designed map styles ready for use on your website or in your app. We have map styles for every use case: *Streets* for navigation, *Outdoor* for tourist apps, *Dataviz* to showcase your data, etc. 

### Use a Catalog map as is {#use}

To get started with Catalog maps, browse and add a Catalog map [directly from a project](/guides/getting-started/projects/#create). 

Then you can [use the map](/guides/using-map/) in your application, on a website, or in other ways.

> [!NOTE]
> Every Catalog map is built on one or more [Catalog datasets](#datasets) that contain the data shown on the map. When you add a Catalog map to your project, its datasets are added automatically too.

### Customize a Catalog map {#customize}

You can't modify a Catalog map directly. To make changes, create your own copy first:

- **Copy** creates a copy in another project of your choice.
- **Duplicate** creates a copy in the same project.

After copying or duplicating, you can modify the map's design in any way you like. Note that a copied or duplicated Catalog map becomes your own map, meaning that it *no longer receives style updates* like Catalog maps do, and stays exactly as you designed it. However, the underlying data keeps updating, because it comes from Catalog datasets.

👉 [Get started in **Map Designer**](/guides/map-design/editor/)

## Catalog datasets {#datasets}

Catalog datasets are the map data behind our [Catalog maps](#maps). They include global vector tiles like *MapTiler Planet*, satellite imagery, terrain and hillshade, administrative boundaries, land cover, and more. 

You can't modify, copy, or duplicate Catalog datasets, as they're fully managed on our side. Instead, add them to your projects as they are, or add them to your own custom map [as new data sources](/guides/map-design/editor/data-sources/). 

To use data from these extra data sources, [add it as a new style layer](/guides/map-design/editor/layers/new-layer/) to your map. Vector datasets come with [detailed schemas](/schema/) that list their layers and fields, so you know what data you can style.

## Maintenance and updates

We maintain all Catalog documents. When we improve a map style or update its data, the change reaches every project that uses it, with no action on your side.

When we replace a Catalog document with a newer one, the old document is marked as [deprecated](/updates/deprecated/) and points you to its replacement.

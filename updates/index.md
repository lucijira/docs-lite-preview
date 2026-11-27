# Platform updates

> Main updates of MapTiler products, changelogs, and migration guides.

- [General news and blogposts](https://www.maptiler.com/news/)
- [MapTiler **SDK JS** changelog](https://github.com/maptiler/maptiler-sdk-js/releases/)
- [MapTiler **Engine** changelog](https://www.maptiler.com/engine/changelog/)
- [MapTiler **Server** changelog](https://www.maptiler.com/server/changelog/)
- [**MapTiler Planet** – main dataset changelog](/updates/data/planet-v4-latest/)
- [**MapTiler Geocoding** – main index changelog](/updates/geocoding/geocoding-latest/)

---

This page lists major updates to our products with focus on technical specs and practical implications. Find out exactly what's changing, what it means for your projects, and if there are any actions to take.

## 2026-11

### New MapTiler interface

We've completely reworked the interface of your MapTiler account and added some major new features, like **projects**. If you've been used to the old interface, learn 👉 [what's new and how to get around in the new interface](/updates/new-interface/).

## 2026-09

### GeoSplats terrain blending {#terrain-blending}

We've added the possibility to blend your splat model with terrain for smooth, realistic result. You can use the feature in our 👉 [3D Editor](/guides/geosplats/3d-editor/get-started/#terrain-blending).

*On 25th August 2026, we added terrain blending to how we process your splat models, so it works only with models uploaded after that date. To use it with an earlier model, re-upload the model and edit it again. The feature is supported in [GeoSplats SDK](/geosplats-sdk/) 1.1.0 and later.*

## 2026-08

### EU-based API endpoint

We've added a new API endpoint `api.maptiler.eu` for organizations requiring guarantees that their end-users' requests are processed strictly within the European Union. 👉 [Learn how to use the EU-based API endpoint](/guides/developer/api/eu-based-api-endpoint/)

### API key security improvement

We've converted all **default API keys** to regular custom keys to improve platform security. Previously, each account had one default key that was special and couldn't be protected. Now your default key behaves just like a standard API key, and you can apply security restrictions to it too. 👉 [Learn how to protect your API keys](/guides/maps-apis/maps-platform/how-to-protect-your-map-key)

## 2026-06

### GeoSplats

We're adding support for a new technology able to build fast photorealistic 3D maps. This includes a new **[3D Editor](/guides/geosplats/3d-editor/)** and **[GeoSplats SDK](/geosplats-sdk/)**. 👉 [Learn more and get started with GeoSplats](/guides/geosplats/)

### Icon sets management

We've introduced advanced options to add, style, and replace map icons and other images. You can now add custom icon sets, combine them with our catalog sets, and manage them all in one place. Also, you now have the option to style vector icons together with their label. 👉 [Learn about the new icon sets management](/guides/map-design/icons/)

## 2026-05: MapTiler Server 4.8

This new version of MapTiler Server introduces:

- A visual [Virtual Tileset Editor](/guides/on-prem/server/virtual-tileset/) to easily **combine and color-tone** multiple raster datasets, or to combine vector data from various sets into one.
- New [macOS installation](/guides/on-prem/server/installation/macos/) using a DMG package to install easily via **drag-and-drop**.

## 2026-04: Geocoding control module v3

We've released a new version of the Geocoding control module for the MapTiler SDK JS. The module implements a search box in a map. If you've used the previous module version and want to upgrade, *please note that there are some breaking changes.* 👉 [Learn how to migrate from v2 to v3](/sdk-js/modules/geocoding/api/migration/)

## 2026-02: Georeferencing in cloud

We've added the ability to georeference images directly in your browser. Previously, files without location metadata required pre-processing with [MapTiler Engine](/guides/map-tiling-hosting/data-processing/). Now you can manually assign coordinates to any supported raster file and process it into map tiles within your MapTiler account. 👉 [Learn how to georeference your images in cloud](/guides/georeferencer/get-started/)

## 2026-01: Style individual buildings

We're introducing an easier option to style and highlight individual buildings in your maps. Previously, this required manual style JSON editing; now you can use the visual interface. The functionality is powered by the new [Buildings](/schema/buildings/) tileset which includes unique building IDs and metadata, making it possible to filter out specific structures for styling. 👉 [Learn the new method to style buildings](/guides/map-design/feature-highlighting/buildings/)

## 2025-11: New generation of MapTiler maps

We're releasing [MapTiler Planet v4](/schema/planet-v4/) as the new data backbone for our maps, officially replacing [MapTiler Planet v3](/schema/planet/). Related to that, we're introducing new versions of our [maps](https://www.maptiler.com/maps/), built and optimized specifically for Planet v4. 

👉 [What deprecated v3 maps mean for your projects](/updates/deprecated/)
👉 [More about the v4 generation of MapTiler maps](https://www.maptiler.com/news/2025/10/new-generation-of-maptiler-maps) (blogpost)

## 2025-10: MapTiler Server 4.7.1

Since this minor version, MapTiler Server fully supports **rasterization on macOS**.

## 2025-07: MapTiler Server 4.7

The new version of MapTiler Server introduces [on-prem geocoding](/guides/on-prem/server/geocoding/). This feature makes it possible to set up a local Geocoding API and implement **offline place search** in your self-hosted maps.

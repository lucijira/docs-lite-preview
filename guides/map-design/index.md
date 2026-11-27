# Design your map

> Customize Catalog maps using our no-code map design editor.

With our no-code [**Map Designer**](https://cloud.maptiler.com/maps/editor) tool, you can customize every visual detail of a map: colors, fonts, icons, labels, and much more. This page helps you get started and points you to guides for specific design tasks.

**Notes for complete beginners:**

- Map design is mostly about styling elements on the map, such as lines or icons. In maps made of raster tiles (images), like Satellite, you can only adjust the colors of the imagery itself. However, you can add customizable layers on top and style those freely.
- If you want a map made from your own imagery, you don't "design it". Instead, you [add your images](/guides/adding-data/use-raster-data/) on top of an existing map as an overlay.

## Quick start 🚀 {#quick-start}

The easiest way to get a custom map is to adjust one of our [Catalog maps](/guides/getting-started/catalog/#maps). They're professionally designed to work well at all zoom levels, so you get a high-quality custom map in a short time.

Don't have a map yet? [Get started](/guides/getting-started/) to create your account and pick one.

> [!TIP]
> If you only need a different color scheme, such as dark, light, or pastel, you might not need to customize the map at all. Most Catalog maps come in several color variants, which you can pick when adding the map to your project. Variants keep receiving our style updates.

1. Go to [your MapTiler account](https://cloud.maptiler.com/) and open the [project](/guides/getting-started/projects/) with your map.
2. Open the map and click **Customize**.
3. Catalog maps can't be edited directly, so you'll be asked to make a copy first. Click **Create copy**. Your copy opens in Map Designer.
4. Change the design as you need. If you're new to the editor, see 👉 [Get started with Map Designer](/guides/map-design/editor/).
5. Click **Save** to keep your changes. Saved changes don't go live yet.
6. To get feedback before your changes go live, [share a preview link](#preview-link) with your team or clients. The preview shows your saved changes.
7. When your changes are ready, click **Publish**. Until then, apps and websites using the map keep showing the last published version. 👉 [Publish changes](/guides/map-design/how-to-publish-a-map/)

## Share a preview link {#preview-link}

To get feedback on your design before it goes live, share a preview link, for example with your team or clients:

1. Open your map and click **Share**.
2. Under **Share preview link**, click **Generate link**.
3. Click **Copy** and send the link to anyone you need. To check the design on your phone, click **Open on mobile** and scan the QR code.

The preview link dialog shows how many days remain until the link expires. After it expires, you can generate a new one. To stop sharing instantly, click **Delete link**.

## Design guides {#guides}

Step-by-step guides for specific design tasks in Map Designer:

- **Basics:** [Get started with Map Designer](/guides/map-design/editor/) • [Publish changes](/guides/map-design/how-to-publish-a-map/)
- **Map icons:** [Style and replace icons](/guides/map-design/icons/)
- **Localization:** [Worldview](/guides/map-design/worldview/) (language, units, borders)
- **Terrain:** [Color relief](/guides/map-design/terrain/color-relief/) • [Hillshading](/guides/map-design/terrain/hillshading/) • [Hand-drawn hillshading](/guides/map-design/terrain/hand-drawn-hillshading/)
- **Highlighting:** [Country](/guides/map-design/feature-highlighting/countries/) • [Country with masking](/guides/map-design/feature-highlighting/masking/) • [National boundary](/guides/map-design/feature-highlighting/boundaries/) • [Buildings](/guides/map-design/feature-highlighting/buildings/) • [Coastlines](/guides/map-design/feature-highlighting/coastlines/) • [Land drop shadow](/guides/map-design/feature-highlighting/drop-shadow/)
- **Attribution:** [Add attribution](/guides/map-design/attribution/add-attribution/) • [Map without attribution](/guides/map-design/attribution/remove-attribution/)
- **Themed maps:** [Retro](/guides/map-design/tutorials/how-to-style-a-retro-map/) • [Pop art](/guides/map-design/tutorials/how-to-style-a-pop-art-map/) • [Picture-inspired](/guides/map-design/tutorials/map-styled-like-a-picture/) • [Oktoberfest](/guides/map-design/tutorials/how-to-make-an-oktoberfest-map/) • [Custom ocean](/guides/map-design/tutorials/how-to-use-maptiler-ocean/) • [3D globe](/guides/map-design/tutorials/custom-3d-globe/)

Prefer to style maps in code? Many design tasks can also be done with [MapTiler SDK JS](/sdk-js/). Changes you make in code on top of a Catalog map keep receiving our style updates. See the 👉 [SDK code examples](/sdk-js/examples/).

## Advanced resources

Our online resources include all our maps, additional data that you can enhance the maps with, and detailed specifications of both to help you out with advanced design tasks.

### Map styles

A map consists of two things: raw map data and a **map style** document (JSON), which defines the design of the map and visual styling of the data in it.

- [Catalog maps](/guides/getting-started/catalog/#maps) ready to use or customize
- [GL style specification](/gl-style-specification/) for advanced style config and creating map styles by hand

### Datasets

Raw map data comes in **datasets** of several types. Most MapTiler data is packaged in **tilesets** containing [map tiles](/google-maps-coordinates-tile-bounds-projection/) ready for building zoomable maps. 

- [Catalog datasets](/guides/getting-started/catalog/#datasets) with global, up-to-date data to add to your maps
- [Catalog datasets](/guides/getting-started/catalog/#datasets) to learn what datasets we offer and how to use them, and [MapTiler datasets](/guides/how-maps-work/maptiler-datasets/) for their update schedule and self-hosting
- [Schemas](/schema/) with detailed descriptions of our vector tilesets

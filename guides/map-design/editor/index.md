# Get started with Map Designer

> Introduction to our no-code map design editor tool

Our **Map Designer** is a no-code map design editor. It enables you to customize every visual detail of a map: colors, icons, fonts, transparency, shading, highlighting, language of labels, and much more. 

> [!TIP]
> Before you start, it's helpful to know some basics, especially the difference between [a map, map style, and map data](/guides/how-maps-work/#what-a-map-consists-of).

## Design your custom map {#start}

The easiest way to get started is to customize one of our [Catalog maps](/guides/getting-started/catalog/#maps). They're professionally crafted to fit their purpose, be aesthetically pleasing, and work well at all zoom levels. This makes them an ideal starting point to get a high-quality custom map in a short time.

To open a map in Map Designer, open it in your MapTiler account and click **Customize**. If it's a Catalog map, you'll be asked to make a copy first. 👉 [See the quick start](/guides/map-design/#quick-start)

## Navigating the editor

There are four panels on the left, each specific to map styling: 

- **Quick edits** (Alt + Q) to adjust the map color palette and fonts.
- **Layers** (Alt + L) for complex styling of individual or multiple layers, filtering data or writing JSON.
- **Settings** (Alt + S) for setting global map options such as language, borders, or initial position.
- **Data sources** (Alt + D) for adding, removing, or replacing map data sources or checking data details.

![Map Designer main panel](./map-designer-panel.webp){width="1290" height="800"}

## Terminology

**Style JSON**: a JSON document (`style.json`) that defines the visual appearance of a map: colors, layer order, data sources, and more. Every map style is a style JSON file. This is what you get when you download a map style.

**Block**: a group of layers.

**Verticality**: the order of the layers in the map. The first layer is rendered on top.

**Data layer**: a part of a [data source](/guides/map-design/editor/data-sources/) that contains specific map features, such as roads or buildings. Each style layer takes its features from a data layer.

**Attributes**: information linked to the data that describes features, such as `class`, `admin_level`, `rank`, or `name`. Attributes are used for filtering.

**Filter**: conditions on the source data. Only features that match the filter are displayed on the map.

**Geometry**: the way geographic data is encoded, such as Polygon, LineString, or Point.

**Visualization**: the way a layer displays its features, such as Polygon, Line, Point, Symbol, or Heatmap.

**Layout properties**: define how data for a layer is passed to the GPU, such as icon or text size, font, offset, or visibility.

**Paint properties**: applied later in the rendering process, such as color, opacity, halo, or width.

**Font fallback**: the font your map switches to when the default font doesn't support some characters, such as Arabic or Cyrillic.

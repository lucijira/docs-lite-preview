# Data sources

> Add, replace, or remove data sources in your maps.

A data source provides the data for your map: the **features** you see on the map and style. Each style layer in your map uses one data source. In our [Map Designer](/guides/map-design/editor/), select a layer and open the **Data** tab to see its source.

You can add either MapTiler data or your own. Any [dataset](/guides/how-maps-work/map-data/) in your account can be a data source for your map:

- **[Catalog datasets](/guides/getting-started/catalog/#datasets)** are global and country-specific data that we maintain for you. Vector Catalog datasets have [detailed schemas](/schema/). From the schema, you can discover everything from layer names or fields to maps in which the dataset is included.
- **Your own tilesets** are raster or vector tiles you uploaded, for example created with [MapTiler Engine](https://www.maptiler.com/engine/). See the [supported formats](/guides/adding-data/upload-formats-and-limits/#tilesets).
- **Your own vector data** is either **created from scratch** in our [Vector Data Editor](/guides/vector-data-editor/) or **uploaded** in GeoJSON, GPX, KML, or zipped SHP format. Because it isn't tiled, it's suitable for small datasets (see the [limits](/guides/adding-data/upload-formats-and-limits/#vector)). With bigger files, we recommend tiling your data to get the best performance.

## Work with data sources

To manage a map's data sources, open the **Data sources** panel (puzzle icon or Alt+D). It lists every data source in your map with its **data layers**. Data layers your map doesn't use are greyed out.

Click a data layer to see which **style layers** use it, what **attributes** it has, and which values your map **filters** out. In the example below, the `Other border`, `Disputed border`, and `Country border` style layers use the `boundary` data layer, and maritime boundaries are filtered out (`Maritime=Yes` is red).

![Data sources panel with the boundary data layer selected, showing its style layers and attributes](./17161963756433_9e0761a6d6.webp){width="2400" height="1350"}

### Add a new data source

1. In the **Data sources** panel, click **+** next to the search. The dialog lists all available data sources, including your own, with their type, zoom range, and date. Select one to preview it on the map.
2. Click **Add**.
3. Use the new source in a style layer: in the **Layers** panel (Alt+L), select a layer, open the **Data** tab, and pick the source from the **Data source** menu.

> [!NOTE]
> Raster sources work only with raster style layers, and vector sources only with vector style layers.

![Add data source dialog with a list of data sources and a preview map](./17161924937105_2b7e516077.webp){width="2400" height="1350"}

### Add a style layer

You can also add data straight to your map as a new style layer: go to **Layers > + > Layer**.

- For **rasters**, choose the data, then the parent block, visualization, and layer name. For example, add Terrain RGB to the Terrain block as a hillshade.
- For **vectors**, choose the data layer and geometry, then use the **filters** to include only the classes, names, or other values you need. For example, add only mountain peaks from the `mountain_peak` data layer.

![Add new layer dialog with the peak class selected in the filter](./17163093527057_c31698332b.webp){width="2400" height="1350"}

### Replace a data source

Replace a data source when you want to switch to a newer version of a dataset.

> [!NOTE]
> You can replace a data source only with one of the same type (raster with raster, vector with vector) that covers the same style layers. See [why the data sources must match](#why-the-data-sources-must-match).

1. In the **Data sources** panel, right-click the data source and select **Replace data source**.
2. Select the new data source from the list. A preview shows how your map will change.
3. Click **Continue**. If the replacement changes or removes any style layers, you'll see a list of them. Confirm to finish.

#### Why the data sources must match

The map style references the data source's layers by name. If you replace a source with one that has a different structure, layers in your map could break or disappear, even if the two sources share some layers. The original and the new data source must therefore have a compatible schema, where features (roads, rivers, lakes...) use the same structure and naming. [Read more about the schemas of MapTiler datasets.](/schema/)

### Remove a data source

In the **Data sources** panel, right-click the data source and select **Remove**. This option is available only if your map uses more than one data source. Before you confirm, you'll see a list of the style layers that will be removed from your map along with it.

## Work with data sources programmatically

In a style JSON, data sources are listed in the `sources` section. To add a tileset, add a new source and put the tileset's TileJSON URL in the `url` property. For the URL format, see the [Tiles API](/cloud/api/tiles/) reference.

Live example: MapTiler Planet tileset. Click a layer to see its details.

<iframe src="https://api.maptiler.com/tiles/v4/?key=mNLmXyaTH4gRlwJHSYWp" 
style="height: 400px; width: 100%"></iframe>

Example: JSON style fragment with two tilesets

```json
{
  "sources": {
    "satellite": {
      "url": "https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=mNLmXyaTH4gRlwJHSYWp",
      "tileSize": 512,
      "type": "raster"
    },
    "openmaptiles": {
      "url": "https://api.maptiler.com/tiles/v4/tiles.json?key=mNLmXyaTH4gRlwJHSYWp",
      "type": "vector"
    }
  }
}
```

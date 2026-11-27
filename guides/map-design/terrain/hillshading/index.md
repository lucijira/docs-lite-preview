# Style terrain with hillshading

> How to add hillshade in various colors

**Terrain shading (hillshading)** enhances natural features such as mountains and ocean floors, making terrain easier to read. By simulating how sunlight interacts with terrain, you can create professional 3D effects for any map application purpose, from mountain sports to landscape planning. 

![Map with and without hillshade](./hillshade-compare.webp){width="1580" height="800"}

*Our [Topo](https://cloud.maptiler.com/maps/topo-v4/) map with hillshade (left) and without (right)*

## Quick start

Many of our maps already contain the hillshading effect, so you can simply pick one of them and [use as is](/guides/using-map/):

- [Backdrop](https://cloud.maptiler.com/maps/backdrop-v4/)
- [Topo](https://cloud.maptiler.com/maps/topo-v4/)
- [Outdoor](https://cloud.maptiler.com/maps/outdoor-v4/)
- [Winter](https://cloud.maptiler.com/maps/winter-v4/)
- [Landscape](https://cloud.maptiler.com/maps/landscape-v4/) – this map additionally contains the artistic [hand-drawn hillshade](/guides/map-design/terrain/hand-drawn-hillshading/)
- [Ocean](https://cloud.maptiler.com/maps/ocean-v4/) – this map contains customizable shading of both land terrain and sea floor

If the default hillshading in the map isn't exactly what you need, you can customize it. 

## Customize the hillshade {#customize}

The hillshading has adjustable light direction, color, and other properties. Here's how to customize it in our maps and how to add it to your custom maps:

1. In your MapTiler account, [page **Maps**](https://cloud.maptiler.com/maps/), click on the map you want to use. It can be any map including custom.

2. Under the map preview, click **Customize**. This opens the map in [Map Designer](/guides/getting-started/map-design/).

3. Go to menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0.799967 9.40002L0 10L8 16L16 10L15.2 9.40002L8 14.8L0.799967 9.40002ZM8 0L16 6L8 12L0 6L8 0ZM8 10.75L14.3333 6L8 1.25L1.66667 6L8 10.75Z"></path></svg> **Layers** → block **Terrain** → layer **Hillshade**.

    ☝️ If the **Terrain** block is missing, click the  <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6.5 0H5.5V5.5H0V6.5H5.5V12H6.5V6.5H12V5.5H6.5V0Z"></path></svg> plus button to add a new **layer**. Search for `Terrain RGB` and add it to your map.

4. In the **Hillshade** panel, adjust the light direction, color, opacity, and shading method. Hover over any setting control to display a mini help and learn what it does.

![Hillshade customization](./hillshade-settings.webp){width="1200" height="740"}

### Tips and best practices

**Shadow color:** Match it to your map's palette. For example, use deep blues for shadows on dark map variants or soft ochres for a vintage feel.

**Light altitude:** Controls how high the "sun" is in the sky. A lower altitude creates longer, more dramatic shadows. It also enables you to simulate sunlight at certain times during the day or season. *Note that this setting doesn't work with all hillshading methods.*

For advanced users, **raw JSON editing** provides full control over the settings beyond UI toggles. Use the `{}` curly brackets button to open the JSON editor.

> [!NOTE]
> Please note that not all methods and styling options are available for **raster output**. If you need [rasters](/guides/how-maps-work/raster-vector-tiles/) rather than styling-friendly vectors, always check the preview and test your map on multiple zoom levels before deploying it.

## Use multicolored shading {#multicolor}

![Example of multidirectional hillshade](./hillshading-color-example.webp){width="1024" height="626"}

*Example of multidirectional, multicolored hillshading*

While standard hillshading uses a single light source, the **multidirectional** method adds light from multiple directions and in multiple colors simultaneously. 

![Multidirectional hillshading method](./hillshade-settings-multidirectional.webp){width="1200" height="740"}

This special shading method can expose hidden textures that the traditional single-source light might obscure. It's useful for high-precision geological mapping or high-end artistic cartography.

> [!TIP]
> In the UI, you can only edit four light sources/directions. When you edit the raw JSON `{}` source file, you can specify as many as you need.

## Technical details

### Data source

Hillshading is powered by our raster-DEM tileset [**Terrain RGB**](/guides/map-tiling-hosting/data-hosting/rgb-terrain-by-maptiler/). Raster-DEM format encodes elevation data into standard RGB (red-green-blue) values. If you [preview the raw Terrain RGB tileset](https://cloud.maptiler.com/tiles/terrain-rgb-v2/), you'll see elevated landforms such as mountains, hills, and volcanoes in different color shades. The hillshading settings described on this page allow you to change and customize those shades.

### Reference 

For full style specification, see the [Hillshade layer](/gl-style-specification/layers/#hillshade) reference.

## Other styling options

You have styled the hillshade but it's still not "just it"? We have more options in store to help you enhance map terrain, so you can check them out and even combine them for best results. Here's the overview of all options:

- **Hillshade** (this page): Custom color and precise light control, accurate on all zoom levels.
- [**Hand-drawn hillshade**](/guides/map-design/terrain/hand-drawn-hillshading/): Artistic polished look, best for zoom up to 12.
- [**Color relief**](/guides/map-design/terrain/color-relief/): Elevation visualized using a color range, no shadows.

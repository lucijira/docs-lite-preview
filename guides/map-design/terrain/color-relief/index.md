# Style terrain with color relief

> How to style terrain with color relief

**Color relief** is a visualization method that styles the map in different colors based on altitude. Unlike [hillshading](/guides/map-design/terrain/hillshading/), color relief focuses purely on elevation data without any simulated light or shadows. This allows you to show elevation using smooth color gradients, which works well for creating the "old-school geographical atlas" look or high-contrast environmental maps.

![Map with and without color relief](./color-relief-compare.webp){width="1580" height="800"}

*Our [Topo](https://cloud.maptiler.com/maps/topo-v4/) map with color relief (left) vs hillshading (right)*

## Predefined color ramps

Our cartographers have prepared a selection of predefined color ramps for any map look and type of terrain. Here's how to add the relief with a specific color ramp:

1. In your MapTiler account, [page **Maps**](https://cloud.maptiler.com/maps/), click on the map you want to use. It can be any map including custom.

2. Under the map preview, click **Customize**. This opens the map in [Map Designer](/guides/getting-started/map-design/).

3. Go to menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0.799967 9.40002L0 10L8 16L16 10L15.2 9.40002L8 14.8L0.799967 9.40002ZM8 0L16 6L8 12L0 6L8 0ZM8 10.75L14.3333 6L8 1.25L1.66667 6L8 10.75Z"></path></svg> **Layers** → block **Terrain** → layer **Hillshade**.

    ☝️ If the **Terrain** block is missing, click the  <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6.5 0H5.5V5.5H0V6.5H5.5V12H6.5V6.5H12V5.5H6.5V0Z"></path></svg> plus button to add a new **layer**. Search for `Terrain RGB` and add it to your map.

4. In the **Hillshade** panel, set **Visualization** to `Color relief`.

5. Choose a **Color ramp** from the presets. 

![Color ramp settings](./hillshade-settings-color-relief.webp){width="1200" height="740"}

> [!WARNING]
> If you can't see your color ramp applied, check the `Visibility` and `Opacity` settings. The [**Landscape** map](https://cloud.maptiler.com/maps/landscape-v4/), for example, only makes the layer visible from zoom level 8 up. Adjust the settings manually if needed.

## Advanced techniques

### Custom color ramps

You can create your own color ramp from scratch, or modify a preset to match a specific branding or map style. For power users, clicking the `{}` icon allows you to edit elevation values directly in the style JSON, giving you total control over the gradient interpolation.

![Custom color ramps](./hillshade-settings-color-relief-custom.webp){width="1240" height="860"}

### Adjusting breakpoints

Default color ramps are calibrated globally, from sea level to Mount Everest. If your map is focused on a flatter region (like the Netherlands or Kansas), the color differences might be nearly invisible. To fix it, remove elevation breakpoints for values that aren't used in your map, and adjust the color of remaining breakpoints to increase the contrast.

![Color ramp breakpoints](./hillshade-settings-color-relief-ramps.webp){width="1240" height="860"}

### Styling combinations

To combine a color relief with shading, use the [**Landscape** map](https://cloud.maptiler.com/maps/landscape-v4/) which additionally contains the [hand-drawn hillshading](/guides/map-design/terrain/hillshading/) layer, or add this layer to any map manually.

 For realistic 3D appearance with the selected tint, you can add a new [hillshading](/guides/map-design/terrain/hillshading/) layer. Place it on top of the color relief and adjust its opacity. This helps you achieve special effects like "plastic" or embossed.

![Terrain styling techniques combined](./styling-combined.webp){width="1600" height="800"}

*Various terrain styling techniques combined (from left to right): color relief, color relief with hand-drawn hillshade, color relief with an extra hillshade layer*

## Technical details

The color relief feature is powered by our [**Terrain RGB**](https://cloud.maptiler.com/tiles/terrain-rgb-v2/) tileset. When you select a color ramp, the elevation data from the tileset is translated into the colors defined in the ramp.

The [**Ocean** map](https://cloud.maptiler.com/maps/ocean-v4/) uses an additional tileset [**Ocean RGB**](https://cloud.maptiler.com/tiles/ocean-rgb/). In this map, you can adjust separate color ramps for **Terrain** (land) and for **Ocean**.

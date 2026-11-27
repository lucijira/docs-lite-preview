# Map patterns

> Learn how to use and upload custom map patterns.

Map patterns are repeating raster designs used to style [polygon features](/guides/how-maps-work/vector-feature/). They enhance map readability, help distinguish adjacent landcover types with similar color schemes (such as forests and vineyards), and improve accessibility for users with visual impairments by adding texture to data. You can also use patterns to achieve special effects and styles.

![Patterns in Toner map](../img/pattern-toner.webp){width="724" height="416"}

*Patterns used in our monochrome [Toner map](https://cloud.maptiler.com/maps/toner-v2/)*

> [!NOTE]
> Patterns are essentially a special type of **icons**. Note that you'll manage your patterns in our [icon sets management](/guides/map-design/icons/manage-icon-sets/). The interface doesn't mention patterns anywhere so don't let this confuse you.

## Prepare custom patterns 

To get your pattern images, you can either use external pattern libraries (provided you comply with their licensing terms), or you can create your own in a graphic design program. Keep in mind:

- **Raster output:** We save patterns as raster images. You can prepare your patterns as vector, but *you'll need to convert them to raster during upload*.
- **Fixed colors:** The raster format means that the pattern colors are hardcoded into the file. You cannot customize their colors in the map.
- **Seamless design:** The pattern image should be designed to be perfectly tileable, so that it repeats smoothly without visual cracks or alignment bugs.
- **Even dimensions:** Use an even number of pixels (e.g. 24×24 or 48×48 px) to ensure clean downscaling and sharp rendering.

Other requirements are the same as for standard icons. See 👉 [how to prepare custom icons](/guides/map-design/icons/prepare-custom-icons/).

## Upload your patterns

We store custom patterns inside icon sets. To upload your pattern files:

1. Open the [Map Designer](https://cloud.maptiler.com/maps/editor).

2. Open the "hamburger" menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0 3.5H16V4.5H0V3.5Z"></path><path d="M0 7.5H16V8.5H0V7.5Z"></path><path d="M16 11.5H0V12.5H16V11.5Z"></path></svg> and click **Icon sets**.

    ![Open icon set management](../img/settings-icons.png){width="845" height="355"}

1. Click the <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6.5 0H5.5V5.5H0V6.5H5.5V12H6.5V6.5H12V5.5H6.5V0Z"></path></svg> plus button to create a new custom icon set. You can also add your patterns to an existing *non-customizable (raster)* set.

2. Click **Add icons**. Upload your raster pattern files (PNG) individually or as a ZIP archive. For vector input, see special instructions below.

### Uploading SVG

If you're uploading your file in vector format, you MUST convert it to raster during upload. Vector images are not usable due to the underlying format (SDF) in which we save them for map use.

To convert your image to raster, switch off the **Customizable icons (SDF sprite)** option in the upload dialog:

![Turn off customizability for vector icons](../img/customizable-vector-icons.png){width="480" height="307"}

## Use patterns in a map

Once uploaded, you can apply your patterns to any polygon layer in any map:

1. Go to menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0.799967 9.40002L0 10L8 16L16 10L15.2 9.40002L8 14.8L0.799967 9.40002ZM8 0L16 6L8 12L0 6L8 0ZM8 10.75L14.3333 6L8 1.25L1.66667 6L8 10.75Z"></path></svg> **Layers** and find the desired layer. **Visualization** of the layer must be set to `Polygon` (enclosed shape to be filled with the pattern).

2. Right-click on the layer and select **Duplicate**. *Creating a duplicate isn't strictly necessary, but it's a good practice: It preserves the original layer with the background fill color to combine with your pattern texture. The result typically looks better for patterns with transparency, and gives you extra styling options.*

2. In the new layer (copy), go to section **Fill** and click on the **Pattern** field. Find the right icon set in the drop-down and select your pattern icon.

![Editing a pattern](../img/pattern-edit.webp){width="887" height="714"}

When you're happy with your map, [save and publish it](/guides/map-design/how-to-publish-a-map/).

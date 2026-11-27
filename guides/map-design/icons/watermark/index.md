# Custom watermark

> Add a custom watermark to protect or brand your maps.

Watermarks help protect your maps against misuse or serve as a means of brand promotion. You can include a custom watermark in a MapTiler map using **Map Designer**.

<iframe src="https://api.maptiler.com/maps/44d09135-4c52-4791-9afb-472a256c7e04/?key=mNLmXyaTH4gRlwJHSYWp#1/16.4/-13.6" name="Custom Watermark" style="height: 400px; width: 100%"></iframe>

## Prepare custom watermark

When preparing your watermark image, keep these technical limitations in mind:

- Your image must have **transparent** background.
- Size is limited to max **512×512 px**.
- **Format** can be PNG or SVG, but SVG must be converted to raster during upload.

Other requirements are the same as for standard icons. See 👉 [how to prepare custom icons](/guides/map-design/icons/prepare-custom-icons/).

## Upload watermark image

Watermark is currently treated as a special type of **icon**. You'll upload it via our [icon sets management](/guides/map-design/icons/manage-icon-sets/):

1. Open the [Map Designer](https://cloud.maptiler.com/maps/editor).

2. Open the "hamburger" menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0 3.5H16V4.5H0V3.5Z"></path><path d="M0 7.5H16V8.5H0V7.5Z"></path><path d="M16 11.5H0V12.5H16V11.5Z"></path></svg> and click **Icon sets**.

    ![Open icon set management](../img/settings-icons.png){width="845" height="355"}

1. Click the <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6.5 0H5.5V5.5H0V6.5H5.5V12H6.5V6.5H12V5.5H6.5V0Z"></path></svg> plus button to create a new custom icon set. You can also add your watermark image to an existing *non-customizable (raster)* set.

2. Click **Add icons**. Upload your raster watermark image (PNG). For vector input, see special instructions below.

### Uploading SVG

If you're uploading your file in vector format, you MUST convert it to raster during upload. Vector images are not usable due to the underlying format (SDF) in which we save them for map use.

To convert your image to raster, switch off the **Customizable icons (SDF sprite)** option in the upload dialog:

![Turn off customizability for vector icons](../img/customizable-vector-icons.png){width="480" height="307"}

## Add watermark to map

Once uploaded, you can apply the watermark to your map:

1. Go to menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0.799967 9.40002L0 10L8 16L16 10L15.2 9.40002L8 14.8L0.799967 9.40002ZM8 0L16 6L8 12L0 6L8 0ZM8 10.75L14.3333 6L8 1.25L1.66667 6L8 10.75Z"></path></svg> **Layers** and duplicate the `Background` layer.

2. Switch view from **Blocks** to **Verticality**. Both background layers are at the bottom.

3. Drag the `Background copy` layer to the top and click on it. (You can also rename it to `Watermark`.)

4. Go to section **Fill** and click on the **Pattern** field. Find the right set in the drop-down and select your watermark image.

5. Adjust **Opacity** of the *layer* (not the *fill*!) to make the watermark more subtle and translucent.

## Next steps

When you're happy with your map, [save and publish it](/guides/map-design/how-to-publish-a-map/).

# How to edit your splat model

> How to position and scale your splats using the 3D Editor.

Our visual [3D Editor](/guides/geosplats/3d-editor/) helps you prepare your [GeoSplats](/guides/geosplats/) for map use. This guide explains how to use the editor to set the correct position and scale of your splat model, so that you can add it to a map.

## File format

As input for the 3D Editor, you need a clean Gaussian splats PLY file. 👉 [Learn how to prepare it](/guides/geosplats/3d-editor/prepare-data/)

## Basic controls

- Left mouse button – pan the map.
- Right mouse button – rotate and tilt the map.
- Mouse wheel – zoom in and out.

### Interaction modes

The color of the bounding box around your 3D model shows whether you're interacting with the map or the model itself:

- **Yellow** – moves the model. To exit this mode and lock the model's position, click anywhere outside the bounding box.
- **Blue** – moves the map while keeping the model locked. To return to editing the model, click directly on the model.

![Bounding box around model](../../img/3d-editor-box.webp){width="400"}

## Recommended workflow {#tips}

Positioning your model on the map can get tricky. Here's our tried and tested way to do it as quickly and accurately as possible:

1. Find the right location and place your model on the map.
2. Switch to the <svg class="ui-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14 2V14H2V2H14ZM3 13H13V3H3V13Z"></path></svg> **top view** and adjust model's horizontal position & scale.
3. Switch to the <svg class="ui-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M15 4V12L8 16L1 12V4L8 0L15 4ZM2 11.4189L7.5 14.5615V8.33008L2 5.1543V11.4189ZM8.5 8.36621V14.5615L14 11.4189V5.19043L8.5 8.36621ZM2.50488 4.29102L8.03125 7.48145L13.5264 4.30859L8 1.15137L2.50488 4.29102Z"></path></svg> **3D view** and adjust model's vertical position & tilt.
4. Adjust rotation and fine-tune the position. 
5. Switch back to the <svg class="ui-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14 2V14H2V2H14ZM3 13H13V3H3V13Z"></path></svg> **top view** and check the result.

> [!TIP]
> To help you see where exactly the model sits, use the <svg class="ui-icon" aria-hidden="true" width="16" height="15" viewBox="0 0 16 15" xmlns="http://www.w3.org/2000/svg"><path d="M12 4H4V11H0V0H12V4Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M12 4H16V15H4V11H0V0H12V4ZM12 7H5V8H12V9H5V10H12V11H5V14H15V5H12H5V6H12V7Z"></path></svg> **transparency** slider.

## Model positioning

The editor opens showing a satellite map. Go to the location where you want to place the splat model (you can use the search box) and click there. *Placing the model may take a while.*

To choose a different map for visual reference, use the <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 0.961426L10.5 2.96143L15.3143 1.0357L16 1.49994V14.8385L10.5 17.0385L5.5 15.0385L0.685695 16.9642L0 16.4999V3.16143L5.5 0.961426ZM6 14.1614L10 15.7614V3.83846L6 2.23846V14.1614ZM5 2.23846V14.1614L1 15.7614V3.83846L5 2.23846ZM11 3.83846V15.7614L15 14.1614V2.23846L11 3.83846Z"></path></svg> **Basemap** button in the left menu.

### Move horizontally

Once you've placed the model, you can move it around the map to adjust its position. There are two ways to do that:

- Hover over **Latitude** and **Longitude** and use the slider, or type new values.
- Click on the model to change its bounding box to **yellow** and move it manually.

### Move vertically

The model's altitude adjusts as you move it over uneven terrain, but there are options to give you more control over the vertical position:

- Click **Snap to terrain** to automatically align the model with the ground level.
- Hover over **Altitude** and use the slider to manually fine-tune the height.

### Move long distance

If you need to move the model to a completely different location, use the **Relocate model** button.

### Scale and rotate

To rotate the model or change its scale (relative size), hover over the respective value in the left panel and use the slider. Currently it's not possible to adjust these values by manipulating the model directly in the map view.

## Detail rendering 

The model preview includes an `HD/SD` toggle that allows you to balance rendering quality and performance:

- **SD** (standard): Optimized for performance. The details adapt dynamically based on zoom level and end user device, so the model loads fast while keeping solid visual fidelity. This is the default for large models. 
- **HD** (high): Optimized for maximum visual quality. The model renders at full detail on all zoom levels. This is the default for smaller models. For large models, we only recommend using this option if you're sure that end users will view the map on high-performance hardware that can handle dense splat data.

> [!NOTE]
> Smaller splat models always render in high detail, because they require fewer system resources and there's low risk of affecting performance. For this reason, smaller models will likely look and perform the same regardless of the option you select.

## Terrain blending

*Available for models uploaded [after 25th August 2026](/updates/#terrain-blending).*

Terrain blending reshapes the terrain surface around your model so that the model's edges naturally merge with the ground. It's especially useful when you place an asymmetric model onto uneven terrain and don't want parts of it floating above or disappearing into the ground.

To enable terrain blending, click the <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6.5 0H5.5V5.5H0V6.5H5.5V12H6.5V6.5H12V5.5H6.5V0Z"></path></svg> **plus** icon. Two sliders let you fine-tune the result:

- **Intensity** – how closely the terrain follows the model. At **0**, the terrain stays untouched. At **100**, it's fully aligned with the model.
- **Smoothness** – how gradual the transition between the model and the terrain is. Higher values create soft, rounded slopes. Lower values keep the terrain sharper and more defined.

## Save and publish

**Save** keeps your work in progress without changing what's live, so you can come back to it later. When you're happy with the result, **Publish** the model. It's now **georeferenced** (contains location data) and can be used on a map. You can also publish saved changes later from the model's page in your account.

A newly published model is available for map integration via our API, but it's *not actually visible to anyone yet*. Once you add it to a map application, then it will be truly public – and any edits you make will be shortly propagated to all users of the app.

## Next steps

Your splat model is now ready and hosted in your MapTiler account, in the [project](/guides/getting-started/projects/) where you uploaded it. Now you can **add your model to a map** using our **[GeoSplats SDK](/geosplats-sdk/)**. Start with the basic instructions on the SDK page, or go directly to [all code examples](/geosplats-sdk/examples/) to see what you can build.

# How to georeference your image

> Step-by-step guide to georeferencing your images in MapTiler's online editor.

This guide explains how to assign a precise location to your images in our visual [Georeferencer](/guides/georeferencer/), so that you can add the image to a map.

## Upload your image

1. In your MapTiler account, open the [project](/guides/getting-started/projects/) where you want the image, and click **Add** > **Upload**.

2. Open the image and click **Georeference**.

    ![Georeference your image](/guides/georeferencer/img/georeferencer-start.webp)

## Locate the image

1. **Find the location:** When you open the editor, you see your image and a map. The map is only for reference, helping you visually find the location where the image should be placed. 

    The default map with satellite imagery is best for georeferencing drone photos and other real-world data. You can choose a different map using the <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 0.961426L10.5 2.96143L15.3143 1.0357L16 1.49994V14.8385L10.5 17.0385L5.5 15.0385L0.685695 16.9642L0 16.4999V3.16143L5.5 0.961426ZM6 14.1614L10 15.7614V3.83846L6 2.23846V14.1614ZM5 2.23846V14.1614L1 15.7614V3.83846L5 2.23846ZM11 3.83846V15.7614L15 14.1614V2.23846L11 3.83846Z"></path></svg> **Basemap** button in the left menu.

2. **Add a control point:** Click on a spot in the image and then on the same spot on the map (or vice versa). This creates a point which ties your image to the map location. 

     ![Georeferencing points added](../img/georeferencer-split-screen-satellite.webp){width="1375" height="881"}

3. **Place more points:** Repeat the previous step in different parts of the image to get the required minimum of control points (this depends on the transformation method; see the next step). Place them as accurately as possible. 

    If you make a mistake, move the point, or delete it with the `Delete` or `Backspace` key. 
    
    To see all points you've placed so far, go to <svg class="ui-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M3 2C3 1.44772 2.55228 1 2 1C1.44772 1 1 1.44772 1 2C1 2.55228 1.44772 3 2 3V4C0.89543 4 0 3.10457 0 2C0 0.89543 0.89543 0 2 0C3.10457 0 4 0.89543 4 2C4 3.10457 3.10457 4 2 4V3C2.55228 3 3 2.55228 3 2Z"></path><path d="M4 12C4 11.4477 3.55228 11 3 11C2.44772 11 2 11.4477 2 12C2 12.5523 2.44772 13 3 13V14C1.89543 14 1 13.1046 1 12C1 10.8954 1.89543 10 3 10C4.10457 10 5 10.8954 5 12C5 13.1046 4.10457 14 3 14V13C3.55228 13 4 12.5523 4 12Z"></path><path d="M14 4C14 3.44772 13.5523 3 13 3C12.4477 3 12 3.44772 12 4C12 4.55228 12.4477 5 13 5V6C11.8954 6 11 5.10457 11 4C11 2.89543 11.8954 2 13 2C14.1046 2 15 2.89543 15 4C15 5.10457 14.1046 6 13 6V5C13.5523 5 14 4.55228 14 4Z"></path><path d="M15 14C15 13.4477 14.5523 13 14 13C13.4477 13 13 13.4477 13 14C13 14.5523 13.4477 15 14 15V16C12.8954 16 12 15.1046 12 14C12 12.8954 12.8954 12 14 12C15.1046 12 16 12.8954 16 14C16 15.1046 15.1046 16 14 16V15C14.5523 15 15 14.5523 15 14Z"></path></svg> **Control points** in the left menu. Right-click any point in the list for more actions and editing.

4. **Change transformation method** (optional): During georeferencing, we adjust your image to fit the coordinates, and you can choose how exactly we do that. In the left menu, go to <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M13.95 5H16V4H13.95C13.7184 2.85888 12.7095 2 11.5 2C10.2905 2 9.28164 2.85888 9.05001 4H0V5H9.05001C9.28164 6.14112 10.2905 7 11.5 7C12.7095 7 13.7184 6.14112 13.95 5ZM13 4.5C13 5.32843 12.3284 6 11.5 6C10.6716 6 10 5.32843 10 4.5C10 3.67157 10.6716 3 11.5 3C12.3284 3 13 3.67157 13 4.5Z"></path><path d="M6.94999 12H16V11H6.94999C6.71836 9.85888 5.70948 9 4.5 9C3.29052 9 2.28164 9.85888 2.05001 11H0V12H2.05001C2.28164 13.1411 3.29052 14 4.5 14C5.70948 14 6.71836 13.1411 6.94999 12ZM6 11.5C6 12.3284 5.32843 13 4.5 13C3.67157 13 3 12.3284 3 11.5C3 10.6716 3.67157 10 4.5 10C5.32843 10 6 10.6716 6 11.5Z"></path></svg> **Settings** and use the slider to set your preference: 
    
    - **Fit to image** will keep your image untouched (without any distortion), but the location might not be 100% accurate. 
    - **Fit to map** will fit your image to the location accurately, but the image might get slightly skewed or distorted to achieve that.
    - The middle position (default) balances both. 
    
    Alternatively, open the **Advanced transformations** menu and pick your [transformation method](/guides/georeferencer/map-transformations/) directly. The default is *Similarity* for 2 control points, *Affine* for 3+ control points.

5. **Preview the image on map:** Click the <svg class="ui-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4.5" y="5.5" width="11" height="10" rx="1.5" stroke="#212121" fill="transparent"></rect><rect x="0.5" y="1.5" width="11" height="10" rx="1.5" stroke="#212121" fill="transparent"></rect></svg> **Overlay** button on the right to see your image placed over the map. If it looks incorrect, go back to the split screen view to fix the points.

     ![Georeferenced image as overlay on map](../img/georeferencer-overlay-base.webp){width="1375" height="881"}

6. **Save and publish:** When done, save your control points. Then publish the georeference: this converts the image into a raster tileset, ready to use in maps. 

> [!NOTE]
> You have **30 days** after publishing to adjust the georeferencing. After that, you'll need to upload the image again to make new edits.

## Next steps

Your image is now processed into a proper georeferenced set of [raster map tiles](/guides/how-maps-work/raster-vector-tiles/). It's now a raster tileset in your project, and you can use it just like any other raster tileset. 👉 [How to add your georeferenced image to a map](/guides/adding-data/use-raster-data/#add-your-image-to-map)

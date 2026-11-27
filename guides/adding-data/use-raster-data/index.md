# Prepare and add your images to map

> Host, process, and use raster image data in your maps.

There are many different types of imagery you might want to use in your map, from simple icons to large sets of images taken from a drone, or even digitized historical maps. How to add them depends on the complexity of the task at hand. 

## Add image directly

The easiest way is to add an image to your map as a linked data source. However, it's only possible if the image has a&nbsp;public URL, and only advisable for simple tasks like adding a&nbsp;single image. Here are some examples how to add an&nbsp; image using [MapTiler SDK JS](/sdk-js/):

- [Drone image](/sdk-js/examples/raster-layer/) 
- [PNG image (icon)](/sdk-js/examples/add-image/)
- [Dynamically generated image](/sdk-js/examples/add-image-generated/)

If you need anything more advanced than that, it becomes much easier to process your image into **map tiles**. You can create tiles from any image at all, but it's especially useful if the image is very large or if you have many of them. 

## Upload and tile your image

MapTiler provides hosting for your image data of any size, so you can integrate it with a map without having to manage the hosting infrastructure. When you upload your image, we automatically process it into a special map-ready format. This preparation is called *geoprocessing* and it cuts your image into a set of raster [map tiles](/guides/how-maps-work/map-data/), fully ready to be added into an interactive (zoomable) map. 

Here's what to do to tile your image and prepare the map tiles:

1. Upload the image to your MapTiler account: open the [project](/guides/getting-started/projects/) where you want it and click **Add** > **Upload**. If you prefer using the CLI or other ways, see [How to upload your data](/guides/adding-data/upload-files/).

> [!NOTE]
> There are [format and size limits](/guides/adding-data/upload-formats-and-limits/) for the upload. If your image data doesn't comply, or you just prefer to use your own hardware, check out [MapTiler Engine](/guides/map-tiling-hosting/data-processing/) for processing virtually any type or volume of data on-prem.

2. [Georeference your image](/guides/georeferencer/get-started/). *This step is only required if we don't find any location metadata (coordinates) in the image.*

3. Once the image is georeferenced, we automatically cut it into map tiles, and it becomes a **raster tileset** in your project.

## Add tiled image to map {#add-your-image-to-map}

Now that your image is ready in your MapTiler account, you can proceed to showing it on a map. Select your preferred way, with or without code:

### Add image to map programmatically

A convenient option for developers is to use the **MapTiler SDK JS**. To get the code, go to the example [Add a raster tile source](/sdk-js/examples/map-tiles/). Don't forget you'll need a [MapTiler API key](/guides/developer/credentials/api-key/) for the code to work.

### Add image in visual editor

For a no-code approach, use our visual map editor **Map Designer**. Here are the steps:

1. In your MapTiler account, open the map you want to add the image to. If you don't have one yet, add a map from Catalog to your project (**Add** > **Map**).

2. Click **Customize**. If it's a Catalog map, you'll be asked to make a copy first. This takes you to the map editor.

3. In the left menu panel, go to **Data sources** and add a new map data source using the plus button. From a list of all available data sources, select your raster tileset. 

4. The data source is now associated with the map, but not actually used yet. Go to **Layers** and add a new map layer. You'll get a list of data sources to choose from, including the one you added in the previous step. Select the layer in the source (there will be just one raster layer) and add it to the map. *If you don't see the image on the map now, make sure you're in the right place and at the right zoom level.*

    ![Embedding raster tiles in your map](./use-raster-tiles.webp){width="1709" height="584"}

5. By default, the image layer gets added on top of the map. If you want to display some of the map features over your image, switch from the **Blocks** view to the **Verticality** view and reorder the layers, so that the desired features get on top.

6. Once you're happy with the result, **save** your map and [publish the changes](/guides/map-design/how-to-publish-a-map/). Then you can [use the map](/guides/using-map/) on a website or in your app.

# Show your vector data on a map

> Integrate and visualize your prepared vector features on a map.

When you've prepared your dataset in [Vector Data Editor](/guides/vector-data-editor/), you can add your vector features to a map. There's a code way and a no-code way to do this.

Before you get to work, make sure to **Save** and **Publish** your vector file. This gets the dataset ready for integration in publicly available maps and applications. Your dataset is now saved in [GeoJSON](https://geojson.org/) format and hosted in your MapTiler account. See [Publish changes](/guides/map-design/how-to-publish-a-map/) to learn more about saving vs publishing.

## Add data programmatically

As a developer, you'll probably prefer using the [MapTiler SDK JS](/sdk-js/), where adding a vector data source and styling the features is a matter of a few lines of code. We have basic examples for you to copy and modify as needed:

- [Show points](/sdk-js/examples/geojson-point/)
- [Show lines](/sdk-js/examples/geojson-line/)
- [Show areas](/sdk-js/examples/geojson-polygon/)

For more inspiration, [see all related examples](/sdk-js/examples/?q=geojson).

## Use a visual editor

For a no-code approach, use our map design editor. Follow these steps:

1. In your MapTiler account, open your vector dataset and click **Add to map**.

2. Select the map you want to add the dataset to and click **Add and customize**. This takes you to the map editor.

3. The editor adds your dataset's layers to the map. To find them, go to **Layers** in the left menu panel and open the **Others** group.

4. Style your features by adjusting color, opacity, outline, or any other visual properties. When done, [save and publish your changes](/guides/map-design/how-to-publish-a-map/).

If you'd like to learn more about how to style vector maps and visualize your vector features, check out our [map design tutorials](/guides/map-design/), especially the *Custom data visualization* series.

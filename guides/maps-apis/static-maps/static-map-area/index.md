# Define area of static map image

> Learn how to define the area for static map images.

This page explains in detail how the API URL for a [static map](/guides/maps-apis/static-maps/static-maps-for-your-web/) is constructed. Using this knowledge, you can manually modify the output from our visual [static map generator](https://www.maptiler.com/cloud/static-maps/generator/), or you can create the URL from scratch.

## By center

To define your map image by its center, use this URL format:

`https://api.maptiler.com/maps/{mapId}/static/{longitude},{latitude},{zoom}/{width}x{height}.{format}?key=YOUR_MAPTILER_API_KEY`

### Parameters

- **mapId** – The map style ID tells which map to show. It can be any ready-made MapTiler map, e.g. `streets-v4`, or your own custom map, which has an ID made of random letters and numbers. To find it, open the map in your MapTiler account, click **Share**, and copy the **Style ID** under **Build an application**.
- **lng, lat** – Any location on Earth can be uniquely described by its coordinates: longitude and latitude. [Get your coordinates here.](https://www.maptiler.com/tools/coordinates){:target="_blank" rel="noopener"}
- **zoom** – Zoom level can range from 0 (whole world) to 22 (most detailed view).
- **width, height** – The image dimensions in pixels.
- **format** – The image format, for example `PNG`. See the [API reference](/cloud/api/static-maps/#tag/static-maps/GET/maps/{mapId}/static/{lon},{lat},{zoom}/{width}x{height}{scale}.{format}.path.format) for all supported formats.
- **key** – Replace `YOUR_MAPTILER_API_KEY` with [your own API key](https://cloud.maptiler.com/account/keys/). Make sure to [secure the key](/guides/developer/credentials/api-key/#secure-key) before you publish it.

_Bearing and pitch aren't supported at the moment._

### Example

[https://api.maptiler.com/maps/dataviz-v4/static/8.581627,47.137726,16/825x350.png?key=YOUR_MAPTILER_API_KEY](https://api.maptiler.com/maps/dataviz-v4/static/8.581627,47.137726,16/825x350.png?key=mNLmXyaTH4gRlwJHSYWp)

![Define a static map by center point](../img/center-based.png){width="825" height="350"}

### Get HiDPI resolution

For Retina and other high resolution displays, add `@2x` before the file extension to increase scale. This renders the map image in double resolution.

#### Example

[https://api.maptiler.com/maps/dataviz-v4/static/8.581627,47.137726,16/825x350@2x.png?key=YOUR_MAPTILER_API_KEY](https://api.maptiler.com/maps/dataviz-v4/static/8.581627,47.137726,16/825x350@2x.png?key=mNLmXyaTH4gRlwJHSYWp)

## By bounds

To define your map area by a bounding box, use this format:

`https://api.maptiler.com/maps/{mapId}/static/{minx},{miny},{maxx},{maxy}/{width}x{height}.{format}?key=YOUR_MAPTILER_API_KEY`

Parameters are the same as in a center-based URL, except:

- **minx, miny** – Coordinates of the _lower left_ corner of the bounding box.
- **maxx, maxy** – Coordinates of the _upper right_ corner of the bounding box. The most convenient way to get the bounding box coordinates is to use the [visual generator](https://www.maptiler.com/cloud/static-maps/generator/).

### Example

[https://api.maptiler.com/maps/base-v4/static/-70.3,-46.5,70.3,46.5/825x350.png?key=YOUR_MAPTILER_API_KEY](https://api.maptiler.com/maps/base-v4/static/-70.3,-46.5,70.3,46.5/825x350.png?key=mNLmXyaTH4gRlwJHSYWp)

![Define a static map by bounding box](../img/bounding-box.png){width="825" height="350"}

## Auto-fit

If you add at least one marker, line, or polygon to your static map, you can use `auto` instead of center or bounds. This will calculate the image area automatically so that all markers and paths in your query are visible. To learn more, see 👉 [Static map with markers](/guides/maps-apis/static-maps/static-map-with-markers/) and [Static map with lines or polygons](/guides/maps-apis/static-maps/static-map-with-lines/).

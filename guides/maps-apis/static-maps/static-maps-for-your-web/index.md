# Use a static map image

> Use static, non-zoomable map images for web or graphic design.

This page explains how to insert a map into a webpage as a static non-zoomable map image, like this:

![Example of a static map](https://api.maptiler.com/maps/streets-v4/static/8.57,47.35,8.8/825x350.png?key=mNLmXyaTH4gRlwJHSYWp){width="825" height="350"}

A map image shows any area you specify on a map of your choice. Optionally, you can also [add markers, lines, or areas](#add-markers) to the map image. Then you can use the map on your website just like a&nbsp;regular image. A&nbsp;static map renders a&nbsp;fresh, up-to-date map image whenever it loads.

> [!NOTE]
> Static maps **don't work with a free plan**. Get them with [any paid plan](https://www.maptiler.com/cloud/pricing/).

## Quick start

The URL of a static map image is actually an API request to the [**Static maps API**](/cloud/api/static-maps/), containing all the necessary parameters to render the map image. The easiest way to generate the image's API URL is to use our visual generator:

<a class="btn btn-primary my-2" href="https://www.maptiler.com/cloud/static-maps/generator/" target="_blank" role="button">Open static maps generator</a>

With the URL generated, insert the map image into your website just like a regular image, for example using HTML tag `<img src="YOUR_STATIC_MAP_URL">`.

The API URL contains a placeholder for an API key. Replace `YOUR_MAPTILER_API_KEY` with [your own API key](https://cloud.maptiler.com/account/keys/). Make sure to [secure the key](/guides/developer/credentials/api-key/#secure-key) before you publish it.

## Modify the map URL

If you want to manually tweak the API URL of your static map, create it from scratch, or just understand how it is constructed, see 👉 [How to define the static map area](/guides/maps-apis/static-maps/static-map-area/).

## Add markers or lines {#add-markers}

<div class="d-flex align-items-center">
  <div class="flex-shrink-0" style="width:110px">
     <img src="../img/marker.png" width="100" height="100">
  </div>
  <div>
    <p class="m-0 lh-sm">
      To learn how to add markers (pins), see 👉 <a href="/guides/maps-apis/static-maps/static-map-with-markers/">Static map with markers</a>.
    </p>
  </div>
</div>
<div class="d-flex align-items-center">
  <div class="flex-shrink-0" style="width:110px">
     <img src="../img/polygon.png" width="100" height="100">
  </div>
  <div>
    <p class="m-0 lh-sm">
      To add paths or highlight areas, see 👉 <a href="/guides/maps-apis/static-maps/static-map-with-lines/">Static map with lines or polygons</a>.
    </p>
  </div>
</div>

## Switch map to static

If you have an existing interactive web map, you can switch it to static with a single parameter. This is also handy if you need to add more complex features than markers and lines. See the code example 👉 [Create a non-interactive map](/sdk-js/examples/interactive-false/) for MapTiler SDK JS.

## API reference

- [Static maps API – reference](/cloud/api/static-maps/)
- [Static maps API – Client JS](/client-js/#%EF%B8%8F-static-maps)

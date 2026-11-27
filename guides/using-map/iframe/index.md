# Embed map with iFrame

> Embed MapTiler maps in your website with an iFrame.

An iFrame is the simplest way to show an interactive map on your website or blog, like this:

<iframe style="height: 300px; width: 100%" src="https://api.maptiler.com/maps/streets-v4/?key=mNLmXyaTH4gRlwJHSYWp#6.2/46/8.5"></iframe>

The map comes with basic controls to zoom and move around. You don't need any coding skills, just a few lines of HTML that you put together from your map's style ID and your API key. Prefer to have an AI assistant write the code for you? See [how to use MapTiler with AI](/guides/developer/ai/how-to-use-with-ai/).

## Create the iFrame code {#create-code}

1. Open the map you want to use in your MapTiler account. It can be a ready-made map or your custom map.

2. Click **Share**. Under **Build an application**, copy the **style ID** and pick the **[API key](/guides/credentials/api-key/)** you want to use for this map.

   ![Share dialog: Build an application](/guides/img/share-build-app.png){width="940" height="410"}

3. Copy this code and replace `YOUR_STYLE_ID_HERE` and `YOUR_MAPTILER_API_KEY_HERE` with your values:

   ```html
   <iframe
     width="500"
     height="300"
     allow="geolocation"
     src="https://api.maptiler.com/maps/YOUR_STYLE_ID_HERE/?key=YOUR_MAPTILER_API_KEY_HERE">
   </iframe>
   ```

   Keep the `allow="geolocation"` attribute. It lets your visitors use the map's button that shows their location. Without it, the button is still present but disabled.

The map now opens with its default view and basic controls. To show a specific place, see [Customize the iFrame](#modify-and-move-the-map).

## Protect the API key {#protect-key}

Before you publish the code, [protect your API key](/guides/developer/credentials/api-key/) so that it only works on your website. The key is visible in the page source, so anyone could copy it and use it on their own site otherwise.

## Add the code to your website {#add-to-website}

Paste the code into your page's HTML between the `<body>` and `</body>` tags, where you want the map to appear.

On a blogging platform or website builder, look for an option to edit HTML or add an HTML block, and paste the code there.

## Customize the iFrame {#modify-and-move-the-map}

### Map size

Change the size of the map with the `width` and `height` attributes, or style the `<iframe>` element with CSS.

### Location, zoom, bearing, and pitch

To open the map at a specific place, add a position hash to the end of the URL in `src`. It works exactly like in a [link to map](/guides/using-map/link/#location): `#zoom/latitude/longitude`, optionally followed by `/bearing/pitch`.

For example, this code shows Manhattan at zoom `13`, rotated by `-25` degrees and tilted by `60` degrees:

```html
<iframe
  width="500"
  height="300"
  src="https://api.maptiler.com/maps/streets-v4/?key=YOUR_MAPTILER_API_KEY_HERE#13/40.71/-74.01/-25/60"
></iframe>
```

![Tilted map view of Manhattan](./manhattan.webp){width="2400" height="1290"}

_Example of a tilted map view of Manhattan_

To find the values for your view, open your [link to map](/guides/using-map/link/) in a browser and move the map to the place you want. The address bar then shows the current position hash, so you can copy it to your iFrame code.

### Map style

To show a different map, replace the style ID in the `src` URL with another map's style ID.

If you want to configure the map controls, add markers or your own data, or build a full map application, see [Build a map application](/guides/developer/#add-map).

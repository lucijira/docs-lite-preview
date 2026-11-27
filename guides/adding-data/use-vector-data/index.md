# Prepare and add vector features to map: points, lines, areas (polygons)

> Prepare and add custom vector features to your maps.

[Vector features](/guides/how-maps-work/vector-feature/) are geometric shapes that represent most objects on a map: 

- Simple **points** can represent single spots such as bus stops, lamps, trees, 
- Straight or curved **lines** can be used for paths, roads, or rivers, 
- Enclosed **areas** cover larger places like buildings, forests, and lakes.

Vector features are commonly used in maps but they're also especially suitable for adding your own custom features. 

There are several ways to prepare and add custom vector features to your map. Selecting the best way depends mainly on whether you have the features ready in some format or not, and how many you need to add. Let's look at the options, from simplest to most complex.

## Add features directly

The easiest way is to define your features right in the map code or URL. It's useful if you only need to add a few simple features to your map, such as a couple of **markers (pins)** to show where something is, or **lines** showing how to get from place A to place B. You don't have to create any data file; all you need is the <a href="https://www.maptiler.com/tools/coordinates/" target="_blank">coordinates</a> of whatever you want to show on the map. If your use case is more complex than that, it's better to <a href="#use-vector-file">create a vector file</a> to keep your data separate.

How to add features to an **interactive map** using [MapTiler SDK JS](/sdk-js/):

- [Default marker](/sdk-js/examples/default-marker/)
- [Animated marker](/sdk-js/examples/add-image-animated/)
- [Custom marker](/sdk-js/examples/custom-marker-icons/)
- [Colored lines](/sdk-js/examples/data-driven-lines/)
- [Gradient line](/sdk-js/examples/line-gradient/)

How to add features to a [static map (image)](/guides/maps-apis/static-maps/static-maps-for-your-web/):

- [Markers](/guides/maps-apis/static-maps/static-map-with-markers/) 
- [Lines and areas](/guides/maps-apis/static-maps/static-map-with-lines/)

<a name="use-vector-file">

## Use vector data file

Another way of adding vector features to a map is to link a separate file in a compatible format, typically [GeoJSON](https://geojson.org/). This keeps your data decoupled from the app code and thus easier to maintain, share, and reuse. It's especially practical if you have many complex features. To prepare a vector data file, use 👉 our friendly no-code [**Vector data editor**](/guides/vector-data-editor/).

<a name="use-vector-tileset">

## Use vector tileset

A vector tileset contains your custom vector features processed into vector [map tiles](/guides/how-maps-work/map-data/). This processing is required if a simple vector file would exceed the <a href="/guides/adding-data/upload-formats-and-limits/">size limit</a>. 

To prepare a vector tileset, use our geoprocessing tool [MapTiler Engine](/guides/on-prem/engine/). After tiling, Engine can upload the finished tileset right to your MapTiler account, and then you can add it to your map:

- [Add the data programmatically](/sdk-js/examples/vector-source/) using **MapTiler SDK JS**
- [Add the data without coding](/guides/map-design/editor/data-sources/) in our visual editor **Map Designer**

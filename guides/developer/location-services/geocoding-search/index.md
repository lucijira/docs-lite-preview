# Use place and address search

> Integrate place and address search into your map applications.

Place and address search is typically available in a map as a simple [search box](#geocoding-control). Behind the scenes, it hides a complex functionality that can be configured and used in many ways. See our interactive <a href="https://www.maptiler.com/showcase/geocoding/" target="_blank">**place search demo**</a> to get an idea! 

## How it works

The process that makes place search possible is called **geocoding**. 

- **Forward geocoding** turns a human-friendly place name or address into geographical coordinates. 
- **Reverse geocoding** does the same in the opposite direction, turning coordinates to the nearest place names and addresses.

The key component of place search is a **geocoding index**, which is a database that maps place names to their coordinates. Contents of the index determine the [place types](/guides/developer/location-services/geocoding-search/place-types-values/) you're able to find: 

- Addresses, streets, postal codes, and administrative units
- Natural features such as mountains, forests, bodies of water
- Points of interest (**POIs**), which can be anything from shops and services to tourist attractions; there's usually hundreds of POI categories.

## How to integrate

Our place search is available via the [**Search and geocoding API**](/cloud/api/geocoding/). The API page explains how to use geocoding programmatically and which libraries (including 3rd party) you can use to query it, and provides complete API reference.

## Use cases

There's various real-life applications of geocoding. Here are the ones you'll be most likely looking for:

### Add a search box to map {#geocoding-control}

A popular need is to add a place search box to your map or online form. To make this easy, we've prepared a [**geocoding control** module](https://github.com/maptiler/maptiler-geocoding-control) which can be used with our maps or standalone. Add it using your favorite mapping library or JavaScript framework:

- [MapTiler SDK JS](/sdk-js/modules/geocoding/) – **recommended** for seamless integration with our maps. We provide a rich selection of [configuration examples](/sdk-js/examples/?q=geocoding) for the SDK, as well as [React](/react/sdk-js/geocoding-control/) and [Svelte](/svelte/sdk-js/geocoding-control/) tutorials.
- [MapLibre GL JS](/maplibre/examples/geocoding-control/) – open-source vector map renderer. [React](/react/maplibre-gl-js/geocoding-control/) and [Svelte](/svelte/maplibre-gl-js/geocoding-control/) components are also available.
- [Leaflet](/leaflet/examples/geocoding-control/) – popular, lightweight mapping library
- [OpenLayers](/openlayers/examples/geocoding-control/) – powerful library for complex mapping needs
- [Vanilla JS](/sdk-js/examples/geocoding-vanilla-js/) – pure HTML and JavaScript, **no map**

### Zoom to first result

To get a simple application of geocoding without a search box, you can build a map which automatically shows the location of the first search result. The search query is a part of the URL that loads the map. 👉 [Search and zoom to the result](/sdk-js/examples/geocoding/) 

### Find by coordinates

Identify map locations on mouse click, track GPS positions of wildlife collars, monitor IoT devices in real time – all that is possible with **reverse geocoding**. It converts coordinates into meaningful place names by showing the nearest road, city, or point of interest, adding the required context to raw coordinate data. 👉 [How to use reverse geocoding](/sdk-js/examples/reverse-geocoding/) 

### Show close-by results

If you want to make place search more relevant to users, you can combine [IP geolocation](/guides/developer/location-services/ip-geolocation/) with the search to prioritize results near the user's location. 👉 [How to search places using visitor's location](/sdk-js/examples/geocoding-reverse-json/)

### Batch geocoding

Sometimes, you need to convert hundreds or even thousands of addresses to coordinates (or vice versa), for example when you're looking to optimize delivery routes to customers. With our geocoding service, you can process your entire address list in one batch. 👉 [How to use batch geocoding](/guides/developer/location-services/geocoding-search/batch/)
 
### Offline search

You can also use place search in your self-hosted maps and offline environments. There's just some extra steps needed to add the functionality to the on-prem setup. 👉 [How to implement on-prem geocoding](/guides/on-prem/server/geocoding/)

## Links

- [SDK JS – code examples](/sdk-js/examples/?q=geocoding)
- [SDK JS – geocoding control](/sdk-js/modules/geocoding/)
- [Search & geocoding API – reference](/cloud/api/geocoding/)
- [Search & geocoding API – Client JS](/client-js/#-geocoding)

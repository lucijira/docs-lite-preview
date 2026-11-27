# Highlight a country with masking

> Highlight specific countries by masking other vector features.

Masking vector features on the map is a common cartography task. This page explains step by step how to highlight a particular country by masking others using the MapTiler Map Designer and the Countries tileset.

## Add the Satellite and Countries data sources

Create a new empty map from your MapTiler account, and select the Satellite tileset in the data sources window. Add the Countries tileset data source the same way as Satellite.

![countries_mask_1.png](./17735307505937_1e251ef5ca.webp){width="2400" height="1736"}

## Add the layers

Add the **satellite** (Satellite data source with layer *Satellite*) and **countries** (Countries data source with layer *administrative*) layers.

![countries_mask_3.png](./17735307506833_20644e6830.webp){width="2400" height="1736"}

![countries_mask_4.png](./17735307507729_462d327340.webp){width="2400" height="1736"}

In the Style tab, it appears black by default, as shown below. You'll style it in the next step.

![countries_mask_5.png](./17735307508369_9fe0a22d4a.webp){width="2400" height="1736"}

## Style countries with an expression

In the **countries** layer, in the Data tab, set the filters *iso\_a2 !\= FR* and *level \= 0*

![countries_mask_6.png](./17735307508881_9040a0a615.webp){width="2400" height="1736"}

Set the color of the **countries** layer (in the Style tab) to white (\#FFFFFF) and opacity to 65%. All countries except France will appear as semi\-transparent white. You can, of course, select another country of interest using a different country code (use the Data tab to find out) and adjust colors as desired.

![countries_mask_7.png](./17735261253009_7117e3bea2.webp){width="2400" height="1736"}

## Highlight the selected country

It is possible to highlight France a bit further using the Countries tileset again. Right\-click on the **countries** layer and select Duplicate. Rename (right\-click on, for now, **countries copy**) the new layer to the **France border**. Adjust filter to *iso\_a2 \= FR*.

![countries_mask_8.png](./17735261254033_5e997fc5c1.webp){width="2400" height="1736"}

In the Style tab, switch the Visualization value to Line. Set the Width to 2px and Blur to 3px.

![countries_mask_9.png](./17735307511441_a3153e9660.webp){width="2400" height="1736"}

The country name label may also be overlayed using MapTiler Planet data source and *place* layer with filter *iso\_a2 \= FR*.

![countries_mask_11.png](./17735307511953_d760624619.webp){width="2400" height="1736"}

Set up Visualization on Symbol, Fill Color on \#FFFFFF and Outline Color on \#000000\.

![](./17735292837137_00ffcf963d.webp){width="2400" height="1736"}

## Text label masking (experimental)

It is possible to add more labels to the map, let’s say for every French city, and to mask them according to the shape of the country. From a new symbol layer, use a filter with an `within` expression including the GeoJSON description of the country polygon. The latter will render labels only for points being inside that polygon, so that would mask all labels outside France in our example.

``` json
"filter": [
      "all",
      ["==", ["geometry-type"], "Point"],
      ["==", ["get", "class"], "city"],
      [
        "within",
        {
          "type": "Feature",
          "geometry": {
            "type": "Polygon",
            "coordinates": [[
            [x,y],
            [x,y],
            [x,y],
            .....
            ]]
          },
          "properties": {}
        }
    ]
]
```

The more the GeoJSON describes a complex shape, the more the map performance decreases.

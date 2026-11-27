# Highlight a country

> Highlight specific countries using Dataviz and Countries tileset.

You can highlight a specific country in any map using the MapTiler Countries tileset. This example highlights Canada on the Dataviz map.

For details about the tileset, see the [MapTiler Countries dataset](/guides/map-tiling-hosting/data-hosting/maptiler-countries-dataset) and its [schema](/schema/countries/).

## Steps

**1\. Create new map**

  * Go to MapTiler
  * Open the [Maps](https://cloud.maptiler.com/maps/) section
  * Click on NEW MAP

**2\. Select the base map for the context**

  * Click on the Simple tab
  * Select Dataviz
  * Click on Customize

**3\. Add a new data source to your map**

  * Click on Data Sources (Alt \+ D) button on the left panel
  * Click on \`\+\` sign (Alt \+ N)

**4\. Select the Countries tileset from the list**

![Countries_6.png](./17594976845329_134ef0708e.webp){width="2400" height="1388"}  
  
**5\. Add a new layer**

  * Click on the *Layers* (Alt \+ L) button on the left panel
  * Click on \`\+\` sign (Alt \+ N)
  * Select *Layer*

  ![Countries_8.png](./17594962105873_60b9768e9a.webp){width="2400" height="1388"}
  
**6\. Select the administrative layer under Countries tileset**

![Countries_9.png](./17594976849809_9baa7c8df6.webp){width="2400" height="1388"}

**7\. Filter Canada**

  * *iso\_a2 \= CA*
    + iso\_a2 attribute contains official [ISO 3166 Alpha\-2 codes](https://www.iso.org/obp/ui) of the countries
  * *level \= 0*
    + level attribute contains the hierarchical order of the administrative divisions (0 stands for country)
  * See the [schema documentation](/schema/countries/)

  ![Countries_13.png](./17594962113937_4145b0451e.webp){width="2400" height="1460"}

**8\. Name your new layer**

For example Canada

![Countries_14.png](./17594976856465_4dcc79d1a8.webp){width="2400" height="1388"}

**9\. Change the color of layer Canada**

  * Find the *Canada* layer under the Administrative block
  * Change the color on \#A1FF00

  ![Countries_15.png](./17594962117137_94c59f1bfd.webp){width="2400" height="1388"}

**10\. Move the Canada layer e.g. under the Stadium layer**

  * Under the *Layer* (Alt \+ L) button at the left panel
  * Click on the *Verticality* tab at the bottom
  * Drag the Canada layer and drop it on desired place

  ![Countries_16.png](./17594976863377_8e5d39233f.webp){width="2400" height="1460"}

**11\. Save the default view of the map**

  * Under *Settings* (Alt \+ S) button at the left panel
  * Click on Set current View button

  ![Countries_16b.png](./17594976866577_0ce78c4df7.webp){width="2400" height="1388"}

**12\. Save the map to your account**

Set the name on *Canada Dataviz*

![Countries_17.png](./17594962126865_d78b442a8f.webp){width="2400" height="1388"}

**13\. Publish the map**

[Publish the map](/guides/map-design/how-to-publish-a-map/) to use it on your website or share it.

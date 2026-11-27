# Add a map to desktop GIS

> Load MapTiler maps in QGIS, ArcGIS Pro, and other GIS software.

Most desktop GIS software can load a MapTiler map as [WMTS](/guides/how-maps-work/formats/wmts/) or as XYZ tiles. You'll find both URLs in the **Share** dialog under **Use map in other ways**. WMTS is available on paid plans.

## QGIS {#qgis}

- **MapTiler QGIS plugin:** the simplest option. It adds MapTiler maps to QGIS directly. See [how to add and print maps with MapTiler QGIS plugin](/guides/qgis/print/).
- **WMTS:** see [WMTS in QGIS](/guides/how-maps-work/formats/wmts/#qgis).
- **XYZ tiles:**
  1. In the **Browser** panel, right-click **XYZ Tiles** and select **New Connection**.
  2. Enter a name, paste the XYZ tiles URL into **URL**, and click **OK**.
  3. Double-click the new connection to add it to your map.

## ArcGIS Pro {#arcgis}

Use WMTS. See [WMTS in ArcGIS Pro](/guides/how-maps-work/formats/wmts/#arcgis).

## Other GIS software {#other}

Any GIS software that supports WMTS or XYZ tiles can load MapTiler maps. Look for the option to add a WMTS or XYZ tile layer, then paste the URL from the sharing dialog.

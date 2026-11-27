# Add a drop shadow to land

> Style land features with a creative drop-shadow effect.

A **land polygon** tileset is available in the Standard Tiles section of your MapTiler account. This page shows how to style land features with a drop\-shadow effect. The land polygon tileset can be accessed from [MapTiler Tiles](https://cloud.maptiler.com/tiles/land/).  
  
1. Open any map style in the [MapTiler maps section](https://cloud.maptiler.com/maps/).

2. Hide all blocks except **Water** and **Background** (click the little eye icon).

3. Add a new layer (“plus” sign top-left).

      ![drop shadow 1](./1_shadow.png){width="1276" height="580"}

4. Add the data source called **Land** (geometry **polygon**, layer name **Land**).

      ![drop shadow 2](./2_shadow.webp){width="1228" height="711"}

5. Change the color of the **Land** layer to HSL (49, 47, 91).

      ![drop shadow 3](./3_shadow.webp){width="1480" height="734"}

6. Open the **Water** block and the **Water** layer.

7. Change the color of the **Water** layer to HSL (49, 47, 91).

      ![drop shadow 4](./4_shadow.webp){width="1491" height="754"}

8. Duplicate the layer **Land**.

      ![drop shadow 5](./5_shadow.png){width="1315" height="694"}

9. Rename the new layer to **Land_polygon_shadow**.

10. Change the color of the **Land_polygon_shadow** layer to HSL (203, 65, 40).

      ![drop shadow 6](./6_shadow.webp){width="1480" height="717"}

11. For **Land_polygon_shadow** adjust the layer opacity to 50% at ZL14.

      ![drop shadow 7](./7_shadow.webp){width="1482" height="677"}

12. For **Land_polygon_shadow** adjust the **Fill** settings.

      Open **Advanced fill properties**, click **Layout**, click **Translate** and enable **Zoom range styling**. Use the following values:
    
      - ZL2 (1px, 1px)
      - ZL6 (1.5px, 1.5px)
      - ZL11 (2px, 2px)
      - ZL14 (2.2px, 2.2px)
      - ZL17 (1.6px, 1.6px)
      - ZL18 (1px, 1px).

      ![drop shadow 8](./8_shadow.webp){width="1506" height="1011"}

14. To achieve the final result, you have to re-arrange the order of layers.

15. Click **Verticality** (bottom-left).

16. Move the layer **Land_polygon_shadow** under the layer **Land**.

      ![drop shadow 9](./9_shadow.webp){width="1728" height="829"}

      **Bonus tip:** You can view the **JSON code** by clicking the **{}** icon at the bottom left.

      ![drop shadow 10](./10_shadow.png){width="915" height="445"}

17. [Save and publish your map](/guides/map-design/how-to-publish-a-map/).

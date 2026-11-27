# Map icons

> Types of map icons and how to work with them.

Maps use **icons** to display points of interest (POIs), landmarks, road shields, and other features. Our visual editor [Map Designer](/guides/map-design/editor/) enables you to style these icons, change their color, outline, opacity, change the icon image, or use completely custom icons to get a fully personalized map.

![Standard catalog icons in our Winter map (left) vs custom icons](./img/icons-custom.webp){width="911" height="553"}

*[Winter map](https://cloud.maptiler.com/maps/winter-v4/) with standard catalog icons (left) and with custom icons*

## Style existing icons {#style-icons}

Our maps come with professionally prepared icon sets that you can customize so that they fit your brand, theme, or intended visual style:

1. In your MapTiler account, [page **Maps**](https://cloud.maptiler.com/maps/), click on the map you want to use. It can be any map including custom.

2. Under the map preview, click **Customize**. This opens the map in [Map Designer](/guides/getting-started/map-design/).

1. Go to menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0.799967 9.40002L0 10L8 16L16 10L15.2 9.40002L8 14.8L0.799967 9.40002ZM8 0L16 6L8 12L0 6L8 0ZM8 10.75L14.3333 6L8 1.25L1.66667 6L8 10.75Z"></path></svg> **Layers** and open the block and layer which contains the icon you want to customize. If you're not sure which layer it is, click on the icon in the map and you'll get a list of blocks and layers in that spot. The icon layer is typically at the top.

    ![Show the icon layer](./img/show-layers.webp){width="520" height="400"}

2. Adjust icon properties as needed: `fill color`, `outline`, `opacity`, `size`, and `anchor` (relative position of the icon and label). The change will apply to all instances of the icon in the map.

## Change icon image {#replace-icon}

You can select a different image to use as a specific icon. For example, you may want to show parks in your map as a flower icon instead of the default tree. Here's how to do it:

1. In your map, go to menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0.799967 9.40002L0 10L8 16L16 10L15.2 9.40002L8 14.8L0.799967 9.40002ZM8 0L16 6L8 12L0 6L8 0ZM8 10.75L14.3333 6L8 1.25L1.66667 6L8 10.75Z"></path></svg> **Layers** and click on the map layer which contains the icon you want to replace. 

2. In the layer panel, click on the icon. This opens a new panel showing the entire icon set for this map. Search it for the icon you want to use.

    If the desired icon is not in the current icon set, switch sets using the drop-down menu above the search field. You can also switch to [your own custom icon set](/guides/map-design/icons/prepare-custom-icons/) after you upload one.

3. Click on the new icon to replace all instances of this icon in the map. 

![Replace an icon in a map](./img/replace-icon.webp){width="1216" height="936"}

## Prepare custom icons

If styling or swapping the existing icons isn't enough, you can take the customization to next level and use your own, completely custom icons: 

1. **[Prepare a custom icon set](/guides/map-design/icons/prepare-custom-icons/)**
2. **[Use and manage your icon sets](/guides/map-design/icons/manage-icon-sets/)**

> [!TIP]
> If you're looking for a programmatic way to work with icons, check out the [code examples](/sdk-js/examples/?q=icon).

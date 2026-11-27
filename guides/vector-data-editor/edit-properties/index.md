# Edit properties of vector features

> Edit properties and calculate elevation for vector map features.

[Properties](/guides/how-maps-work/vector-feature/#properties) hold additional information about features. They're useful for adding extra information to each feature in a dataset, and you can define as many as you need. 

Properties are added on dataset level, not on indiviual feature level. This means that you can define your properties even before you add the first features to your dataset, but in practice you'll often add geometries first and then think about what properties you need for them. Either way, once you define a new property, you can use it for every feature in the dataset.

## Add new property

1. In the left menu, open <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M13.95 5H16V4H13.95C13.7184 2.85888 12.7095 2 11.5 2C10.2905 2 9.28164 2.85888 9.05001 4H0V5H9.05001C9.28164 6.14112 10.2905 7 11.5 7C12.7095 7 13.7184 6.14112 13.95 5ZM13 4.5C13 5.32843 12.3284 6 11.5 6C10.6716 6 10 5.32843 10 4.5C10 3.67157 10.6716 3 11.5 3C12.3284 3 13 3.67157 13 4.5Z"></path><path d="M6.94999 12H16V11H6.94999C6.71836 9.85888 5.70948 9 4.5 9C3.29052 9 2.28164 9.85888 2.05001 11H0V12H2.05001C2.28164 13.1411 3.29052 14 4.5 14C5.70948 14 6.71836 13.1411 6.94999 12ZM6 11.5C6 12.3284 5.32843 13 4.5 13C3.67157 13 3 12.3284 3 11.5C3 10.6716 3.67157 10 4.5 10C5.32843 10 6 10.6716 6 11.5Z"></path></svg> **Settings**.

2. Under **Properties**, click the <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6.5 0H5.5V5.5H0V6.5H5.5V12H6.5V6.5H12V5.5H6.5V0Z"></path></svg> **Add** button. 

3. Fill in the property key (name) and select type:

   - **String** stores textual data. Use it for names, dates, alphanumeric IDs, and any other data that should be treated as text.
   - **Number** stores numerical values. It's useful to be consistent with the value format, for example, use `1.0` instead of `1` if you want floating point numbers.
   - **Boolean** stores one of the two possible values: `true` or `false`.

4. Optionally, add a default value for all features in the dataset. Any existing or newly added feature will use this value, unless you change it.

## Calculate elevation

Basic geometry description also includes elevation of a point, that is, the height of the point above mean sea level. Elevation isn't filled in by default, but you can add it to any feature manually. 

> [!WARNING]
> Please note that calculating elevation counts towards [your API quota](https://cloud.maptiler.com/account/settings). To see how many elevation requests you've made so far, check your account [analytics](https://cloud.maptiler.com/account/analytics) at any time.

1. In the left menu, open <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M7 8.29279L-0.00248718 15.2953L0.70462 16.0024L16.0023 0.704665L15.2952 -0.00244141L8 7.29279V3.61959e-05L7 3.62396e-05L7 8.29279Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M2 8C3.10457 8 4 7.10457 4 6C4 4.89543 3.10457 4 2 4C0.895431 4 0 4.89543 0 6C0 7.10457 0.895431 8 2 8ZM2 7C2.55228 7 3 6.55228 3 6C3 5.44772 2.55228 5 2 5C1.44772 5 1 5.44772 1 6C1 6.55228 1.44772 7 2 7Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M5 16L16 5V16H5ZM7.41421 15L15 7.41421V15H7.41421Z"></path></svg> **Features** and select a feature.

2. Under Geometry, click **Fill elevation** to add the value. 

    In case of lines and areas, the system will fetch elevation of all nodes that don't have it yet, and calculate the average elevation for the whole feature. This can be many nodes, so you may want to [simplify](/guides/vector-data-editor/modify-vector-data/#simplify) your feature first. 

![Fill elevation](/guides/vector-data-editor/img/VDE-elevation.png){width="838" height="312"}

## What's next?

With your dataset ready, it's time to [add the features to your map](/guides/vector-data-editor/use-vector-data/).

# Modify your vector features

> Modify geometries, transform, and move your vector map features.

 After you [upload an existing dataset](/guides/vector-data-editor/prepare-data-file/) or [add new vector features](/guides/vector-data-editor/add-vector-data/), you can modify the features. This page explains how to change their geometry (shape or position). To modify properties, see [editing properties](/guides/vector-data-editor/edit-properties/).

## Zoom to feature

To be able to edit a feature, first you need to find it on the map, which gets challenging in a&nbsp;large dataset with many features. Here's how to make it easier:

1. In the left menu, open <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M7 8.29279L-0.00248718 15.2953L0.70462 16.0024L16.0023 0.704665L15.2952 -0.00244141L8 7.29279V3.61959e-05L7 3.62396e-05L7 8.29279Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M2 8C3.10457 8 4 7.10457 4 6C4 4.89543 3.10457 4 2 4C0.895431 4 0 4.89543 0 6C0 7.10457 0.895431 8 2 8ZM2 7C2.55228 7 3 6.55228 3 6C3 5.44772 2.55228 5 2 5C1.44772 5 1 5.44772 1 6C1 6.55228 1.44772 7 2 7Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M5 16L16 5V16H5ZM7.41421 15L15 7.41421V15H7.41421Z"></path></svg> **Features**.

2. In the list, select the feature you want to edit. *Note that search in the menu is for searching the map, not your list of features.*

3. Under Geometry, click **Zoom to feature**. The map will smoothly move and zoom into the right place. (Alternatively, right-click on a feature and select **Zoom to feature** from the context menu.)

![Zoom to feature](/guides/vector-data-editor/img/VDE-zoom.webp){width="838" height="371"}

## Select feature or nodes {#select}

To select one or more features:

1. Open the <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M7 8.29279L-0.00248718 15.2953L0.70462 16.0024L16.0023 0.704665L15.2952 -0.00244141L8 7.29279V3.61959e-05L7 3.62396e-05L7 8.29279Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M2 8C3.10457 8 4 7.10457 4 6C4 4.89543 3.10457 4 2 4C0.895431 4 0 4.89543 0 6C0 7.10457 0.895431 8 2 8ZM2 7C2.55228 7 3 6.55228 3 6C3 5.44772 2.55228 5 2 5C1.44772 5 1 5.44772 1 6C1 6.55228 1.44772 7 2 7Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M5 16L16 5V16H5ZM7.41421 15L15 7.41421V15H7.41421Z"></path></svg> **Features** list. 

2. Right-click on a feature to show the context menu and click **Select in map**. For multiple features, first hold down `Shift` or `Ctrl` to select them in the list and then use the right-click.

To select specific nodes in a line or area:

1. In the tools panel on the right, activate the <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M6 8L11 7L1 -8.74228e-07L3 12L6 8ZM3.6022 9.53041L5.42924 7.09435L8.5106 6.47808L2.378 2.18526L3.6022 9.53041Z"></path></svg> **Select** mode.

2. Click on the desired nodes in the feature. Hold down `Shift` to select consecutive nodes or `Ctrl` to cherry-pick nodes.

## Move features {#move}

Moving features is by default turned off, so first you need to enable it:

1. In the left menu, open <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M13.95 5H16V4H13.95C13.7184 2.85888 12.7095 2 11.5 2C10.2905 2 9.28164 2.85888 9.05001 4H0V5H9.05001C9.28164 6.14112 10.2905 7 11.5 7C12.7095 7 13.7184 6.14112 13.95 5ZM13 4.5C13 5.32843 12.3284 6 11.5 6C10.6716 6 10 5.32843 10 4.5C10 3.67157 10.6716 3 11.5 3C12.3284 3 13 3.67157 13 4.5Z"></path><path d="M6.94999 12H16V11H6.94999C6.71836 9.85888 5.70948 9 4.5 9C3.29052 9 2.28164 9.85888 2.05001 11H0V12H2.05001C2.28164 13.1411 3.29052 14 4.5 14C5.70948 14 6.71836 13.1411 6.94999 12ZM6 11.5C6 12.3284 5.32843 13 4.5 13C3.67157 13 3 12.3284 3 11.5C3 10.6716 3.67157 10 4.5 10C5.32843 10 6 10.6716 6 11.5Z"></path></svg> **Settings**.

2. In the **Draw** section, enable **Dragging**. *Note that if there are many properties, the Draw section will be at the bottom.*

    ![Switch on dragging](/guides/vector-data-editor/img/VDE-dragging.png){width="838" height="327"}

3. [Select](#select) the feature or individual nodes you want to move, and drag them to a new position.

> [!WARNING]
> Note that when you move a geometry with [elevation](/guides/vector-data-editor/edit-properties/#calculate-elevation) filled in, the elevation value is lost.

## Duplicate features {#duplicate}

1. In the left menu, open <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M7 8.29279L-0.00248718 15.2953L0.70462 16.0024L16.0023 0.704665L15.2952 -0.00244141L8 7.29279V3.61959e-05L7 3.62396e-05L7 8.29279Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M2 8C3.10457 8 4 7.10457 4 6C4 4.89543 3.10457 4 2 4C0.895431 4 0 4.89543 0 6C0 7.10457 0.895431 8 2 8ZM2 7C2.55228 7 3 6.55228 3 6C3 5.44772 2.55228 5 2 5C1.44772 5 1 5.44772 1 6C1 6.55228 1.44772 7 2 7Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M5 16L16 5V16H5ZM7.41421 15L15 7.41421V15H7.41421Z"></path></svg> **Features**.

2. Right-click on a feature to show the context menu and click **Duplicate**.

## Transform features {#transform}

The editor also offers advanced methods to transform your lines and areas:

1. [Select](#select) the features or individual nodes you want to transform and click **Transform geometry**.

    ![Transform geometry](/guides/vector-data-editor/img/VDE-transform.png){width="838" height="312"}

2. Select the transformation method: **Simplify** or **Smoothen**.

### Simplify

Simplification removes points (nodes) from a feature. This is handy if the feature is too detailed, for example if the points are created by a GPS tracking device. Adjust the **tolerance** to see how many points there will be in the simplified result. 
    
Simplification works best for shapes with many excessive nodes that don't improve precision. Removing these nodes makes no visible difference and the feature is easier to work with. Also, you need fewer API requests to [calculate elevation](/guides/vector-data-editor/edit-properties/#calculate-elevation). However, keep in mind that horizontally straight lines aren't necessarily flat vertically, and simplification might reduce accuracy that's critical for elevation profiles and terrain analysis. Consider your needs and keep enough nodes to preserve meaningful detail in your data.

### Smoothen

Smoothening adds points (nodes) to a feature. This method is helpful when you've created your lines or areas by hand and want to change their pointy edges into smooth curves for a more polished look. 
    
- Smoothening **lines** provides better results if applied to specific nodes rather than a whole line. **Sharpness** determines how round the edges will be.

- Smoothening **areas** adds new nodes evenly between existing nodes. **Levels** determine how many nodes will be added per edge, with each level doubling the count.

## Delete features {#delete}

1. In the tools panel on the right, activate the **Select mode**. 

2. [Select](#select) the feature or individual nodes you want to delete.

3. Use the <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6 5.29297L1.4038 0.696777L0.696697 1.40388L5.29289 6.00008L0.6967 10.5963L1.40381 11.3034L6 6.70719L10.5962 11.3034L11.3033 10.5963L6.70711 6.00008L11.3033 1.40388L10.5962 0.696777L6 5.29297Z"></path></svg> **Delete feature** button. It appears under the tools panel on the right side when a feature is selected. Alternatively, you can use a keyboard shortcut. 

<a name="shortcuts"></a>

## Keyboard shortcuts {#shortcuts}

When working with Vector Data Editor frequently, you can be more efficient with keyboard shortcuts. Click <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15ZM8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M8 4.5C7.22788 4.5 6.5 5.03633 6.5 6H5.5C5.5 4.39224 6.77212 3.5 8 3.5C8.62195 3.5 9.13247 3.66855 9.52969 3.95924C9.92353 4.24746 10.1763 4.63388 10.3238 5.02519C10.5507 5.62774 10.5311 6.1547 10.3432 6.62581C10.166 7.07017 9.85123 7.42993 9.57109 7.72924C9.52019 7.78361 9.47035 7.8364 9.42174 7.88788C8.88601 8.45524 8.5 8.86405 8.5 9.5H7.5C7.5 8.44105 8.17974 7.73459 8.6813 7.21332C8.73714 7.15529 8.79077 7.09955 8.841 7.04588C9.11753 6.75045 9.31307 6.50933 9.41432 6.25541C9.50491 6.02825 9.53179 5.75952 9.38796 5.37773C9.29628 5.13438 9.14935 4.92008 8.93912 4.76623C8.73227 4.61485 8.43441 4.5 8 4.5Z"></path><path d="M8.7 11.75C8.7 12.1642 8.36421 12.5 7.95 12.5C7.53579 12.5 7.2 12.1642 7.2 11.75C7.2 11.3358 7.53579 11 7.95 11C8.36421 11 8.7 11.3358 8.7 11.75Z"></path></svg> **Help** in the bottom left corner of the editor and select **Keyboard shortcuts** to see what's available.

## What's next?

When you're happy with the feature geometries, review and [edit their properties](/guides/vector-data-editor/edit-properties/). 

If you consider the dataset final, go ahead and [add the features to your map](/guides/vector-data-editor/use-vector-data/).

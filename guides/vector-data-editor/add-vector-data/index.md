# Add features to your dataset

> Learn how to add features to your vector dataset.

Our [Vector Data Editor](/guides/vector-data-editor/) allows you to add new features to your dataset in several ways. You can either create them manually, search and add, or import from an existing file. This page explains these methods and points you to next steps.

## Add features manually {#manually}

When you open the editor, the tools panel on the right shows that you're in the **select** mode. To be able to add features, you need to switch to one of the **create** modes.

![Add points, lines, areas](/guides/vector-data-editor/img/VDE-create.png){width="838" height="327"}

1. In the tools panel, select your mode to create **points**, **lines**, or **areas** (polygon tool).

2. Click in the map to start drawing. If you're drawing lines or areas, each click adds a&nbsp;new point. Double-click to stop drawing.

3. The **Features** panel opens, showing basic details about the feature you've just created. To define custom details, proceed to [add feature properties](/guides/vector-data-editor/edit-properties/).

> [!TIP]
> It's often cleaner to store each feature type (points, lines, areas) in its own file, since they typically need different properties.

## Add features via search {#search}

In addition to creating geometries from scratch, you can search for existing objects on a&nbsp;map and add the search results as new features. Here's how to do it:

1. In the left menu, open <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.729 11.4363C9.59226 12.4111 8.1149 13 6.5 13C2.91015 13 0 10.0899 0 6.5C0 2.91015 2.91015 0 6.5 0C10.0899 0 13 2.91015 13 6.5C13 8.11499 12.411 9.59242 11.4361 10.7292L16.0023 15.2953L15.2952 16.0024L10.729 11.4363ZM12 6.5C12 9.53757 9.53757 12 6.5 12C3.46243 12 1 9.53757 1 6.5C1 3.46243 3.46243 1 6.5 1C9.53757 1 12 3.46243 12 6.5Z"></path></svg> **Search**.

2. Type a keyword: name of a city, state, street, etc.

3. Select an item from the search results to see it on the map.

4. Each search result has one or more geometry icons <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M6 10C8.20914 10 10 8.20914 10 6C10 3.79086 8.20914 2 6 2C3.79086 2 2 3.79086 2 6C2 8.20914 3.79086 10 6 10ZM6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z"></path></svg> <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.9062 1.42289L8.1512 8.85831L4.1512 4.85831L1 11L0.0938169 10.5771L3.84877 3.14167L7.84877 7.14167L11 1L11.9062 1.42289Z"></path></svg>  <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M11 0.246948V11H3.70317L0.296173 4.75382L11 0.246948ZM1.70381 5.24616L4.29681 9.99999H9.99999V1.75303L1.70381 5.24616Z"></path></svg> on it, indicating how you can add it. Hover over the icon to show the <svg class="ui-icon" aria-hidden="true" height="12" width="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M6.5 0H5.5V5.5H0V6.5H5.5V12H6.5V6.5H12V5.5H6.5V0Z"></path></svg> **Add** button. 

    If you save a geometry as a line or an area, the system automatically calculates its center point and its length or size. Alternatively, you can save any line or area as its center point only.

5. The name of the feature is added as its property. You can edit it and then [add more properties](/guides/vector-data-editor/edit-properties/) as needed.

## Import features from file {#import}

To add existing vector features to your working file, import them directly in the editor:

1. Open the menu <svg class="ui-icon" aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M0 3.5H16V4.5H0V3.5Z"></path><path d="M0 7.5H16V8.5H0V7.5Z"></path><path d="M16 11.5H0V12.5H16V11.5Z"></path></svg> in the top right corner and select **Import data**. 

2. Choose how to import the new data: 

    - **Append** preserves any features in the working file. You can use this option to merge multiple datasets.

    - **Replace** deletes all current features before uploading new ones. We recommend saving your file before you do this.
  
## What's next?

You've added your features, now you can [add feature properties](/guides/vector-data-editor/edit-properties/) to capture all their details in your dataset. 

If you need to change, move or delete any shapes, see how to [modify features](/guides/vector-data-editor/modify-vector-data/).

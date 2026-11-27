# Advanced editing: style JSON

> For expert cartographers: edit style JSON and complex expressions.

This page is for **expert cartographers and GIS users** who want to go beyond the visual editing tools. The **JSON editor** in **MapTiler Map Designer** allows the writing or adjustment of any **style.json code**, including **complex data expressions** that you can't edit in the visual interface.

## JSON editor

JSON editor can be accessed after **clicking on a specific layer**. Either navigate to the bottom of the page and click the **{ } symbol** or use the **Alt\+E shortcut**.

![json-editor.png](./17141988221969_5a5fd2ca82.webp){width="2400" height="1350"}

After opening the JSON editor, you will see the JSON syntax of the selected layer. You can directly type or paste into the editor, and in case of a **syntax error**, you will be notified with **code marked in red**. After hovering a mouse over it, you will get suggestions for fixes. MapTiler Map Designer is compliant with [GL Style Specification](/gl-style-specification/). 

![json-error.png](./17141979335569_c3c484909e.webp){width="2400" height="1350"}

## Search functions

When working with complex JSON layers, the search functions might come in handy. You can use the **search dialogue** directly in the JSON editor to look for specific text sequences or use **focus functionality**.

With the **search**, it is possible to use **find & replace** based on match case, whole words, or regular expressions. Search is available through the magnifier icon.

![json-search.png](./17141988226065_fe30de6a5a.webp){width="2400" height="1350"}

With the **focus**, you can have only specific JSON properties visible in the editor: layout, paint, metadata, or filter. Focus is a drop\-down menu atop the JSON field.

![json-focus.png](./17141979347089_0f094aaff8.webp){width="2400" height="1350"}

## Fallback on complex expressions

MapTiler Map Designer UI currently **does not support the editing of complex data expressions** (such as  "match", "case" or "get") or **nested** ones. If such an expression is used in a map style, Map Designer will let you know by the **"Set by expression"** button that will switch to JSON editor with a click. There, it is possible to edit or write any expression compliant with JSON syntax.

![json-expression.png](./17141988230673_edb75ebbc6.webp){width="2400" height="1350"}

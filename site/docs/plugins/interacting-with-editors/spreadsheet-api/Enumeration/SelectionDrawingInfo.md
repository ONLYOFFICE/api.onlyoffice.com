# SelectionDrawingInfo

A drawing in the selection description.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| cols | number | The number of table columns. |
| count | number | The number of drawings in the group. |
| id | string | The internal ID of the drawing. Api.GetByInternalId in callCommand returns the drawing by it. |
| name | string | The drawing name. |
| rows | number | The number of table rows. |
| text | string | The shape text, if the shape has text. |
| title | string | The chart title, if the chart has a title. |
| type | string | The drawing type: "shape", "image", "chart", "group", "table", "oleObject", "slicer" or "smartArt". |

## Example

```javascript
let selectionDrawingInfo = {
    "type": "chart",
    "id": "1_418",
    "name": "Chart 1",
    "title": "Revenue by month"
}
```

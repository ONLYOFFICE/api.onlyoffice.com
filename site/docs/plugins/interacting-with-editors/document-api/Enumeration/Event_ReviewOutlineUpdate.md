# Event_ReviewOutlineUpdate

The update of the common list of review changes and comments. The list consists of the paragraphs and tables which contain review changes or comments and keeps them in the document order.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| ElementId | string | The internal ID of the paragraph or table. Absent for the "Clear" type. |
| Index | number | The index of the element in the list at the moment when the update is applied. It is equal to **-1** for the "Change" type. Absent for the "Clear" type. |
| Items | [Event_ReviewOutlineItem](../Enumeration/Event_ReviewOutlineItem.md)[] | The review changes and comments of the element in the document order. Present only for the "Add" and "Change" types. |
| Type | "Clear" \| "Add" \| "Remove" \| "Change" | The update type: the whole list is cleared, the element is added to the list, removed from the list, or the items of the element are changed. |

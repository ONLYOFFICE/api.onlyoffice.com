# MoveToReviewChange

Moves a cursor to the specified review change.

## Syntax

```javascript
expression.MoveToReviewChange(id, isSelect);
```

`expression` - A variable that represents an [Api](../document-api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | string |  | The review change ID received in the "onReviewOutlineUpdate" event. The ID is valid until the next update of the paragraph or table which contains the review change. |
| isSelect | Optional | boolean | false | Specifies whether to select the review change (**true**) or only move a cursor to its start (**false**). |

## Returns

This method doesn't return any data.

## Example

Select the review change with the specified ID and move the cursor to it.

```javascript
// Take the ID from the items of the onReviewOutlineUpdate event, it is valid until the next update of the paragraph or table with this change.

// Nothing happens if the review change with this ID no longer exists.

Editor.MoveToReviewChange("12", true);
```

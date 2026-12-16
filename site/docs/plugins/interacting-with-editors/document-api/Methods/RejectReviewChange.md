# RejectReviewChange

Rejects the specified review change.

## Syntax

```javascript
expression.RejectReviewChange(id);
```

`expression` - A variable that represents an [Api](../document-api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | string |  | The review change ID received in the "onReviewOutlineUpdate" event. |

## Returns

This method doesn't return any data.

## Example

Reject a single review change by its ID.

```javascript
// Take the ID from the items of the onReviewOutlineUpdate event, the other review changes of the document stay untouched.

// A plugin subscribed to the onReviewOutlineUpdate event receives the update of the list after the change is rejected.

Editor.RejectReviewChange("12");
```

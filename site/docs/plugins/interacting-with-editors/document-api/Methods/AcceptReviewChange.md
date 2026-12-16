# AcceptReviewChange

Accepts the specified review change.

## Syntax

```javascript
expression.AcceptReviewChange(id);
```

`expression` - A variable that represents an [Api](../document-api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | string |  | The review change ID received in the "onReviewOutlineUpdate" event. |

## Returns

This method doesn't return any data.

## Example

Accept a single review change by its ID.

```javascript
// Take the ID from the items of the onReviewOutlineUpdate event, the other review changes of the document stay untouched.

// A plugin subscribed to the onReviewOutlineUpdate event receives the update of the list after the change is accepted.

Editor.AcceptReviewChange("12");
```

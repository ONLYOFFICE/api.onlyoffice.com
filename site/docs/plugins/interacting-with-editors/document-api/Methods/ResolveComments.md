# ResolveComments

Resolves the specified comments.

## Syntax

```javascript
expression.ResolveComments(ids);
```

`expression` - A variable that represents an [Api](../document-api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| ids | Required | string[] |  | An array which contains the IDs of the specified comments. |

## Returns

This method doesn't return any data.

## Example

Mark the comments with the specified IDs as resolved.

```javascript
// Comments that are already resolved or cannot be edited by the current user are skipped.

// The onChangeCommentData event is sent for each resolved comment.

Editor.ResolveComments(["1_631", "1_632"]);
```

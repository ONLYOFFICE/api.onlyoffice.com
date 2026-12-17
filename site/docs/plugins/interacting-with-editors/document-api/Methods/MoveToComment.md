# MoveToComment

Moves a cursor to the specified comment.

## Syntax

```javascript
expression.MoveToComment(sId, isSelect);
```

`expression` - A variable that represents an [Api](../document-api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| sId | Required | string |  | The comment ID. |
| isSelect | Optional | boolean | false | Specifies whether to select the commented text (**true**) or only move a cursor to its start (**false**). |

## Returns

This method doesn't return any data.

## Example

```javascript
window.Asc.plugin.executeMethod ("MoveToComment", ["1_631"]);
```

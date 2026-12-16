# SearchAndReplace

Finds and replaces the text.

## Syntax

```javascript
expression.SearchAndReplace(props);
```

`expression` - A variable that represents an [Api](../document-api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| props | Required | Object |  | An object which contains the search and replacement strings. |
| props.searchString | Required | string |  | The search string. |
| props.replaceString | Required | string |  | The replacement string. |
| props.matchCase | Optional | boolean | true | Case sensitive or not. |

## Returns

number

## Example

```javascript
window.Asc.plugin.executeMethod ("SearchAndReplace", [
    {
        "searchString": "text1",
        "replaceString": "text2",
        "matchCase": true
    }
]);
```

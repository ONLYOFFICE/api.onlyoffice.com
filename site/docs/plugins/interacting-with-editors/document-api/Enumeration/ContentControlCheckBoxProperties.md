# ContentControlCheckBoxProperties

The content control checkbox properties.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| Checked | boolean | Defines if the content control checkbox is checked or not. |
| CheckedSymbol | number \| string | A symbol that is used when the checkbox is checked. It can be specified as a character code (e.g., 9746) or as a string (e.g., "☒"). If a string is specified, only its first character is used. |
| UncheckedSymbol | number \| string | A symbol that is used when the checkbox is not checked. It can be specified as a character code (e.g., 9744) or as a string (e.g., "☐"). If a string is specified, only its first character is used. |

## Example

```javascript
let controlCheckBoxPr = {
    "Checked" : false,
    "CheckedSymbol" : 9756,
    "UncheckedSymbol" : 9744
};
window.Asc.plugin.executeMethod ("AddContentControlCheckBox", [controlCheckBoxPr, {"Id" : 7, "Tag" : "{tag}", "Lock" : 0}]);
```

# MoveDown

Moves a role down in filling order.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.MoveDown(name);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The role name. |

## Returns

boolean

## Example

Shift a role to a lower position in the fill order in a PDF.

```javascript editor-pdf
// Change the order of roles to place one later in the sequence in a PDF.

// Make a role the last one to fill and display the updated order in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

while (roles.MoveDown("Customer"));

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Fill order: " + roles.GetAllRoles().join(", "));
```

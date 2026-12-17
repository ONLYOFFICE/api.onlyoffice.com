# IsRoleFilled

Checks if the specified role is filled.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.IsRoleFilled(name);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The role name. |

## Returns

boolean

## Example

Check if a role is filled in a PDF.

```javascript editor-pdf
// Find out which roles have already submitted their part of the form in a PDF.

// Fill in and mark one of two roles as filled and show the state of both roles in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let customerField = Api.CreateTextField([10, 10, 300, 32]);
let sellerField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(customerField);
page.AddObject(sellerField);
customerField.SetRole("Customer");
sellerField.SetRole("Seller");

customerField.SetValue("John Smith");
roles.SetRoleFilled("Customer", true);

let resultField = Api.CreateTextField([10, 70, 400, 92]);
page.AddObject(resultField);
resultField.SetValue(["Customer", "Seller"].map(function(roleName) {
    return roleName + " is filled: " + roles.IsRoleFilled(roleName);
}).join("; "));
```

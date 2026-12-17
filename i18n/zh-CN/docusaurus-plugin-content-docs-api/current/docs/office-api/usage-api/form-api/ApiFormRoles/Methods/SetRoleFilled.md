# SetRoleFilled

将指定角色标记为已填写或未填写，与以该角色提交表单的效果相同。将角色标记为未填写时，会清除填写该角色的用户信息。

## 语法

```javascript
expression.SetRoleFilled(name, isFilled, user);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 角色名称。 |
| isFilled | 可选 | boolean | true | 指定角色是否已填写。 |
| user | 可选 | [RoleUser](../../Enumeration/RoleUser.md) |  | 填写该角色的用户。仅在将角色标记为已填写时使用。 |

## 返回值

boolean

## 示例

在表单填写完成后将表单角色标记为已填写。

```javascript editor-forms
// Save the name, ID and email of the user who filled in the role.

// Fill in the customer form, mark the Customer role as filled and write the result into the document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
let textForm = doc.InsertTextForm({
	key: "Name",
	role: "Customer",
	placeholder: "Enter your name"
});
textForm.SetText("John Smith");
roles.SetRoleFilled("Customer", true, {
	name: "John Smith",
	id: "uid-1",
	email: "john.smith@example.com"
});
let paragraph = Api.CreateParagraph();
paragraph.AddText("The Customer role is filled: " + roles.IsRoleFilled("Customer"));
doc.Push(paragraph);
```

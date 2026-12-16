# RoleUser

填写该角色的用户信息。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| email | string | 用户电子邮件。 |
| id | string | 用户 ID。 |
| name | string | 用户名。 |

## 示例

创建填写角色的用户信息。

```javascript editor-forms
// Pass it to the SetRoleFilled method to save the user in the form.

// Mark the Customer role as filled by the specified user.

let user = {name: "John Smith", id: "uid-1", email: "john.smith@example.com"};
formRoles.SetRoleFilled("Customer", true, user);
```

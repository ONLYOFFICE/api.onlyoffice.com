# ApiFormRoles

表示表单角色集合的类。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [Add](./Methods/Add.md) | boolean | 添加新的表单角色。 |
| [CanFillRole](./Methods/CanFillRole.md) | boolean | 检查指定角色当前是否可以填写：该角色尚未填写，且填写顺序中位于其之前的所有角色均已填写。 |
| [GetAllRoles](./Methods/GetAllRoles.md) | string[] | 列出所有可用角色。 |
| [GetClassType](./Methods/GetClassType.md) | "formRoles" | 返回 ApiFormRoles 类的类型。 |
| [GetCount](./Methods/GetCount.md) | number | 返回表单角色的数量。 |
| [GetRoleColor](./Methods/GetRoleColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 返回指定角色的颜色。 |
| [HaveRole](./Methods/HaveRole.md) | boolean | 检查是否存在具有指定名称的角色。 |
| [IsFinal](./Methods/IsFinal.md) | boolean | 检查表单是否为最终版本（表单准备已完成，可以按角色填写表单）。 |
| [IsRoleFilled](./Methods/IsRoleFilled.md) | boolean | 检查指定角色是否已填写。 |
| [MoveDown](./Methods/MoveDown.md) | boolean | 在填写顺序中将角色向下移动。 |
| [MoveUp](./Methods/MoveUp.md) | boolean | 在填写顺序中将角色向上移动。 |
| [Remove](./Methods/Remove.md) | boolean | 移除具有指定名称的角色。 |
| [SetFinal](./Methods/SetFinal.md) | boolean | 将表单标记为最终版本（表单准备已完成，可以按角色填写表单）或取消此标记。角色的填写状态不会改变。 |
| [SetRoleColor](./Methods/SetRoleColor.md) | boolean | 设置指定角色的颜色。 |
| [SetRoleFilled](./Methods/SetRoleFilled.md) | boolean | 将指定角色标记为已填写或未填写，与以该角色提交表单的效果相同。将角色标记为未填写时，会清除填写该角色的用户信息。 |

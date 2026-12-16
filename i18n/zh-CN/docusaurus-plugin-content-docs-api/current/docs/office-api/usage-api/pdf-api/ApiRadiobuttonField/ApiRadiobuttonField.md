# ApiRadiobuttonField

表示单选按钮字段的类。

ApiRadiobuttonField 是 [ApiCheckboxField](../ApiCheckboxField/ApiCheckboxField.md) 的子类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddOption](./Methods/AddOption.md) | [ApiCheckboxWidget](../ApiCheckboxWidget/ApiCheckboxWidget.md) | 向复选框组添加选项。 |
| [AddWidget](./Methods/AddWidget.md) | [ApiWidget](../Enumeration/ApiWidget.md) \| null \| undefined | 添加新控件 - 字段的可视化表示 |
| [Delete](./Methods/Delete.md) | boolean | 从文档中移除字段。 |
| [GetAllWidgets](./Methods/GetAllWidgets.md) | [ApiWidget](../Enumeration/ApiWidget.md)[] | 获取当前字段的控件数组。 |
| [GetClassType](./Methods/GetClassType.md) | "radiobuttonField" | 返回 ApiRadiobuttonField 类的类型。 |
| [GetFullName](./Methods/GetFullName.md) | string | 获取字段完整名称。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前字段的内部 ID。 |
| [GetPartialName](./Methods/GetPartialName.md) | string | 获取字段部分名称。 |
| [GetRole](./Methods/GetRole.md) | string | 返回当前字段的角色。如果字段未显式附加到任何角色，则返回默认角色名称。 |
| [GetTooltip](./Methods/GetTooltip.md) | string \| null \| undefined | 获取字段工具提示 |
| [GetValue](./Methods/GetValue.md) | string \| string[] | 获取字段值 |
| [IsCheckInUnison](./Methods/IsCheckInUnison.md) | boolean | 检查字段是否统一选中。 |
| [IsReadOnly](./Methods/IsReadOnly.md) | boolean | 检查字段是否为只读 |
| [IsRequired](./Methods/IsRequired.md) | boolean | 检查字段是否为必填 |
| [IsToggleToOff](./Methods/IsToggleToOff.md) | boolean | 检查字段是否可以取消选中。 |
| [SetCheckInUnison](./Methods/SetCheckInUnison.md) | boolean | 设置字段的统一选中属性。 |
| [SetFullName](./Methods/SetFullName.md) | boolean | 如果可能，设置新的字段名称。 |
| [SetPartialName](./Methods/SetPartialName.md) | boolean | 设置新的字段部分名称。 |
| [SetReadOnly](./Methods/SetReadOnly.md) | boolean | 设置字段为只读 |
| [SetRequired](./Methods/SetRequired.md) | boolean | 设置字段为必填 |
| [SetRole](./Methods/SetRole.md) | boolean | 为当前字段设置角色。必须事先使用 [ApiFormRoles#Add](../ApiFormRoles/Methods/Add.md) 方法将该角色添加到文档中。 |
| [SetToggleToOff](./Methods/SetToggleToOff.md) | boolean | 设置选中状态是否可以取消。 |
| [SetTooltip](./Methods/SetTooltip.md) | boolean | 设置字段工具提示 |
| [SetValue](./Methods/SetValue.md) | boolean | 设置字段值 |

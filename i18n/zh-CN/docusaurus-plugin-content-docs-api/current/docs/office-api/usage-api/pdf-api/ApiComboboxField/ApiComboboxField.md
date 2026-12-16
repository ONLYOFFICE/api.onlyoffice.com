# ApiComboboxField

表示组合框字段的类。

ApiComboboxField 是 [ApiBaseListField](../ApiBaseListField/ApiBaseListField.md) 的子类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddOption](./Methods/AddOption.md) | boolean | 向列表选项添加新选项。 |
| [AddWidget](./Methods/AddWidget.md) | [ApiWidget](../Enumeration/ApiWidget.md) \| null \| undefined | 添加新控件 - 字段的可视化表示 |
| [ClearFormat](./Methods/ClearFormat.md) | boolean | 清除字段的格式。 |
| [Delete](./Methods/Delete.md) | boolean | 从文档中移除字段。 |
| [GetAllWidgets](./Methods/GetAllWidgets.md) | [ApiWidget](../Enumeration/ApiWidget.md)[] | 获取当前字段的控件数组。 |
| [GetClassType](./Methods/GetClassType.md) | "comboboxField" | 返回 ApiComboboxField 类的类型。 |
| [GetFormattedValue](./Methods/GetFormattedValue.md) | string | 获取字段的格式化值。 |
| [GetFullName](./Methods/GetFullName.md) | string | 获取字段完整名称。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前字段的内部 ID。 |
| [GetOption](./Methods/GetOption.md) | [ListOption](../Enumeration/ListOption.md) | 从列表选项获取选项。 |
| [GetOptions](./Methods/GetOptions.md) | [ListOption](../Enumeration/ListOption.md)[] | 获取列表中的所有选项。 |
| [GetPartialName](./Methods/GetPartialName.md) | string | 获取字段部分名称。 |
| [GetPlaceholder](./Methods/GetPlaceholder.md) | string | 获取组合框字段占位符。 |
| [GetRegularExp](./Methods/GetRegularExp.md) | string \| null \| undefined | 获取字段的正则表达式验证字符串。 |
| [GetRole](./Methods/GetRole.md) | string | 返回当前字段的角色。如果字段未显式附加到任何角色，则返回默认角色名称。 |
| [GetTooltip](./Methods/GetTooltip.md) | string \| null \| undefined | 获取字段工具提示 |
| [GetValue](./Methods/GetValue.md) | string \| string[] | 获取字段值 |
| [GetValueIndexes](./Methods/GetValueIndexes.md) | number[] | 获取选定值的索引。 |
| [IsCommitOnSelChange](./Methods/IsCommitOnSelChange.md) | boolean | 检查字段是否可在选择更改时提交。 |
| [IsEditable](./Methods/IsEditable.md) | boolean | 检查字段是否可编辑。 |
| [IsReadOnly](./Methods/IsReadOnly.md) | boolean | 检查字段是否为只读 |
| [IsRequired](./Methods/IsRequired.md) | boolean | 检查字段是否为必填 |
| [MoveOption](./Methods/MoveOption.md) | boolean | 将选项移动到列表选项中的指定位置。 |
| [RemoveOption](./Methods/RemoveOption.md) | boolean | 从列表选项中移除选项。 |
| [SetCommitOnSelChange](./Methods/SetCommitOnSelChange.md) | boolean | 设置字段是否在选择更改后立即提交更改。 |
| [SetDateFormat](./Methods/SetDateFormat.md) | boolean | 设置字段的日期格式。 |
| [SetEditable](./Methods/SetEditable.md) | boolean | 设置是否可以输入自定义文本。 |
| [SetFullName](./Methods/SetFullName.md) | boolean | 如果可能，设置新的字段名称。 |
| [SetMask](./Methods/SetMask.md) | boolean | 设置字段的掩码。 |
| [SetNumberFormat](./Methods/SetNumberFormat.md) | boolean | 设置字段的数字格式。 |
| [SetPartialName](./Methods/SetPartialName.md) | boolean | 设置新的字段部分名称。 |
| [SetPercentageFormat](./Methods/SetPercentageFormat.md) | boolean | 设置字段的百分比格式。 |
| [SetPlaceholder](./Methods/SetPlaceholder.md) | boolean | 设置组合框字段占位符。 |
| [SetReadOnly](./Methods/SetReadOnly.md) | boolean | 设置字段为只读 |
| [SetRegularExp](./Methods/SetRegularExp.md) | boolean | 设置字段的正则表达式验证字符串。 |
| [SetRequired](./Methods/SetRequired.md) | boolean | 设置字段为必填 |
| [SetRole](./Methods/SetRole.md) | boolean | 为当前字段设置角色。必须事先使用 [ApiFormRoles#Add](../ApiFormRoles/Methods/Add.md) 方法将该角色添加到文档中。 |
| [SetSpecialFormat](./Methods/SetSpecialFormat.md) | boolean | 设置字段的特殊格式。 |
| [SetTimeFormat](./Methods/SetTimeFormat.md) | boolean | 设置字段的时间格式。 |
| [SetTooltip](./Methods/SetTooltip.md) | boolean | 设置字段工具提示 |
| [SetValidateRange](./Methods/SetValidateRange.md) | boolean | 设置字段的验证范围。 |
| [SetValue](./Methods/SetValue.md) | boolean | 设置字段值 |
| [SetValueIndexes](./Methods/SetValueIndexes.md) | boolean | 设置选定值的索引。 |

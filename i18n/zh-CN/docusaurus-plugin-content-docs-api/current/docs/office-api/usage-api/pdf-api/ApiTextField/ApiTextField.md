# ApiTextField

表示文本字段的类。

ApiTextField 是 [ApiBaseField](../ApiBaseField/ApiBaseField.md) 的子类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddWidget](./Methods/AddWidget.md) | [ApiWidget](../Enumeration/ApiWidget.md) \| null \| undefined | 添加新控件 - 字段的可视化表示 |
| [ClearFormat](./Methods/ClearFormat.md) | boolean | 清除字段的格式。 |
| [Delete](./Methods/Delete.md) | boolean | 从文档中移除字段。 |
| [GetAllWidgets](./Methods/GetAllWidgets.md) | [ApiWidget](../Enumeration/ApiWidget.md)[] | 获取当前字段的控件数组。 |
| [GetCharLimit](./Methods/GetCharLimit.md) | number | 获取文本字段的字符限制。 |
| [GetClassType](./Methods/GetClassType.md) | "textField" | 返回 ApiTextField 类的类型。 |
| [GetFormattedValue](./Methods/GetFormattedValue.md) | string | 获取字段的格式化值。 |
| [GetFullName](./Methods/GetFullName.md) | string | 获取字段完整名称。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前字段的内部 ID。 |
| [GetPartialName](./Methods/GetPartialName.md) | string | 获取字段部分名称。 |
| [GetPlaceholder](./Methods/GetPlaceholder.md) | string | 获取文本字段占位符。 |
| [GetRegularExp](./Methods/GetRegularExp.md) | string \| null \| undefined | 获取文本控件的正则验证表达式。 |
| [GetRole](./Methods/GetRole.md) | string | 返回当前字段的角色。如果字段未显式附加到任何角色，则返回默认角色名称。 |
| [GetTooltip](./Methods/GetTooltip.md) | string \| null \| undefined | 获取字段工具提示 |
| [GetValue](./Methods/GetValue.md) | string \| string[] | 获取字段值 |
| [IsComb](./Methods/IsComb.md) | boolean | 检查文本字段是否使用梳状格式。 |
| [IsMultiline](./Methods/IsMultiline.md) | boolean | 检查文本字段是否为多行。 |
| [IsReadOnly](./Methods/IsReadOnly.md) | boolean | 检查字段是否为只读 |
| [IsRequired](./Methods/IsRequired.md) | boolean | 检查字段是否为必填 |
| [IsScrollLongText](./Methods/IsScrollLongText.md) | boolean | 检查文本字段是否可以滚动长文本。 |
| [SetCharLimit](./Methods/SetCharLimit.md) | boolean | 设置文本字段的字符限制。 |
| [SetComb](./Methods/SetComb.md) | boolean | 设置文本字段是否使用梳状格式。 |
| [SetDateFormat](./Methods/SetDateFormat.md) | boolean | 设置字段的日期格式。 |
| [SetFullName](./Methods/SetFullName.md) | boolean | 如果可能，设置新的字段名称。 |
| [SetMask](./Methods/SetMask.md) | boolean | 设置输入文本的输入掩码。 |
| [SetMultiline](./Methods/SetMultiline.md) | boolean | 设置文本字段的多行属性。 |
| [SetNumberFormat](./Methods/SetNumberFormat.md) | boolean | 设置字段的数字格式。 |
| [SetPartialName](./Methods/SetPartialName.md) | boolean | 设置新的字段部分名称。 |
| [SetPercentageFormat](./Methods/SetPercentageFormat.md) | boolean | 设置字段的百分比格式。 |
| [SetPlaceholder](./Methods/SetPlaceholder.md) | boolean | 设置文本字段占位符。 |
| [SetReadOnly](./Methods/SetReadOnly.md) | boolean | 设置字段为只读 |
| [SetRegularExp](./Methods/SetRegularExp.md) | boolean | 设置字段的正则表达式验证字符串。 |
| [SetRequired](./Methods/SetRequired.md) | boolean | 设置字段为必填 |
| [SetRole](./Methods/SetRole.md) | boolean | 为当前字段设置角色。必须事先使用 [ApiFormRoles#Add](../ApiFormRoles/Methods/Add.md) 方法将该角色添加到文档中。 |
| [SetScrollLongText](./Methods/SetScrollLongText.md) | boolean | 设置文本字段是否可以滚动长文本。 |
| [SetSpecialFormat](./Methods/SetSpecialFormat.md) | boolean | 设置字段的特殊格式。 |
| [SetTimeFormat](./Methods/SetTimeFormat.md) | boolean | 设置字段的时间格式。 |
| [SetTooltip](./Methods/SetTooltip.md) | boolean | 设置字段工具提示 |
| [SetValidateRange](./Methods/SetValidateRange.md) | boolean | 设置字段的验证范围。 |
| [SetValue](./Methods/SetValue.md) | boolean | 设置字段值 |

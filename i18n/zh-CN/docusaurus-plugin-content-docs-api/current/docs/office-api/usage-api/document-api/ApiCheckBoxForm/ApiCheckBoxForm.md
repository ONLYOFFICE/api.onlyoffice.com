# ApiCheckBoxForm

表示文档复选框/单选按钮的类。

ApiCheckBoxForm 是 [ApiFormBase](../ApiFormBase/ApiFormBase.md) 的子类。

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| GroupValue | string | 返回或设置组中当前选定单选按钮的选项名称。 |
| Value | boolean | 返回或设置复选框表单的当前状态。 |

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [Clear](./Methods/Clear.md) | boolean | 清除当前表单。 |
| [Copy](./Methods/Copy.md) | [ApiForm](../Enumeration/ApiForm.md) \| null \| undefined | 复制当前表单（如果存在形状，则连同形状一起复制）。 |
| [Delete](./Methods/Delete.md) | boolean | 删除表单及其内容。 |
| [GetBackgroundColor](./Methods/GetBackgroundColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 返回当前表单的背景颜色。 |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 返回当前表单的边框颜色。 |
| [GetChoiceName](./Methods/GetChoiceName.md) | string | 返回当前单选按钮的选项名称。 |
| [GetClassType](./Methods/GetClassType.md) | "checkBoxForm" | 返回 ApiCheckBoxForm 类的类型。 |
| [GetFormKey](./Methods/GetFormKey.md) | string | 返回当前表单的键。 |
| [GetFormType](./Methods/GetFormType.md) | [FormType](../Enumeration/FormType.md) | 返回当前表单的类型。 |
| [GetGroupValue](./Methods/GetGroupValue.md) | string | 返回组中当前选中的单选按钮的选项名称。 |
| [GetId](./Methods/GetId.md) | number | 返回当前表单的唯一 ID。与 [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前表单的内部 ID。内部 ID 仅在当前编辑会话中有效：在文档打开期间保持不变，但不会保存到文件中，重新打开文档后可能会不同。要获取保存到文件中的 ID，请使用 [ApiFormBase#GetId](../ApiFormBase/Methods/GetId.md) 方法。 |
| [GetLabel](./Methods/GetLabel.md) | string | 返回当前复选框的标签。 |
| [GetLock](./Methods/GetLock.md) | boolean | 返回当前表单的锁定状态。 |
| [GetParent](./Methods/GetParent.md) | [ParagraphLikeContainer](../Enumeration/ParagraphLikeContainer.md) \| null \| undefined | 返回直接包含当前表单的父元素（段落或内联内容控件）。 |
| [GetPlaceholderText](./Methods/GetPlaceholderText.md) | string | 返回当前表单的占位符文本。 |
| [GetPosInParent](./Methods/GetPosInParent.md) | Number | 返回当前表单在其父元素中的位置（索引）。 |
| [GetRadioGroup](./Methods/GetRadioGroup.md) | string | 如果当前复选框是单选按钮，则返回单选按钮组的键。 |
| [GetRole](./Methods/GetRole.md) | string | 返回当前表单的角色。 |
| [GetTag](./Methods/GetTag.md) | string | 返回当前表单的标签属性。 |
| [GetText](./Methods/GetText.md) | string | 返回当前表单中的文本。 |
| [GetTextPr](./Methods/GetTextPr.md) | [ApiTextPr](../ApiTextPr/ApiTextPr.md) | 返回当前表单的文本属性。 |
| [GetTipText](./Methods/GetTipText.md) | string | 返回当前表单的提示文本。 |
| [GetValue](./Methods/GetValue.md) | boolean | 将复选框表单的当前状态作为布尔值返回。 |
| [GetWrapperShape](./Methods/GetWrapperShape.md) | [ApiShape](../ApiShape/ApiShape.md) \| null \| undefined | 返回放置表单的形状，用于控制固定大小表单框架的位置和大小。 |
| [IsChecked](./Methods/IsChecked.md) | boolean | 返回当前复选框的状态（选中或未选中）。 |
| [IsFilled](./Methods/IsFilled.md) | boolean | 检查当前表单是否已填写。 |
| [IsFixed](./Methods/IsFixed.md) | boolean | 检查当前表单是否为固定大小。 |
| [IsRadioButton](./Methods/IsRadioButton.md) | boolean | 检查当前复选框是否为单选按钮。 |
| [IsRequired](./Methods/IsRequired.md) | boolean | 检查当前表单是否为必填项。 |
| [MoveCursorOutside](./Methods/MoveCursorOutside.md) | boolean | 将光标放置在当前表单之前/之后。 |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | 将光标移动到当前表单的末尾。光标放置在表单内部。要将其放置在表单之前或之后，请使用 MoveCursorOutside 方法。 |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | 将光标移动到当前表单的开头。光标放置在表单内部。要将其放置在表单之前或之后，请使用 MoveCursorOutside 方法。 |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | 设置当前表单的背景颜色。 |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | 设置当前表单的边框颜色。 |
| [SetChecked](./Methods/SetChecked.md) | boolean | 选中当前复选框。 |
| [SetChoiceName](./Methods/SetChoiceName.md) | boolean | 设置当前单选按钮的选项名称。 |
| [SetFormKey](./Methods/SetFormKey.md) | boolean | 为当前表单设置键。 |
| [SetGroupValue](./Methods/SetGroupValue.md) | boolean | 选择组中具有指定选项名称的单选按钮。 |
| [SetId](./Methods/SetId.md) | boolean | 为当前表单指定唯一 ID。与 [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。 |
| [SetLabel](./Methods/SetLabel.md) | boolean | 设置当前复选框的标签。 |
| [SetLock](./Methods/SetLock.md) | boolean | 设置当前表单的锁定状态。 |
| [SetPlaceholderText](./Methods/SetPlaceholderText.md) | boolean | 为当前表单设置占位符文本。 |
| [SetRadioGroup](./Methods/SetRadioGroup.md) | boolean | 为当前单选按钮设置单选按钮组的键。 |
| [SetRequired](./Methods/SetRequired.md) | boolean | 指定当前表单是否为必填项。 |
| [SetRole](./Methods/SetRole.md) | boolean | 为当前表单设置角色。 |
| [SetTag](./Methods/SetTag.md) | boolean | 为当前表单设置标签属性。 |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | 为当前表单设置文本属性。 |
| [SetTipText](./Methods/SetTipText.md) | boolean | 设置当前表单的提示文本。 |
| [SetValue](./Methods/SetValue.md) | boolean | 设置复选框表单的状态。 |
| [ToFixed](./Methods/ToFixed.md) | boolean | 将当前表单转换为固定大小的表单。 |
| [ToInline](./Methods/ToInline.md) | boolean | 将当前表单转换为内联表单。 |

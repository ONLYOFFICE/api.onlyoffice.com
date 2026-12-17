# ApiTextForm

表示文档文本字段的类。

ApiTextForm 是 [ApiFormBase](../ApiFormBase/ApiFormBase.md) 的子类。

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| Value | string | 返回或设置文本表单的当前文本值。 |

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [Clear](./Methods/Clear.md) | boolean | 清除当前表单。 |
| [Copy](./Methods/Copy.md) | [ApiForm](../Enumeration/ApiForm.md) \| null \| undefined | 复制当前表单（如果存在形状，则连同形状一起复制）。 |
| [Delete](./Methods/Delete.md) | boolean | 删除表单及其内容。 |
| [GetAllowedSymbols](./Methods/GetAllowedSymbols.md) | string | 返回当前文本字段允许的符号。 |
| [GetBackgroundColor](./Methods/GetBackgroundColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 返回当前表单的背景颜色。 |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 返回当前表单的边框颜色。 |
| [GetCharactersLimit](./Methods/GetCharactersLimit.md) | number | 返回文本字段的字符数限制。 |
| [GetClassType](./Methods/GetClassType.md) | "textForm" | 返回 ApiTextForm 类的类型。 |
| [GetFormKey](./Methods/GetFormKey.md) | string | 返回当前表单的键。 |
| [GetFormType](./Methods/GetFormType.md) | [FormType](../Enumeration/FormType.md) | 返回当前表单的类型。 |
| [GetFormat](./Methods/GetFormat.md) | [TextFormFormat](../Enumeration/TextFormFormat.md) | 返回当前文本字段的格式。 |
| [GetId](./Methods/GetId.md) | number | 返回当前表单的唯一 ID。与 [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前表单的内部 ID。内部 ID 仅在当前编辑会话中有效：在文档打开期间保持不变，但不会保存到文件中，重新打开文档后可能会不同。要获取保存到文件中的 ID，请使用 [ApiFormBase#GetId](../ApiFormBase/Methods/GetId.md) 方法。 |
| [GetLock](./Methods/GetLock.md) | boolean | 返回当前表单的锁定状态。 |
| [GetParent](./Methods/GetParent.md) | [ParagraphLikeContainer](../Enumeration/ParagraphLikeContainer.md) \| null \| undefined | 返回直接包含当前表单的父元素（段落或内联内容控件）。 |
| [GetPlaceholderText](./Methods/GetPlaceholderText.md) | string | 返回当前表单的占位符文本。 |
| [GetPosInParent](./Methods/GetPosInParent.md) | Number | 返回当前表单在其父元素中的位置（索引）。 |
| [GetRole](./Methods/GetRole.md) | string | 返回当前表单的角色。 |
| [GetTag](./Methods/GetTag.md) | string | 返回当前表单的标签属性。 |
| [GetText](./Methods/GetText.md) | string | 返回当前表单中的文本。 |
| [GetTextPr](./Methods/GetTextPr.md) | [ApiTextPr](../ApiTextPr/ApiTextPr.md) | 返回当前表单的文本属性。 |
| [GetTipText](./Methods/GetTipText.md) | string | 返回当前表单的提示文本。 |
| [GetValue](./Methods/GetValue.md) | string | 返回文本表单的当前文本值。 |
| [GetWrapperShape](./Methods/GetWrapperShape.md) | [ApiShape](../ApiShape/ApiShape.md) \| null \| undefined | 返回放置表单的形状，用于控制固定大小表单框架的位置和大小。 |
| [IsAutoFit](./Methods/IsAutoFit.md) | boolean | 检查文本字段内容是否自动适应，即字体大小是否根据固定大小表单的尺寸进行调整。 |
| [IsComb](./Methods/IsComb.md) | boolean | 检查文本字段是否为具有相同单元格宽度的字符梳。 |
| [IsFilled](./Methods/IsFilled.md) | boolean | 检查当前表单是否已填写。 |
| [IsFixed](./Methods/IsFixed.md) | boolean | 检查当前表单是否为固定大小。 |
| [IsMultiline](./Methods/IsMultiline.md) | boolean | 检查当前文本字段是否为多行。 |
| [IsRequired](./Methods/IsRequired.md) | boolean | 检查当前表单是否为必填项。 |
| [MoveCursorOutside](./Methods/MoveCursorOutside.md) | boolean | 将光标放置在当前表单之前/之后。 |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | 将光标移动到当前表单的末尾。光标放置在表单内部。要将其放置在表单之前或之后，请使用 MoveCursorOutside 方法。 |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | 将光标移动到当前表单的开头。光标放置在表单内部。要将其放置在表单之前或之后，请使用 MoveCursorOutside 方法。 |
| [SetAllowedSymbols](./Methods/SetAllowedSymbols.md) | boolean | 设置当前文本字段允许的符号。 |
| [SetAutoFit](./Methods/SetAutoFit.md) | boolean | 指定文本字段内容是否应自动适应，即字体大小是否根据固定大小表单的尺寸进行调整。 |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | 设置当前表单的背景颜色。 |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | 设置当前表单的边框颜色。 |
| [SetCellWidth](./Methods/SetCellWidth.md) | boolean | 为已应用的字符梳设置单元格宽度。 |
| [SetCharactersLimit](./Methods/SetCharactersLimit.md) | boolean | 设置文本字段的字符数限制。 |
| [SetComb](./Methods/SetComb.md) | boolean | 指定文本字段是否应为具有相同单元格宽度的字符梳。 |
| [SetFormKey](./Methods/SetFormKey.md) | boolean | 为当前表单设置键。 |
| [SetFormat](./Methods/SetFormat.md) | boolean | 设置当前文本字段的格式。如果格式类型未知、掩码为空或正则表达式无效，则返回 false 并保留当前格式。 |
| [SetId](./Methods/SetId.md) | boolean | 为当前表单指定唯一 ID。与 [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。 |
| [SetLock](./Methods/SetLock.md) | boolean | 设置当前表单的锁定状态。 |
| [SetMultiline](./Methods/SetMultiline.md) | boolean | 指定当前文本字段是否应为多行。 |
| [SetPlaceholderText](./Methods/SetPlaceholderText.md) | boolean | 为当前表单设置占位符文本。 |
| [SetRequired](./Methods/SetRequired.md) | boolean | 指定当前表单是否为必填项。 |
| [SetRole](./Methods/SetRole.md) | boolean | 为当前表单设置角色。 |
| [SetTag](./Methods/SetTag.md) | boolean | 为当前表单设置标签属性。 |
| [SetText](./Methods/SetText.md) | boolean | 设置当前文本字段的文本。如果文本与字段格式或允许的符号不匹配，则返回 false 并保留当前文本。 |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | 为当前表单设置文本属性。 |
| [SetTipText](./Methods/SetTipText.md) | boolean | 设置当前表单的提示文本。 |
| [SetValue](./Methods/SetValue.md) | boolean | 设置文本表单的文本值。 |
| [ToFixed](./Methods/ToFixed.md) | boolean | 将当前表单转换为固定大小的表单。 |
| [ToInline](./Methods/ToInline.md) | boolean | 将当前表单转换为内联表单。 |

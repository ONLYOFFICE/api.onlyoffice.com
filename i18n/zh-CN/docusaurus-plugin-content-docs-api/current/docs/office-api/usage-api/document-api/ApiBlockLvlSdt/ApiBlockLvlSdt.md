# ApiBlockLvlSdt

表示文档内容容器的类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddCaption](./Methods/AddCaption.md) | boolean | 在当前内容控件之后（或之前）添加题注段落。 |
| [AddComment](./Methods/AddComment.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | 向当前块级内容控件添加批注。 |
| [AddElement](./Methods/AddElement.md) | boolean | 向当前容器添加段落、表格或块级内容控件。 |
| [AddText](./Methods/AddText.md) | boolean | 向当前内容控件添加文本。 |
| [Copy](./Methods/Copy.md) | [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md) | 创建块级内容控件的副本。 |
| [Delete](./Methods/Delete.md) | boolean | 删除内容控件及其内容。 |
| [GetAlias](./Methods/GetAlias.md) | string | 返回当前容器的别名属性。 |
| [GetAllContentControls](./Methods/GetAllContentControls.md) | [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md)[] \| [ApiInlineLvlSdt](../ApiInlineLvlSdt/ApiInlineLvlSdt.md)[] | 返回当前内容控件中的内容控件对象集合。 |
| [GetAllDrawingObjects](./Methods/GetAllDrawingObjects.md) | [Drawing](../Enumeration/Drawing.md)[] | 返回当前内容控件中的绘图对象集合。 |
| [GetAllParagraphs](./Methods/GetAllParagraphs.md) | [ApiParagraph](../ApiParagraph/ApiParagraph.md)[] | 返回当前内容控件中的段落对象集合。 |
| [GetAllTablesOnPage](./Methods/GetAllTablesOnPage.md) | [ApiTable](../ApiTable/ApiTable.md)[] | 返回给定绝对页面上的表格集合。 |
| [GetAppearance](./Methods/GetAppearance.md) | "boundingBox" \| "hidden" | 获取内容控件的可视化效果。 |
| [GetBackgroundColor](./Methods/GetBackgroundColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 返回当前内容控件的背景颜色。 |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 返回当前内容控件的边框颜色。 |
| [GetClassType](./Methods/GetClassType.md) | "blockLvlSdt" | 返回 ApiBlockLvlSdt 类的类型。 |
| [GetColor](./Methods/GetColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null | 返回内容控件的标签颜色。 |
| [GetContent](./Methods/GetContent.md) | [ApiDocumentContent](../ApiDocumentContent/ApiDocumentContent.md) | 返回当前容器的内容。 |
| [GetDataBinding](./Methods/GetDataBinding.md) | [XmlMapping](../Enumeration/XmlMapping.md) \| null \| undefined | 检索内容控件的数据绑定。 |
| [GetDataForXmlMapping](./Methods/GetDataForXmlMapping.md) | string | 返回用于 XML 映射的内容控件数据。 |
| [GetDropdownList](./Methods/GetDropdownList.md) | [ApiContentControlList](../ApiContentControlList/ApiContentControlList.md) | 返回组合框/下拉列表内容控件的值列表。 |
| [GetId](./Methods/GetId.md) | number | 返回当前内容控件的唯一 ID。与 [ApiBlockLvlSdt#GetInternalId](../ApiBlockLvlSdt/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前内容控件的内部 ID。内部 ID 仅在当前编辑会话中有效：在文档打开期间保持不变，但不会保存到文件中，重新打开文档后可能会不同。要获取保存到文件中的 ID，请使用 [ApiBlockLvlSdt#GetId](../ApiBlockLvlSdt/Methods/GetId.md) 方法。 |
| [GetLabel](./Methods/GetLabel.md) | number | 返回当前容器的标签属性。 |
| [GetLock](./Methods/GetLock.md) | [SdtLock](../Enumeration/SdtLock.md) | 返回当前容器的锁定类型。 |
| [GetParent](./Methods/GetParent.md) | [ApiDocument](../ApiDocument/ApiDocument.md) \| [ApiDocumentContent](../ApiDocumentContent/ApiDocumentContent.md) \| null | 返回包含当前内容控件的文档内容。 |
| [GetParentContentControl](./Methods/GetParentContentControl.md) | [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md) \| null | 返回包含当前内容控件的内容控件。 |
| [GetParentTable](./Methods/GetParentTable.md) | [ApiTable](../ApiTable/ApiTable.md) \| null | 返回包含当前内容控件的表格。 |
| [GetParentTableCell](./Methods/GetParentTableCell.md) | [ApiTableCell](../ApiTableCell/ApiTableCell.md) \| null | 返回包含当前内容控件的表格单元格。 |
| [GetPlaceholderText](./Methods/GetPlaceholderText.md) | string | 返回当前内容控件的占位符文本。 |
| [GetPosInParent](./Methods/GetPosInParent.md) | Number | 返回内容控件在其父元素中的位置。 |
| [GetRange](./Methods/GetRange.md) | [ApiRange](../ApiRange/ApiRange.md) | 返回表示指定内容控件中包含的文档部分的 Range 对象。 |
| [GetTag](./Methods/GetTag.md) | string | 返回当前容器的标签属性。 |
| [IsPicture](./Methods/IsPicture.md) | boolean | 检查内容控件是否为图片控件。 |
| [MoveCursorOutside](./Methods/MoveCursorOutside.md) | boolean | 将光标放置在当前内容控件之前/之后。 |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | 将光标移动到当前内容控件的末尾。光标放置在内容控件内部。要将其放置在内容控件之前或之后，请使用 MoveCursorOutside 方法。 |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | 将光标移动到当前内容控件的开头。光标放置在内容控件内部。要将其放置在内容控件之前或之后，请使用 MoveCursorOutside 方法。 |
| [Push](./Methods/Push.md) | boolean | 推送段落、表格或块级内容控件以将其实际添加到当前容器。 |
| [RemoveAllElements](./Methods/RemoveAllElements.md) | boolean | 清除当前内容控件的内容。 |
| [ReplaceByElement](./Methods/ReplaceByElement.md) | boolean | 用新元素替换当前内容控件。 |
| [Search](./Methods/Search.md) | [ApiRange](../ApiRange/ApiRange.md)[] | 搜索内容控件对象的范围。 |
| [Select](./Methods/Select.md) | boolean | 选择当前内容控件。 |
| [SetAlias](./Methods/SetAlias.md) | boolean | 设置当前容器的别名属性。 |
| [SetAppearance](./Methods/SetAppearance.md) | 无 | 设置内容控件的可视化效果。 |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | 设置当前内容控件的背景颜色。 |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | 设置当前内容控件的边框颜色。 |
| [SetColor](./Methods/SetColor.md) | boolean | 设置内容控件的标签颜色。 |
| [SetDataBinding](./Methods/SetDataBinding.md) | boolean | 设置内容控件的数据绑定。 |
| [SetId](./Methods/SetId.md) | 无 | 为当前内容控件指定唯一 ID。与 [ApiBlockLvlSdt#GetInternalId](../ApiBlockLvlSdt/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。 |
| [SetLabel](./Methods/SetLabel.md) | boolean | 设置当前容器的标签属性。 |
| [SetLock](./Methods/SetLock.md) | boolean | 设置当前块级文本内容控件的锁定： |
| [SetPicture](./Methods/SetPicture.md) | boolean | 设置图片内容控件的内容（图像）。 |
| [SetPlaceholderText](./Methods/SetPlaceholderText.md) | boolean | 设置当前内容控件的占位符文本。 |
| [SetTag](./Methods/SetTag.md) | boolean | 设置当前容器的标记属性。 |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | 将文本设置应用于内容控件的内容。 |
| [ToJSON](./Methods/ToJSON.md) | JSON | 将 ApiBlockLvlSdt 对象转换为 JSON 对象。 |
| [UpdateFromXmlMapping](./Methods/UpdateFromXmlMapping.md) | boolean | 使用 XML 映射中的值更新内容控件。 |

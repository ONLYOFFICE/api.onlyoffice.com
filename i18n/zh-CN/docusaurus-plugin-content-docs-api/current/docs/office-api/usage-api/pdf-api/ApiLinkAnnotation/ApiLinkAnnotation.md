# ApiLinkAnnotation

表示链接批注的类。

ApiLinkAnnotation 是 [ApiBaseMarkupAnnotation](../ApiBaseMarkupAnnotation/ApiBaseMarkupAnnotation.md) 的子类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddReply](./Methods/AddReply.md) | boolean | 在此批注上添加回复。 |
| [Delete](./Methods/Delete.md) | boolean | 从文档中移除批注。 |
| [GetAction](./Methods/GetAction.md) | [ApiBaseAction](../ApiBaseAction/ApiBaseAction.md) \| null \| undefined | 获取单击链接时执行的操作。对返回的操作所做的更改会更新链接。 |
| [GetAuthorName](./Methods/GetAuthorName.md) | string | 获取批注作者姓名。 |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 获取批注边框颜色。 |
| [GetBorderEffectIntensity](./Methods/GetBorderEffectIntensity.md) | number | 获取批注边框效果强度。 |
| [GetBorderEffectStyle](./Methods/GetBorderEffectStyle.md) | [AnnotBorderEffectStyle](../Enumeration/AnnotBorderEffectStyle.md) | 获取批注边框效果样式。 |
| [GetBorderStyle](./Methods/GetBorderStyle.md) | [AnnotBorderStyle](../Enumeration/AnnotBorderStyle.md) | 获取批注边框样式。 |
| [GetBorderWidth](./Methods/GetBorderWidth.md) | [pt](../Enumeration/pt.md) \| null \| undefined | 获取批注边框宽度。 |
| [GetClassType](./Methods/GetClassType.md) | "linkAnnot" | 返回 ApiLinkAnnotation 类的类型。 |
| [GetContents](./Methods/GetContents.md) | string \| null \| undefined | 获取批注内容。 |
| [GetCreationDate](./Methods/GetCreationDate.md) | number | 获取批注创建日期。 |
| [GetDashPattern](./Methods/GetDashPattern.md) | number[] | 获取批注虚线图案。 |
| [GetDisplay](./Methods/GetDisplay.md) | [DisplayType](../Enumeration/DisplayType.md) | 获取批注显示类型。 |
| [GetFillColor](./Methods/GetFillColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 获取批注填充颜色。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前注释的内部 ID。 |
| [GetModDate](./Methods/GetModDate.md) | number | 获取批注最后修改日期。 |
| [GetOpacity](./Methods/GetOpacity.md) | [percentage](../Enumeration/percentage.md) | 获取批注不透明度。 |
| [GetPosition](./Methods/GetPosition.md) | [Point](../Enumeration/Point.md) | 获取批注位置。 |
| [GetQuads](./Methods/GetQuads.md) | [Quad](../Enumeration/Quad.md)[] | 从当前标记批注获取四边形。 |
| [GetRect](./Methods/GetRect.md) | [Rect](../Enumeration/Rect.md) | 获取注释矩形。 |
| [GetReplies](./Methods/GetReplies.md) | [ApiTextAnnotation](../ApiTextAnnotation/ApiTextAnnotation.md)[] | 获取此批注的回复。 |
| [GetSubject](./Methods/GetSubject.md) | string \| null \| undefined | 获取批注主题。 |
| [GetUniqueName](./Methods/GetUniqueName.md) | string | 获取批注唯一名称。 |
| [SetAction](./Methods/SetAction.md) | boolean | 设置单击链接时执行的操作。 |
| [SetAuthorName](./Methods/SetAuthorName.md) | boolean | 设置批注作者姓名。 |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | 设置批注边框颜色。 |
| [SetBorderEffectIntensity](./Methods/SetBorderEffectIntensity.md) | boolean | 设置批注边框效果强度。 |
| [SetBorderEffectStyle](./Methods/SetBorderEffectStyle.md) | boolean | 设置批注边框效果样式。 |
| [SetBorderStyle](./Methods/SetBorderStyle.md) | boolean | 设置批注边框样式。 |
| [SetBorderWidth](./Methods/SetBorderWidth.md) | boolean | 设置批注边框宽度。 |
| [SetContents](./Methods/SetContents.md) | boolean | 设置批注内容。 |
| [SetCreationDate](./Methods/SetCreationDate.md) | boolean | 设置批注创建日期。 |
| [SetDashPattern](./Methods/SetDashPattern.md) | boolean | 设置批注虚线图案。 |
| [SetDisplay](./Methods/SetDisplay.md) | boolean | 设置批注显示类型。 |
| [SetFillColor](./Methods/SetFillColor.md) | boolean | 设置批注填充颜色。 |
| [SetModDate](./Methods/SetModDate.md) | boolean | 设置批注最后修改日期。 |
| [SetOpacity](./Methods/SetOpacity.md) | boolean | 设置批注不透明度。 |
| [SetPosition](./Methods/SetPosition.md) | boolean | 设置批注位置。 |
| [SetQuads](./Methods/SetQuads.md) | boolean | 设置当前标记批注的四边形。 |
| [SetRect](./Methods/SetRect.md) | boolean | 设置批注矩形。 |
| [SetSubject](./Methods/SetSubject.md) | boolean | 设置批注主题。 |
| [SetUniqueName](./Methods/SetUniqueName.md) | boolean | 设置批注唯一名称。 |

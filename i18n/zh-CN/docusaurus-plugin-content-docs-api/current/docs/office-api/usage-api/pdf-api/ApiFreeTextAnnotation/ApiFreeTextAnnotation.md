# ApiFreeTextAnnotation

表示自由文本批注的类。

ApiFreeTextAnnotation 是 [ApiBaseAnnotation](../ApiBaseAnnotation/ApiBaseAnnotation.md) 的子类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddReply](./Methods/AddReply.md) | boolean | 在此批注上添加回复。 |
| [Delete](./Methods/Delete.md) | boolean | 从文档中移除批注。 |
| [GetAuthorName](./Methods/GetAuthorName.md) | string | 获取批注作者姓名。 |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 获取批注边框颜色。 |
| [GetBorderEffectIntensity](./Methods/GetBorderEffectIntensity.md) | number | 获取批注边框效果强度。 |
| [GetBorderEffectStyle](./Methods/GetBorderEffectStyle.md) | [AnnotBorderEffectStyle](../Enumeration/AnnotBorderEffectStyle.md) | 获取批注边框效果样式。 |
| [GetBorderStyle](./Methods/GetBorderStyle.md) | [AnnotBorderStyle](../Enumeration/AnnotBorderStyle.md) | 获取批注边框样式。 |
| [GetBorderWidth](./Methods/GetBorderWidth.md) | [pt](../Enumeration/pt.md) \| null \| undefined | 获取批注边框宽度。 |
| [GetCallout](./Methods/GetCallout.md) | [FreeTextCallout](../Enumeration/FreeTextCallout.md) \| null \| undefined | 获取批注标注。 |
| [GetClassType](./Methods/GetClassType.md) | "freeTextAnnot" | 返回 ApiFreeTextAnnotation 类的类型。 |
| [GetContent](./Methods/GetContent.md) | [ApiRichContent](../ApiRichContent/ApiRichContent.md) | 获取批注富文本内容。 |
| [GetContents](./Methods/GetContents.md) | string \| null \| undefined | 获取批注内容。 |
| [GetCreationDate](./Methods/GetCreationDate.md) | number | 获取批注创建日期。 |
| [GetDashPattern](./Methods/GetDashPattern.md) | number[] | 获取批注虚线图案。 |
| [GetDisplay](./Methods/GetDisplay.md) | [DisplayType](../Enumeration/DisplayType.md) | 获取批注显示类型。 |
| [GetEndStyle](./Methods/GetEndStyle.md) | [LineEndStyle](../Enumeration/LineEndStyle.md) | 获取线条终点样式。 |
| [GetFillColor](./Methods/GetFillColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | 获取批注填充颜色。 |
| [GetIntent](./Methods/GetIntent.md) | [FreeTextIntent](../Enumeration/FreeTextIntent.md) | 获取此批注的意图类型。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前注释的内部 ID。 |
| [GetModDate](./Methods/GetModDate.md) | number | 获取批注最后修改日期。 |
| [GetOpacity](./Methods/GetOpacity.md) | [percentage](../Enumeration/percentage.md) | 获取批注不透明度。 |
| [GetPosition](./Methods/GetPosition.md) | [Point](../Enumeration/Point.md) | 获取批注位置。 |
| [GetRect](./Methods/GetRect.md) | [Rect](../Enumeration/Rect.md) | 获取注释矩形。 |
| [GetRectDiff](./Methods/GetRectDiff.md) | [Rect](../Enumeration/Rect.md) | 获取批注矩形差值。 |
| [GetReplies](./Methods/GetReplies.md) | [ApiTextAnnotation](../ApiTextAnnotation/ApiTextAnnotation.md)[] | 获取此批注的回复。 |
| [GetSubject](./Methods/GetSubject.md) | string \| null \| undefined | 获取批注主题。 |
| [GetUniqueName](./Methods/GetUniqueName.md) | string | 获取批注唯一名称。 |
| [SetAuthorName](./Methods/SetAuthorName.md) | boolean | 设置批注作者姓名。 |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | 设置批注边框颜色。 |
| [SetBorderEffectIntensity](./Methods/SetBorderEffectIntensity.md) | boolean | 设置批注边框效果强度。 |
| [SetBorderEffectStyle](./Methods/SetBorderEffectStyle.md) | boolean | 设置批注边框效果样式。 |
| [SetBorderStyle](./Methods/SetBorderStyle.md) | boolean | 设置批注边框样式。 |
| [SetBorderWidth](./Methods/SetBorderWidth.md) | boolean | 设置批注边框宽度。 |
| [SetCallout](./Methods/SetCallout.md) | boolean | 设置批注标注。 |
| [SetContents](./Methods/SetContents.md) | boolean | 设置批注内容。 |
| [SetCreationDate](./Methods/SetCreationDate.md) | boolean | 设置批注创建日期。 |
| [SetDashPattern](./Methods/SetDashPattern.md) | boolean | 设置批注虚线图案。 |
| [SetDisplay](./Methods/SetDisplay.md) | boolean | 设置批注显示类型。 |
| [SetEndStyle](./Methods/SetEndStyle.md) | boolean | 设置线条终点样式。 |
| [SetFillColor](./Methods/SetFillColor.md) | boolean | 设置批注填充颜色。 |
| [SetIntent](./Methods/SetIntent.md) | boolean | 设置此批注的意图类型。 |
| [SetModDate](./Methods/SetModDate.md) | boolean | 设置批注最后修改日期。 |
| [SetOpacity](./Methods/SetOpacity.md) | boolean | 设置批注不透明度。 |
| [SetPosition](./Methods/SetPosition.md) | boolean | 设置批注位置。 |
| [SetRect](./Methods/SetRect.md) | boolean | 设置批注矩形。 |
| [SetRectDiff](./Methods/SetRectDiff.md) | boolean | 设置批注矩形差值。 |
| [SetSubject](./Methods/SetSubject.md) | boolean | 设置批注主题。 |
| [SetUniqueName](./Methods/SetUniqueName.md) | boolean | 设置批注唯一名称。 |

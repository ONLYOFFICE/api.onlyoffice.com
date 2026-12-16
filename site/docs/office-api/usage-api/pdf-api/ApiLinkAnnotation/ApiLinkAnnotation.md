# ApiLinkAnnotation

Class representing a link annotation.

ApiLinkAnnotation is a subclass of [ApiBaseMarkupAnnotation](../ApiBaseMarkupAnnotation/ApiBaseMarkupAnnotation.md).

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddReply](./Methods/AddReply.md) | boolean | Adds reply on this annot. |
| [Delete](./Methods/Delete.md) | boolean | Removes annotation from document. |
| [GetAction](./Methods/GetAction.md) | [ApiBaseAction](../ApiBaseAction/ApiBaseAction.md) \| null \| undefined | Gets the action executed when the link is clicked. Changes to the returned action update the link. |
| [GetAuthorName](./Methods/GetAuthorName.md) | string | Gets annotation author name. |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Gets annotation border color. |
| [GetBorderEffectIntensity](./Methods/GetBorderEffectIntensity.md) | number | Gets annotation border effect intensity. |
| [GetBorderEffectStyle](./Methods/GetBorderEffectStyle.md) | [AnnotBorderEffectStyle](../Enumeration/AnnotBorderEffectStyle.md) | Gets annotation border effect style. |
| [GetBorderStyle](./Methods/GetBorderStyle.md) | [AnnotBorderStyle](../Enumeration/AnnotBorderStyle.md) | Gets annotation border style. |
| [GetBorderWidth](./Methods/GetBorderWidth.md) | [pt](../Enumeration/pt.md) \| null \| undefined | Gets annotation border width. |
| [GetClassType](./Methods/GetClassType.md) | "linkAnnot" | Returns a type of the ApiLinkAnnotation class. |
| [GetContents](./Methods/GetContents.md) | string \| null \| undefined | Gets annotation contents. |
| [GetCreationDate](./Methods/GetCreationDate.md) | number | Gets annotation creation date. |
| [GetDashPattern](./Methods/GetDashPattern.md) | number[] | Gets annotation dash pattern. |
| [GetDisplay](./Methods/GetDisplay.md) | [DisplayType](../Enumeration/DisplayType.md) | Gets annotation display type. |
| [GetFillColor](./Methods/GetFillColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Gets annotation fill color. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current annotation. |
| [GetModDate](./Methods/GetModDate.md) | number | Gets annotation last modification date. |
| [GetOpacity](./Methods/GetOpacity.md) | [percentage](../Enumeration/percentage.md) | Gets annotation opacity. |
| [GetPosition](./Methods/GetPosition.md) | [Point](../Enumeration/Point.md) | Gets annotation position. |
| [GetQuads](./Methods/GetQuads.md) | [Quad](../Enumeration/Quad.md)[] | Gets quads from current markup annotation. |
| [GetRect](./Methods/GetRect.md) | [Rect](../Enumeration/Rect.md) | Gets annotation rect. |
| [GetReplies](./Methods/GetReplies.md) | [ApiTextAnnotation](../ApiTextAnnotation/ApiTextAnnotation.md)[] | Gets replies on this annot. |
| [GetSubject](./Methods/GetSubject.md) | string \| null \| undefined | Gets annotation subject. |
| [GetUniqueName](./Methods/GetUniqueName.md) | string | Gets annotation unique name. |
| [SetAction](./Methods/SetAction.md) | boolean | Sets the action executed when the link is clicked. |
| [SetAuthorName](./Methods/SetAuthorName.md) | boolean | Sets annotation author name. |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | Sets annotation border color. |
| [SetBorderEffectIntensity](./Methods/SetBorderEffectIntensity.md) | boolean | Sets annotation border effect intensity. |
| [SetBorderEffectStyle](./Methods/SetBorderEffectStyle.md) | boolean | Sets annotation border effect style. |
| [SetBorderStyle](./Methods/SetBorderStyle.md) | boolean | Sets annotation border style. |
| [SetBorderWidth](./Methods/SetBorderWidth.md) | boolean | Sets annotation border width. |
| [SetContents](./Methods/SetContents.md) | boolean | Sets annotation contents. |
| [SetCreationDate](./Methods/SetCreationDate.md) | boolean | Sets annotation creation date. |
| [SetDashPattern](./Methods/SetDashPattern.md) | boolean | Sets annotation dash pattern. |
| [SetDisplay](./Methods/SetDisplay.md) | boolean | Sets annotation display type. |
| [SetFillColor](./Methods/SetFillColor.md) | boolean | Sets annotation fill color. |
| [SetModDate](./Methods/SetModDate.md) | boolean | Sets annotation last modification date. |
| [SetOpacity](./Methods/SetOpacity.md) | boolean | Sets annotation opacity. |
| [SetPosition](./Methods/SetPosition.md) | boolean | Sets annotation position. |
| [SetQuads](./Methods/SetQuads.md) | boolean | Sets quads to current markup annotation. |
| [SetRect](./Methods/SetRect.md) | boolean | Sets annotation rect. |
| [SetSubject](./Methods/SetSubject.md) | boolean | Sets annotation subject. |
| [SetUniqueName](./Methods/SetUniqueName.md) | boolean | Sets annotation unique name. |

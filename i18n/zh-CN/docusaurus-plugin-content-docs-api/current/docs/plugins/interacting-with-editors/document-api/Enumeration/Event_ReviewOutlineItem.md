# Event_ReviewOutlineItem

审阅修订和批注公共列表中的项。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| Data | [Event_CommentData](../Enumeration/Event_CommentData.md) | 包含批注数据的对象。仅对批注存在。 |
| Date | number | 审阅修订的时间戳。仅对审阅修订存在。 |
| Id | string | 批注 ID 或审阅修订 ID。审阅修订 ID 在其元素下次更新之前有效，用于 MoveToReviewChange、AcceptReviewChange 和 RejectReviewChange 方法。 |
| MoveType | "MoveTo" \| "MoveFrom" | 指定审阅修订是移动内容的一部分。仅对此类审阅修订存在。 |
| Type | [Event_ReviewOutlineItemType](../Enumeration/Event_ReviewOutlineItemType.md) | 项类型。 |
| UserId | string | 审阅修订作者的 ID。仅对审阅修订存在。 |
| UserName | string | 审阅修订的作者。仅对审阅修订存在。 |
| Value | string | 添加或删除的文本。仅在 "TextAdd" 和 "TextRem" 类型中存在。 |

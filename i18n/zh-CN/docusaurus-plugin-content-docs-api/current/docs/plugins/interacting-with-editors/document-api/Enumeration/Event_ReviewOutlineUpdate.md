# Event_ReviewOutlineUpdate

审阅修订和批注的公共列表的更新。该列表由包含审阅修订或批注的段落和表格组成，并按文档顺序保存。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| ElementId | string | 段落或表格的内部 ID。"Clear" 类型不包含此项。 |
| Index | number | 应用更新时元素在列表中的索引。对于 "Change" 类型，该值等于 **-1**。"Clear" 类型不包含此项。 |
| Items | [Event_ReviewOutlineItem](../Enumeration/Event_ReviewOutlineItem.md)[] | 元素的审阅修订和批注，按文档顺序排列。仅在 "Add" 和 "Change" 类型中存在。 |
| Type | "Clear" \| "Add" \| "Remove" \| "Change" | 更新类型：清空整个列表、将元素添加到列表、从列表中移除元素，或更改元素的项。 |

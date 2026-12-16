# ApiComment

表示批注的类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddReply](./Methods/AddReply.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | 向批注添加回复。 |
| [Delete](./Methods/Delete.md) | boolean | 从文档中删除当前批注。 |
| [GetAuthorName](./Methods/GetAuthorName.md) | string | 返回批注作者的姓名。 |
| [GetClassType](./Methods/GetClassType.md) | "comment" | 返回 ApiComment 类的类型。 |
| [GetId](./Methods/GetId.md) | string \| null \| undefined | 返回当前批注 ID。 |
| [GetQuoteText](./Methods/GetQuoteText.md) | Number \| null \| undefined | 返回当前批注的引用文本。 |
| [GetRepliesCount](./Methods/GetRepliesCount.md) | Number \| null \| undefined | 返回批注回复的数量。 |
| [GetReply](./Methods/GetReply.md) | [ApiCommentReply](../ApiCommentReply/ApiCommentReply.md) \| null \| undefined | 返回指定的批注回复。 |
| [GetText](./Methods/GetText.md) | string | 返回批注文本。 |
| [GetTime](./Methods/GetTime.md) | Number | 返回批注创建时间戳（当前时区格式）。 |
| [GetTimeUTC](./Methods/GetTimeUTC.md) | Number | 返回批注创建时间戳（UTC 格式）。 |
| [GetUserId](./Methods/GetUserId.md) | string \| null | 返回批注作者的用户 ID。 |
| [IsSolved](./Methods/IsSolved.md) | boolean | 检查批注是否已解决。 |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | 将光标移动到当前批注所附加文本的末尾。 |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | 将光标移动到当前批注所附加文本的开头。 |
| [RemoveReplies](./Methods/RemoveReplies.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | 删除指定的批注回复。 |
| [SetAuthorName](./Methods/SetAuthorName.md) | [ApiComment](../ApiComment/ApiComment.md) | 设置批注作者的姓名。 |
| [SetSolved](./Methods/SetSolved.md) | [ApiComment](../ApiComment/ApiComment.md) | 将批注标记为已解决。 |
| [SetText](./Methods/SetText.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | 设置批注文本。 |
| [SetTime](./Methods/SetTime.md) | [ApiComment](../ApiComment/ApiComment.md) | 设置批注创建时间戳（当前时区格式）。 |
| [SetTimeUTC](./Methods/SetTimeUTC.md) | [ApiComment](../ApiComment/ApiComment.md) | 设置批注创建时间戳（UTC 格式）。 |
| [SetUserId](./Methods/SetUserId.md) | [ApiComment](../ApiComment/ApiComment.md) | 设置批注作者的用户 ID。 |

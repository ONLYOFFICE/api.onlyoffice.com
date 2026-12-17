# ApiComment

Class representing a comment.

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddReply](./Methods/AddReply.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | Adds a reply to a comment. |
| [Delete](./Methods/Delete.md) | boolean | Deletes the current comment from the document. |
| [GetAuthorName](./Methods/GetAuthorName.md) | string | Returns the comment author's name. |
| [GetClassType](./Methods/GetClassType.md) | "comment" | Returns a type of the ApiComment class. |
| [GetId](./Methods/GetId.md) | string \| null \| undefined | Returns the current comment ID. |
| [GetQuoteText](./Methods/GetQuoteText.md) | Number \| null \| undefined | Returns the quote text of the current comment. |
| [GetRepliesCount](./Methods/GetRepliesCount.md) | Number \| null \| undefined | Returns a number of the comment replies. |
| [GetReply](./Methods/GetReply.md) | [ApiCommentReply](../ApiCommentReply/ApiCommentReply.md) \| null \| undefined | Returns the specified comment reply. |
| [GetText](./Methods/GetText.md) | string | Returns the comment text. |
| [GetTime](./Methods/GetTime.md) | Number | Returns the timestamp of the comment creation in the current time zone format. |
| [GetTimeUTC](./Methods/GetTimeUTC.md) | Number | Returns the timestamp of the comment creation in UTC format. |
| [GetUserId](./Methods/GetUserId.md) | string \| null | Returns the user ID of the comment author. |
| [IsSolved](./Methods/IsSolved.md) | boolean | Checks if a comment is solved or not. |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | Moves the cursor to the end of the text the current comment is attached to. |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | Moves the cursor to the start of the text the current comment is attached to. |
| [RemoveReplies](./Methods/RemoveReplies.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | Removes the specified comment replies. |
| [SetAuthorName](./Methods/SetAuthorName.md) | [ApiComment](../ApiComment/ApiComment.md) | Sets the comment author's name. |
| [SetSolved](./Methods/SetSolved.md) | [ApiComment](../ApiComment/ApiComment.md) | Marks a comment as solved. |
| [SetText](./Methods/SetText.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | Sets the comment text. |
| [SetTime](./Methods/SetTime.md) | [ApiComment](../ApiComment/ApiComment.md) | Sets the timestamp of the comment creation in the current time zone format. |
| [SetTimeUTC](./Methods/SetTimeUTC.md) | [ApiComment](../ApiComment/ApiComment.md) | Sets the timestamp of the comment creation in UTC format. |
| [SetUserId](./Methods/SetUserId.md) | [ApiComment](../ApiComment/ApiComment.md) | Sets the user ID to the comment author. |

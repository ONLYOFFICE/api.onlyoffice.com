# Event_ReviewOutlineItem

The item of the common list of review changes and comments.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| Data | [Event_CommentData](../Enumeration/Event_CommentData.md) | An object which contains the comment data. Present only for comments. |
| Date | number | The timestamp of the review change. Present only for review changes. |
| Id | string | The comment ID or the review change ID. The review change ID is valid until the next update of its element and is used in the MoveToReviewChange, AcceptReviewChange and RejectReviewChange methods. |
| MoveType | "MoveTo" \| "MoveFrom" | Specifies that the review change is a part of the moved content. Present only for such review changes. |
| Type | [Event_ReviewOutlineItemType](../Enumeration/Event_ReviewOutlineItemType.md) | The item type. |
| UserId | string | The ID of the review change author. Present only for review changes. |
| UserName | string | The author of the review change. Present only for review changes. |
| Value | string | The added or removed text. Present only for the "TextAdd" and "TextRem" types. |

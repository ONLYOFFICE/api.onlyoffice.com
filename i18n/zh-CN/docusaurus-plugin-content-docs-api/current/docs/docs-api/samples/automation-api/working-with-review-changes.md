---
sidebar_position: -2
hide_table_of_contents: true
description: 通过自动化 API 在外部面板中显示文档的审阅修订和批注，并接受、拒绝或解决它们。
tags: ["Docs", "Integration", "External access", "Automation API"]
---

import { ReviewChangesExternalToolbar } from '@site/src/components/BrowserWindow';

# 处理评审更改

使用自动化 API 在您自己的面板中按文档中的顺序显示文档的审阅修订和批注，并在面板中接受、拒绝或解决它们。

:::info
编辑器维护一个包含审阅修订和批注的列表，并通过 [onReviewOutlineUpdate](/docs/plugins/interacting-with-editors/document-api/Events/onReviewOutlineUpdate.md) 事件将其发送给连接器。每次更改后，无论更改是在面板中还是在编辑器中进行的，面板都会根据该列表重新生成。此功能从版本 10.0.5 开始可用。
:::

<ReviewChangesExternalToolbar/>

## 它是如何运作的

1. 文档就绪时，示例使用 [ApiParagraph/AddComment](/docs/office-api/usage-api/document-api/ApiParagraph/Methods/AddComment.md) 为第一个段落添加批注，使列表中既有审阅修订也有批注，然后订阅 [onReviewOutlineUpdate](/docs/plugins/interacting-with-editors/document-api/Events/onReviewOutlineUpdate.md) 事件：

   ``` ts
   connector.callCommand(() => {
     const paragraph = Api.GetDocument().GetElement(0);
     paragraph.AddComment("Please check the wording of this paragraph.", "John Smith");
   }, () => {
     connector.attachEvent("onReviewOutlineUpdate", (updates) => {
       // apply the updates and render the panel
     });
   });
   ```
2. 列表由包含审阅修订或批注的段落和表格组成。订阅后，该事件会立即发送整个列表：先是 `Clear` 更新，然后是每个元素的 `Add` 更新。之后的事件只发送发生变化的内容。按照接收顺序应用这些更新：

   ``` ts
   let outline = [];

   updates.forEach((update) => {
     if (update.Type === "Clear") {
       outline = [];
     } else if (update.Type === "Add") {
       outline.splice(update.Index, 0, { id: update.ElementId, items: update.Items });
     } else if (update.Type === "Remove") {
       outline.splice(update.Index, 1);
     } else if (update.Type === "Change") {
       const element = outline.find((el) => el.id === update.ElementId);
       if (element) element.items = update.Items;
     }
   });

   const items = outline.flatMap((element) => element.items);
   ```
   每个[项目](/docs/plugins/interacting-with-editors/document-api/Enumeration/Event_ReviewOutlineItem.md)要么是批注，其文本和作者位于 `Data` 中；要么是 `Type` 所指定类型的审阅修订，包含其作者、日期以及添加或删除的文本。

3. 当用户点击某个项目时，[MoveToReviewChange](/docs/plugins/interacting-with-editors/document-api/Methods/MoveToReviewChange.md) 或 [MoveToComment](/docs/plugins/interacting-with-editors/document-api/Methods/MoveToComment.md) 方法会在文档中选中它：

   ``` ts
   if (item.Type === "Comment") {
     connector.executeMethod("MoveToComment", [item.Id, true]);
   } else {
     connector.executeMethod("MoveToReviewChange", [item.Id, true]);
   }
   ```
4. 审阅修订的 **Accept** 和 **Reject** 按钮调用 [AcceptReviewChange](/docs/plugins/interacting-with-editors/document-api/Methods/AcceptReviewChange.md) 和 [RejectReviewChange](/docs/plugins/interacting-with-editors/document-api/Methods/RejectReviewChange.md) 方法，批注的 **Resolve** 按钮调用 [ResolveComments](/docs/plugins/interacting-with-editors/document-api/Methods/ResolveComments.md) 方法。只有所选项目会受到影响，随后编辑器会发送其所在段落或表格的更新：

   ``` ts
   connector.executeMethod("AcceptReviewChange", [item.Id]);
   connector.executeMethod("RejectReviewChange", [item.Id]);
   connector.executeMethod("ResolveComments", [[item.Id]]);
   ```
   审阅修订 ID 在其所在段落或表格下次更新之前有效，因此按钮始终从当前列表中获取 ID。

:::note
请注意，该连接器仅适用于 **ONLYOFFICE 文档开发者版本**。

该连接器是一项需额外付费的高级功能。请参阅 [ONLYOFFICE 文档开发者版](https://www.onlyoffice.com/zh/pricing?from=api)了解价格详情，或联系我们的销售团队 [sales@onlyoffice.com](mailto:sales@onlyoffice.com) 获取报价。
:::

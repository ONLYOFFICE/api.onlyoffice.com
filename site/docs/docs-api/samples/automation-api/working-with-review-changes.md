---
sidebar_position: -2
hide_table_of_contents: true
description: Show the review changes and comments of a document in an external panel and accept, reject or resolve them via the Automation API.
tags: ["Docs", "Integration", "External access", "Automation API"]
---

import { ReviewChangesExternalToolbar } from '@site/src/components/BrowserWindow';

# Working with review changes

Use the Automation API to show the review changes and comments of a document in your own panel, in the order they appear in the document, and to accept, reject or resolve them from there.

:::info
The editor keeps one list of review changes and comments and sends it to the connector with the [onReviewOutlineUpdate](/docs/plugins/interacting-with-editors/document-api/Events/onReviewOutlineUpdate.md) event. The panel is rebuilt from that list after every change, whether it is made in the panel or in the editor. This is available starting from version 10.0.5.
:::

<ReviewChangesExternalToolbar/>

## How it works

1. On document ready, the sample adds a comment to the first paragraph with [ApiParagraph/AddComment](/docs/office-api/usage-api/document-api/ApiParagraph/Methods/AddComment.md), so that the list contains both review changes and comments, and then subscribes to the [onReviewOutlineUpdate](/docs/plugins/interacting-with-editors/document-api/Events/onReviewOutlineUpdate.md) event:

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

2. The list consists of the paragraphs and tables that contain review changes or comments. Right after subscribing, the event sends the whole list: a `Clear` update followed by an `Add` update for every element. Later events send only what changed. The updates are applied in the order they are received:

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

   Each [item](/docs/plugins/interacting-with-editors/document-api/Enumeration/Event_ReviewOutlineItem.md) is either a comment, with its text and author in `Data`, or a review change of the type given in `Type`, with its author, date and the added or removed text.

3. When the user clicks an item, the [MoveToReviewChange](/docs/plugins/interacting-with-editors/document-api/Methods/MoveToReviewChange.md) or [MoveToComment](/docs/plugins/interacting-with-editors/document-api/Methods/MoveToComment.md) method selects it in the document:

   ``` ts
   if (item.Type === "Comment") {
     connector.executeMethod("MoveToComment", [item.Id, true]);
   } else {
     connector.executeMethod("MoveToReviewChange", [item.Id, true]);
   }
   ```

4. The **Accept** and **Reject** buttons of a review change call the [AcceptReviewChange](/docs/plugins/interacting-with-editors/document-api/Methods/AcceptReviewChange.md) and [RejectReviewChange](/docs/plugins/interacting-with-editors/document-api/Methods/RejectReviewChange.md) methods, and the **Resolve** button of a comment calls the [ResolveComments](/docs/plugins/interacting-with-editors/document-api/Methods/ResolveComments.md) method. Only the selected item is affected, and the editor then sends an update for its paragraph or table:

   ``` ts
   connector.executeMethod("AcceptReviewChange", [item.Id]);
   connector.executeMethod("RejectReviewChange", [item.Id]);
   connector.executeMethod("ResolveComments", [[item.Id]]);
   ```

   A review change ID is valid until the next update of its paragraph or table, so the buttons always take the ID from the current list.

:::note
Please note that the connector is available only for **ONLYOFFICE Docs Developer**.

The connector is a premium feature available at an extra cost. See [ONLYOFFICE Docs Developer](https://www.onlyoffice.com/pricing?from=api) for pricing details, or contact our sales team at [sales@onlyoffice.com](mailto:sales@onlyoffice.com) to request a quote.
:::

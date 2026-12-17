# ApiBlockLvlSdt

Class representing a container for the document content.

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddCaption](./Methods/AddCaption.md) | boolean | Adds a caption paragraph after (or before) the current content control. |
| [AddComment](./Methods/AddComment.md) | [ApiComment](../ApiComment/ApiComment.md) \| null \| undefined | Adds a comment to the current block content control. |
| [AddElement](./Methods/AddElement.md) | boolean | Adds a paragraph or a table or a block content control to the current container. |
| [AddText](./Methods/AddText.md) | boolean | Adds a text to the current content control. |
| [Copy](./Methods/Copy.md) | [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md) | Creates a copy of a block content control. |
| [Delete](./Methods/Delete.md) | boolean | Removes a content control and its content. |
| [GetAlias](./Methods/GetAlias.md) | string | Returns the alias attribute for the current container. |
| [GetAllContentControls](./Methods/GetAllContentControls.md) | [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md)[] \| [ApiInlineLvlSdt](../ApiInlineLvlSdt/ApiInlineLvlSdt.md)[] | Returns a collection of content control objects in the current content control. |
| [GetAllDrawingObjects](./Methods/GetAllDrawingObjects.md) | [Drawing](../Enumeration/Drawing.md)[] | Returns a collection of drawing objects in the current content control. |
| [GetAllParagraphs](./Methods/GetAllParagraphs.md) | [ApiParagraph](../ApiParagraph/ApiParagraph.md)[] | Returns a collection of paragraph objects in the current content control. |
| [GetAllTablesOnPage](./Methods/GetAllTablesOnPage.md) | [ApiTable](../ApiTable/ApiTable.md)[] | Returns a collection of tables on a given absolute page. |
| [GetAppearance](./Methods/GetAppearance.md) | "boundingBox" \| "hidden" | Gets the visualization of the content control. |
| [GetBackgroundColor](./Methods/GetBackgroundColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the background color of the current content control. |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the border color of the current content control. |
| [GetClassType](./Methods/GetClassType.md) | "blockLvlSdt" | Returns a type of the ApiBlockLvlSdt class. |
| [GetColor](./Methods/GetColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null | Returns the tag color of the content control. |
| [GetContent](./Methods/GetContent.md) | [ApiDocumentContent](../ApiDocumentContent/ApiDocumentContent.md) | Returns the content of the current container. |
| [GetDataBinding](./Methods/GetDataBinding.md) | [XmlMapping](../Enumeration/XmlMapping.md) \| null \| undefined | Retrieves the data binding of the content control. |
| [GetDataForXmlMapping](./Methods/GetDataForXmlMapping.md) | string | Returns the content control data for the XML mapping. |
| [GetDropdownList](./Methods/GetDropdownList.md) | [ApiContentControlList](../ApiContentControlList/ApiContentControlList.md) | Returns a list of values of the combo box / drop-down list content control. |
| [GetId](./Methods/GetId.md) | number | Returns a unique ID for the current content control. This ID is saved to the file, unlike the internal ID returned by the [ApiBlockLvlSdt#GetInternalId](../ApiBlockLvlSdt/Methods/GetInternalId.md) method. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current content control. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened. To get the ID which is saved to the file, use the [ApiBlockLvlSdt#GetId](../ApiBlockLvlSdt/Methods/GetId.md) method. |
| [GetLabel](./Methods/GetLabel.md) | number | Returns the label attribute for the current container. |
| [GetLock](./Methods/GetLock.md) | [SdtLock](../Enumeration/SdtLock.md) | Returns the lock type of the current container. |
| [GetParent](./Methods/GetParent.md) | [ApiDocument](../ApiDocument/ApiDocument.md) \| [ApiDocumentContent](../ApiDocumentContent/ApiDocumentContent.md) \| null | Returns the document content that contains the current content control. |
| [GetParentContentControl](./Methods/GetParentContentControl.md) | [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md) \| null | Returns a content control that contains the current content control. |
| [GetParentTable](./Methods/GetParentTable.md) | [ApiTable](../ApiTable/ApiTable.md) \| null | Returns a table that contains the current content control. |
| [GetParentTableCell](./Methods/GetParentTableCell.md) | [ApiTableCell](../ApiTableCell/ApiTableCell.md) \| null | Returns a table cell that contains the current content control. |
| [GetPlaceholderText](./Methods/GetPlaceholderText.md) | string | Returns the placeholder text from the current content control. |
| [GetPosInParent](./Methods/GetPosInParent.md) | Number | Returns the content control position within its parent element. |
| [GetRange](./Methods/GetRange.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns a Range object that represents the part of the document contained in the specified content control. |
| [GetTag](./Methods/GetTag.md) | string | Returns the tag attribute for the current container. |
| [IsPicture](./Methods/IsPicture.md) | boolean | Checks whether the content control is a picture control. |
| [MoveCursorOutside](./Methods/MoveCursorOutside.md) | boolean | Places a cursor before/after the current content control. |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | Moves the cursor to the end of the current content control. The cursor is placed inside the content control. To place it before or after the content control, use the MoveCursorOutside method. |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | Moves the cursor to the start of the current content control. The cursor is placed inside the content control. To place it before or after the content control, use the MoveCursorOutside method. |
| [Push](./Methods/Push.md) | boolean | Pushes a paragraph or a table or a block content control to actually add it to the current container. |
| [RemoveAllElements](./Methods/RemoveAllElements.md) | boolean | Clears the contents from the current content control. |
| [ReplaceByElement](./Methods/ReplaceByElement.md) | boolean | Replaces the current content control with a new element. |
| [Search](./Methods/Search.md) | [ApiRange](../ApiRange/ApiRange.md)[] | Searches for a scope of a content control object. |
| [Select](./Methods/Select.md) | boolean | Selects the current content control. |
| [SetAlias](./Methods/SetAlias.md) | boolean | Sets the alias attribute to the current container. |
| [SetAppearance](./Methods/SetAppearance.md) | None | Sets the visualization of the content control. |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | Sets the background color to the current content control. |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | Sets the border color to the current content control. |
| [SetColor](./Methods/SetColor.md) | boolean | Sets the tag color of the content control. |
| [SetDataBinding](./Methods/SetDataBinding.md) | boolean | Sets the data binding for the content control. |
| [SetId](./Methods/SetId.md) | None | Specifies a unique ID for the current content control. This ID is saved to the file, unlike the internal ID returned by the [ApiBlockLvlSdt#GetInternalId](../ApiBlockLvlSdt/Methods/GetInternalId.md) method. |
| [SetLabel](./Methods/SetLabel.md) | boolean | Sets the label attribute to the current container. |
| [SetLock](./Methods/SetLock.md) | boolean | Sets the lock to the current block text content control: |
| [SetPicture](./Methods/SetPicture.md) | boolean | Sets the content (image) for the picture content control. |
| [SetPlaceholderText](./Methods/SetPlaceholderText.md) | boolean | Sets the placeholder text to the current content control. |
| [SetTag](./Methods/SetTag.md) | boolean | Sets the tag attribute to the current container. |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | Applies text settings to the content of the content control. |
| [ToJSON](./Methods/ToJSON.md) | JSON | Converts the ApiBlockLvlSdt object into the JSON object. |
| [UpdateFromXmlMapping](./Methods/UpdateFromXmlMapping.md) | boolean | Updates the content control using the value from the XML mapping. |

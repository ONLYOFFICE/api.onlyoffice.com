# Document API

The Document API lists the methods and events a plugin can use when working with a text document in ONLYOFFICE Docs. To work with the document content directly, such as paragraphs and tables, run Office API code in `callCommand`. See [Document API](./../../../../docs/office-api/usage-api/document-api/document-api.md).

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AcceptReviewChange](./Methods/AcceptReviewChange.md) | None | Accepts the specified review change. |
| [AcceptReviewChanges](./Methods/AcceptReviewChanges.md) | None | Accepts review changes. |
| [AddAddinField](./Methods/AddAddinField.md) | [AddinFieldData](./Enumeration/AddinFieldData.md) | Creates a new addin field with the data specified in the request. |
| [AddComment](./Methods/AddComment.md) | string \| null | Adds a comment to the document. |
| [AddContentControl](./Methods/AddContentControl.md) | [ContentControl](./Enumeration/ContentControl.md) | Adds an empty content control to the document. |
| [AddContentControlCheckBox](./Methods/AddContentControlCheckBox.md) | None | Adds an empty content control checkbox to the document. |
| [AddContentControlDatePicker](./Methods/AddContentControlDatePicker.md) | None | Adds an empty content control datepicker to the document. |
| [AddContentControlList](./Methods/AddContentControlList.md) | None | Adds an empty content control list to the document. |
| [AddContentControlPicture](./Methods/AddContentControlPicture.md) | None | Adds an empty content control picture to the document. |
| [AddOleObject](./Methods/AddOleObject.md) | None | Adds an OLE object to the current document position. |
| [AnnotateParagraph](./Methods/AnnotateParagraph.md) | None | Adds annotations to the specified paragraph. |
| [CanRedo](./Methods/CanRedo.md) | boolean | Checks if it possible to revert the user's last undone action. |
| [CanUndo](./Methods/CanUndo.md) | boolean | Checks if it is possible to undo the user's last action. |
| [ChangeComment](./Methods/ChangeComment.md) | None | Changes the specified comment. |
| [ChangeOleObject](./Methods/ChangeOleObject.md) | None | Changes the OLE object with the *InternalId* specified in OLE object data. |
| [ChangeOleObjects](./Methods/ChangeOleObjects.md) | None | Changes multiple OLE objects with the *InternalIds* specified in OLE object data. |
| [CoAuthoringChatSendMessage](./Methods/CoAuthoringChatSendMessage.md) | None | Sends a message to the co-authoring chat. |
| [ConvertDocument](./Methods/ConvertDocument.md) | string | Converts a document to Markdown or HTML text. |
| [EditOleObject](./Methods/EditOleObject.md) | None | Edits an OLE object in the document. |
| [EndAction](./Methods/EndAction.md) | None | Specifies the end action for long operations. |
| [FocusEditor](./Methods/FocusEditor.md) | None | Returns focus to the editor. |
| [GetAllAddinFields](./Methods/GetAllAddinFields.md) | [AddinFieldData](./Enumeration/AddinFieldData.md)[] | Returns all addin fields from the current document. |
| [GetAllComments](./Methods/GetAllComments.md) | [comment](./Enumeration/comment.md)[] | Returns all the comments from the document. |
| [GetAllContentControls](./Methods/GetAllContentControls.md) | [ContentControl](./Enumeration/ContentControl.md)[] | Returns information about all the content controls that have been added to the page. |
| [GetAllForms](./Methods/GetAllForms.md) | [ContentControl](./Enumeration/ContentControl.md)[] | Returns information about all the forms that have been added to the document. |
| [GetAllOleObjects](./Methods/GetAllOleObjects.md) | [OLEObjectData](./Enumeration/OLEObjectData.md)[] | Returns all OLE object data for objects which can be opened by the specified plugin. |
| [GetCurrentAddinField](./Methods/GetCurrentAddinField.md) | [AddinFieldData](./Enumeration/AddinFieldData.md) \| null \| undefined | Returns the current addin field from the document. |
| [GetCurrentBookmark](./Methods/GetCurrentBookmark.md) | string \| null | Returns the current bookmark. |
| [GetCurrentContentControl](./Methods/GetCurrentContentControl.md) | string | Returns an identifier of the selected content control (i.e. the content control where the mouse cursor is currently positioned). |
| [GetCurrentContentControlPr](./Methods/GetCurrentContentControlPr.md) | [ContentControlProperties](./Enumeration/ContentControlProperties.md) | Returns the current content control properties. |
| [GetCurrentSentence](./Methods/GetCurrentSentence.md) | string | Returns the current sentence. |
| [GetCurrentWord](./Methods/GetCurrentWord.md) | string | Returns the current word. |
| [GetDocumentLang](./Methods/GetDocumentLang.md) | string | Returns the document language. |
| [GetFields](./Methods/GetFields.md) | string[] | Returns all fields as a text. |
| [GetFileHTML](./Methods/GetFileHTML.md) | string | Returns file content in the HTML format. |
| [GetFileToDownload](./Methods/GetFileToDownload.md) | string | Returns the current file to download in the specified format. |
| [GetFontList](./Methods/GetFontList.md) | [FontInfo](./Enumeration/FontInfo.md)[] | Returns the fonts list. |
| [GetFormValue](./Methods/GetFormValue.md) | null \| string \| boolean | Returns a value of the specified form. |
| [GetFormsByTag](./Methods/GetFormsByTag.md) | [ContentControl](./Enumeration/ContentControl.md)[] | Returns information about all the forms that have been added to the document with specified tag. |
| [GetImageDataFromSelection](./Methods/GetImageDataFromSelection.md) | [ImageData](./Enumeration/ImageData.md) \| null \| undefined | Returns the image data from the first of the selected drawings. |
| [GetInstalledPlugins](./Methods/GetInstalledPlugins.md) | [PluginData](./Enumeration/PluginData.md)[] | Returns all the installed plugins. |
| [GetMacros](./Methods/GetMacros.md) | [Macros](./Enumeration/Macros.md) | Returns the document macros. |
| [GetOFormRole](./Methods/GetOFormRole.md) | string | Returns the current role name for the OForm document. |
| [GetRestrictions](./Methods/GetRestrictions.md) | [EditorRestrictions](./Enumeration/EditorRestrictions.md) | Returns the restrictions the editor currently applies to the document. |
| [GetSelectedContent](./Methods/GetSelectedContent.md) | string | Returns the selected content in the specified format. |
| [GetSelectedOleObjects](./Methods/GetSelectedOleObjects.md) | [OLEProperties](./Enumeration/OLEProperties.md)[] | Returns an array of the selected OLE objects. |
| [GetSelectedText](./Methods/GetSelectedText.md) | string | Returns the selected text from the document. |
| [GetSelectionType](./Methods/GetSelectionType.md) | [SelectionType](./Enumeration/SelectionType.md) | Returns the type of the current selection. |
| [GetToolbarDisableReasons](./Methods/GetToolbarDisableReasons.md) | string[] | Returns the reasons why the editor toolbar is disabled, the same as the onChangeToolbarDisableReasons event passes. |
| [GetVBAMacros](./Methods/GetVBAMacros.md) | string \| null | Returns all VBA macros from the document. |
| [GetVersion](./Methods/GetVersion.md) | string | Returns the editor version. |
| [InputText](./Methods/InputText.md) | None | Inserts text into the document. |
| [InsertAndReplaceContentControls](./Methods/InsertAndReplaceContentControls.md) | [ContentControlProperties](./Enumeration/ContentControlProperties.md)[] | Inserts the content control containing data. |
| [InsertOleObject](./Methods/InsertOleObject.md) | None | Inserts the OLE object at the current document position. |
| [InstallPlugin](./Methods/InstallPlugin.md) | object | Installs a plugin using the specified plugin config. |
| [IsEditingPdfForm](./Methods/IsEditingPdfForm.md) | boolean | Checks if the document is in the editing PDF form mode. |
| [IsFillingForm](./Methods/IsFillingForm.md) | boolean | Checks if the document is in the filling form mode. |
| [IsFillingPdfForm](./Methods/IsFillingPdfForm.md) | boolean | Checks if the document is in the filling PDF form mode. |
| [IsFormSigned](./Methods/IsFormSigned.md) | boolean | Checks whether the specified form has been digitally signed. |
| [MouseMoveWindow](./Methods/MouseMoveWindow.md) | None | Sends an event to the plugin when the mouse button is moved inside the plugin iframe. |
| [MouseUpWindow](./Methods/MouseUpWindow.md) | None | Sends an event to the plugin when the mouse button is released inside the plugin iframe. |
| [MoveCursorOutsideField](./Methods/MoveCursorOutsideField.md) | None | Moves the cursor outside a field to the position before or after it. |
| [MoveCursorToAnnotationRange](./Methods/MoveCursorToAnnotationRange.md) | None | Moves the cursor to the beginning or end of the specified annotation range without selecting it. |
| [MoveCursorToContentControl](./Methods/MoveCursorToContentControl.md) | None | Moves a cursor to the specified content control. |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | None | Moves a cursor to the end of the current editing area (document body, footer/header, footnote, or autoshape). |
| [MoveCursorToField](./Methods/MoveCursorToField.md) | None | Moves the cursor to the beginning or end of a field. |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | None | Moves a cursor to the beginning of the current editing area (document body, footer/header, footnote, or autoshape). |
| [MoveToComment](./Methods/MoveToComment.md) | None | Moves a cursor to the specified comment. |
| [MoveToNextReviewChange](./Methods/MoveToNextReviewChange.md) | None | Navigates through the review changes. |
| [MoveToReviewChange](./Methods/MoveToReviewChange.md) | None | Moves a cursor to the specified review change. |
| [OnDropEvent](./Methods/OnDropEvent.md) | None | Implements the external drag&drop emulation. |
| [OnEncryption](./Methods/OnEncryption.md) | None | Encrypts the document. |
| [OpenFile](./Methods/OpenFile.md) | None | Opens a file with fields. |
| [PasteHtml](./Methods/PasteHtml.md) | None | Pastes text in the HTML format into the document. |
| [PasteText](./Methods/PasteText.md) | None | Pastes text into the document. |
| [PutImageDataToSelection](./Methods/PutImageDataToSelection.md) | None | Replaces the first selected drawing with the image specified in the parameters. |
| [Redo](./Methods/Redo.md) | None | Reverts the user's last undone action. |
| [RejectReviewChange](./Methods/RejectReviewChange.md) | None | Rejects the specified review change. |
| [RejectReviewChanges](./Methods/RejectReviewChanges.md) | None | Rejects review changes. |
| [RemoveAddinField](./Methods/RemoveAddinField.md) | None | Removes the specified add-in field. |
| [RemoveAnnotationRange](./Methods/RemoveAnnotationRange.md) | None | Remove a specific annotation range from the document. |
| [RemoveComments](./Methods/RemoveComments.md) | None | Removes the specified comments. |
| [RemoveContentControl](./Methods/RemoveContentControl.md) | [ContentControlParentPr](./Enumeration/ContentControlParentPr.md) | Removes the currently selected content control retaining all its contents. |
| [RemoveContentControls](./Methods/RemoveContentControls.md) | None | Removes several content controls. |
| [RemoveFieldWrapper](./Methods/RemoveFieldWrapper.md) | None | Removes a field wrapper, leaving only the field content. |
| [RemoveOleObject](./Methods/RemoveOleObject.md) | None | Removes the OLE object from the document by its internal ID. |
| [RemoveOleObjects](./Methods/RemoveOleObjects.md) | None | Removes several OLE objects from the document by their internal IDs. |
| [RemovePlugin](./Methods/RemovePlugin.md) | object | Removes a plugin with the specified GUID. |
| [RemoveSelectedContent](./Methods/RemoveSelectedContent.md) | None | Removes the selected content from the document. |
| [ReplaceCurrentSentence](./Methods/ReplaceCurrentSentence.md) | None | Replaces the current sentence with the specified string. |
| [ReplaceCurrentWord](./Methods/ReplaceCurrentWord.md) | None | Replaces the current word with the specified string. |
| [ReplaceTextSmart](./Methods/ReplaceTextSmart.md) | boolean | Replaces each paragraph (or text in cell) in the select with the corresponding text from an array of strings. |
| [ResolveComments](./Methods/ResolveComments.md) | None | Resolves the specified comments. |
| [SearchAndReplace](./Methods/SearchAndReplace.md) | number | Finds and replaces the text. |
| [SearchNext](./Methods/SearchNext.md) | boolean | Finds and selects the next occurrence of the text starting at the current position. |
| [SelectAddinField](./Methods/SelectAddinField.md) | None | Selects the specified add-in field. |
| [SelectAnnotationRange](./Methods/SelectAnnotationRange.md) | None | Selects text in a document using a given annotation. |
| [SelectContentControl](./Methods/SelectContentControl.md) | None | Selects the specified content control. |
| [SelectOleObject](./Methods/SelectOleObject.md) | None | Selects the specified OLE object. |
| [SetButtonDisabled](./Methods/SetButtonDisabled.md) | None | Enables or disables the modal plugin footer button by index. |
| [SetDisplayModeInReview](./Methods/SetDisplayModeInReview.md) | None | Sets the display mode for track changes. |
| [SetEditingRestrictions](./Methods/SetEditingRestrictions.md) | None | Sets the document editing restrictions. |
| [SetFormValue](./Methods/SetFormValue.md) | None | Sets a value to the specified form. |
| [SetMacros](./Methods/SetMacros.md) | None | Sets macros to the document. |
| [SetParagraphHtml](./Methods/SetParagraphHtml.md) | None | Replaces all content of the specified paragraph with the content parsed from the given HTML string. |
| [SetPluginsOptions](./Methods/SetPluginsOptions.md) | None | Configures plugins from an external source. |
| [SetProperties](./Methods/SetProperties.md) | None | Sets the properties to the document. |
| [SetRangeHtml](./Methods/SetRangeHtml.md) | None | Replaces a part of the specified paragraph with the content parsed from the given HTML string. |
| [ShowButton](./Methods/ShowButton.md) | None | Shows or hides buttons in the header. |
| [ShowError](./Methods/ShowError.md) | None | Shows an error/warning message. |
| [ShowInputHelper](./Methods/ShowInputHelper.md) | None | Shows the input helper. |
| [StartAction](./Methods/StartAction.md) | None | Specifies the start action for long operations. |
| [UnShowInputHelper](./Methods/UnShowInputHelper.md) | None | Unshows the input helper. |
| [Undo](./Methods/Undo.md) | None | Undoes the user's last action. |
| [UpdateAddinFields](./Methods/UpdateAddinFields.md) | None | Updates the addin fields with the specified data. |
| [UpdatePlugin](./Methods/UpdatePlugin.md) | object | Updates a plugin using the specified plugin config. |

## Events

The following table lists the available events.

| Event | Description |
| ----- | ----------- |
| [onAddComment](./Events/onAddComment.md) | The function called when a comment is added to the document with the [AddComment](./../../../../docs/plugins/interacting-with-editors/document-api/Methods/AddComment.md) method. |
| [onBlurAnnotation](./Events/onBlurAnnotation.md) | The function called when an annotation loses focus. |
| [onBlurContentControl](./Events/onBlurContentControl.md) | The function called to show which content control has been blurred. |
| [onChangeCommentData](./Events/onChangeCommentData.md) | The function called when the specified comment is changed with the [ChangeComment](./../../../../docs/plugins/interacting-with-editors/document-api/Methods/ChangeComment.md) method. |
| [onChangeContentControl](./Events/onChangeContentControl.md) | The function called to show which content control has been changed. |
| [onChangeCurrentPage](./Events/onChangeCurrentPage.md) | The function called when the current page has changed. |
| [onChangeRestrictions](./Events/onChangeRestrictions.md) | The function called when the restrictions in the editor are changed. |
| [onChangeToolbarDisableReasons](./Events/onChangeToolbarDisableReasons.md) | The function called when the list of reasons for disabling the editor toolbar changes. |
| [onClick](./Events/onClick.md) | The function called when the user clicks the element. |
| [onClickAnnotation](./Events/onClickAnnotation.md) | The function called when the user clicks an annotation. |
| [onDocumentContentReady](./Events/onDocumentContentReady.md) | The function called when the document is completely loaded. |
| [onEnableMouseEvent](./Events/onEnableMouseEvent.md) | The function called to turn the mouse or touchpad events on/off. |
| [onExternalMouseUp](./Events/onExternalMouseUp.md) | The function called when the mouse button is released outside the plugin iframe. |
| [onFloatActionButtonClick](./Events/onFloatActionButtonClick.md) | The function called when the floating action button has been clicked. |
| [onFocusAnnotation](./Events/onFocusAnnotation.md) | The function called when an annotation receives focus. |
| [onFocusContentControl](./Events/onFocusContentControl.md) | The function called to show which content control has been focused. |
| [onHideContentControlTrack](./Events/onHideContentControlTrack.md) | The function called when the content control loses focus in the document. |
| [onInsertOleObjects](./Events/onInsertOleObjects.md) | The function called when one or more OLE objects are inserted into the document. |
| [onParagraphText](./Events/onParagraphText.md) | The function called when the paragraph text is updated in the document. |
| [onRemoveComment](./Events/onRemoveComment.md) | The function called when the specified comment is removed with the [RemoveComments](./../../../../docs/plugins/interacting-with-editors/document-api/Methods/RemoveComments.md) method. |
| [onReviewOutlineUpdate](./Events/onReviewOutlineUpdate.md) | The function called when the common list of review changes and comments is updated. Each time the plugin subscribes to this event, it is called with the whole current list: the "Clear" update followed by the "Add" updates. |
| [onShowContentControlTrack](./Events/onShowContentControlTrack.md) | The function called when the content control receives focus and its track appears. |
| [onSubmitForm](./Events/onSubmitForm.md) | The function called when the user clicks the "Complete & Submit" button. |
| [onTargetPositionChanged](./Events/onTargetPositionChanged.md) | The function called when the target position in the editor is changed. |

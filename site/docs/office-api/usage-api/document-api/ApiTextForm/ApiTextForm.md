# ApiTextForm

Class representing a document text field.

ApiTextForm is a subclass of [ApiFormBase](../ApiFormBase/ApiFormBase.md).

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| Value | string | Returns or sets the current text value of the text form. |

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [Clear](./Methods/Clear.md) | boolean | Clears the current form. |
| [Copy](./Methods/Copy.md) | [ApiForm](../Enumeration/ApiForm.md) \| null \| undefined | Copies the current form (copies with the shape if it exists). |
| [Delete](./Methods/Delete.md) | boolean | Removes a form and its content. |
| [GetAllowedSymbols](./Methods/GetAllowedSymbols.md) | string | Returns the allowed symbols for the current text field. |
| [GetBackgroundColor](./Methods/GetBackgroundColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the background color of the current form. |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the border color of the current form. |
| [GetCharactersLimit](./Methods/GetCharactersLimit.md) | number | Returns a limit of the text field characters. |
| [GetClassType](./Methods/GetClassType.md) | "textForm" | Returns a type of the ApiTextForm class. |
| [GetFormKey](./Methods/GetFormKey.md) | string | Returns the current form key. |
| [GetFormType](./Methods/GetFormType.md) | [FormType](../Enumeration/FormType.md) | Returns a type of the current form. |
| [GetFormat](./Methods/GetFormat.md) | [TextFormFormat](../Enumeration/TextFormFormat.md) | Returns the format of the current text field. |
| [GetId](./Methods/GetId.md) | number | Returns a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) method. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current form. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened. To get the ID which is saved to the file, use the [ApiFormBase#GetId](../ApiFormBase/Methods/GetId.md) method. |
| [GetLock](./Methods/GetLock.md) | boolean | Returns the lock state of the current form. |
| [GetParent](./Methods/GetParent.md) | [ParagraphLikeContainer](../Enumeration/ParagraphLikeContainer.md) \| null \| undefined | Returns the parent element (a paragraph or an inline content control) that directly contains the current form. |
| [GetPlaceholderText](./Methods/GetPlaceholderText.md) | string | Returns the placeholder text from the current form. |
| [GetPosInParent](./Methods/GetPosInParent.md) | Number | Returns the position (index) of the current form within its parent element. |
| [GetRole](./Methods/GetRole.md) | string | Returns the role of the current form. |
| [GetTag](./Methods/GetTag.md) | string | Returns the tag attribute for the current form. |
| [GetText](./Methods/GetText.md) | string | Returns the text from the current form. |
| [GetTextPr](./Methods/GetTextPr.md) | [ApiTextPr](../ApiTextPr/ApiTextPr.md) | Returns the text properties from the current form. |
| [GetTipText](./Methods/GetTipText.md) | string | Returns the tip text of the current form. |
| [GetValue](./Methods/GetValue.md) | string | Returns the current text value of the text form. |
| [GetWrapperShape](./Methods/GetWrapperShape.md) | [ApiShape](../ApiShape/ApiShape.md) \| null \| undefined | Returns a shape in which the form is placed to control the position and size of the fixed size form frame. |
| [IsAutoFit](./Methods/IsAutoFit.md) | boolean | Checks if the text field content is autofit, i.e. whether the font size adjusts to the size of the fixed size form. |
| [IsComb](./Methods/IsComb.md) | boolean | Checks if the text field is a comb of characters with the same cell width. |
| [IsFilled](./Methods/IsFilled.md) | boolean | Checks if the current form is filled. |
| [IsFixed](./Methods/IsFixed.md) | boolean | Checks if the current form is fixed size. |
| [IsMultiline](./Methods/IsMultiline.md) | boolean | Checks if the current text field is multiline. |
| [IsRequired](./Methods/IsRequired.md) | boolean | Checks if the current form is required. |
| [MoveCursorOutside](./Methods/MoveCursorOutside.md) | boolean | Places a cursor before/after the current form. |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | Moves the cursor to the end of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method. |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | Moves the cursor to the start of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method. |
| [SetAllowedSymbols](./Methods/SetAllowedSymbols.md) | boolean | Sets the allowed symbols for the current text field. |
| [SetAutoFit](./Methods/SetAutoFit.md) | boolean | Specifies if the text field content should be autofit, i.e. whether the font size adjusts to the size of the fixed size form. |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | Sets the background color to the current form. |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | Sets the border color to the current form. |
| [SetCellWidth](./Methods/SetCellWidth.md) | boolean | Sets the cell width to the applied comb of characters. |
| [SetCharactersLimit](./Methods/SetCharactersLimit.md) | boolean | Sets a limit to the text field characters. |
| [SetComb](./Methods/SetComb.md) | boolean | Specifies if the text field should be a comb of characters with the same cell width. |
| [SetFormKey](./Methods/SetFormKey.md) | boolean | Sets a key to the current form. |
| [SetFormat](./Methods/SetFormat.md) | boolean | Sets the format for the current text field. Returns false and keeps the current format if the format type is unknown, the mask is empty, or the regular expression is invalid. |
| [SetId](./Methods/SetId.md) | boolean | Specifies a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) method. |
| [SetLock](./Methods/SetLock.md) | boolean | Sets the lock state of the current form. |
| [SetMultiline](./Methods/SetMultiline.md) | boolean | Specifies if the current text field should be miltiline. |
| [SetPlaceholderText](./Methods/SetPlaceholderText.md) | boolean | Sets the placeholder text to the current form. |
| [SetRequired](./Methods/SetRequired.md) | boolean | Specifies if the current form should be required. |
| [SetRole](./Methods/SetRole.md) | boolean | Sets the role to the current form. |
| [SetTag](./Methods/SetTag.md) | boolean | Sets the tag attribute to the current form. |
| [SetText](./Methods/SetText.md) | boolean | Sets the text to the current text field. Returns false and keeps the current text if the text does not match the field format or the allowed symbols. |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | Sets the text properties to the current form. |
| [SetTipText](./Methods/SetTipText.md) | boolean | Sets the tip text to the current form. |
| [SetValue](./Methods/SetValue.md) | boolean | Sets the text value of the text form. |
| [ToFixed](./Methods/ToFixed.md) | boolean | Converts the current form to a fixed size form. |
| [ToInline](./Methods/ToInline.md) | boolean | Converts the current form to an inline form. |

# ApiCheckBoxForm

Class representing a document checkbox / radio button.

ApiCheckBoxForm is a subclass of [ApiFormBase](../ApiFormBase/ApiFormBase.md).

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| GroupValue | string | Returns or sets the choice name of the currently selected radio button in the group. |
| Value | boolean | Returns or sets the current state of the checkbox form. |

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [Clear](./Methods/Clear.md) | boolean | Clears the current form. |
| [Copy](./Methods/Copy.md) | [ApiForm](../Enumeration/ApiForm.md) \| null \| undefined | Copies the current form (copies with the shape if it exists). |
| [Delete](./Methods/Delete.md) | boolean | Removes a form and its content. |
| [GetBackgroundColor](./Methods/GetBackgroundColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the background color of the current form. |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the border color of the current form. |
| [GetChoiceName](./Methods/GetChoiceName.md) | string | Returns the choice name of the current radio button. |
| [GetClassType](./Methods/GetClassType.md) | "checkBoxForm" | Returns a type of the ApiCheckBoxForm class. |
| [GetFormKey](./Methods/GetFormKey.md) | string | Returns the current form key. |
| [GetFormType](./Methods/GetFormType.md) | [FormType](../Enumeration/FormType.md) | Returns a type of the current form. |
| [GetGroupValue](./Methods/GetGroupValue.md) | string | Returns the choice name of the currently selected radio button in the group. |
| [GetId](./Methods/GetId.md) | number | Returns a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) method. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current form. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened. To get the ID which is saved to the file, use the [ApiFormBase#GetId](../ApiFormBase/Methods/GetId.md) method. |
| [GetLabel](./Methods/GetLabel.md) | string | Returns the label of the current check box. |
| [GetLock](./Methods/GetLock.md) | boolean | Returns the lock state of the current form. |
| [GetParent](./Methods/GetParent.md) | [ParagraphLikeContainer](../Enumeration/ParagraphLikeContainer.md) \| null \| undefined | Returns the parent element (a paragraph or an inline content control) that directly contains the current form. |
| [GetPlaceholderText](./Methods/GetPlaceholderText.md) | string | Returns the placeholder text from the current form. |
| [GetPosInParent](./Methods/GetPosInParent.md) | Number | Returns the position (index) of the current form within its parent element. |
| [GetRadioGroup](./Methods/GetRadioGroup.md) | string | Returns the radio group key if the current checkbox is a radio button. |
| [GetRole](./Methods/GetRole.md) | string | Returns the role of the current form. |
| [GetTag](./Methods/GetTag.md) | string | Returns the tag attribute for the current form. |
| [GetText](./Methods/GetText.md) | string | Returns the text from the current form. |
| [GetTextPr](./Methods/GetTextPr.md) | [ApiTextPr](../ApiTextPr/ApiTextPr.md) | Returns the text properties from the current form. |
| [GetTipText](./Methods/GetTipText.md) | string | Returns the tip text of the current form. |
| [GetValue](./Methods/GetValue.md) | boolean | Returns the current state of the checkbox form as a boolean value. |
| [GetWrapperShape](./Methods/GetWrapperShape.md) | [ApiShape](../ApiShape/ApiShape.md) \| null \| undefined | Returns a shape in which the form is placed to control the position and size of the fixed size form frame. |
| [IsChecked](./Methods/IsChecked.md) | boolean | Returns the state of the current checkbox (checked or not). |
| [IsFilled](./Methods/IsFilled.md) | boolean | Checks if the current form is filled. |
| [IsFixed](./Methods/IsFixed.md) | boolean | Checks if the current form is fixed size. |
| [IsRadioButton](./Methods/IsRadioButton.md) | boolean | Checks if the current checkbox is a radio button. |
| [IsRequired](./Methods/IsRequired.md) | boolean | Checks if the current form is required. |
| [MoveCursorOutside](./Methods/MoveCursorOutside.md) | boolean | Places a cursor before/after the current form. |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | Moves the cursor to the end of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method. |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | Moves the cursor to the start of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method. |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | Sets the background color to the current form. |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | Sets the border color to the current form. |
| [SetChecked](./Methods/SetChecked.md) | boolean | Checks the current checkbox. |
| [SetChoiceName](./Methods/SetChoiceName.md) | boolean | Sets the choice name for the current radio button. |
| [SetFormKey](./Methods/SetFormKey.md) | boolean | Sets a key to the current form. |
| [SetGroupValue](./Methods/SetGroupValue.md) | boolean | Selects the radio button with the specified choice name in the group. |
| [SetId](./Methods/SetId.md) | boolean | Specifies a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) method. |
| [SetLabel](./Methods/SetLabel.md) | boolean | Sets the label for the current check box. |
| [SetLock](./Methods/SetLock.md) | boolean | Sets the lock state of the current form. |
| [SetPlaceholderText](./Methods/SetPlaceholderText.md) | boolean | Sets the placeholder text to the current form. |
| [SetRadioGroup](./Methods/SetRadioGroup.md) | boolean | Sets the radio group key to the current radio button. |
| [SetRequired](./Methods/SetRequired.md) | boolean | Specifies if the current form should be required. |
| [SetRole](./Methods/SetRole.md) | boolean | Sets the role to the current form. |
| [SetTag](./Methods/SetTag.md) | boolean | Sets the tag attribute to the current form. |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | Sets the text properties to the current form. |
| [SetTipText](./Methods/SetTipText.md) | boolean | Sets the tip text to the current form. |
| [SetValue](./Methods/SetValue.md) | boolean | Sets the state of the checkbox form. |
| [ToFixed](./Methods/ToFixed.md) | boolean | Converts the current form to a fixed size form. |
| [ToInline](./Methods/ToInline.md) | boolean | Converts the current form to an inline form. |

# ApiPictureForm

Class representing a document picture form.

ApiPictureForm is a subclass of [ApiFormBase](../ApiFormBase/ApiFormBase.md).

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| Value | string | Returns or sets the current image of the picture form as a base64 encoded string. |

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [Clear](./Methods/Clear.md) | boolean | Clears the current form. |
| [Copy](./Methods/Copy.md) | [ApiForm](../Enumeration/ApiForm.md) \| null \| undefined | Copies the current form (copies with the shape if it exists). |
| [Delete](./Methods/Delete.md) | boolean | Removes a form and its content. |
| [GetBackgroundColor](./Methods/GetBackgroundColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the background color of the current form. |
| [GetBorderColor](./Methods/GetBorderColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the border color of the current form. |
| [GetClassType](./Methods/GetClassType.md) | "pictureForm" | Returns a type of the ApiPictureForm class. |
| [GetFormKey](./Methods/GetFormKey.md) | string | Returns the current form key. |
| [GetFormType](./Methods/GetFormType.md) | [FormType](../Enumeration/FormType.md) | Returns a type of the current form. |
| [GetId](./Methods/GetId.md) | number | Returns a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) method. |
| [GetImage](./Methods/GetImage.md) | [Base64Img](../Enumeration/Base64Img.md) | Returns an image in the base64 format from the current picture form. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current form. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened. To get the ID which is saved to the file, use the [ApiFormBase#GetId](../ApiFormBase/Methods/GetId.md) method. |
| [GetLock](./Methods/GetLock.md) | boolean | Returns the lock state of the current form. |
| [GetParent](./Methods/GetParent.md) | [ParagraphLikeContainer](../Enumeration/ParagraphLikeContainer.md) \| null \| undefined | Returns the parent element (a paragraph or an inline content control) that directly contains the current form. |
| [GetPicturePosition](./Methods/GetPicturePosition.md) | [percentage](../Enumeration/percentage.md)[] | Returns the picture position inside the current form. |
| [GetPlaceholderText](./Methods/GetPlaceholderText.md) | string | Returns the placeholder text from the current form. |
| [GetPosInParent](./Methods/GetPosInParent.md) | Number | Returns the position (index) of the current form within its parent element. |
| [GetRole](./Methods/GetRole.md) | string | Returns the role of the current form. |
| [GetScaleFlag](./Methods/GetScaleFlag.md) | [ScaleFlag](../Enumeration/ScaleFlag.md) | Returns the current scaling condition of the picture form. |
| [GetTag](./Methods/GetTag.md) | string | Returns the tag attribute for the current form. |
| [GetText](./Methods/GetText.md) | string | Returns the text from the current form. |
| [GetTextPr](./Methods/GetTextPr.md) | [ApiTextPr](../ApiTextPr/ApiTextPr.md) | Returns the text properties from the current form. |
| [GetTipText](./Methods/GetTipText.md) | string | Returns the tip text of the current form. |
| [GetValue](./Methods/GetValue.md) | string | Returns the current image of the picture form as a base64 encoded string. |
| [GetWrapperShape](./Methods/GetWrapperShape.md) | [ApiShape](../ApiShape/ApiShape.md) \| null \| undefined | Returns a shape in which the form is placed to control the position and size of the fixed size form frame. |
| [IsFilled](./Methods/IsFilled.md) | boolean | Checks if the current form is filled. |
| [IsFixed](./Methods/IsFixed.md) | boolean | Checks if the current form is fixed size. |
| [IsLockAspectRatio](./Methods/IsLockAspectRatio.md) | boolean | Checks if the aspect ratio of the current picture form is locked or not. |
| [IsRequired](./Methods/IsRequired.md) | boolean | Checks if the current form is required. |
| [IsRespectBorders](./Methods/IsRespectBorders.md) | boolean | Checks if the form border width is respected or not. |
| [MoveCursorOutside](./Methods/MoveCursorOutside.md) | boolean | Places a cursor before/after the current form. |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | Moves the cursor to the end of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method. |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | Moves the cursor to the start of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method. |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | Sets the background color to the current form. |
| [SetBorderColor](./Methods/SetBorderColor.md) | boolean | Sets the border color to the current form. |
| [SetFormKey](./Methods/SetFormKey.md) | boolean | Sets a key to the current form. |
| [SetId](./Methods/SetId.md) | boolean | Specifies a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../ApiFormBase/Methods/GetInternalId.md) method. |
| [SetImage](./Methods/SetImage.md) | boolean | Sets an image to the current picture form. |
| [SetLock](./Methods/SetLock.md) | boolean | Sets the lock state of the current form. |
| [SetLockAspectRatio](./Methods/SetLockAspectRatio.md) | boolean | Locks the aspect ratio of the current picture form. |
| [SetPicturePosition](./Methods/SetPicturePosition.md) | boolean | Sets the picture position inside the current form: |
| [SetPlaceholderText](./Methods/SetPlaceholderText.md) | boolean | Sets the placeholder text to the current form. |
| [SetRequired](./Methods/SetRequired.md) | boolean | Specifies if the current form should be required. |
| [SetRespectBorders](./Methods/SetRespectBorders.md) | boolean | Respects the form border width when scaling the image. |
| [SetRole](./Methods/SetRole.md) | boolean | Sets the role to the current form. |
| [SetScaleFlag](./Methods/SetScaleFlag.md) | boolean | Sets the scaling condition to the current picture form. |
| [SetTag](./Methods/SetTag.md) | boolean | Sets the tag attribute to the current form. |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | Sets the text properties to the current form. |
| [SetTipText](./Methods/SetTipText.md) | boolean | Sets the tip text to the current form. |
| [SetValue](./Methods/SetValue.md) | boolean | Sets an image to the picture form. |
| [ToFixed](./Methods/ToFixed.md) | boolean | Converts the current form to a fixed size form. |
| [ToInline](./Methods/ToInline.md) | boolean | Converts the current form to an inline form. |

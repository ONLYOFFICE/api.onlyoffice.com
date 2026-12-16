# ApiTextField

Class representing a text field.

ApiTextField is a subclass of [ApiBaseField](../ApiBaseField/ApiBaseField.md).

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddWidget](./Methods/AddWidget.md) | [ApiWidget](../Enumeration/ApiWidget.md) \| null \| undefined | Adds new widget - visual representation for field |
| [ClearFormat](./Methods/ClearFormat.md) | boolean | Clears format of field. |
| [Delete](./Methods/Delete.md) | boolean | Removes field from document. |
| [GetAllWidgets](./Methods/GetAllWidgets.md) | [ApiWidget](../Enumeration/ApiWidget.md)[] | Gets array with widgets of the current field. |
| [GetCharLimit](./Methods/GetCharLimit.md) | number | Gets the text field character limit. |
| [GetClassType](./Methods/GetClassType.md) | "textField" | Returns a type of the ApiTextField class. |
| [GetFormattedValue](./Methods/GetFormattedValue.md) | string | Gets formatted value of a field. |
| [GetFullName](./Methods/GetFullName.md) | string | Gets field full name. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current field. |
| [GetPartialName](./Methods/GetPartialName.md) | string | Gets field partial name. |
| [GetPlaceholder](./Methods/GetPlaceholder.md) | string | Gets text field placeholder. |
| [GetRegularExp](./Methods/GetRegularExp.md) | string \| null \| undefined | Gets text widget regular validate expression. |
| [GetRole](./Methods/GetRole.md) | string | Returns the role of the current field. If the field isn't attached to any role explicitly, the default role name is returned. |
| [GetTooltip](./Methods/GetTooltip.md) | string \| null \| undefined | Gets field tooltip |
| [GetValue](./Methods/GetValue.md) | string \| string[] | Gets field value |
| [IsComb](./Methods/IsComb.md) | boolean | Checks if the text field uses comb formatting. |
| [IsMultiline](./Methods/IsMultiline.md) | boolean | Checks if text field is multiline. |
| [IsReadOnly](./Methods/IsReadOnly.md) | boolean | Checks if field is read only |
| [IsRequired](./Methods/IsRequired.md) | boolean | Checks if field is required |
| [IsScrollLongText](./Methods/IsScrollLongText.md) | boolean | Checks if text field can scroll long text. |
| [SetCharLimit](./Methods/SetCharLimit.md) | boolean | Sets the text field character limit. |
| [SetComb](./Methods/SetComb.md) | boolean | Sets whether the text field uses comb formatting. |
| [SetDateFormat](./Methods/SetDateFormat.md) | boolean | Sets date format for field. |
| [SetFullName](./Methods/SetFullName.md) | boolean | Sets new field name if possible. |
| [SetMask](./Methods/SetMask.md) | boolean | Sets the input mask for entered text. |
| [SetMultiline](./Methods/SetMultiline.md) | boolean | Sets text field multiline prop. |
| [SetNumberFormat](./Methods/SetNumberFormat.md) | boolean | Sets number format for field. |
| [SetPartialName](./Methods/SetPartialName.md) | boolean | Sets new field partial name. |
| [SetPercentageFormat](./Methods/SetPercentageFormat.md) | boolean | Sets percentage format for field. |
| [SetPlaceholder](./Methods/SetPlaceholder.md) | boolean | Sets text field placeholder. |
| [SetReadOnly](./Methods/SetReadOnly.md) | boolean | Sets field read only |
| [SetRegularExp](./Methods/SetRegularExp.md) | boolean | Sets regular expression validate string for field. |
| [SetRequired](./Methods/SetRequired.md) | boolean | Sets field required |
| [SetRole](./Methods/SetRole.md) | boolean | Sets the role to the current field. The role must be added to the document beforehand with the [ApiFormRoles#Add](../ApiFormRoles/Methods/Add.md) method. |
| [SetScrollLongText](./Methods/SetScrollLongText.md) | boolean | Sets whether the text field can scroll long text. |
| [SetSpecialFormat](./Methods/SetSpecialFormat.md) | boolean | Sets special format for field. |
| [SetTimeFormat](./Methods/SetTimeFormat.md) | boolean | Sets time format for field. |
| [SetTooltip](./Methods/SetTooltip.md) | boolean | Sets field tooltip |
| [SetValidateRange](./Methods/SetValidateRange.md) | boolean | Sets validate range for field. |
| [SetValue](./Methods/SetValue.md) | boolean | Sets field value |

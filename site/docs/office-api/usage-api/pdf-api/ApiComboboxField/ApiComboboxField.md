# ApiComboboxField

Class representing a combobox field.

ApiComboboxField is a subclass of [ApiBaseListField](../ApiBaseListField/ApiBaseListField.md).

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddOption](./Methods/AddOption.md) | boolean | Adds new option to list options. |
| [AddWidget](./Methods/AddWidget.md) | [ApiWidget](../Enumeration/ApiWidget.md) \| null \| undefined | Adds new widget - visual representation for field |
| [ClearFormat](./Methods/ClearFormat.md) | boolean | Clears format of field. |
| [Delete](./Methods/Delete.md) | boolean | Removes field from document. |
| [GetAllWidgets](./Methods/GetAllWidgets.md) | [ApiWidget](../Enumeration/ApiWidget.md)[] | Gets array with widgets of the current field. |
| [GetClassType](./Methods/GetClassType.md) | "comboboxField" | Returns a type of the ApiComboboxField class. |
| [GetFormattedValue](./Methods/GetFormattedValue.md) | string | Gets formatted value of a field. |
| [GetFullName](./Methods/GetFullName.md) | string | Gets field full name. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current field. |
| [GetOption](./Methods/GetOption.md) | [ListOption](../Enumeration/ListOption.md) | Gets option from list options. |
| [GetOptions](./Methods/GetOptions.md) | [ListOption](../Enumeration/ListOption.md)[] | Gets all options from list options. |
| [GetPartialName](./Methods/GetPartialName.md) | string | Gets field partial name. |
| [GetPlaceholder](./Methods/GetPlaceholder.md) | string | Gets combobox field placeholder. |
| [GetRegularExp](./Methods/GetRegularExp.md) | string \| null \| undefined | Gets regular expression validate string of field. |
| [GetRole](./Methods/GetRole.md) | string | Returns the role of the current field. If the field isn't attached to any role explicitly, the default role name is returned. |
| [GetTooltip](./Methods/GetTooltip.md) | string \| null \| undefined | Gets field tooltip |
| [GetValue](./Methods/GetValue.md) | string \| string[] | Gets field value |
| [GetValueIndexes](./Methods/GetValueIndexes.md) | number[] | Gets selected value indexes. |
| [IsCommitOnSelChange](./Methods/IsCommitOnSelChange.md) | boolean | Checks if field can commit on selection change. |
| [IsEditable](./Methods/IsEditable.md) | boolean | Checks if field is editable. |
| [IsReadOnly](./Methods/IsReadOnly.md) | boolean | Checks if field is read only |
| [IsRequired](./Methods/IsRequired.md) | boolean | Checks if field is required |
| [MoveOption](./Methods/MoveOption.md) | boolean | Moves option to specified position in list options. |
| [RemoveOption](./Methods/RemoveOption.md) | boolean | Removes option from list options. |
| [SetCommitOnSelChange](./Methods/SetCommitOnSelChange.md) | boolean | Sets whether the field commits changes immediately after selection changes. |
| [SetDateFormat](./Methods/SetDateFormat.md) | boolean | Sets date format for field. |
| [SetEditable](./Methods/SetEditable.md) | boolean | Sets whether custom text can be entered. |
| [SetFullName](./Methods/SetFullName.md) | boolean | Sets new field name if possible. |
| [SetMask](./Methods/SetMask.md) | boolean | Sets mask for field. |
| [SetNumberFormat](./Methods/SetNumberFormat.md) | boolean | Sets number format for field. |
| [SetPartialName](./Methods/SetPartialName.md) | boolean | Sets new field partial name. |
| [SetPercentageFormat](./Methods/SetPercentageFormat.md) | boolean | Sets percentage format for field. |
| [SetPlaceholder](./Methods/SetPlaceholder.md) | boolean | Sets combobox field placeholder. |
| [SetReadOnly](./Methods/SetReadOnly.md) | boolean | Sets field read only |
| [SetRegularExp](./Methods/SetRegularExp.md) | boolean | Sets regular expression validate string for field. |
| [SetRequired](./Methods/SetRequired.md) | boolean | Sets field required |
| [SetRole](./Methods/SetRole.md) | boolean | Sets the role to the current field. The role must be added to the document beforehand with the [ApiFormRoles#Add](../ApiFormRoles/Methods/Add.md) method. |
| [SetSpecialFormat](./Methods/SetSpecialFormat.md) | boolean | Sets special format for field. |
| [SetTimeFormat](./Methods/SetTimeFormat.md) | boolean | Sets time format for field. |
| [SetTooltip](./Methods/SetTooltip.md) | boolean | Sets field tooltip |
| [SetValidateRange](./Methods/SetValidateRange.md) | boolean | Sets validate range for field. |
| [SetValue](./Methods/SetValue.md) | boolean | Sets field value |
| [SetValueIndexes](./Methods/SetValueIndexes.md) | boolean | Sets selected value indexes. |

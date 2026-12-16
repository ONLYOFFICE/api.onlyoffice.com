# ApiRadiobuttonField

Class representing a radiobutton field.

ApiRadiobuttonField is a subclass of [ApiCheckboxField](../ApiCheckboxField/ApiCheckboxField.md).

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddOption](./Methods/AddOption.md) | [ApiCheckboxWidget](../ApiCheckboxWidget/ApiCheckboxWidget.md) | Adds options to checkbox group. |
| [AddWidget](./Methods/AddWidget.md) | [ApiWidget](../Enumeration/ApiWidget.md) \| null \| undefined | Adds new widget - visual representation for field |
| [Delete](./Methods/Delete.md) | boolean | Removes field from document. |
| [GetAllWidgets](./Methods/GetAllWidgets.md) | [ApiWidget](../Enumeration/ApiWidget.md)[] | Gets array with widgets of the current field. |
| [GetClassType](./Methods/GetClassType.md) | "radiobuttonField" | Returns a type of the ApiRadiobuttonField class. |
| [GetFullName](./Methods/GetFullName.md) | string | Gets field full name. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current field. |
| [GetPartialName](./Methods/GetPartialName.md) | string | Gets field partial name. |
| [GetRole](./Methods/GetRole.md) | string | Returns the role of the current field. If the field isn't attached to any role explicitly, the default role name is returned. |
| [GetTooltip](./Methods/GetTooltip.md) | string \| null \| undefined | Gets field tooltip |
| [GetValue](./Methods/GetValue.md) | string \| string[] | Gets field value |
| [IsCheckInUnison](./Methods/IsCheckInUnison.md) | boolean | Checks if field will check in unison. |
| [IsReadOnly](./Methods/IsReadOnly.md) | boolean | Checks if field is read only |
| [IsRequired](./Methods/IsRequired.md) | boolean | Checks if field is required |
| [IsToggleToOff](./Methods/IsToggleToOff.md) | boolean | Checks if the field can be toggled off. |
| [SetCheckInUnison](./Methods/SetCheckInUnison.md) | boolean | Sets field in unison prop. |
| [SetFullName](./Methods/SetFullName.md) | boolean | Sets new field name if possible. |
| [SetPartialName](./Methods/SetPartialName.md) | boolean | Sets new field partial name. |
| [SetReadOnly](./Methods/SetReadOnly.md) | boolean | Sets field read only |
| [SetRequired](./Methods/SetRequired.md) | boolean | Sets field required |
| [SetRole](./Methods/SetRole.md) | boolean | Sets the role to the current field. The role must be added to the document beforehand with the [ApiFormRoles#Add](../ApiFormRoles/Methods/Add.md) method. |
| [SetToggleToOff](./Methods/SetToggleToOff.md) | boolean | Sets whether the checked state can be toggled off. |
| [SetTooltip](./Methods/SetTooltip.md) | boolean | Sets field tooltip |
| [SetValue](./Methods/SetValue.md) | boolean | Sets field value |

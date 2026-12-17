# ApiSignatureField

Class representing a signature field.

ApiSignatureField is a subclass of [ApiButtonField](../ApiButtonField/ApiButtonField.md).

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddWidget](./Methods/AddWidget.md) | [ApiWidget](../Enumeration/ApiWidget.md) \| null \| undefined | Adds new widget - visual representation for field |
| [Delete](./Methods/Delete.md) | boolean | Removes field from document. |
| [GetAllWidgets](./Methods/GetAllWidgets.md) | [ApiWidget](../Enumeration/ApiWidget.md)[] | Gets array with widgets of the current field. |
| [GetClassType](./Methods/GetClassType.md) | "signatureField" | Returns a type of the ApiSignatureField class. |
| [GetFullName](./Methods/GetFullName.md) | string | Gets field full name. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current field. |
| [GetPartialName](./Methods/GetPartialName.md) | string | Gets field partial name. |
| [GetRole](./Methods/GetRole.md) | string | Returns the role of the current field. If the field isn't attached to any role explicitly, the default role name is returned. |
| [GetTooltip](./Methods/GetTooltip.md) | string \| null \| undefined | Gets field tooltip |
| [GetValue](./Methods/GetValue.md) | string | Gets image of the button field |
| [IsReadOnly](./Methods/IsReadOnly.md) | boolean | Checks if field is read only |
| [IsRequired](./Methods/IsRequired.md) | boolean | Checks if field is required |
| [SetFullName](./Methods/SetFullName.md) | boolean | Sets new field name if possible. |
| [SetPartialName](./Methods/SetPartialName.md) | boolean | Sets new field partial name. |
| [SetReadOnly](./Methods/SetReadOnly.md) | boolean | Sets field read only |
| [SetRequired](./Methods/SetRequired.md) | boolean | Sets field required |
| [SetRole](./Methods/SetRole.md) | boolean | Sets the role to the current field. The role must be added to the document beforehand with the [ApiFormRoles#Add](../ApiFormRoles/Methods/Add.md) method. |
| [SetTooltip](./Methods/SetTooltip.md) | boolean | Sets field tooltip |
| [SetValue](./Methods/SetValue.md) | boolean | Sets image for all button field widgets |

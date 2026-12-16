# ApiFormRoles

Class representing a collection of form roles.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [Add](./Methods/Add.md) | boolean | Adds a new form role. |
| [CanFillRole](./Methods/CanFillRole.md) | boolean | Checks if the specified role can be filled now: the role is not filled yet and all the roles that precede it in the filling order are filled. |
| [GetAllRoles](./Methods/GetAllRoles.md) | string[] | Lists all available roles. |
| [GetClassType](./Methods/GetClassType.md) | "formRoles" | Returns a type of the ApiFormRoles class. |
| [GetCount](./Methods/GetCount.md) | number | Returns a number of form roles. |
| [GetRoleColor](./Methods/GetRoleColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| null \| undefined | Returns the color of the specified role. |
| [HaveRole](./Methods/HaveRole.md) | boolean | Checks if a role with the specified name exists. |
| [IsFinal](./Methods/IsFinal.md) | boolean | Checks if the form is final (the form preparation is complete and the form is ready to be filled in by roles). |
| [IsRoleFilled](./Methods/IsRoleFilled.md) | boolean | Checks if the specified role is filled. |
| [MoveDown](./Methods/MoveDown.md) | boolean | Moves a role down in filling order. |
| [MoveUp](./Methods/MoveUp.md) | boolean | Moves a role up in filling order. |
| [Remove](./Methods/Remove.md) | boolean | Removes a role with the specified name. |
| [SetFinal](./Methods/SetFinal.md) | boolean | Marks the form as final (the form preparation is complete and the form is ready to be filled in by roles) or removes this mark. The filled state of the roles is not changed. |
| [SetRoleColor](./Methods/SetRoleColor.md) | boolean | Sets the color for the specified role. |
| [SetRoleFilled](./Methods/SetRoleFilled.md) | boolean | Marks the specified role as filled or not filled, the same way as submitting the form for this role does. When a role is marked as not filled, the information about the user who filled it is cleared. |

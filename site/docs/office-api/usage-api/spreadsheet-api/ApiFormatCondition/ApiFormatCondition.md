# ApiFormatCondition

Class representing a single format condition.

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| AboveBelow | boolean | Returns or sets whether the condition applies above or below the average. |
| AppliesTo | [ApiRange](../ApiRange/ApiRange.md) | Returns the range to which this condition applies. |
| DateOperator | [XlTimePeriods](../Enumeration/XlTimePeriods.md) | Returns or sets the date operator for time period conditions. |
| FillColor | [ApiColor](../ApiColor/ApiColor.md) \| 'No Fill' | Returns or sets the background color of the format condition. |
| Font | [ApiFont](../ApiFont/ApiFont.md) \| null | Returns the font applied by the format condition. |
| Formula1 | string | Returns or sets the first formula used by the format condition. |
| Formula2 | string | Returns or sets the second formula used by the format condition. |
| NumberFormat | string | Returns or sets the number format applied to a cell when the conditional formatting rule evaluates to true. |
| Operator | [XlFormatConditionOperator](../Enumeration/XlFormatConditionOperator.md) | Returns the format condition operator. |
| PTCondition | boolean \| null | Returns true if the rule is applied to a pivot table, otherwise null. |
| Parent | [ApiRange](../ApiRange/ApiRange.md) | Returns the parent range object of the format condition. |
| PercentRank | boolean | Returns or sets whether the rank is percentage-based. |
| Priority | number | Returns or sets the priority of the condition. |
| Rank | number | Returns or sets the rank for top/bottom conditional formatting rules. |
| ScopeType | [XlPivotConditionScope](../Enumeration/XlPivotConditionScope.md) | Returns or sets the scope type for the format condition. |
| StdDev | number | Returns or sets the number of standard deviations for average conditions. |
| StopIfTrue | boolean | Returns or sets whether subsequent conditional formatting rules should be evaluated when this rule evaluates to true. |
| Text | string | Returns or sets the text for text-based conditions. |
| TextOperator | [XlContainsOperator](../Enumeration/XlContainsOperator.md) | Returns or sets the text operator for text-based conditions. |
| Type | [XlFormatConditionType](../Enumeration/XlFormatConditionType.md) | Returns the format condition type. |

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [Delete](./Methods/Delete.md) | None | Deletes the current format condition. |
| [GetAppliesTo](./Methods/GetAppliesTo.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns the range of cells to which the current conditional formatting rule applies. |
| [GetDateOperator](./Methods/GetDateOperator.md) | [XlTimePeriods](../Enumeration/XlTimePeriods.md) \| null | Returns the date operator for time period conditions. |
| [GetFillColor](./Methods/GetFillColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| 'No Fill' | Returns the background color for the format condition. |
| [GetFont](./Methods/GetFont.md) | [ApiFont](../ApiFont/ApiFont.md) \| null | Returns the font applied by the current format condition. |
| [GetFormula1](./Methods/GetFormula1.md) | string | Returns the first formula used by the current conditional formatting rule. |
| [GetFormula2](./Methods/GetFormula2.md) | string | Returns the second formula used by the current conditional formatting rule. |
| [GetNumberFormat](./Methods/GetNumberFormat.md) | string | Returns the number format applied to a cell when the conditional formatting rule evaluates to true. |
| [GetOperator](./Methods/GetOperator.md) | [XlFormatConditionOperator](../Enumeration/XlFormatConditionOperator.md) | Returns the format condition operator. |
| [GetPTCondition](./Methods/GetPTCondition.md) | boolean \| null | Returns whether the conditional formatting rule is applied to a pivot table. |
| [GetParent](./Methods/GetParent.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns the parent range object of the current format condition. |
| [GetPriority](./Methods/GetPriority.md) | number | Returns the priority value of the conditional formatting rule. |
| [GetScopeType](./Methods/GetScopeType.md) | [XlPivotConditionScope](../Enumeration/XlPivotConditionScope.md) | Returns the scope type of the conditional formatting rule. |
| [GetStopIfTrue](./Methods/GetStopIfTrue.md) | boolean | Returns whether the editor will stop evaluating additional formatting rules if this rule evaluates to true. |
| [GetText](./Methods/GetText.md) | string | Returns the text value used in text-based conditional formatting rules. |
| [GetTextOperator](./Methods/GetTextOperator.md) | [XlContainsOperator](../Enumeration/XlContainsOperator.md) \| null | Returns the text operator for text-based conditional formatting rules. |
| [GetType](./Methods/GetType.md) | [XlFormatConditionType](../Enumeration/XlFormatConditionType.md) | Returns the format condition type. |
| [Modify](./Methods/Modify.md) | [ApiFormatCondition](../ApiFormatCondition/ApiFormatCondition.md) \| null | Modifies the current format condition with the specified parameters. |
| [ModifyAppliesToRange](./Methods/ModifyAppliesToRange.md) | None | Sets the cell range to which the current conditional formatting rule applies. |
| [SetBorders](./Methods/SetBorders.md) | None | Sets the border style for the conditional formatting rule. |
| [SetDateOperator](./Methods/SetDateOperator.md) | None | Sets the date operator for time period conditions. |
| [SetFillColor](./Methods/SetFillColor.md) | None | Sets the background color to the format condition with the previously created color object. |
| [SetFirstPriority](./Methods/SetFirstPriority.md) | None | Sets the priority value for the current conditional formatting rule to "1" so that it will be evaluated before all other rules on the worksheet. |
| [SetLastPriority](./Methods/SetLastPriority.md) | None | Sets the evaluation order for the current conditional formatting rule so it is evaluated after all other rules on the worksheet. |
| [SetNumberFormat](./Methods/SetNumberFormat.md) | None | Sets the number format applied to a cell when the conditional formatting rule evaluates to true. |
| [SetPriority](./Methods/SetPriority.md) | None | Sets the priority value of the conditional formatting rule. |
| [SetScopeType](./Methods/SetScopeType.md) | None | Sets the scope type for the conditional formatting rule. |
| [SetStopIfTrue](./Methods/SetStopIfTrue.md) | None | Sets whether the editor will stop evaluating additional formatting rules if this rule evaluates to true. |
| [SetText](./Methods/SetText.md) | None | Sets the text value used in text-based conditional formatting rules. |
| [SetTextOperator](./Methods/SetTextOperator.md) | None | Sets the text operator for text-based conditional formatting rules. |

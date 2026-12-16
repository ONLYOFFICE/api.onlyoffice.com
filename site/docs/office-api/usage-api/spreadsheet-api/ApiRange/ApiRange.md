# ApiRange

Class representing a range.

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| Address | string | Returns the range address. |
| AlignHorizontal | 'left' \| 'right' \| 'center' \| 'justify' | Sets the text horizontal alignment to the current cell range. |
| AlignVertical | 'center' \| 'bottom' \| 'top' \| 'distributed' \| 'justify' | Sets the text vertical alignment to the current cell range. |
| Areas | [ApiAreas](../ApiAreas/ApiAreas.md) | Returns a collection of the areas. |
| Bold | boolean | Sets the bold property to the text characters from the current cell or cell range. |
| Cells | [ApiRange](../ApiRange/ApiRange.md) | Returns a Range object that represents all the cells in the specified range or a specified cell. |
| CellsCount | number | Returns a number of cells in the current range. |
| Characters | [ApiCharacters](../ApiCharacters/ApiCharacters.md) | Returns the ApiCharacters object that represents a range of characters within the object text. Use the ApiCharacters object to format characters within a text string. |
| Col | number | Returns the column number for the selected cell. |
| Cols | [ApiRange](../ApiRange/ApiRange.md) | Returns the ApiRange object that represents the columns of the specified range. |
| ColumnWidth | number | Returns or sets the width of all the columns in the specified range measured in points. |
| Columns | [ApiRange](../ApiRange/ApiRange.md) | Returns the ApiRange object that represents the columns of the specified range. |
| ColumnsCount | number | Returns a number of columns in the current range. |
| Comments | [ApiComment](../ApiComment/ApiComment.md) \| null | Returns the ApiComment collection that represents all the comments from the specified worksheet. |
| Count | number | Returns the rows or columns count. |
| CurrentRegion | [ApiRange](../ApiRange/ApiRange.md) | Returns a range that represents the expanded range around the current range. |
| DefName | [ApiName](../ApiName/ApiName.md) | Returns the ApiName object. |
| EntireColumn | [ApiRange](../ApiRange/ApiRange.md) | Returns a Range object that represents the entire column(s) containing the specified range. |
| EntireRow | [ApiRange](../ApiRange/ApiRange.md) | Returns a Range object that represents the entire row(s) containing the specified range. |
| FillColor | [ApiColor](../ApiColor/ApiColor.md) \| 'No Fill' | Returns or sets the background color of the current cell range. |
| FontColor | [ApiColor](../ApiColor/ApiColor.md) | Sets the text color to the current cell range with the previously created color object. |
| FontName | string | Sets the specified font family as the font name for the current cell range. |
| FontSize | number | Sets the font size (measured in points) to the characters of the current cell range. |
| FormatConditions | [ApiFormatConditions](../ApiFormatConditions/ApiFormatConditions.md) | Returns the collection of conditional formatting rules for the current range. |
| Formula | string \| string[][] | Returns a formula from the cell of the specified range or an array of formulas by rows from a range of several cells, or sets it to this cell. |
| FormulaArray | string \| null | Returns the array formula of the specified range or sets it to this range. |
| Height | number | Returns a value that represents the range height measured in points. |
| Hidden | boolean | Returns or sets the value hiding property. |
| Hyperlinks | [ApiHyperlink](../ApiHyperlink/ApiHyperlink.md)[] | Returns an array of all the hyperlinks in the range. |
| Italic | boolean | Sets the italic property to the text characters in the current cell or cell range. |
| MergeArea | [ApiRange](../ApiRange/ApiRange.md) | Returns the cell or cell range from the merge area. |
| NumberFormat | string | Sets a value that represents the format code for the object. |
| Orientation | [Angle](../Enumeration/Angle.md) \| number | Returns or sets an angle to the current cell range. Returns a number from -90 to 90, or 255 for vertical text; sets an Angle value. |
| PivotTable | [ApiPivotTable](../ApiPivotTable/ApiPivotTable.md) \| null | Returns the ApiPivotTable object that represents the pivot table report containing the upper-left corner of the specified range. |
| ReadingOrder | 'context' \| 'ltr' \| 'rtl' | Sets the direction (reading order) of the text in the current cell range. |
| Row | number | Returns the row number for the selected cell. |
| RowHeight | number | Returns or sets the height of the first row in the specified range measured in points. |
| Rows | [ApiRange](../ApiRange/ApiRange.md) | Returns the ApiRange object that represents the rows of the specified range. |
| RowsCount | number | Returns a number of rows in the current range. |
| Strikeout | boolean | Sets a value that indicates whether the contents of the current cell or cell range are displayed struck through. |
| Text | string | Returns the text from the first cell of the specified range or sets it to this cell. |
| Underline | 'none' \| 'single' \| 'singleAccounting' \| 'double' \| 'doubleAccounting' | Sets the type of underline applied to the font. |
| Validation | [ApiValidation](../ApiValidation/ApiValidation.md) | Returns the ApiValidation class instance associated with this range. If no validation instance exists yet, it will be created. |
| Value | string | Returns a value from the first cell of the specified range or sets it to this cell. |
| Value2 | string | Returns the value2 (value without format) from the first cell of the specified range or sets it to this cell. |
| Width | number | Returns a value that represents the range width measured in points. |
| Worksheet | [ApiWorksheet](../ApiWorksheet/ApiWorksheet.md) | Returns the ApiWorksheet object that represents the worksheet containing the specified range. |
| WrapText | boolean | Returns the information about the wrapping cell style or specifies whether the words in the cell must be wrapped to fit the cell size or not. |

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddComment](./Methods/AddComment.md) | [ApiComment](../ApiComment/ApiComment.md) \| null | Adds a comment to the current range. |
| [AutoFit](./Methods/AutoFit.md) | None | Changes the width of the columns or the height of the rows in the range to achieve the best fit. |
| [Clear](./Methods/Clear.md) | boolean | Clears the current range. |
| [ClearContents](./Methods/ClearContents.md) | None | Clears all contents from the current range. |
| [ClearFormats](./Methods/ClearFormats.md) | None | Clears all formatting from the current range. |
| [ClearHyperlinks](./Methods/ClearHyperlinks.md) | None | Clears all hyperlinks from the current range. |
| [Copy](./Methods/Copy.md) | None | Copies the range to the specified range or to the clipboard. |
| [Cut](./Methods/Cut.md) | None | Cuts the range and save it to the clipboard or paste it to the specified range. |
| [Delete](./Methods/Delete.md) | None | Deletes the Range object. |
| [End](./Methods/End.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns a Range object that represents the end in the specified direction in the specified range. |
| [FillDown](./Methods/FillDown.md) | boolean | Copies the contents and formatting of the top row of the range into the remaining rows. |
| [FillLeft](./Methods/FillLeft.md) | boolean | Copies the contents and formatting of the rightmost column of the range into the remaining columns. |
| [FillRight](./Methods/FillRight.md) | boolean | Copies the contents and formatting of the leftmost column of the range into the remaining columns. |
| [FillUp](./Methods/FillUp.md) | boolean | Copies the contents and formatting of the bottom row of the range into the remaining rows. |
| [Find](./Methods/Find.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Finds specific information in the current range. |
| [FindNext](./Methods/FindNext.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Continues a search that was begun with the [ApiRange#Find](../ApiRange/Methods/Find.md) method. Finds the next cell that matches those same conditions and returns the ApiRange object that represents that cell. |
| [FindPrevious](./Methods/FindPrevious.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Continues a search that was begun with the [ApiRange#Find](../ApiRange/Methods/Find.md) method. Finds the previous cell that matches those same conditions and returns the ApiRange object that represents that cell. |
| [ForEach](./Methods/ForEach.md) | boolean | Executes a provided function once for each cell. |
| [GetAddress](./Methods/GetAddress.md) | string | Returns the range address. |
| [GetAreas](./Methods/GetAreas.md) | [ApiAreas](../ApiAreas/ApiAreas.md) | Returns a collection of the ranges. |
| [GetCells](./Methods/GetCells.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns a Range object that represents all the cells in the specified range or a specified cell. |
| [GetCellsCount](./Methods/GetCellsCount.md) | number | Returns a number of cells in the current range. |
| [GetCharacters](./Methods/GetCharacters.md) | [ApiCharacters](../ApiCharacters/ApiCharacters.md) | Returns the ApiCharacters object that represents a range of characters within the object text. |
| [GetClassType](./Methods/GetClassType.md) | "range" | Returns a type of the ApiRange class. |
| [GetCol](./Methods/GetCol.md) | number | Returns a column number for the selected cell. |
| [GetCols](./Methods/GetCols.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns a Range object that represents the columns in the specified range. |
| [GetColumnWidth](./Methods/GetColumnWidth.md) | number | Returns the column width value. |
| [GetColumnsCount](./Methods/GetColumnsCount.md) | number | Returns a number of columns in the current range. |
| [GetComment](./Methods/GetComment.md) | [ApiComment](../ApiComment/ApiComment.md) \| null | Returns the ApiComment object of the current range. |
| [GetCount](./Methods/GetCount.md) | number | Returns the rows or columns count. |
| [GetCurrentRegion](./Methods/GetCurrentRegion.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns a range that represents the expanded range around the current range. |
| [GetDefName](./Methods/GetDefName.md) | [ApiName](../ApiName/ApiName.md) | Returns the ApiName object of the current range. |
| [GetEntireColumn](./Methods/GetEntireColumn.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns a Range object that represents the entire column(s) containing the specified range. |
| [GetEntireRow](./Methods/GetEntireRow.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns a Range object that represents the entire row(s) containing the specified range. |
| [GetFillColor](./Methods/GetFillColor.md) | [ApiColor](../ApiColor/ApiColor.md) \| 'No Fill' | Returns the background color for the current cell range. |
| [GetFormatConditions](./Methods/GetFormatConditions.md) | [ApiFormatConditions](../ApiFormatConditions/ApiFormatConditions.md) | Returns the collection of conditional formatting rules for the current range. |
| [GetFormula](./Methods/GetFormula.md) | string \| string[][] | Returns a formula of the specified range. |
| [GetFormulaArray](./Methods/GetFormulaArray.md) | string \| null | Returns an array formula from the current range. |
| [GetHidden](./Methods/GetHidden.md) | boolean | Returns the value hiding property. |
| [GetHyperlinks](./Methods/GetHyperlinks.md) | [ApiHyperlink](../ApiHyperlink/ApiHyperlink.md)[] | Returns an array of all the hyperlinks in the range. |
| [GetNumberFormat](./Methods/GetNumberFormat.md) | string \| null | Returns a value that represents the format code for the current range. |
| [GetOrientation](./Methods/GetOrientation.md) | number | Returns the current range angle. |
| [GetPivotTable](./Methods/GetPivotTable.md) | [ApiPivotTable](../ApiPivotTable/ApiPivotTable.md) \| null | Returns the ApiPivotTable object that represents the pivot table report containing the upper-left corner of the specified range. |
| [GetRange](./Methods/GetRange.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns a Range object that represents a cell or a range of cells. |
| [GetRow](./Methods/GetRow.md) | number | Returns a row number for the selected cell. |
| [GetRowHeight](./Methods/GetRowHeight.md) | [pt](../Enumeration/pt.md) | Returns the row height value. |
| [GetRows](./Methods/GetRows.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns a Range object that represents the rows in the specified range. |
| [GetRowsCount](./Methods/GetRowsCount.md) | number | Returns a number of rows in the current range. |
| [GetText](./Methods/GetText.md) | string \| string[][] | Returns the text of the specified range. |
| [GetValidation](./Methods/GetValidation.md) | [ApiValidation](../ApiValidation/ApiValidation.md) | Returns the data validation object associated with this range. |
| [GetValue](./Methods/GetValue.md) | string \| number \| boolean \| (string \| number \| boolean)[][] | Returns a value of the specified range. |
| [GetValue2](./Methods/GetValue2.md) | string \| string[][] | Returns the Value2 property (value without format) of the specified range. |
| [GetWorksheet](./Methods/GetWorksheet.md) | [ApiWorksheet](../ApiWorksheet/ApiWorksheet.md) | Returns the Worksheet object that represents the worksheet containing the specified range. |
| [GetWrapText](./Methods/GetWrapText.md) | boolean | Returns the information about the wrapping cell style. |
| [Insert](./Methods/Insert.md) | None | Inserts a cell or a range of cells into the worksheet or macro sheet and shifts other cells away to make space. |
| [Merge](./Methods/Merge.md) | boolean | Merges the selected cell range into a single cell or a cell row. |
| [Offset](./Methods/Offset.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns a Range object offset from the current range. |
| [Paste](./Methods/Paste.md) | None | Pastes the Range object to the specified range. |
| [PasteSpecial](./Methods/PasteSpecial.md) | boolean | Pastes the Range object to the specified range using the special paste options. |
| [RemoveDuplicates](./Methods/RemoveDuplicates.md) | number \| null | Removes the rows with duplicate values from the range, as the Remove Duplicates command does. A range inside a table stands for the whole table, and the autofilter range or one cell of it stands for the filtered range. Rows are duplicates when the displayed values of the compared columns are equal, case-insensitively; the first of them is kept. The other rows of the range move up in place of the removed ones; the cells outside the range stay in place. |
| [Replace](./Methods/Replace.md) | boolean | Replaces specific information to another one in a range. |
| [Resize](./Methods/Resize.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Resizes the current range by changing the number of rows and columns. |
| [Select](./Methods/Select.md) | boolean | Selects the current range. |
| [SetAlignHorizontal](./Methods/SetAlignHorizontal.md) | boolean | Sets the horizontal alignment of the text in the current cell range. |
| [SetAlignVertical](./Methods/SetAlignVertical.md) | boolean | Sets the vertical alignment of the text in the current cell range. |
| [SetAutoFilter](./Methods/SetAutoFilter.md) | None | Adds an AutoFilter to the current range. |
| [SetBold](./Methods/SetBold.md) | boolean | Sets the bold property to the text characters in the current cell or cell range. |
| [SetBorders](./Methods/SetBorders.md) | boolean | Sets the border to the cell / cell range with the parameters specified. |
| [SetColumnWidth](./Methods/SetColumnWidth.md) | None | Sets the width of all the columns in the current range. |
| [SetFillColor](./Methods/SetFillColor.md) | boolean | Sets the background color to the current cell range with the previously created color object. |
| [SetFontColor](./Methods/SetFontColor.md) | boolean | Sets the text color to the current cell range with the previously created color object. |
| [SetFontName](./Methods/SetFontName.md) | boolean | Sets the specified font family as the font name for the current cell range. |
| [SetFontSize](./Methods/SetFontSize.md) | boolean | Sets the font size to the characters of the current cell range. |
| [SetFormula](./Methods/SetFormula.md) | boolean | Sets a formula or value to the current cell or cell range. |
| [SetFormulaArray](./Methods/SetFormulaArray.md) | boolean | Sets an array formula to the current range. |
| [SetHidden](./Methods/SetHidden.md) | boolean | Sets the value hiding property. |
| [SetItalic](./Methods/SetItalic.md) | boolean | Sets the italic property to the text characters in the current cell or cell range. |
| [SetNumberFormat](./Methods/SetNumberFormat.md) | boolean | Specifies whether a number in the cell should be treated like number, currency, date, time, etc. or just like text. |
| [SetOffset](./Methods/SetOffset.md) | boolean | Sets the cell offset. |
| [SetOrientation](./Methods/SetOrientation.md) | None | Sets an angle to the current cell range. |
| [SetReadingOrder](./Methods/SetReadingOrder.md) | None | Sets the direction (reading order) of the text in the current cell range. |
| [SetRowHeight](./Methods/SetRowHeight.md) | boolean | Sets the row height value. |
| [SetSort](./Methods/SetSort.md) | None | Sorts the cells in the given range by the parameters specified in the request. |
| [SetStrikeout](./Methods/SetStrikeout.md) | boolean | Specifies that the contents of the cell / cell range are displayed with a single horizontal line through the center of the contents. |
| [SetUnderline](./Methods/SetUnderline.md) | boolean | Specifies that the contents of the current cell / cell range are displayed along with a line appearing directly below the character. |
| [SetValue](./Methods/SetValue.md) | boolean | Sets a value to the current cell or cell range. |
| [SetWrap](./Methods/SetWrap.md) | boolean | Specifies whether the words in the cell must be wrapped to fit the cell size or not. |
| [UnMerge](./Methods/UnMerge.md) | boolean | Splits the selected merged cell range into the single cells. |

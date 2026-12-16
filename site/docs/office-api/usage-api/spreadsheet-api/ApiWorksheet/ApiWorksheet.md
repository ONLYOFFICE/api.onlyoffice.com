# ApiWorksheet

Class representing a sheet.

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| Active | number | Makes the current sheet active. |
| ActiveCell | [ApiRange](../ApiRange/ApiRange.md) | Returns an object that represents an active cell. |
| AllProtectedRanges | [ApiProtectedRange](../ApiProtectedRange/ApiProtectedRange.md)[] | Returns all protected ranges from the current worksheet. |
| AutoFilter | [ApiAutoFilter](../ApiAutoFilter/ApiAutoFilter.md) | Returns AutoFilter that represents all applied autofilters |
| BottomMargin | number | Returns or sets the size of the sheet bottom margin measured in millimeters. |
| Cells | [ApiRange](../ApiRange/ApiRange.md) | Returns ApiRange that represents all the cells on the worksheet (not just the cells that are currently in use). |
| Cols | [ApiRange](../ApiRange/ApiRange.md) | Returns ApiRange that represents all the cells of the columns range. |
| Comments | [ApiComment](../ApiComment/ApiComment.md)[] | Returns all comments from the current worksheet. |
| DefNames | [ApiName](../ApiName/ApiName.md)[] | Returns an array of the ApiName objects. |
| FreezePanes | [ApiFreezePanes](../ApiFreezePanes/ApiFreezePanes.md) | Returns the freeze panes for the current worksheet. |
| Hyperlinks | [ApiHyperlink](../ApiHyperlink/ApiHyperlink.md)[] | Returns an array of all the hyperlinks on the worksheet. |
| Index | number | Returns a sheet index. |
| LeftMargin | number | Returns or sets the size of the sheet left margin measured in millimeters. |
| Name | string | Returns or sets a name of the active sheet. |
| PageOrientation | [PageOrientation](../Enumeration/PageOrientation.md) | Returns or sets the page orientation. |
| PageSetup | [ApiPageSetup](../ApiPageSetup/ApiPageSetup.md) | Returns the page setup object for the current worksheet. |
| PivotTables | [ApiPivotTable](../ApiPivotTable/ApiPivotTable.md)[] | Returns all pivot tables from the current worksheet. |
| PrintGridlines | boolean | Returns or sets the page PrintGridlines property. |
| PrintHeadings | boolean | Returns or sets the page PrintHeadings property. |
| RightMargin | number | Returns or sets the size of the sheet right margin measured in millimeters. |
| Rows | [ApiRange](../ApiRange/ApiRange.md) | Returns ApiRange that represents all the cells of the rows range. |
| Selection | [ApiRange](../ApiRange/ApiRange.md) | Returns an object that represents the selected range. |
| TopMargin | number | Returns or sets the size of the sheet top margin measured in millimeters. |
| UsedRange | [ApiRange](../ApiRange/ApiRange.md) | Returns ApiRange that represents the used range on the specified worksheet. |
| Visible | boolean | Returns or sets the state of sheet visibility. |

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddChart](./Methods/AddChart.md) | [ApiChart](../ApiChart/ApiChart.md) \| null | Creates a chart of the specified type from the selected data range of the current sheet. |
| [AddDefName](./Methods/AddDefName.md) | boolean | Adds a new name to the current worksheet. |
| [AddDrawing](./Methods/AddDrawing.md) | boolean | Adds a detached drawing object (e.g. a copy returned by ApiDrawing.Copy) to the worksheet at the specified anchor. |
| [AddImage](./Methods/AddImage.md) | [ApiImage](../ApiImage/ApiImage.md) \| null | Adds an image to the current sheet with the parameters specified. |
| [AddListObject](./Methods/AddListObject.md) | [ApiListObject](../ApiListObject/ApiListObject.md) \| null | Adds a formatted table to the worksheet and returns the ApiListObject object. Built-in table style names: TableStyleLight1-21, TableStyleMedium1-28, TableStyleDark1-11. |
| [AddOleObject](./Methods/AddOleObject.md) | [ApiOleObject](../ApiOleObject/ApiOleObject.md) \| null | Adds an OLE object to the current sheet with the parameters specified. |
| [AddProtectedRange](./Methods/AddProtectedRange.md) | [ApiProtectedRange](../ApiProtectedRange/ApiProtectedRange.md) \| null | Creates a protected range of the specified type from the selected data range of the current sheet. |
| [AddShape](./Methods/AddShape.md) | [ApiShape](../ApiShape/ApiShape.md) \| null | Adds a shape to the current sheet with the parameters specified. |
| [AddWordArt](./Methods/AddWordArt.md) | [ApiDrawing](../ApiDrawing/ApiDrawing.md) \| null | Adds a Text Art object to the current sheet with the parameters specified. |
| [Copy](./Methods/Copy.md) | [ApiWorksheet](../ApiWorksheet/ApiWorksheet.md) \| null | Copies the current sheet to another location in the workbook. The copy becomes active unless the current sheet is hidden. The copy is named after the current sheet with the next free number in parentheses, for example "Sheet1 (2)". If neither the "before" nor the "after" parameter is specified, the copy is placed after the current sheet. |
| [Delete](./Methods/Delete.md) | boolean | Deletes the current worksheet. |
| [FormatAsTable](./Methods/FormatAsTable.md) | boolean | Formats the selected range of cells from the current sheet as a table (with the first row formatted as a header). |
| [GetActiveCell](./Methods/GetActiveCell.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns an object that represents an active cell. |
| [GetAllCharts](./Methods/GetAllCharts.md) | [ApiChart](../ApiChart/ApiChart.md)[] | Returns all charts from the current sheet. |
| [GetAllDrawings](./Methods/GetAllDrawings.md) | [Drawing](../Enumeration/Drawing.md)[] | Returns all drawings from the current sheet. |
| [GetAllImages](./Methods/GetAllImages.md) | [ApiImage](../ApiImage/ApiImage.md)[] | Returns all images from the current sheet. |
| [GetAllOleObjects](./Methods/GetAllOleObjects.md) | [ApiOleObject](../ApiOleObject/ApiOleObject.md)[] | Returns all OLE objects from the current sheet. |
| [GetAllPivotTables](./Methods/GetAllPivotTables.md) | [ApiPivotTable](../ApiPivotTable/ApiPivotTable.md)[] | Returns all pivot tables from the current worksheet. |
| [GetAllProtectedRanges](./Methods/GetAllProtectedRanges.md) | [ApiProtectedRange](../ApiProtectedRange/ApiProtectedRange.md)[] \| null | Returns all protected ranges from the current worksheet. |
| [GetAllShapes](./Methods/GetAllShapes.md) | [ApiShape](../ApiShape/ApiShape.md)[] | Returns all shapes from the current sheet. |
| [GetAutoFilter](./Methods/GetAutoFilter.md) | [ApiAutoFilter](../ApiAutoFilter/ApiAutoFilter.md) | Returns the instante of ApiAutoFilter object that represents the worksheet AutoFilter. |
| [GetBottomMargin](./Methods/GetBottomMargin.md) | number | Returns the bottom margin of the sheet. |
| [GetCells](./Methods/GetCells.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns the ApiRange that represents all the cells on the worksheet (not just the cells that are currently in use). |
| [GetCols](./Methods/GetCols.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns the ApiRange object that represents all the cells on the columns range. |
| [GetCommentRanges](./Methods/GetCommentRanges.md) | [ApiRange](../ApiRange/ApiRange.md)[] | Returns the cells to which the comments of the current worksheet are attached, in the order of the GetComments method. |
| [GetComments](./Methods/GetComments.md) | [ApiComment](../ApiComment/ApiComment.md)[] | Returns all comments from the current worksheet. |
| [GetCustomXmlParts](./Methods/GetCustomXmlParts.md) | [ApiCustomXmlParts](../ApiCustomXmlParts/ApiCustomXmlParts.md) \| null | Retrieves the custom XML manager associated with the current sheet. |
| [GetDefName](./Methods/GetDefName.md) | [ApiName](../ApiName/ApiName.md) \| null | Returns the ApiName object by the worksheet name. |
| [GetDefNames](./Methods/GetDefNames.md) | [ApiName](../ApiName/ApiName.md)[] | Returns an array of ApiName objects. |
| [GetFreezePanes](./Methods/GetFreezePanes.md) | [ApiFreezePanes](../ApiFreezePanes/ApiFreezePanes.md) | Returns the freeze panes from the current worksheet. |
| [GetHyperlinks](./Methods/GetHyperlinks.md) | [ApiHyperlink](../ApiHyperlink/ApiHyperlink.md)[] | Returns an array of all the hyperlinks on the worksheet. |
| [GetIndex](./Methods/GetIndex.md) | number | Returns a sheet index. |
| [GetLeftMargin](./Methods/GetLeftMargin.md) | number | Returns the left margin of the sheet. |
| [GetListObjects](./Methods/GetListObjects.md) | [ApiListObject](../ApiListObject/ApiListObject.md)[] | Returns an array of ApiListObject objects representing the formatted tables on the worksheet. |
| [GetName](./Methods/GetName.md) | string | Returns a sheet name. |
| [GetPageOrientation](./Methods/GetPageOrientation.md) | [PageOrientation](../Enumeration/PageOrientation.md) | Returns the page orientation. |
| [GetPageSetup](./Methods/GetPageSetup.md) | [ApiPageSetup](../ApiPageSetup/ApiPageSetup.md) | Returns the page setup object that represents the print layout settings of the current worksheet. |
| [GetPivotByName](./Methods/GetPivotByName.md) | [ApiPivotTable](../ApiPivotTable/ApiPivotTable.md) \| null | Returns a pivot table by its name from the current worksheet, or null if it does not exist. |
| [GetPrintGridlines](./Methods/GetPrintGridlines.md) | boolean | Returns the page PrintGridlines property which specifies whether the current sheet gridlines must be printed or not. |
| [GetPrintHeadings](./Methods/GetPrintHeadings.md) | boolean | Returns the page PrintHeadings property which specifies whether the current sheet row/column headings must be printed or not. |
| [GetProtectedRange](./Methods/GetProtectedRange.md) | [ApiProtectedRange](../ApiProtectedRange/ApiProtectedRange.md) \| null | Returns a protected range object by its title. |
| [GetRange](./Methods/GetRange.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns an object that represents the selected range of the current sheet. |
| [GetRangeByNumber](./Methods/GetRangeByNumber.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns an object that represents the selected range of the current sheet using the **row/column** coordinates for the cell selection. |
| [GetRightMargin](./Methods/GetRightMargin.md) | number | Returns the right margin of the sheet. |
| [GetRows](./Methods/GetRows.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | Returns the ApiRange object that represents all the cells on the rows range. |
| [GetSelectedDrawings](./Methods/GetSelectedDrawings.md) | [Drawing](../Enumeration/Drawing.md)[] | Returns selected drawings from the current sheet. |
| [GetSelectedShapes](./Methods/GetSelectedShapes.md) | [ApiShape](../ApiShape/ApiShape.md)[] | Returns selected shapes from the current sheet. |
| [GetSelection](./Methods/GetSelection.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns an object that represents the selected range. |
| [GetTopMargin](./Methods/GetTopMargin.md) | number | Returns the top margin of the sheet. |
| [GetUsedRange](./Methods/GetUsedRange.md) | [ApiRange](../ApiRange/ApiRange.md) | Returns the ApiRange object that represents the used range on the specified worksheet. |
| [GetVisible](./Methods/GetVisible.md) | boolean | Returns the state of sheet visibility. |
| [GroupDrawings](./Methods/GroupDrawings.md) | [ApiGroup](../ApiGroup/ApiGroup.md) \| null | Groups an array of drawings in the current sheet. |
| [Move](./Methods/Move.md) | None | Moves the current sheet to another location in the workbook. Exactly one of the "before" or "after" parameters must be specified. |
| [Paste](./Methods/Paste.md) | boolean | Pastes the contents of the clipboard to the current sheet. |
| [RefreshAllPivots](./Methods/RefreshAllPivots.md) | None | Refreshes all pivot tables on the current worksheet. |
| [ReplaceCurrentImage](./Methods/ReplaceCurrentImage.md) | boolean | Replaces the current image with a new one. |
| [SetActive](./Methods/SetActive.md) | boolean | Makes the current sheet active. |
| [SetBottomMargin](./Methods/SetBottomMargin.md) | boolean | Sets the bottom margin of the sheet. |
| [SetColumnWidth](./Methods/SetColumnWidth.md) | boolean | Sets the width of the specified column. |
| [SetDisplayGridlines](./Methods/SetDisplayGridlines.md) | boolean | Specifies whether the current sheet gridlines must be displayed or not. |
| [SetDisplayHeadings](./Methods/SetDisplayHeadings.md) | boolean | Specifies whether the current sheet row/column headers must be displayed or not. |
| [SetHyperlink](./Methods/SetHyperlink.md) | boolean | Adds a hyperlink to the specified range. |
| [SetLeftMargin](./Methods/SetLeftMargin.md) | boolean | Sets the left margin of the sheet. |
| [SetName](./Methods/SetName.md) | None | Sets a name to the current sheet. |
| [SetPageOrientation](./Methods/SetPageOrientation.md) | boolean | Sets the page orientation. |
| [SetPrintGridlines](./Methods/SetPrintGridlines.md) | boolean | Specifies whether the current sheet gridlines must be printed or not. |
| [SetPrintHeadings](./Methods/SetPrintHeadings.md) | boolean | Specifies whether the current sheet row/column headers must be printed or not. |
| [SetRightMargin](./Methods/SetRightMargin.md) | boolean | Sets the right margin of the sheet. |
| [SetRowHeight](./Methods/SetRowHeight.md) | boolean | Sets the height of the specified row measured in points. |
| [SetTopMargin](./Methods/SetTopMargin.md) | boolean | Sets the top margin of the sheet. |
| [SetVisible](./Methods/SetVisible.md) | boolean | Sets the state of sheet visibility. |

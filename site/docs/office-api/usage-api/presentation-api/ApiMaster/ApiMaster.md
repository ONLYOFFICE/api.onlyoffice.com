# ApiMaster

Class representing a slide master.

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddLayout](./Methods/AddLayout.md) | boolean | Adds a layout to the specified slide master. |
| [AddObject](./Methods/AddObject.md) | boolean | Adds an object (image, shape or chart) to the current slide master. |
| [ClearBackground](./Methods/ClearBackground.md) | boolean | Clears the slide master background. |
| [Copy](./Methods/Copy.md) | [ApiMaster](../ApiMaster/ApiMaster.md) \| null | Creates a copy of the specified slide master object. |
| [Delete](./Methods/Delete.md) | boolean | Deletes the specified object from the parent if it exists. |
| [Duplicate](./Methods/Duplicate.md) | [ApiMaster](../ApiMaster/ApiMaster.md) \| null | Creates a duplicate of the specified slide master object, adds the new slide master to the slide masters collection. |
| [GetAllCharts](./Methods/GetAllCharts.md) | [ApiChart](../ApiChart/ApiChart.md)[] | Returns an array with all the chart objects from the slide master. |
| [GetAllDrawings](./Methods/GetAllDrawings.md) | [Drawing](../Enumeration/Drawing.md)[] | Returns an array with all the drawing objects from the slide master. |
| [GetAllImages](./Methods/GetAllImages.md) | [ApiImage](../ApiImage/ApiImage.md)[] | Returns an array with all the image objects from the slide master. |
| [GetAllLayouts](./Methods/GetAllLayouts.md) | [ApiLayout](../ApiLayout/ApiLayout.md)[] | Returns all layouts from the slide master. |
| [GetAllOleObjects](./Methods/GetAllOleObjects.md) | [ApiOleObject](../ApiOleObject/ApiOleObject.md)[] | Returns an array with all the OLE objects from the slide master. |
| [GetAllShapes](./Methods/GetAllShapes.md) | [ApiShape](../ApiShape/ApiShape.md)[] | Returns an array with all the shape objects from the slide master. |
| [GetAllTables](./Methods/GetAllTables.md) | [ApiTable](../ApiTable/ApiTable.md)[] | Returns an array with all tables from the slide master. |
| [GetBackground](./Methods/GetBackground.md) | [ApiFill](../ApiFill/ApiFill.md) \| null | Returns the background fill of the current slide master. |
| [GetClassType](./Methods/GetClassType.md) | "master" | Returns the type of the ApiMaster class. |
| [GetDrawingsByPlaceholderType](./Methods/GetDrawingsByPlaceholderType.md) | [Drawing](../Enumeration/Drawing.md)[] | Returns an array of drawings by the specified placeholder type. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current slide master. The internal ID is valid only for the current editing session: it stays the same while the presentation is open, but it is not saved to the file and can be different after the presentation is reopened. |
| [GetLayout](./Methods/GetLayout.md) | [ApiLayout](../ApiLayout/ApiLayout.md) \| null | Returns a layout of the specified slide master by its position. |
| [GetLayoutByType](./Methods/GetLayoutByType.md) | [ApiLayout](../ApiLayout/ApiLayout.md) \| null | Returns the layout corresponding to the specified layout type of the slide master. |
| [GetLayoutsCount](./Methods/GetLayoutsCount.md) | number | Returns a number of layout objects. |
| [GetTheme](./Methods/GetTheme.md) | [ApiTheme](../ApiTheme/ApiTheme.md) \| null | Returns a theme of the slide master. |
| [GetVisitor](./Methods/GetVisitor.md) | [ApiPresentationVisitor](../ApiPresentationVisitor/ApiPresentationVisitor.md) | Returns a visitor object for traversing the drawings and text of the current slide master and, on request, of its layouts. |
| [GroupDrawings](./Methods/GroupDrawings.md) | [ApiGroup](../ApiGroup/ApiGroup.md) | Groups an array of drawings in the current slide master. |
| [RemoveLayout](./Methods/RemoveLayout.md) | boolean | Removes the layouts from the current slide master. |
| [RemoveObject](./Methods/RemoveObject.md) | boolean | Removes objects (image, shape or chart) from the current slide master. |
| [Search](./Methods/Search.md) | [ApiTextRange](../ApiTextRange/ApiTextRange.md)[] | Searches for the specified text within the current slide master and returns all found occurrences as text ranges. |
| [SetBackground](./Methods/SetBackground.md) | boolean | Sets the background to the current slide master. |
| [SetTheme](./Methods/SetTheme.md) | boolean | Sets a theme to the slide master. |
| [ToJSON](./Methods/ToJSON.md) | JSON | Converts the ApiMaster object into the JSON object. |

# Api

The main class of the PDF API. Use it to get the current document and to create page content, such as paragraphs, tables, images, annotations, and form fields.

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [CentimetersToPoints](./Methods/CentimetersToPoints.md) | number | Converts centimeters to points. |
| [Color](./Methods/Color.md) | [ApiColor](../ApiColor/ApiColor.md) | Creates an ApiColor from a universal input. |
| [CreateBlipFill](./Methods/CreateBlipFill.md) | [ApiFill](../ApiFill/ApiFill.md) | Creates a blip fill to apply to the object using the selected image as the object background. |
| [CreateBullet](./Methods/CreateBullet.md) | [ApiBullet](../ApiBullet/ApiBullet.md) | Creates a bullet for a paragraph with the character or symbol specified with the sSymbol parameter. |
| [CreateButtonField](./Methods/CreateButtonField.md) | [ApiButtonField](../ApiButtonField/ApiButtonField.md) | Creates a button field. |
| [CreateCaretAnnot](./Methods/CreateCaretAnnot.md) | [ApiCaretAnnotation](../ApiCaretAnnotation/ApiCaretAnnotation.md) | Creates caret annotation. |
| [CreateChart](./Methods/CreateChart.md) | [ApiChart](../ApiChart/ApiChart.md) \| null | Creates a chart with the parameters specified. |
| [CreateCheckboxField](./Methods/CreateCheckboxField.md) | [ApiCheckboxField](../ApiCheckboxField/ApiCheckboxField.md) | Creates a checkbox field. |
| [CreateCircleAnnot](./Methods/CreateCircleAnnot.md) | [ApiCircleAnnotation](../ApiCircleAnnotation/ApiCircleAnnotation.md) | Creates circle annotation. |
| [CreateComboboxField](./Methods/CreateComboboxField.md) | [ApiComboboxField](../ApiComboboxField/ApiComboboxField.md) | Creates a combobox field. |
| [CreateCustomGeometry](./Methods/CreateCustomGeometry.md) | [ApiGeometry](../ApiGeometry/ApiGeometry.md) | Creates a new custom geometry. |
| [CreateDateField](./Methods/CreateDateField.md) | [ApiTextField](../ApiTextField/ApiTextField.md) | Creates a text date field. |
| [CreateFreeTextAnnot](./Methods/CreateFreeTextAnnot.md) | [ApiFreeTextAnnotation](../ApiFreeTextAnnotation/ApiFreeTextAnnotation.md) | Creates freeText annotation. |
| [CreateGoToAction](./Methods/CreateGoToAction.md) | [ApiGoToAction](../ApiGoToAction/ApiGoToAction.md) | Creates a GoTo action. |
| [CreateGradientStop](./Methods/CreateGradientStop.md) | [ApiGradientStop](../ApiGradientStop/ApiGradientStop.md) | Creates a gradient stop used for different types of gradients. |
| [CreateHideShowFormsAction](./Methods/CreateHideShowFormsAction.md) | [ApiHideShowFormsAction](../ApiHideShowFormsAction/ApiHideShowFormsAction.md) | Creates a hide-show forms action. |
| [CreateHighlightAnnot](./Methods/CreateHighlightAnnot.md) | [ApiHighlightAnnotation](../ApiHighlightAnnotation/ApiHighlightAnnotation.md) | Creates highlight annotation. |
| [CreateImage](./Methods/CreateImage.md) | [ApiImage](../ApiImage/ApiImage.md) | Creates an image with the parameters specified. |
| [CreateImageField](./Methods/CreateImageField.md) | [ApiButtonField](../ApiButtonField/ApiButtonField.md) | Creates a image field. |
| [CreateImageStampAnnot](./Methods/CreateImageStampAnnot.md) | [ApiStampAnnotation](../ApiStampAnnotation/ApiStampAnnotation.md) | Creates stamp annotation from an image. The annotation dimensions are taken from the loaded image, or updated after it has been loaded. |
| [CreateInkAnnot](./Methods/CreateInkAnnot.md) | [ApiInkAnnotation](../ApiInkAnnotation/ApiInkAnnotation.md) | Creates ink annotation. |
| [CreateJsAction](./Methods/CreateJsAction.md) | [ApiJsAction](../ApiJsAction/ApiJsAction.md) | Creates a js action. |
| [CreateLineAnnot](./Methods/CreateLineAnnot.md) | [ApiLineAnnotation](../ApiLineAnnotation/ApiLineAnnotation.md) | Creates line annotation. |
| [CreateLinearGradientFill](./Methods/CreateLinearGradientFill.md) | [ApiFill](../ApiFill/ApiFill.md) | Creates a linear gradient fill to apply to the object using the selected linear gradient as the object background. |
| [CreateLinkAnnot](./Methods/CreateLinkAnnot.md) | [ApiLinkAnnotation](../ApiLinkAnnotation/ApiLinkAnnotation.md) | Creates a link annotation. |
| [CreateListboxField](./Methods/CreateListboxField.md) | [ApiListboxField](../ApiListboxField/ApiListboxField.md) | Creates a listbox field. |
| [CreateMath](./Methods/CreateMath.md) | [ApiMath](../ApiMath/ApiMath.md) | Creates a math equation from a linear text string. The resulting object can be inserted into a paragraph the same way as a run (e.g. via [ApiParagraph#AddElement](../ApiParagraph/Methods/AddElement.md) or [ApiParagraph#Push](../ApiParagraph/Methods/Push.md)). |
| [CreateNamedAction](./Methods/CreateNamedAction.md) | [ApiNamedAction](../ApiNamedAction/ApiNamedAction.md) | Creates a named action. |
| [CreateNoFill](./Methods/CreateNoFill.md) | [ApiFill](../ApiFill/ApiFill.md) | Creates no fill and removes the fill from the element. |
| [CreateNumbering](./Methods/CreateNumbering.md) | [ApiBullet](../ApiBullet/ApiBullet.md) \| null \| undefined | Creates a bullet for a paragraph with the numbering character or symbol specified with the numType parameter. |
| [CreateParagraph](./Methods/CreateParagraph.md) | [ApiParagraph](../ApiParagraph/ApiParagraph.md) | Creates a new paragraph. |
| [CreatePatternFill](./Methods/CreatePatternFill.md) | [ApiFill](../ApiFill/ApiFill.md) | Creates a pattern fill to apply to the object using the selected pattern as the object background. |
| [CreatePolyLineAnnot](./Methods/CreatePolyLineAnnot.md) | [ApiPolyLineAnnotation](../ApiPolyLineAnnotation/ApiPolyLineAnnotation.md) | Creates polyline annotation. |
| [CreatePolygonAnnot](./Methods/CreatePolygonAnnot.md) | [ApiPolygonAnnotation](../ApiPolygonAnnotation/ApiPolygonAnnotation.md) | Creates polygon annotation. |
| [CreatePresetColor](./Methods/CreatePresetColor.md) | [ApiPresetColor](../ApiPresetColor/ApiPresetColor.md) | Creates a color selecting it from one of the available color presets. |
| [CreatePresetGeometry](./Methods/CreatePresetGeometry.md) | [ApiGeometry](../ApiGeometry/ApiGeometry.md) \| null \| undefined | Creates a geometry using one of the available preset shapes. |
| [CreateRGBColor](./Methods/CreateRGBColor.md) | [ApiRGBColor](../ApiRGBColor/ApiRGBColor.md) | Creates an RGB color setting the appropriate values for the red, green and blue color components. |
| [CreateRadialGradientFill](./Methods/CreateRadialGradientFill.md) | [ApiFill](../ApiFill/ApiFill.md) | Creates a radial gradient fill to apply to the object using the selected radial gradient as the object background. |
| [CreateRadiobuttonField](./Methods/CreateRadiobuttonField.md) | [ApiRadiobuttonField](../ApiRadiobuttonField/ApiRadiobuttonField.md) | Creates a radiobutton field. |
| [CreateRedactAnnot](./Methods/CreateRedactAnnot.md) | [ApiRedactAnnotation](../ApiRedactAnnotation/ApiRedactAnnotation.md) | Creates redact annotation. |
| [CreateResetFormsAction](./Methods/CreateResetFormsAction.md) | [ApiResetFormsAction](../ApiResetFormsAction/ApiResetFormsAction.md) | Creates a reset forms action. |
| [CreateRichParaPr](./Methods/CreateRichParaPr.md) | [ApiRichParaPr](../ApiRichParaPr/ApiRichParaPr.md) | Creates the empty rich paragraph properties. |
| [CreateRichParagraph](./Methods/CreateRichParagraph.md) | [ApiRichParagraph](../ApiRichParagraph/ApiRichParagraph.md) | Creates a new rich paragraph. |
| [CreateRichRun](./Methods/CreateRichRun.md) | [ApiRichRun](../ApiRichRun/ApiRichRun.md) | Creates a new rich run. |
| [CreateRichTextPr](./Methods/CreateRichTextPr.md) | [ApiRichTextPr](../ApiRichTextPr/ApiRichTextPr.md) | Creates the empty rich text properties. |
| [CreateRun](./Methods/CreateRun.md) | [ApiRun](../ApiRun/ApiRun.md) | Creates a new smaller text block to be inserted to the current paragraph or table. |
| [CreateSchemeColor](./Methods/CreateSchemeColor.md) | [ApiSchemeColor](../ApiSchemeColor/ApiSchemeColor.md) | Creates a complex color scheme selecting from one of the available schemes. |
| [CreateShadow](./Methods/CreateShadow.md) | [ApiShadow](../ApiShadow/ApiShadow.md) | Creates a shadow which can be applied to a graphic object. |
| [CreateShape](./Methods/CreateShape.md) | [ApiShape](../ApiShape/ApiShape.md) | Creates a shape with the parameters specified. |
| [CreateShd](./Methods/CreateShd.md) | [ApiShd](../ApiShd/ApiShd.md) | Creates the shading which can be applied to text, a paragraph, a table or a table cell. |
| [CreateSignatureField](./Methods/CreateSignatureField.md) | [ApiSignatureField](../ApiSignatureField/ApiSignatureField.md) | Creates a signature field. |
| [CreateSolidFill](./Methods/CreateSolidFill.md) | [ApiFill](../ApiFill/ApiFill.md) | Creates a solid fill to apply to the object using a selected solid color as the object background. |
| [CreateSquareAnnot](./Methods/CreateSquareAnnot.md) | [ApiSquareAnnotation](../ApiSquareAnnotation/ApiSquareAnnotation.md) | Creates square annotation. |
| [CreateStampAnnot](./Methods/CreateStampAnnot.md) | [ApiStampAnnotation](../ApiStampAnnotation/ApiStampAnnotation.md) | Creates stamp annotation. |
| [CreateStrikeoutAnnot](./Methods/CreateStrikeoutAnnot.md) | [ApiStrikeoutAnnotation](../ApiStrikeoutAnnotation/ApiStrikeoutAnnotation.md) | Creates strikeout annotation. |
| [CreateStroke](./Methods/CreateStroke.md) | [ApiStroke](../ApiStroke/ApiStroke.md) | Creates a stroke adding shadows to the element. |
| [CreateTable](./Methods/CreateTable.md) | [ApiTable](../ApiTable/ApiTable.md) | Creates a table. |
| [CreateTableRowPr](./Methods/CreateTableRowPr.md) | [ApiTableRowPr](../ApiTableRowPr/ApiTableRowPr.md) | Creates the empty table row properties. |
| [CreateTextAnnot](./Methods/CreateTextAnnot.md) | [ApiTextAnnotation](../ApiTextAnnotation/ApiTextAnnotation.md) | Creates text annotation. |
| [CreateTextField](./Methods/CreateTextField.md) | [ApiTextField](../ApiTextField/ApiTextField.md) | Creates a text field. |
| [CreateTextPr](./Methods/CreateTextPr.md) | [ApiTextPr](../ApiTextPr/ApiTextPr.md) | Creates the empty text properties. |
| [CreateUnderlineAnnot](./Methods/CreateUnderlineAnnot.md) | [ApiUnderlineAnnotation](../ApiUnderlineAnnotation/ApiUnderlineAnnotation.md) | Creates underline annotation. |
| [CreateUriAction](./Methods/CreateUriAction.md) | [ApiUriAction](../ApiUriAction/ApiUriAction.md) | Creates an URI action. |
| [EmusToMillimeters](./Methods/EmusToMillimeters.md) | [mm](../Enumeration/mm.md) | Converts English Metric Units (EMUs) to millimeters. |
| [EmusToPoints](./Methods/EmusToPoints.md) | number | Converts EMUs (English Metric Units) to points. |
| [GetByInternalId](./Methods/GetByInternalId.md) | [FloatObject](../Enumeration/FloatObject.md) \| [ApiDocumentContent](../ApiDocumentContent/ApiDocumentContent.md) \| [ApiParagraph](../ApiParagraph/ApiParagraph.md) \| [ApiTableRow](../ApiTableRow/ApiTableRow.md) \| [ApiTableCell](../ApiTableCell/ApiTableCell.md) | Returns the object by its internal ID. Internal IDs are valid only for the current editing session: they stay the same while the document is open, but they are not saved to the file and can be different after the document is reopened. |
| [GetDocument](./Methods/GetDocument.md) | [ApiDocument](../ApiDocument/ApiDocument.md) | Returns the current document. |
| [GetFullName](./Methods/GetFullName.md) | string | Returns the full name of the currently opened file. |
| [HexColor](./Methods/HexColor.md) | [ApiColor](../ApiColor/ApiColor.md) | Creates a color from a HEX string. |
| [InchesToPoints](./Methods/InchesToPoints.md) | number | Converts inches to points. |
| [LinesToPoints](./Methods/LinesToPoints.md) | number | Converts lines to points (1 line = 12 points). |
| [MergeShapes](./Methods/MergeShapes.md) | [Drawing](../Enumeration/Drawing.md)[] \| null | Merges an array of drawings into new shapes. The resulting shapes take the formatting of the first drawing in the array. |
| [MillimetersToEmus](./Methods/MillimetersToEmus.md) | [EMU](../Enumeration/EMU.md) | Converts millimeters to English Metric Units (EMUs). |
| [MillimetersToPixels](./Methods/MillimetersToPixels.md) | number | Converts millimeters to pixels. |
| [MillimetersToPoints](./Methods/MillimetersToPoints.md) | number | Converts millimeters to points. |
| [PicasToPoints](./Methods/PicasToPoints.md) | number | Converts picas to points. |
| [PixelsToEmus](./Methods/PixelsToEmus.md) | number | Converts pixels to EMUs (English Metric Units). |
| [PixelsToPoints](./Methods/PixelsToPoints.md) | number | Converts pixels to points. |
| [PointsToCentimeters](./Methods/PointsToCentimeters.md) | number | Converts points to centimeters. |
| [PointsToEmus](./Methods/PointsToEmus.md) | number | Converts points to EMUs (English Metric Units). |
| [PointsToInches](./Methods/PointsToInches.md) | number | Converts points to inches. |
| [PointsToLines](./Methods/PointsToLines.md) | number | Converts points to lines (1 line = 12 points). |
| [PointsToMillimeters](./Methods/PointsToMillimeters.md) | number | Converts points to millimeters. |
| [PointsToPicas](./Methods/PointsToPicas.md) | number | Converts points to picas (1 pica = 12 points). |
| [PointsToPixels](./Methods/PointsToPixels.md) | number | Converts points to pixels. |
| [PointsToTwips](./Methods/PointsToTwips.md) | number | Converts points to twips. |
| [RGB](./Methods/RGB.md) | [ApiColor](../ApiColor/ApiColor.md) | Creates an RGB color from red, green and blue components. |
| [RGBA](./Methods/RGBA.md) | [ApiColor](../ApiColor/ApiColor.md) | Creates an RGBA color from red, green, blue and alpha components. |
| [ThemeColor](./Methods/ThemeColor.md) | [ApiColor](../ApiColor/ApiColor.md) | Creates a theme color. |
| [TwipsToPoints](./Methods/TwipsToPoints.md) | number | Converts twips to points. |
| [attachEvent](./Methods/attachEvent.md) | None | Subscribes to the specified event and calls the callback function when the event fires. |
| [detachEvent](./Methods/detachEvent.md) | None | Unsubscribes from the specified event. |

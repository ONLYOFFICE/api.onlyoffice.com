# Changelog

The list of changes for Office JavaScript API.

## Version 10.0.5

### Breaking changes

- Removed the `ApiShd` class, the `Api/CreateShd` method, and the `ShdType` type from Spreadsheet API, which does not support them. Document API, Presentation API, and PDF API still have [ApiShd](../usage-api/document-api/ApiShd/ApiShd.md).

### Document methods

#### ApiBlockLvlSdt methods

- Added the [ApiBlockLvlSdt/MoveCursorToEnd](../usage-api/document-api/ApiBlockLvlSdt/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiBlockLvlSdt/MoveCursorToStart](../usage-api/document-api/ApiBlockLvlSdt/Methods/MoveCursorToStart.md) method to Document API.

#### ApiBookmark methods

- Added the [ApiBookmark/MoveCursorToEnd](../usage-api/document-api/ApiBookmark/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiBookmark/MoveCursorToStart](../usage-api/document-api/ApiBookmark/Methods/MoveCursorToStart.md) method to Document API.

#### ApiChart methods

- Added the [ApiChart/MoveCursorToEnd](../usage-api/document-api/ApiChart/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiChart/MoveCursorToStart](../usage-api/document-api/ApiChart/Methods/MoveCursorToStart.md) method to Document API.

#### ApiCheckBoxForm methods

- Added the [ApiCheckBoxForm/GetId](../usage-api/document-api/ApiCheckBoxForm/Methods/GetId.md) method to Document API.
- Added the [ApiCheckBoxForm/MoveCursorToEnd](../usage-api/document-api/ApiCheckBoxForm/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiCheckBoxForm/MoveCursorToStart](../usage-api/document-api/ApiCheckBoxForm/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiCheckBoxForm/SetId](../usage-api/document-api/ApiCheckBoxForm/Methods/SetId.md) method to Document API.

#### ApiComboBoxForm methods

- Added the [ApiComboBoxForm/GetId](../usage-api/document-api/ApiComboBoxForm/Methods/GetId.md) method to Document API.
- Added the [ApiComboBoxForm/MoveCursorToEnd](../usage-api/document-api/ApiComboBoxForm/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiComboBoxForm/MoveCursorToStart](../usage-api/document-api/ApiComboBoxForm/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiComboBoxForm/SetId](../usage-api/document-api/ApiComboBoxForm/Methods/SetId.md) method to Document API.

#### ApiComment methods

- Added the [ApiComment/MoveCursorToEnd](../usage-api/document-api/ApiComment/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiComment/MoveCursorToStart](../usage-api/document-api/ApiComment/Methods/MoveCursorToStart.md) method to Document API.

#### ApiComplexForm methods

- Added the [ApiComplexForm/GetId](../usage-api/document-api/ApiComplexForm/Methods/GetId.md) method to Document API.
- Added the [ApiComplexForm/MoveCursorToEnd](../usage-api/document-api/ApiComplexForm/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiComplexForm/MoveCursorToStart](../usage-api/document-api/ApiComplexForm/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiComplexForm/SetId](../usage-api/document-api/ApiComplexForm/Methods/SetId.md) method to Document API.

#### ApiCustomProperties methods

- Added the [ApiCustomProperties/Delete](../usage-api/document-api/ApiCustomProperties/Methods/Delete.md) method to Document API.
- Added the [ApiCustomProperties/DeleteAll](../usage-api/document-api/ApiCustomProperties/Methods/DeleteAll.md) method to Document API.

#### ApiDateForm methods

- Added the [ApiDateForm/GetId](../usage-api/document-api/ApiDateForm/Methods/GetId.md) method to Document API.
- Added the [ApiDateForm/MoveCursorToEnd](../usage-api/document-api/ApiDateForm/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiDateForm/MoveCursorToStart](../usage-api/document-api/ApiDateForm/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiDateForm/SetId](../usage-api/document-api/ApiDateForm/Methods/SetId.md) method to Document API.

#### ApiDocument methods

- Added the [ApiDocument/MoveCursorToElement](../usage-api/document-api/ApiDocument/Methods/MoveCursorToElement.md) method to Document API.

#### ApiDocumentContent methods

- Added the [ApiDocumentContent/MoveCursorToEnd](../usage-api/document-api/ApiDocumentContent/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiDocumentContent/MoveCursorToStart](../usage-api/document-api/ApiDocumentContent/Methods/MoveCursorToStart.md) method to Document API.

#### ApiDocumentVisitor methods

- Added the [ApiDocumentVisitor/BlockLevelSdt](../usage-api/document-api/ApiDocumentVisitor/Methods/BlockLevelSdt.md) method to Document API.
- Added the [ApiDocumentVisitor/BlockLevelSdtEnd](../usage-api/document-api/ApiDocumentVisitor/Methods/BlockLevelSdtEnd.md) method to Document API.
- Added the [ApiDocumentVisitor/Form](../usage-api/document-api/ApiDocumentVisitor/Methods/Form.md) method to Document API.
- Added the [ApiDocumentVisitor/InlineLevelSdt](../usage-api/document-api/ApiDocumentVisitor/Methods/InlineLevelSdt.md) method to Document API.
- Added the [ApiDocumentVisitor/InlineLevelSdtEnd](../usage-api/document-api/ApiDocumentVisitor/Methods/InlineLevelSdtEnd.md) method to Document API.
- Added the [ApiDocumentVisitor/Paragraph](../usage-api/document-api/ApiDocumentVisitor/Methods/Paragraph.md) method to Document API.
- Added the [ApiDocumentVisitor/ParagraphEnd](../usage-api/document-api/ApiDocumentVisitor/Methods/ParagraphEnd.md) method to Document API.
- Added the [ApiDocumentVisitor/Run](../usage-api/document-api/ApiDocumentVisitor/Methods/Run.md) method to Document API.
- Added the [ApiDocumentVisitor/RunEnd](../usage-api/document-api/ApiDocumentVisitor/Methods/RunEnd.md) method to Document API.
- Added the [ApiDocumentVisitor/Table](../usage-api/document-api/ApiDocumentVisitor/Methods/Table.md) method to Document API.
- Added the [ApiDocumentVisitor/TableCell](../usage-api/document-api/ApiDocumentVisitor/Methods/TableCell.md) method to Document API.
- Added the [ApiDocumentVisitor/TableCellEnd](../usage-api/document-api/ApiDocumentVisitor/Methods/TableCellEnd.md) method to Document API.
- Added the [ApiDocumentVisitor/TableEnd](../usage-api/document-api/ApiDocumentVisitor/Methods/TableEnd.md) method to Document API.
- Added the [ApiDocumentVisitor/TableRow](../usage-api/document-api/ApiDocumentVisitor/Methods/TableRow.md) method to Document API.
- Added the [ApiDocumentVisitor/TableRowEnd](../usage-api/document-api/ApiDocumentVisitor/Methods/TableRowEnd.md) method to Document API.
- Added the [ApiDocumentVisitor/Text](../usage-api/document-api/ApiDocumentVisitor/Methods/Text.md) method to Document API.
- Added the [ApiDocumentVisitor/Traverse](../usage-api/document-api/ApiDocumentVisitor/Methods/Traverse.md) method to Document API.

#### ApiDrawing methods

- Added the [ApiDrawing/MoveCursorToEnd](../usage-api/document-api/ApiDrawing/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiDrawing/MoveCursorToStart](../usage-api/document-api/ApiDrawing/Methods/MoveCursorToStart.md) method to Document API.

#### ApiFormBase methods

- Added the [ApiFormBase/GetId](../usage-api/document-api/ApiFormBase/Methods/GetId.md) method to Document API.
- Added the [ApiFormBase/MoveCursorToEnd](../usage-api/document-api/ApiFormBase/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiFormBase/MoveCursorToStart](../usage-api/document-api/ApiFormBase/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiFormBase/SetId](../usage-api/document-api/ApiFormBase/Methods/SetId.md) method to Document API.

#### ApiGroup methods

- Added the [ApiGroup/MoveCursorToEnd](../usage-api/document-api/ApiGroup/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiGroup/MoveCursorToStart](../usage-api/document-api/ApiGroup/Methods/MoveCursorToStart.md) method to Document API.

#### ApiHyperlink methods

- Added the [ApiHyperlink/MoveCursorToEnd](../usage-api/document-api/ApiHyperlink/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiHyperlink/MoveCursorToStart](../usage-api/document-api/ApiHyperlink/Methods/MoveCursorToStart.md) method to Document API.

#### ApiImage methods

- Added the [ApiImage/MoveCursorToEnd](../usage-api/document-api/ApiImage/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiImage/MoveCursorToStart](../usage-api/document-api/ApiImage/Methods/MoveCursorToStart.md) method to Document API.

#### ApiInlineLvlSdt methods

- Added the [ApiInlineLvlSdt/MoveCursorToEnd](../usage-api/document-api/ApiInlineLvlSdt/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiInlineLvlSdt/MoveCursorToStart](../usage-api/document-api/ApiInlineLvlSdt/Methods/MoveCursorToStart.md) method to Document API.

#### ApiMath methods

- Added the [ApiMath/MoveCursorToEnd](../usage-api/document-api/ApiMath/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiMath/MoveCursorToStart](../usage-api/document-api/ApiMath/Methods/MoveCursorToStart.md) method to Document API.

#### ApiOleObject methods

- Added the [ApiOleObject/MoveCursorToEnd](../usage-api/document-api/ApiOleObject/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiOleObject/MoveCursorToStart](../usage-api/document-api/ApiOleObject/Methods/MoveCursorToStart.md) method to Document API.

#### ApiPictureForm methods

- Added the [ApiPictureForm/GetId](../usage-api/document-api/ApiPictureForm/Methods/GetId.md) method to Document API.
- Added the [ApiPictureForm/MoveCursorToEnd](../usage-api/document-api/ApiPictureForm/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiPictureForm/MoveCursorToStart](../usage-api/document-api/ApiPictureForm/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiPictureForm/SetId](../usage-api/document-api/ApiPictureForm/Methods/SetId.md) method to Document API.

#### ApiRange methods

- Added the [ApiRange/MoveCursorToEnd](../usage-api/document-api/ApiRange/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiRange/MoveCursorToStart](../usage-api/document-api/ApiRange/Methods/MoveCursorToStart.md) method to Document API.

#### ApiRun methods

- Added the [ApiRun/MoveCursorToEnd](../usage-api/document-api/ApiRun/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiRun/MoveCursorToStart](../usage-api/document-api/ApiRun/Methods/MoveCursorToStart.md) method to Document API.

#### ApiShape methods

- Added the [ApiShape/FitText](../usage-api/document-api/ApiShape/Methods/FitText.md) method to Document API.
- Added the [ApiShape/MoveCursorToEnd](../usage-api/document-api/ApiShape/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiShape/MoveCursorToStart](../usage-api/document-api/ApiShape/Methods/MoveCursorToStart.md) method to Document API.

#### ApiSignatureForm methods

- Added the [ApiSignatureForm/GetId](../usage-api/document-api/ApiSignatureForm/Methods/GetId.md) method to Document API.
- Added the [ApiSignatureForm/MoveCursorToEnd](../usage-api/document-api/ApiSignatureForm/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiSignatureForm/MoveCursorToStart](../usage-api/document-api/ApiSignatureForm/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiSignatureForm/SetId](../usage-api/document-api/ApiSignatureForm/Methods/SetId.md) method to Document API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/MoveCursorToEnd](../usage-api/document-api/ApiSmartArt/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiSmartArt/MoveCursorToStart](../usage-api/document-api/ApiSmartArt/Methods/MoveCursorToStart.md) method to Document API.

#### ApiTable methods

- Added the [ApiTable/MoveCursorToEnd](../usage-api/document-api/ApiTable/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiTable/MoveCursorToStart](../usage-api/document-api/ApiTable/Methods/MoveCursorToStart.md) method to Document API.

#### ApiTableCell methods

- Added the [ApiTableCell/MoveCursorToEnd](../usage-api/document-api/ApiTableCell/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiTableCell/MoveCursorToStart](../usage-api/document-api/ApiTableCell/Methods/MoveCursorToStart.md) method to Document API.

#### ApiTableRow methods

- Added the [ApiTableRow/MoveCursorToEnd](../usage-api/document-api/ApiTableRow/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiTableRow/MoveCursorToStart](../usage-api/document-api/ApiTableRow/Methods/MoveCursorToStart.md) method to Document API.

#### ApiTextForm methods

- Added the [ApiTextForm/GetId](../usage-api/document-api/ApiTextForm/Methods/GetId.md) method to Document API.
- Added the [ApiTextForm/MoveCursorToEnd](../usage-api/document-api/ApiTextForm/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiTextForm/MoveCursorToStart](../usage-api/document-api/ApiTextForm/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiTextForm/SetId](../usage-api/document-api/ApiTextForm/Methods/SetId.md) method to Document API.

### Form methods

#### ApiCheckBoxForm methods

- Added the [ApiCheckBoxForm/GetId](../usage-api/form-api/ApiCheckBoxForm/Methods/GetId.md) method to Form API.
- Added the [ApiCheckBoxForm/SetId](../usage-api/form-api/ApiCheckBoxForm/Methods/SetId.md) method to Form API.

#### ApiComboBoxForm methods

- Added the [ApiComboBoxForm/GetId](../usage-api/form-api/ApiComboBoxForm/Methods/GetId.md) method to Form API.
- Added the [ApiComboBoxForm/SetId](../usage-api/form-api/ApiComboBoxForm/Methods/SetId.md) method to Form API.

#### ApiComplexForm methods

- Added the [ApiComplexForm/GetId](../usage-api/form-api/ApiComplexForm/Methods/GetId.md) method to Form API.
- Added the [ApiComplexForm/SetId](../usage-api/form-api/ApiComplexForm/Methods/SetId.md) method to Form API.

#### ApiDateForm methods

- Added the [ApiDateForm/GetId](../usage-api/form-api/ApiDateForm/Methods/GetId.md) method to Form API.
- Added the [ApiDateForm/SetId](../usage-api/form-api/ApiDateForm/Methods/SetId.md) method to Form API.

#### ApiFormBase methods

- Added the [ApiFormBase/GetId](../usage-api/form-api/ApiFormBase/Methods/GetId.md) method to Form API.
- Added the [ApiFormBase/SetId](../usage-api/form-api/ApiFormBase/Methods/SetId.md) method to Form API.

#### ApiFormRoles methods

- Added the [ApiFormRoles/CanFillRole](../usage-api/form-api/ApiFormRoles/Methods/CanFillRole.md) method to Form API.
- Added the [ApiFormRoles/IsFinal](../usage-api/form-api/ApiFormRoles/Methods/IsFinal.md) method to Form API.
- Added the [ApiFormRoles/IsRoleFilled](../usage-api/form-api/ApiFormRoles/Methods/IsRoleFilled.md) method to Form API.
- Added the [ApiFormRoles/SetFinal](../usage-api/form-api/ApiFormRoles/Methods/SetFinal.md) method to Form API.
- Added the [ApiFormRoles/SetRoleFilled](../usage-api/form-api/ApiFormRoles/Methods/SetRoleFilled.md) method to Form API.

#### ApiPictureForm methods

- Added the [ApiPictureForm/GetId](../usage-api/form-api/ApiPictureForm/Methods/GetId.md) method to Form API.
- Added the [ApiPictureForm/SetId](../usage-api/form-api/ApiPictureForm/Methods/SetId.md) method to Form API.

#### ApiSignatureForm methods

- Added the [ApiSignatureForm/GetId](../usage-api/form-api/ApiSignatureForm/Methods/GetId.md) method to Form API.
- Added the [ApiSignatureForm/SetId](../usage-api/form-api/ApiSignatureForm/Methods/SetId.md) method to Form API.

#### ApiTextForm methods

- Added the [ApiTextForm/GetId](../usage-api/form-api/ApiTextForm/Methods/GetId.md) method to Form API.
- Added the [ApiTextForm/SetId](../usage-api/form-api/ApiTextForm/Methods/SetId.md) method to Form API.

#### Form types

- Added the [RoleUser](../usage-api/form-api/Enumeration/RoleUser.md) type to the simple type definitions.

### Spreadsheet methods

#### ApiChart methods

- Added the [ApiChart/GetSeriesFormulas](../usage-api/spreadsheet-api/ApiChart/Methods/GetSeriesFormulas.md) method to Spreadsheet API.

#### ApiComment methods

- Added the [ApiComment/GetRange](../usage-api/spreadsheet-api/ApiComment/Methods/GetRange.md) method to Spreadsheet API.

#### ApiCustomProperties methods

- Added the [ApiCustomProperties/Delete](../usage-api/spreadsheet-api/ApiCustomProperties/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiCustomProperties/DeleteAll](../usage-api/spreadsheet-api/ApiCustomProperties/Methods/DeleteAll.md) method to Spreadsheet API.

#### ApiPivotTable methods

- Added the [ApiPivotTable/GetDataCaption](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetDataCaption.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetShowDrillIndicators](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetShowDrillIndicators.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetDataCaption](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetDataCaption.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetShowDrillIndicators](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetShowDrillIndicators.md) method to Spreadsheet API.

#### ApiRun methods

- Added the [ApiRun/GetLanguage](../usage-api/spreadsheet-api/ApiRun/Methods/GetLanguage.md) method to Spreadsheet API.
- Added the [ApiRun/GetText](../usage-api/spreadsheet-api/ApiRun/Methods/GetText.md) method to Spreadsheet API.

#### ApiShape methods

- Added the [ApiShape/FitText](../usage-api/spreadsheet-api/ApiShape/Methods/FitText.md) method to Spreadsheet API.

#### ApiTextPr methods

- Added the [ApiTextPr/GetLanguage](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetLanguage.md) method to Spreadsheet API.

#### ApiWorksheet methods

- Added the [ApiWorksheet/Copy](../usage-api/spreadsheet-api/ApiWorksheet/Methods/Copy.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetCommentRanges](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetCommentRanges.md) method to Spreadsheet API.

#### Spreadsheet types

- Added the [ChartSeriesFormulas](../usage-api/spreadsheet-api/Enumeration/ChartSeriesFormulas.md) type to the simple type definitions.

### Presentation methods

#### Api methods

- Added the [Api/GetByInternalId](../usage-api/presentation-api/Api/Methods/GetByInternalId.md) method to Presentation API.

#### ApiChart methods

- Added the [ApiChart/GetContentFit](../usage-api/presentation-api/ApiChart/Methods/GetContentFit.md) method to Presentation API.

#### ApiComment methods

- Added the [ApiComment/GetId](../usage-api/presentation-api/ApiComment/Methods/GetId.md) method to Presentation API.
- Added the [ApiComment/GetReply](../usage-api/presentation-api/ApiComment/Methods/GetReply.md) method to Presentation API.

#### ApiCommentReply methods

- Added the [ApiCommentReply/GetUserId](../usage-api/presentation-api/ApiCommentReply/Methods/GetUserId.md) method to Presentation API.

#### ApiCustomProperties methods

- Added the [ApiCustomProperties/Delete](../usage-api/presentation-api/ApiCustomProperties/Methods/Delete.md) method to Presentation API.
- Added the [ApiCustomProperties/DeleteAll](../usage-api/presentation-api/ApiCustomProperties/Methods/DeleteAll.md) method to Presentation API.

#### ApiDrawing methods

- Added the [ApiDrawing/GetContentFit](../usage-api/presentation-api/ApiDrawing/Methods/GetContentFit.md) method to Presentation API.

#### ApiGroup methods

- Added the [ApiGroup/GetContentFit](../usage-api/presentation-api/ApiGroup/Methods/GetContentFit.md) method to Presentation API.

#### ApiImage methods

- Added the [ApiImage/GetContentFit](../usage-api/presentation-api/ApiImage/Methods/GetContentFit.md) method to Presentation API.

#### ApiMaster methods

- Added the [ApiMaster/GetInternalId](../usage-api/presentation-api/ApiMaster/Methods/GetInternalId.md) method to Presentation API.

#### ApiOleObject methods

- Added the [ApiOleObject/GetContentFit](../usage-api/presentation-api/ApiOleObject/Methods/GetContentFit.md) method to Presentation API.

#### ApiPresentation methods

- Added the [ApiPresentation/GetCommentById](../usage-api/presentation-api/ApiPresentation/Methods/GetCommentById.md) method to Presentation API.

#### ApiPresentationVisitor methods

- Added the [ApiPresentationVisitor/Drawing](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Drawing.md) method to Presentation API.
- Added the [ApiPresentationVisitor/DrawingEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/DrawingEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Layout](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Layout.md) method to Presentation API.
- Added the [ApiPresentationVisitor/LayoutEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/LayoutEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Master](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Master.md) method to Presentation API.
- Added the [ApiPresentationVisitor/MasterEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/MasterEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Notes](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Notes.md) method to Presentation API.
- Added the [ApiPresentationVisitor/NotesEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/NotesEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Paragraph](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Paragraph.md) method to Presentation API.
- Added the [ApiPresentationVisitor/ParagraphEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/ParagraphEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Run](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Run.md) method to Presentation API.
- Added the [ApiPresentationVisitor/RunEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/RunEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Slide](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Slide.md) method to Presentation API.
- Added the [ApiPresentationVisitor/SlideEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/SlideEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Table](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Table.md) method to Presentation API.
- Added the [ApiPresentationVisitor/TableCell](../usage-api/presentation-api/ApiPresentationVisitor/Methods/TableCell.md) method to Presentation API.
- Added the [ApiPresentationVisitor/TableCellEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/TableCellEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/TableEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/TableEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/TableRow](../usage-api/presentation-api/ApiPresentationVisitor/Methods/TableRow.md) method to Presentation API.
- Added the [ApiPresentationVisitor/TableRowEnd](../usage-api/presentation-api/ApiPresentationVisitor/Methods/TableRowEnd.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Text](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Text.md) method to Presentation API.

#### ApiRun methods

- Added the [ApiRun/GetLanguage](../usage-api/presentation-api/ApiRun/Methods/GetLanguage.md) method to Presentation API.
- Added the [ApiRun/GetText](../usage-api/presentation-api/ApiRun/Methods/GetText.md) method to Presentation API.

#### ApiShape methods

- Added the [ApiShape/FitText](../usage-api/presentation-api/ApiShape/Methods/FitText.md) method to Presentation API.
- Added the [ApiShape/GetContentFit](../usage-api/presentation-api/ApiShape/Methods/GetContentFit.md) method to Presentation API.

#### ApiSlide methods

- Added the [ApiSlide/GetAllComments](../usage-api/presentation-api/ApiSlide/Methods/GetAllComments.md) method to Presentation API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/GetContentFit](../usage-api/presentation-api/ApiSmartArt/Methods/GetContentFit.md) method to Presentation API.

#### ApiStyle methods

- Added the [ApiStyle/GetConditionalTableStyle](../usage-api/presentation-api/ApiStyle/Methods/GetConditionalTableStyle.md) method to Presentation API.

#### ApiTable methods

- Added the [ApiTable/GetContentFit](../usage-api/presentation-api/ApiTable/Methods/GetContentFit.md) method to Presentation API.

#### ApiTextPr methods

- Added the [ApiTextPr/GetLanguage](../usage-api/presentation-api/ApiTextPr/Methods/GetLanguage.md) method to Presentation API.

#### Presentation types

- Added the [ContentFit](../usage-api/presentation-api/Enumeration/ContentFit.md) type to the simple type definitions.

### PDF methods

#### ApiBaseField methods

- Added the [ApiBaseField/GetRole](../usage-api/pdf-api/ApiBaseField/Methods/GetRole.md) method to PDF API.
- Added the [ApiBaseField/SetRole](../usage-api/pdf-api/ApiBaseField/Methods/SetRole.md) method to PDF API.

#### ApiBaseListField methods

- Added the [ApiBaseListField/GetRole](../usage-api/pdf-api/ApiBaseListField/Methods/GetRole.md) method to PDF API.
- Added the [ApiBaseListField/SetRole](../usage-api/pdf-api/ApiBaseListField/Methods/SetRole.md) method to PDF API.

#### ApiButtonField methods

- Added the [ApiButtonField/GetRole](../usage-api/pdf-api/ApiButtonField/Methods/GetRole.md) method to PDF API.
- Added the [ApiButtonField/SetRole](../usage-api/pdf-api/ApiButtonField/Methods/SetRole.md) method to PDF API.

#### ApiChart methods

- Added the [ApiChart/ResetEmbeddedFonts](../usage-api/pdf-api/ApiChart/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiCheckboxField methods

- Added the [ApiCheckboxField/GetRole](../usage-api/pdf-api/ApiCheckboxField/Methods/GetRole.md) method to PDF API.
- Added the [ApiCheckboxField/SetRole](../usage-api/pdf-api/ApiCheckboxField/Methods/SetRole.md) method to PDF API.

#### ApiComboboxField methods

- Added the [ApiComboboxField/GetRole](../usage-api/pdf-api/ApiComboboxField/Methods/GetRole.md) method to PDF API.
- Added the [ApiComboboxField/SetRole](../usage-api/pdf-api/ApiComboboxField/Methods/SetRole.md) method to PDF API.

#### ApiDocument methods

- Added the [ApiDocument/GetFieldsByRole](../usage-api/pdf-api/ApiDocument/Methods/GetFieldsByRole.md) method to PDF API.
- Added the [ApiDocument/GetFormRoles](../usage-api/pdf-api/ApiDocument/Methods/GetFormRoles.md) method to PDF API.

#### ApiDrawing methods

- Added the [ApiDrawing/ResetEmbeddedFonts](../usage-api/pdf-api/ApiDrawing/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiFormRoles class

- Added the [ApiFormRoles](../usage-api/pdf-api/ApiFormRoles/ApiFormRoles.md) class to PDF API.
- Added the [ApiFormRoles/Add](../usage-api/pdf-api/ApiFormRoles/Methods/Add.md) method to PDF API.
- Added the [ApiFormRoles/CanFillRole](../usage-api/pdf-api/ApiFormRoles/Methods/CanFillRole.md) method to PDF API.
- Added the [ApiFormRoles/GetAllRoles](../usage-api/pdf-api/ApiFormRoles/Methods/GetAllRoles.md) method to PDF API.
- Added the [ApiFormRoles/GetClassType](../usage-api/pdf-api/ApiFormRoles/Methods/GetClassType.md) method to PDF API.
- Added the [ApiFormRoles/GetCount](../usage-api/pdf-api/ApiFormRoles/Methods/GetCount.md) method to PDF API.
- Added the [ApiFormRoles/GetRoleColor](../usage-api/pdf-api/ApiFormRoles/Methods/GetRoleColor.md) method to PDF API.
- Added the [ApiFormRoles/HaveRole](../usage-api/pdf-api/ApiFormRoles/Methods/HaveRole.md) method to PDF API.
- Added the [ApiFormRoles/IsFinal](../usage-api/pdf-api/ApiFormRoles/Methods/IsFinal.md) method to PDF API.
- Added the [ApiFormRoles/IsRoleFilled](../usage-api/pdf-api/ApiFormRoles/Methods/IsRoleFilled.md) method to PDF API.
- Added the [ApiFormRoles/MoveDown](../usage-api/pdf-api/ApiFormRoles/Methods/MoveDown.md) method to PDF API.
- Added the [ApiFormRoles/MoveUp](../usage-api/pdf-api/ApiFormRoles/Methods/MoveUp.md) method to PDF API.
- Added the [ApiFormRoles/Remove](../usage-api/pdf-api/ApiFormRoles/Methods/Remove.md) method to PDF API.
- Added the [ApiFormRoles/SetFinal](../usage-api/pdf-api/ApiFormRoles/Methods/SetFinal.md) method to PDF API.
- Added the [ApiFormRoles/SetRoleColor](../usage-api/pdf-api/ApiFormRoles/Methods/SetRoleColor.md) method to PDF API.
- Added the [ApiFormRoles/SetRoleFilled](../usage-api/pdf-api/ApiFormRoles/Methods/SetRoleFilled.md) method to PDF API.

#### ApiGoToAction methods

- Added the [ApiGoToAction/GetNext](../usage-api/pdf-api/ApiGoToAction/Methods/GetNext.md) method to PDF API.
- Added the [ApiGoToAction/SetNext](../usage-api/pdf-api/ApiGoToAction/Methods/SetNext.md) method to PDF API.

#### ApiGroup methods

- Added the [ApiGroup/ResetEmbeddedFonts](../usage-api/pdf-api/ApiGroup/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiHideShowFormsAction methods

- Added the [ApiHideShowFormsAction/GetNext](../usage-api/pdf-api/ApiHideShowFormsAction/Methods/GetNext.md) method to PDF API.
- Added the [ApiHideShowFormsAction/SetNext](../usage-api/pdf-api/ApiHideShowFormsAction/Methods/SetNext.md) method to PDF API.

#### ApiImage methods

- Added the [ApiImage/ResetEmbeddedFonts](../usage-api/pdf-api/ApiImage/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiJsAction methods

- Added the [ApiJsAction/GetNext](../usage-api/pdf-api/ApiJsAction/Methods/GetNext.md) method to PDF API.
- Added the [ApiJsAction/SetNext](../usage-api/pdf-api/ApiJsAction/Methods/SetNext.md) method to PDF API.

#### ApiListboxField methods

- Added the [ApiListboxField/GetRole](../usage-api/pdf-api/ApiListboxField/Methods/GetRole.md) method to PDF API.
- Added the [ApiListboxField/SetRole](../usage-api/pdf-api/ApiListboxField/Methods/SetRole.md) method to PDF API.

#### ApiNamedAction methods

- Added the [ApiNamedAction/GetNext](../usage-api/pdf-api/ApiNamedAction/Methods/GetNext.md) method to PDF API.
- Added the [ApiNamedAction/SetNext](../usage-api/pdf-api/ApiNamedAction/Methods/SetNext.md) method to PDF API.

#### ApiParagraph methods

- Added the [ApiParagraph/ResetEmbeddedFonts](../usage-api/pdf-api/ApiParagraph/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiRadiobuttonField methods

- Added the [ApiRadiobuttonField/GetRole](../usage-api/pdf-api/ApiRadiobuttonField/Methods/GetRole.md) method to PDF API.
- Added the [ApiRadiobuttonField/SetRole](../usage-api/pdf-api/ApiRadiobuttonField/Methods/SetRole.md) method to PDF API.

#### ApiResetFormsAction methods

- Added the [ApiResetFormsAction/GetNext](../usage-api/pdf-api/ApiResetFormsAction/Methods/GetNext.md) method to PDF API.
- Added the [ApiResetFormsAction/SetNext](../usage-api/pdf-api/ApiResetFormsAction/Methods/SetNext.md) method to PDF API.

#### ApiRun methods

- Added the [ApiRun/GetLanguage](../usage-api/pdf-api/ApiRun/Methods/GetLanguage.md) method to PDF API.
- Added the [ApiRun/GetText](../usage-api/pdf-api/ApiRun/Methods/GetText.md) method to PDF API.
- Added the [ApiRun/ResetEmbeddedFonts](../usage-api/pdf-api/ApiRun/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiShape methods

- Added the [ApiShape/FitText](../usage-api/pdf-api/ApiShape/Methods/FitText.md) method to PDF API.
- Added the [ApiShape/ResetEmbeddedFonts](../usage-api/pdf-api/ApiShape/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiSignatureField methods

- Added the [ApiSignatureField/GetRole](../usage-api/pdf-api/ApiSignatureField/Methods/GetRole.md) method to PDF API.
- Added the [ApiSignatureField/SetRole](../usage-api/pdf-api/ApiSignatureField/Methods/SetRole.md) method to PDF API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/ResetEmbeddedFonts](../usage-api/pdf-api/ApiSmartArt/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiTable methods

- Added the [ApiTable/ResetEmbeddedFonts](../usage-api/pdf-api/ApiTable/Methods/ResetEmbeddedFonts.md) method to PDF API.

#### ApiTextField methods

- Added the [ApiTextField/GetRole](../usage-api/pdf-api/ApiTextField/Methods/GetRole.md) method to PDF API.
- Added the [ApiTextField/SetRole](../usage-api/pdf-api/ApiTextField/Methods/SetRole.md) method to PDF API.

#### ApiTextPr methods

- Added the [ApiTextPr/GetLanguage](../usage-api/pdf-api/ApiTextPr/Methods/GetLanguage.md) method to PDF API.

#### ApiUriAction methods

- Added the [ApiUriAction/GetNext](../usage-api/pdf-api/ApiUriAction/Methods/GetNext.md) method to PDF API.
- Added the [ApiUriAction/SetNext](../usage-api/pdf-api/ApiUriAction/Methods/SetNext.md) method to PDF API.

#### PDF types

- Added the [Base64](../usage-api/pdf-api/Enumeration/Base64.md) type to the simple type definitions.
- Added the [BulletType](../usage-api/pdf-api/Enumeration/BulletType.md) type to the simple type definitions.
- Added the [RoleProperties](../usage-api/pdf-api/Enumeration/RoleProperties.md) type to the simple type definitions.
- Added the [RoleUser](../usage-api/pdf-api/Enumeration/RoleUser.md) type to the simple type definitions.

## Version 10.0

### Breaking changes

- Renamed the `ApiChart/SetAxieNumFormat` method to `ApiChart/SetAxisNumFormat` in [Document API](../usage-api/document-api/ApiChart/Methods/SetAxisNumFormat.md), [Spreadsheet API](../usage-api/spreadsheet-api/ApiChart/Methods/SetAxisNumFormat.md), [Presentation API](../usage-api/presentation-api/ApiChart/Methods/SetAxisNumFormat.md), and [PDF API](../usage-api/pdf-api/ApiChart/Methods/SetAxisNumFormat.md). The old name still works as an alias.
- Removed the `ApiTextWidget` class from PDF API, which had no effect. Text field widgets are [ApiBaseWidget](../usage-api/pdf-api/ApiBaseWidget/ApiBaseWidget.md) objects. For more information, see [PDF API](../usage-api/pdf-api/pdf-api.md).
- Removed the `ApiRun/SetPosition` method from Spreadsheet API, Presentation API, and PDF API. The method had no effect in these editors.
- Removed the `ApiRun/SetHighlight` method from Spreadsheet API.
- Replaced the `Shd` type with the [ApiShd](../usage-api/document-api/ApiShd/ApiShd.md) class in Document API. The `GetShd` methods (for example, [ApiParagraph/GetShd](../usage-api/document-api/ApiParagraph/Methods/GetShd.md)) now return an `ApiShd` object, and [Api/CreateShd](../usage-api/document-api/Api/Methods/CreateShd.md) creates one.
- Replaced the Spreadsheet API `ApiColor` class with the common [ApiColor](../usage-api/spreadsheet-api/ApiColor/ApiColor.md) class shared with the other editors. [ApiColor/GetRGB](../usage-api/spreadsheet-api/ApiColor/Methods/GetRGB.md) now returns an `{r, g, b}` object instead of a `0xRRGGBB` number. Methods that return a color no longer convert theme colors to RGB, so [ApiColor/IsThemeColor](../usage-api/spreadsheet-api/ApiColor/Methods/IsThemeColor.md) and [ApiColor/GetThemeName](../usage-api/spreadsheet-api/ApiColor/Methods/GetThemeName.md) work on the returned color.

### Changed methods

- Updated the [ApiDocument/Search](../usage-api/document-api/ApiDocument/Methods/Search.md), [ApiParagraph/Search](../usage-api/document-api/ApiParagraph/Methods/Search.md), [ApiTable/Search](../usage-api/document-api/ApiTable/Methods/Search.md), [ApiTableRow/Search](../usage-api/document-api/ApiTableRow/Methods/Search.md), [ApiTableCell/Search](../usage-api/document-api/ApiTableCell/Methods/Search.md), and [ApiBlockLvlSdt/Search](../usage-api/document-api/ApiBlockLvlSdt/Methods/Search.md) methods in Document API - added regular expression (`RegExp` in `sText`) support. When a `RegExp` is passed, `isMatchCase` is ignored; use the `i` flag instead.
- Updated the [ApiRange/Find](../usage-api/spreadsheet-api/ApiRange/Methods/Find.md) and [ApiRange/Replace](../usage-api/spreadsheet-api/ApiRange/Methods/Replace.md) methods in Spreadsheet API - added wildcard (`Wildcards`) and regular expression (`RegExp` in `What`) support.
- Updated the [Api/Intersect](../usage-api/spreadsheet-api/Api/Methods/Intersect.md) method in Spreadsheet API - it now accepts from 2 to 30 ranges.
- Updated the [ApiRange/SetValue](../usage-api/spreadsheet-api/ApiRange/Methods/SetValue.md) method in Spreadsheet API - it now returns `false` if the value was not set; a formula set to a multi-cell range now shifts relative references from the top-left cell.
- Updated the [ApiRange/GetFormula](../usage-api/spreadsheet-api/ApiRange/Methods/GetFormula.md) method in Spreadsheet API - it now returns an array of formulas for a multi-cell range.
- Updated the [ApiParagraph/SetStyle](../usage-api/document-api/ApiParagraph/Methods/SetStyle.md), [ApiParaPr/SetStyle](../usage-api/document-api/ApiParaPr/Methods/SetStyle.md), [ApiRun/SetStyle](../usage-api/document-api/ApiRun/Methods/SetStyle.md), and [ApiTextPr/SetStyle](../usage-api/document-api/ApiTextPr/Methods/SetStyle.md) methods in Document API - they now accept a style name, and `null` removes the style.
- Updated the [ApiParagraph/SetNumbering](../usage-api/document-api/ApiParagraph/Methods/SetNumbering.md) and [ApiParaPr/SetNumPr](../usage-api/document-api/ApiParaPr/Methods/SetNumPr.md) methods in Document API - `null` now removes numbering.

### Document methods

#### Api methods

- Added the [Api/CreateMath](../usage-api/document-api/Api/Methods/CreateMath.md) method to Document API.
- Added the [Api/CreateShadow](../usage-api/document-api/Api/Methods/CreateShadow.md) method to Document API.
- Added the [Api/CreateShd](../usage-api/document-api/Api/Methods/CreateShd.md) method to Document API.
- Added the [Api/MergeShapes](../usage-api/document-api/Api/Methods/MergeShapes.md) method to Document API.

#### ApiBlockLvlSdt methods

- Added the [ApiBlockLvlSdt/GetColor](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetColor.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetParent](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetParent.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetColor](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetColor.md) method to Document API.

#### ApiChart methods

- Added the [ApiChart/GetAllowOverlap](../usage-api/document-api/ApiChart/Methods/GetAllowOverlap.md) method to Document API.
- Added the [ApiChart/GetDescription](../usage-api/document-api/ApiChart/Methods/GetDescription.md) method to Document API.
- Added the [ApiChart/GetFill](../usage-api/document-api/ApiChart/Methods/GetFill.md) method to Document API.
- Added the [ApiChart/GetLine](../usage-api/document-api/ApiChart/Methods/GetLine.md) method to Document API.
- Added the [ApiChart/GetLockAspect](../usage-api/document-api/ApiChart/Methods/GetLockAspect.md) method to Document API.
- Added the [ApiChart/GetShadow](../usage-api/document-api/ApiChart/Methods/GetShadow.md) method to Document API.
- Added the [ApiChart/GetTextRange](../usage-api/document-api/ApiChart/Methods/GetTextRange.md) method to Document API.
- Added the [ApiChart/GetType](../usage-api/document-api/ApiChart/Methods/GetType.md) method to Document API.
- Added the [ApiChart/HasTextContent](../usage-api/document-api/ApiChart/Methods/HasTextContent.md) method to Document API.
- Added the [ApiChart/SetAllowOverlap](../usage-api/document-api/ApiChart/Methods/SetAllowOverlap.md) method to Document API.
- Added the [ApiChart/SetDataLabelsTextPr](../usage-api/document-api/ApiChart/Methods/SetDataLabelsTextPr.md) method to Document API.
- Added the [ApiChart/SetDescription](../usage-api/document-api/ApiChart/Methods/SetDescription.md) method to Document API.
- Added the [ApiChart/SetFill](../usage-api/document-api/ApiChart/Methods/SetFill.md) method to Document API.
- Added the [ApiChart/SetLine](../usage-api/document-api/ApiChart/Methods/SetLine.md) method to Document API.
- Added the [ApiChart/SetLockAspect](../usage-api/document-api/ApiChart/Methods/SetLockAspect.md) method to Document API.
- Added the [ApiChart/SetPointDataLabelTextPr](../usage-api/document-api/ApiChart/Methods/SetPointDataLabelTextPr.md) method to Document API.
- Added the [ApiChart/SetShadow](../usage-api/document-api/ApiChart/Methods/SetShadow.md) method to Document API.
- Added the [ApiChart/SetShowDataTable](../usage-api/document-api/ApiChart/Methods/SetShowDataTable.md) method to Document API.

#### ApiChartSeries methods

- Added the [ApiChartSeries/GetType](../usage-api/document-api/ApiChartSeries/Methods/GetType.md) method to Document API.

#### ApiCheckBoxForm methods

- Added the [ApiCheckBoxForm/GetParent](../usage-api/document-api/ApiCheckBoxForm/Methods/GetParent.md) method to Document API.
- Added the [ApiCheckBoxForm/GetPosInParent](../usage-api/document-api/ApiCheckBoxForm/Methods/GetPosInParent.md) method to Document API.

#### ApiColor methods

- Added the [ApiColor/GetTintAndShade](../usage-api/document-api/ApiColor/Methods/GetTintAndShade.md) method to Document API.

#### ApiComboBoxForm methods

- Added the [ApiComboBoxForm/GetParent](../usage-api/document-api/ApiComboBoxForm/Methods/GetParent.md) method to Document API.
- Added the [ApiComboBoxForm/GetPosInParent](../usage-api/document-api/ApiComboBoxForm/Methods/GetPosInParent.md) method to Document API.

#### ApiComplexForm methods

- Added the [ApiComplexForm/GetParent](../usage-api/document-api/ApiComplexForm/Methods/GetParent.md) method to Document API.
- Added the [ApiComplexForm/GetPosInParent](../usage-api/document-api/ApiComplexForm/Methods/GetPosInParent.md) method to Document API.

#### ApiDateForm methods

- Added the [ApiDateForm/GetParent](../usage-api/document-api/ApiDateForm/Methods/GetParent.md) method to Document API.
- Added the [ApiDateForm/GetPosInParent](../usage-api/document-api/ApiDateForm/Methods/GetPosInParent.md) method to Document API.

#### ApiDocument methods

- Added the [ApiDocument/GetActiveTable](../usage-api/document-api/ApiDocument/Methods/GetActiveTable.md) method to Document API.
- Added the [ApiDocument/GetElementIndex](../usage-api/document-api/ApiDocument/Methods/GetElementIndex.md) method to Document API.
- Added the [ApiDocument/GetTablesOfContents](../usage-api/document-api/ApiDocument/Methods/GetTablesOfContents.md) method to Document API.
- Added the [ApiDocument/GetTablesOfFigures](../usage-api/document-api/ApiDocument/Methods/GetTablesOfFigures.md) method to Document API.
- Added the [ApiDocument/MoveCursorToFooter](../usage-api/document-api/ApiDocument/Methods/MoveCursorToFooter.md) method to Document API.
- Added the [ApiDocument/MoveCursorToHeader](../usage-api/document-api/ApiDocument/Methods/MoveCursorToHeader.md) method to Document API.
- Added the [ApiDocument/MoveCursorToMainDocument](../usage-api/document-api/ApiDocument/Methods/MoveCursorToMainDocument.md) method to Document API.
- Added the [ApiDocument/MoveToNextCell](../usage-api/document-api/ApiDocument/Methods/MoveToNextCell.md) method to Document API.
- Added the [ApiDocument/MoveToPrevCell](../usage-api/document-api/ApiDocument/Methods/MoveToPrevCell.md) method to Document API.
- Added the [ApiDocument/SelectCurrentSentence](../usage-api/document-api/ApiDocument/Methods/SelectCurrentSentence.md) method to Document API.

#### ApiDocumentContent methods

- Added the [ApiDocumentContent/GetElementIndex](../usage-api/document-api/ApiDocumentContent/Methods/GetElementIndex.md) method to Document API.

#### ApiDocumentVisitor class

- Added the [ApiDocumentVisitor](../usage-api/document-api/ApiDocumentVisitor/ApiDocumentVisitor.md) class to Document API.
- Added the [ApiDocumentVisitor/Stop](../usage-api/document-api/ApiDocumentVisitor/Methods/Stop.md) method to Document API.

#### ApiDrawing methods

- Added the [ApiDrawing/GetAllowOverlap](../usage-api/document-api/ApiDrawing/Methods/GetAllowOverlap.md) method to Document API.
- Added the [ApiDrawing/GetDescription](../usage-api/document-api/ApiDrawing/Methods/GetDescription.md) method to Document API.
- Added the [ApiDrawing/GetFill](../usage-api/document-api/ApiDrawing/Methods/GetFill.md) method to Document API.
- Added the [ApiDrawing/GetLine](../usage-api/document-api/ApiDrawing/Methods/GetLine.md) method to Document API.
- Added the [ApiDrawing/GetLockAspect](../usage-api/document-api/ApiDrawing/Methods/GetLockAspect.md) method to Document API.
- Added the [ApiDrawing/GetShadow](../usage-api/document-api/ApiDrawing/Methods/GetShadow.md) method to Document API.
- Added the [ApiDrawing/GetTextRange](../usage-api/document-api/ApiDrawing/Methods/GetTextRange.md) method to Document API.
- Added the [ApiDrawing/GetTitle](../usage-api/document-api/ApiDrawing/Methods/GetTitle.md) method to Document API.
- Added the [ApiDrawing/HasTextContent](../usage-api/document-api/ApiDrawing/Methods/HasTextContent.md) method to Document API.
- Added the [ApiDrawing/SetAllowOverlap](../usage-api/document-api/ApiDrawing/Methods/SetAllowOverlap.md) method to Document API.
- Added the [ApiDrawing/SetDescription](../usage-api/document-api/ApiDrawing/Methods/SetDescription.md) method to Document API.
- Added the [ApiDrawing/SetFill](../usage-api/document-api/ApiDrawing/Methods/SetFill.md) method to Document API.
- Added the [ApiDrawing/SetLine](../usage-api/document-api/ApiDrawing/Methods/SetLine.md) method to Document API.
- Added the [ApiDrawing/SetLockAspect](../usage-api/document-api/ApiDrawing/Methods/SetLockAspect.md) method to Document API.
- Added the [ApiDrawing/SetShadow](../usage-api/document-api/ApiDrawing/Methods/SetShadow.md) method to Document API.
- Added the [ApiDrawing/SetTitle](../usage-api/document-api/ApiDrawing/Methods/SetTitle.md) method to Document API.

#### ApiDropCap class

- Added the [ApiDropCap](../usage-api/document-api/ApiDropCap/ApiDropCap.md) class to Document API.
- Added the [ApiDropCap/Clear](../usage-api/document-api/ApiDropCap/Methods/Clear.md) method to Document API.
- Added the [ApiDropCap/GetClassType](../usage-api/document-api/ApiDropCap/Methods/GetClassType.md) method to Document API.
- Added the [ApiDropCap/GetDistanceFromText](../usage-api/document-api/ApiDropCap/Methods/GetDistanceFromText.md) method to Document API.
- Added the [ApiDropCap/GetLinesToDrop](../usage-api/document-api/ApiDropCap/Methods/GetLinesToDrop.md) method to Document API.
- Added the [ApiDropCap/GetParent](../usage-api/document-api/ApiDropCap/Methods/GetParent.md) method to Document API.
- Added the [ApiDropCap/GetPosition](../usage-api/document-api/ApiDropCap/Methods/GetPosition.md) method to Document API.
- Added the [ApiDropCap/SetDistanceFromText](../usage-api/document-api/ApiDropCap/Methods/SetDistanceFromText.md) method to Document API.
- Added the [ApiDropCap/SetFontFamily](../usage-api/document-api/ApiDropCap/Methods/SetFontFamily.md) method to Document API.
- Added the [ApiDropCap/SetLinesToDrop](../usage-api/document-api/ApiDropCap/Methods/SetLinesToDrop.md) method to Document API.
- Added the [ApiDropCap/SetPosition](../usage-api/document-api/ApiDropCap/Methods/SetPosition.md) method to Document API.

#### ApiFill methods

- Added the [ApiFill/GetColor](../usage-api/document-api/ApiFill/Methods/GetColor.md) method to Document API.
- Added the [ApiFill/GetTransparent](../usage-api/document-api/ApiFill/Methods/GetTransparent.md) method to Document API.
- Added the [ApiFill/SetTransparent](../usage-api/document-api/ApiFill/Methods/SetTransparent.md) method to Document API.

#### ApiFormBase methods

- Added the [ApiFormBase/GetParent](../usage-api/document-api/ApiFormBase/Methods/GetParent.md) method to Document API.
- Added the [ApiFormBase/GetPosInParent](../usage-api/document-api/ApiFormBase/Methods/GetPosInParent.md) method to Document API.

#### ApiGeometry methods

- Added the [ApiGeometry/GetClassType](../usage-api/document-api/ApiGeometry/Methods/GetClassType.md) method to Document API.

#### ApiGroup methods

- Added the [ApiGroup/GetAllowOverlap](../usage-api/document-api/ApiGroup/Methods/GetAllowOverlap.md) method to Document API.
- Added the [ApiGroup/GetDescription](../usage-api/document-api/ApiGroup/Methods/GetDescription.md) method to Document API.
- Added the [ApiGroup/GetFill](../usage-api/document-api/ApiGroup/Methods/GetFill.md) method to Document API.
- Added the [ApiGroup/GetLine](../usage-api/document-api/ApiGroup/Methods/GetLine.md) method to Document API.
- Added the [ApiGroup/GetLockAspect](../usage-api/document-api/ApiGroup/Methods/GetLockAspect.md) method to Document API.
- Added the [ApiGroup/GetShadow](../usage-api/document-api/ApiGroup/Methods/GetShadow.md) method to Document API.
- Added the [ApiGroup/GetTextRange](../usage-api/document-api/ApiGroup/Methods/GetTextRange.md) method to Document API.
- Added the [ApiGroup/GetTitle](../usage-api/document-api/ApiGroup/Methods/GetTitle.md) method to Document API.
- Added the [ApiGroup/HasTextContent](../usage-api/document-api/ApiGroup/Methods/HasTextContent.md) method to Document API.
- Added the [ApiGroup/SetAllowOverlap](../usage-api/document-api/ApiGroup/Methods/SetAllowOverlap.md) method to Document API.
- Added the [ApiGroup/SetDescription](../usage-api/document-api/ApiGroup/Methods/SetDescription.md) method to Document API.
- Added the [ApiGroup/SetFill](../usage-api/document-api/ApiGroup/Methods/SetFill.md) method to Document API.
- Added the [ApiGroup/SetLine](../usage-api/document-api/ApiGroup/Methods/SetLine.md) method to Document API.
- Added the [ApiGroup/SetLockAspect](../usage-api/document-api/ApiGroup/Methods/SetLockAspect.md) method to Document API.
- Added the [ApiGroup/SetShadow](../usage-api/document-api/ApiGroup/Methods/SetShadow.md) method to Document API.
- Added the [ApiGroup/SetTitle](../usage-api/document-api/ApiGroup/Methods/SetTitle.md) method to Document API.

#### ApiHyperlink methods

- Added the [ApiHyperlink/GetParent](../usage-api/document-api/ApiHyperlink/Methods/GetParent.md) method to Document API.
- Added the [ApiHyperlink/GetPosInParent](../usage-api/document-api/ApiHyperlink/Methods/GetPosInParent.md) method to Document API.

#### ApiImage methods

- Added the [ApiImage/GetAllowOverlap](../usage-api/document-api/ApiImage/Methods/GetAllowOverlap.md) method to Document API.
- Added the [ApiImage/GetDescription](../usage-api/document-api/ApiImage/Methods/GetDescription.md) method to Document API.
- Added the [ApiImage/GetFill](../usage-api/document-api/ApiImage/Methods/GetFill.md) method to Document API.
- Added the [ApiImage/GetLine](../usage-api/document-api/ApiImage/Methods/GetLine.md) method to Document API.
- Added the [ApiImage/GetLockAspect](../usage-api/document-api/ApiImage/Methods/GetLockAspect.md) method to Document API.
- Added the [ApiImage/GetShadow](../usage-api/document-api/ApiImage/Methods/GetShadow.md) method to Document API.
- Added the [ApiImage/GetTextRange](../usage-api/document-api/ApiImage/Methods/GetTextRange.md) method to Document API.
- Added the [ApiImage/GetTitle](../usage-api/document-api/ApiImage/Methods/GetTitle.md) method to Document API.
- Added the [ApiImage/HasTextContent](../usage-api/document-api/ApiImage/Methods/HasTextContent.md) method to Document API.
- Added the [ApiImage/SetAllowOverlap](../usage-api/document-api/ApiImage/Methods/SetAllowOverlap.md) method to Document API.
- Added the [ApiImage/SetDescription](../usage-api/document-api/ApiImage/Methods/SetDescription.md) method to Document API.
- Added the [ApiImage/SetFill](../usage-api/document-api/ApiImage/Methods/SetFill.md) method to Document API.
- Added the [ApiImage/SetLine](../usage-api/document-api/ApiImage/Methods/SetLine.md) method to Document API.
- Added the [ApiImage/SetLockAspect](../usage-api/document-api/ApiImage/Methods/SetLockAspect.md) method to Document API.
- Added the [ApiImage/SetShadow](../usage-api/document-api/ApiImage/Methods/SetShadow.md) method to Document API.
- Added the [ApiImage/SetTitle](../usage-api/document-api/ApiImage/Methods/SetTitle.md) method to Document API.

#### ApiInlineLvlSdt methods

- Added the [ApiInlineLvlSdt/GetElementIndex](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetElementIndex.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetParent](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetParent.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetPosInParent](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetPosInParent.md) method to Document API.

#### ApiMath class

- Added the [ApiMath](../usage-api/document-api/ApiMath/ApiMath.md) class to Document API.
- Added the [ApiMath/GetClassType](../usage-api/document-api/ApiMath/Methods/GetClassType.md) method to Document API.
- Added the [ApiMath/GetParent](../usage-api/document-api/ApiMath/Methods/GetParent.md) method to Document API.
- Added the [ApiMath/GetPosInParent](../usage-api/document-api/ApiMath/Methods/GetPosInParent.md) method to Document API.
- Added the [ApiMath/GetText](../usage-api/document-api/ApiMath/Methods/GetText.md) method to Document API.

#### ApiOleObject methods

- Added the [ApiOleObject/GetAllowOverlap](../usage-api/document-api/ApiOleObject/Methods/GetAllowOverlap.md) method to Document API.
- Added the [ApiOleObject/GetDescription](../usage-api/document-api/ApiOleObject/Methods/GetDescription.md) method to Document API.
- Added the [ApiOleObject/GetFill](../usage-api/document-api/ApiOleObject/Methods/GetFill.md) method to Document API.
- Added the [ApiOleObject/GetLine](../usage-api/document-api/ApiOleObject/Methods/GetLine.md) method to Document API.
- Added the [ApiOleObject/GetLockAspect](../usage-api/document-api/ApiOleObject/Methods/GetLockAspect.md) method to Document API.
- Added the [ApiOleObject/GetShadow](../usage-api/document-api/ApiOleObject/Methods/GetShadow.md) method to Document API.
- Added the [ApiOleObject/GetTextRange](../usage-api/document-api/ApiOleObject/Methods/GetTextRange.md) method to Document API.
- Added the [ApiOleObject/GetTitle](../usage-api/document-api/ApiOleObject/Methods/GetTitle.md) method to Document API.
- Added the [ApiOleObject/HasTextContent](../usage-api/document-api/ApiOleObject/Methods/HasTextContent.md) method to Document API.
- Added the [ApiOleObject/SetAllowOverlap](../usage-api/document-api/ApiOleObject/Methods/SetAllowOverlap.md) method to Document API.
- Added the [ApiOleObject/SetDescription](../usage-api/document-api/ApiOleObject/Methods/SetDescription.md) method to Document API.
- Added the [ApiOleObject/SetFill](../usage-api/document-api/ApiOleObject/Methods/SetFill.md) method to Document API.
- Added the [ApiOleObject/SetLine](../usage-api/document-api/ApiOleObject/Methods/SetLine.md) method to Document API.
- Added the [ApiOleObject/SetLockAspect](../usage-api/document-api/ApiOleObject/Methods/SetLockAspect.md) method to Document API.
- Added the [ApiOleObject/SetShadow](../usage-api/document-api/ApiOleObject/Methods/SetShadow.md) method to Document API.
- Added the [ApiOleObject/SetTitle](../usage-api/document-api/ApiOleObject/Methods/SetTitle.md) method to Document API.

#### ApiParagraph methods

- Added the [ApiParagraph/GetDropCap](../usage-api/document-api/ApiParagraph/Methods/GetDropCap.md) method to Document API.
- Added the [ApiParagraph/GetElementIndex](../usage-api/document-api/ApiParagraph/Methods/GetElementIndex.md) method to Document API.
- Added the [ApiParagraph/GetParent](../usage-api/document-api/ApiParagraph/Methods/GetParent.md) method to Document API.
- Added the [ApiParagraph/IsEmpty](../usage-api/document-api/ApiParagraph/Methods/IsEmpty.md) method to Document API.
- Added the [ApiParagraph/SetDropCap](../usage-api/document-api/ApiParagraph/Methods/SetDropCap.md) method to Document API.
- Added the [ApiParagraph/SetLanguage](../usage-api/document-api/ApiParagraph/Methods/SetLanguage.md) method to Document API.

#### ApiPictureForm methods

- Added the [ApiPictureForm/GetParent](../usage-api/document-api/ApiPictureForm/Methods/GetParent.md) method to Document API.
- Added the [ApiPictureForm/GetPosInParent](../usage-api/document-api/ApiPictureForm/Methods/GetPosInParent.md) method to Document API.

#### ApiRange methods

- Added the [ApiRange/SetLanguage](../usage-api/document-api/ApiRange/Methods/SetLanguage.md) method to Document API.

#### ApiRun methods

- Added the [ApiRun/GetParent](../usage-api/document-api/ApiRun/Methods/GetParent.md) method to Document API.
- Added the [ApiRun/GetPosInParent](../usage-api/document-api/ApiRun/Methods/GetPosInParent.md) method to Document API.
- Added the [ApiRun/SetText](../usage-api/document-api/ApiRun/Methods/SetText.md) method to Document API.

#### ApiShadow class

- Added the [ApiShadow](../usage-api/document-api/ApiShadow/ApiShadow.md) class to Document API.
- Added the [ApiShadow/GetClassType](../usage-api/document-api/ApiShadow/Methods/GetClassType.md) method to Document API.
- Added the [ApiShadow/GetSettings](../usage-api/document-api/ApiShadow/Methods/GetSettings.md) method to Document API.

#### ApiShape methods

- Added the [ApiShape/GetAllowOverlap](../usage-api/document-api/ApiShape/Methods/GetAllowOverlap.md) method to Document API.
- Added the [ApiShape/GetDescription](../usage-api/document-api/ApiShape/Methods/GetDescription.md) method to Document API.
- Added the [ApiShape/GetLockAspect](../usage-api/document-api/ApiShape/Methods/GetLockAspect.md) method to Document API.
- Added the [ApiShape/GetShadow](../usage-api/document-api/ApiShape/Methods/GetShadow.md) method to Document API.
- Added the [ApiShape/GetTextRange](../usage-api/document-api/ApiShape/Methods/GetTextRange.md) method to Document API.
- Added the [ApiShape/GetTitle](../usage-api/document-api/ApiShape/Methods/GetTitle.md) method to Document API.
- Added the [ApiShape/GetVerticalTextAlign](../usage-api/document-api/ApiShape/Methods/GetVerticalTextAlign.md) method to Document API.
- Added the [ApiShape/HasTextContent](../usage-api/document-api/ApiShape/Methods/HasTextContent.md) method to Document API.
- Added the [ApiShape/SetAllowOverlap](../usage-api/document-api/ApiShape/Methods/SetAllowOverlap.md) method to Document API.
- Added the [ApiShape/SetDescription](../usage-api/document-api/ApiShape/Methods/SetDescription.md) method to Document API.
- Added the [ApiShape/SetLockAspect](../usage-api/document-api/ApiShape/Methods/SetLockAspect.md) method to Document API.
- Added the [ApiShape/SetShadow](../usage-api/document-api/ApiShape/Methods/SetShadow.md) method to Document API.
- Added the [ApiShape/SetTitle](../usage-api/document-api/ApiShape/Methods/SetTitle.md) method to Document API.

#### ApiShd class

- Added the [ApiShd](../usage-api/document-api/ApiShd/ApiShd.md) class to Document API.
- Added the [ApiShd/GetClassType](../usage-api/document-api/ApiShd/Methods/GetClassType.md) method to Document API.
- Added the [ApiShd/GetColor](../usage-api/document-api/ApiShd/Methods/GetColor.md) method to Document API.
- Added the [ApiShd/GetType](../usage-api/document-api/ApiShd/Methods/GetType.md) method to Document API.

#### ApiSignatureForm methods

- Added the [ApiSignatureForm/GetImage](../usage-api/document-api/ApiSignatureForm/Methods/GetImage.md) method to Document API.
- Added the [ApiSignatureForm/GetParent](../usage-api/document-api/ApiSignatureForm/Methods/GetParent.md) method to Document API.
- Added the [ApiSignatureForm/GetPosInParent](../usage-api/document-api/ApiSignatureForm/Methods/GetPosInParent.md) method to Document API.
- Added the [ApiSignatureForm/SetImage](../usage-api/document-api/ApiSignatureForm/Methods/SetImage.md) method to Document API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/GetAllowOverlap](../usage-api/document-api/ApiSmartArt/Methods/GetAllowOverlap.md) method to Document API.
- Added the [ApiSmartArt/GetDescription](../usage-api/document-api/ApiSmartArt/Methods/GetDescription.md) method to Document API.
- Added the [ApiSmartArt/GetFill](../usage-api/document-api/ApiSmartArt/Methods/GetFill.md) method to Document API.
- Added the [ApiSmartArt/GetLine](../usage-api/document-api/ApiSmartArt/Methods/GetLine.md) method to Document API.
- Added the [ApiSmartArt/GetLockAspect](../usage-api/document-api/ApiSmartArt/Methods/GetLockAspect.md) method to Document API.
- Added the [ApiSmartArt/GetShadow](../usage-api/document-api/ApiSmartArt/Methods/GetShadow.md) method to Document API.
- Added the [ApiSmartArt/GetTextRange](../usage-api/document-api/ApiSmartArt/Methods/GetTextRange.md) method to Document API.
- Added the [ApiSmartArt/GetTitle](../usage-api/document-api/ApiSmartArt/Methods/GetTitle.md) method to Document API.
- Added the [ApiSmartArt/HasTextContent](../usage-api/document-api/ApiSmartArt/Methods/HasTextContent.md) method to Document API.
- Added the [ApiSmartArt/SetAllowOverlap](../usage-api/document-api/ApiSmartArt/Methods/SetAllowOverlap.md) method to Document API.
- Added the [ApiSmartArt/SetDescription](../usage-api/document-api/ApiSmartArt/Methods/SetDescription.md) method to Document API.
- Added the [ApiSmartArt/SetFill](../usage-api/document-api/ApiSmartArt/Methods/SetFill.md) method to Document API.
- Added the [ApiSmartArt/SetLine](../usage-api/document-api/ApiSmartArt/Methods/SetLine.md) method to Document API.
- Added the [ApiSmartArt/SetLockAspect](../usage-api/document-api/ApiSmartArt/Methods/SetLockAspect.md) method to Document API.
- Added the [ApiSmartArt/SetShadow](../usage-api/document-api/ApiSmartArt/Methods/SetShadow.md) method to Document API.
- Added the [ApiSmartArt/SetTitle](../usage-api/document-api/ApiSmartArt/Methods/SetTitle.md) method to Document API.

#### ApiStroke methods

- Added the [ApiStroke/GetBeginArrow](../usage-api/document-api/ApiStroke/Methods/GetBeginArrow.md) method to Document API.
- Added the [ApiStroke/GetCapType](../usage-api/document-api/ApiStroke/Methods/GetCapType.md) method to Document API.
- Added the [ApiStroke/GetEndArrow](../usage-api/document-api/ApiStroke/Methods/GetEndArrow.md) method to Document API.
- Added the [ApiStroke/GetJoinType](../usage-api/document-api/ApiStroke/Methods/GetJoinType.md) method to Document API.
- Added the [ApiStroke/SetBeginArrow](../usage-api/document-api/ApiStroke/Methods/SetBeginArrow.md) method to Document API.
- Added the [ApiStroke/SetCapType](../usage-api/document-api/ApiStroke/Methods/SetCapType.md) method to Document API.
- Added the [ApiStroke/SetEndArrow](../usage-api/document-api/ApiStroke/Methods/SetEndArrow.md) method to Document API.
- Added the [ApiStroke/SetJoinType](../usage-api/document-api/ApiStroke/Methods/SetJoinType.md) method to Document API.

#### ApiTable methods

- Added the [ApiTable/GetColumnWidth](../usage-api/document-api/ApiTable/Methods/GetColumnWidth.md) method to Document API.
- Added the [ApiTable/GetColumnsCount](../usage-api/document-api/ApiTable/Methods/GetColumnsCount.md) method to Document API.
- Added the [ApiTable/GetParent](../usage-api/document-api/ApiTable/Methods/GetParent.md) method to Document API.
- Added the [ApiTable/GetSelectedCells](../usage-api/document-api/ApiTable/Methods/GetSelectedCells.md) method to Document API.
- Added the [ApiTable/GetSelectedColumnsCells](../usage-api/document-api/ApiTable/Methods/GetSelectedColumnsCells.md) method to Document API.
- Added the [ApiTable/GetSelectedRows](../usage-api/document-api/ApiTable/Methods/GetSelectedRows.md) method to Document API.
- Added the [ApiTable/GetTableLook](../usage-api/document-api/ApiTable/Methods/GetTableLook.md) method to Document API.
- Added the [ApiTable/SelectRange](../usage-api/document-api/ApiTable/Methods/SelectRange.md) method to Document API.
- Added the [ApiTable/SetColumnWidth](../usage-api/document-api/ApiTable/Methods/SetColumnWidth.md) method to Document API.
- Added the [ApiTable/SetHeight](../usage-api/document-api/ApiTable/Methods/SetHeight.md) method to Document API.

#### ApiTableOfContents class

- Added the [ApiTableOfContents](../usage-api/document-api/ApiTableOfContents/ApiTableOfContents.md) class to Document API.
- Added the [ApiTableOfContents/Delete](../usage-api/document-api/ApiTableOfContents/Methods/Delete.md) method to Document API.
- Added the [ApiTableOfContents/GetClassType](../usage-api/document-api/ApiTableOfContents/Methods/GetClassType.md) method to Document API.
- Added the [ApiTableOfContents/GetIncludePageNumbers](../usage-api/document-api/ApiTableOfContents/Methods/GetIncludePageNumbers.md) method to Document API.
- Added the [ApiTableOfContents/GetLowerHeadingLevel](../usage-api/document-api/ApiTableOfContents/Methods/GetLowerHeadingLevel.md) method to Document API.
- Added the [ApiTableOfContents/GetParent](../usage-api/document-api/ApiTableOfContents/Methods/GetParent.md) method to Document API.
- Added the [ApiTableOfContents/GetRange](../usage-api/document-api/ApiTableOfContents/Methods/GetRange.md) method to Document API.
- Added the [ApiTableOfContents/GetRightAlignPageNumbers](../usage-api/document-api/ApiTableOfContents/Methods/GetRightAlignPageNumbers.md) method to Document API.
- Added the [ApiTableOfContents/GetUpperHeadingLevel](../usage-api/document-api/ApiTableOfContents/Methods/GetUpperHeadingLevel.md) method to Document API.
- Added the [ApiTableOfContents/GetUseHyperlinks](../usage-api/document-api/ApiTableOfContents/Methods/GetUseHyperlinks.md) method to Document API.
- Added the [ApiTableOfContents/SetIncludePageNumbers](../usage-api/document-api/ApiTableOfContents/Methods/SetIncludePageNumbers.md) method to Document API.
- Added the [ApiTableOfContents/SetLowerHeadingLevel](../usage-api/document-api/ApiTableOfContents/Methods/SetLowerHeadingLevel.md) method to Document API.
- Added the [ApiTableOfContents/SetPr](../usage-api/document-api/ApiTableOfContents/Methods/SetPr.md) method to Document API.
- Added the [ApiTableOfContents/SetRightAlignPageNumbers](../usage-api/document-api/ApiTableOfContents/Methods/SetRightAlignPageNumbers.md) method to Document API.
- Added the [ApiTableOfContents/SetUpperHeadingLevel](../usage-api/document-api/ApiTableOfContents/Methods/SetUpperHeadingLevel.md) method to Document API.
- Added the [ApiTableOfContents/SetUseHyperlinks](../usage-api/document-api/ApiTableOfContents/Methods/SetUseHyperlinks.md) method to Document API.
- Added the [ApiTableOfContents/Update](../usage-api/document-api/ApiTableOfContents/Methods/Update.md) method to Document API.

#### ApiTableOfFigures class

- Added the [ApiTableOfFigures](../usage-api/document-api/ApiTableOfFigures/ApiTableOfFigures.md) class to Document API.
- Added the [ApiTableOfFigures/Delete](../usage-api/document-api/ApiTableOfFigures/Methods/Delete.md) method to Document API.
- Added the [ApiTableOfFigures/GetCaption](../usage-api/document-api/ApiTableOfFigures/Methods/GetCaption.md) method to Document API.
- Added the [ApiTableOfFigures/GetClassType](../usage-api/document-api/ApiTableOfFigures/Methods/GetClassType.md) method to Document API.
- Added the [ApiTableOfFigures/GetIncludeLabel](../usage-api/document-api/ApiTableOfFigures/Methods/GetIncludeLabel.md) method to Document API.
- Added the [ApiTableOfFigures/GetIncludePageNumbers](../usage-api/document-api/ApiTableOfFigures/Methods/GetIncludePageNumbers.md) method to Document API.
- Added the [ApiTableOfFigures/GetParent](../usage-api/document-api/ApiTableOfFigures/Methods/GetParent.md) method to Document API.
- Added the [ApiTableOfFigures/GetRange](../usage-api/document-api/ApiTableOfFigures/Methods/GetRange.md) method to Document API.
- Added the [ApiTableOfFigures/GetRightAlignPageNumbers](../usage-api/document-api/ApiTableOfFigures/Methods/GetRightAlignPageNumbers.md) method to Document API.
- Added the [ApiTableOfFigures/GetUseHyperlinks](../usage-api/document-api/ApiTableOfFigures/Methods/GetUseHyperlinks.md) method to Document API.
- Added the [ApiTableOfFigures/SetCaption](../usage-api/document-api/ApiTableOfFigures/Methods/SetCaption.md) method to Document API.
- Added the [ApiTableOfFigures/SetIncludeLabel](../usage-api/document-api/ApiTableOfFigures/Methods/SetIncludeLabel.md) method to Document API.
- Added the [ApiTableOfFigures/SetIncludePageNumbers](../usage-api/document-api/ApiTableOfFigures/Methods/SetIncludePageNumbers.md) method to Document API.
- Added the [ApiTableOfFigures/SetPr](../usage-api/document-api/ApiTableOfFigures/Methods/SetPr.md) method to Document API.
- Added the [ApiTableOfFigures/SetRightAlignPageNumbers](../usage-api/document-api/ApiTableOfFigures/Methods/SetRightAlignPageNumbers.md) method to Document API.
- Added the [ApiTableOfFigures/SetUseHyperlinks](../usage-api/document-api/ApiTableOfFigures/Methods/SetUseHyperlinks.md) method to Document API.
- Added the [ApiTableOfFigures/Update](../usage-api/document-api/ApiTableOfFigures/Methods/Update.md) method to Document API.

#### ApiTableRow methods

- Added the [ApiTableRow/GetHeight](../usage-api/document-api/ApiTableRow/Methods/GetHeight.md) method to Document API.
- Added the [ApiTableRow/SetRowPr](../usage-api/document-api/ApiTableRow/Methods/SetRowPr.md) method to Document API.

#### ApiTablesOfContents class

- Added the [ApiTablesOfContents](../usage-api/document-api/ApiTablesOfContents/ApiTablesOfContents.md) class to Document API.
- Added the [ApiTablesOfContents/Add](../usage-api/document-api/ApiTablesOfContents/Methods/Add.md) method to Document API.
- Added the [ApiTablesOfContents/GetClassType](../usage-api/document-api/ApiTablesOfContents/Methods/GetClassType.md) method to Document API.
- Added the [ApiTablesOfContents/GetCount](../usage-api/document-api/ApiTablesOfContents/Methods/GetCount.md) method to Document API.
- Added the [ApiTablesOfContents/GetItem](../usage-api/document-api/ApiTablesOfContents/Methods/GetItem.md) method to Document API.
- Added the [ApiTablesOfContents/GetParent](../usage-api/document-api/ApiTablesOfContents/Methods/GetParent.md) method to Document API.

#### ApiTablesOfFigures class

- Added the [ApiTablesOfFigures](../usage-api/document-api/ApiTablesOfFigures/ApiTablesOfFigures.md) class to Document API.
- Added the [ApiTablesOfFigures/Add](../usage-api/document-api/ApiTablesOfFigures/Methods/Add.md) method to Document API.
- Added the [ApiTablesOfFigures/GetClassType](../usage-api/document-api/ApiTablesOfFigures/Methods/GetClassType.md) method to Document API.
- Added the [ApiTablesOfFigures/GetCount](../usage-api/document-api/ApiTablesOfFigures/Methods/GetCount.md) method to Document API.
- Added the [ApiTablesOfFigures/GetItem](../usage-api/document-api/ApiTablesOfFigures/Methods/GetItem.md) method to Document API.
- Added the [ApiTablesOfFigures/GetParent](../usage-api/document-api/ApiTablesOfFigures/Methods/GetParent.md) method to Document API.

#### ApiTextForm methods

- Added the [ApiTextForm/GetParent](../usage-api/document-api/ApiTextForm/Methods/GetParent.md) method to Document API.
- Added the [ApiTextForm/GetPosInParent](../usage-api/document-api/ApiTextForm/Methods/GetPosInParent.md) method to Document API.

#### Document types

- Added the [ChartTypeLegacy](../usage-api/document-api/Enumeration/ChartTypeLegacy.md) type to the simple type definitions.
- Added the [ComparisonPr](../usage-api/document-api/Enumeration/ComparisonPr.md) type to the simple type definitions.
- Added the [LineCapType](../usage-api/document-api/Enumeration/LineCapType.md) type to the simple type definitions.
- Added the [LineEndSize](../usage-api/document-api/Enumeration/LineEndSize.md) type to the simple type definitions.
- Added the [LineEndType](../usage-api/document-api/Enumeration/LineEndType.md) type to the simple type definitions.
- Added the [LineJoinType](../usage-api/document-api/Enumeration/LineJoinType.md) type to the simple type definitions.
- Added the [ParagraphLikeContainer](../usage-api/document-api/Enumeration/ParagraphLikeContainer.md) type to the simple type definitions.
- Added the [ShadowSettings](../usage-api/document-api/Enumeration/ShadowSettings.md) type to the simple type definitions.
- Added the [ShapesMergeOperation](../usage-api/document-api/Enumeration/ShapesMergeOperation.md) type to the simple type definitions.
- Added the [TableLook](../usage-api/document-api/Enumeration/TableLook.md) type to the simple type definitions.

### Form methods

#### ApiCheckBoxForm methods

- Added the [ApiCheckBoxForm/GetParent](../usage-api/form-api/ApiCheckBoxForm/Methods/GetParent.md) method to Form API.
- Added the [ApiCheckBoxForm/GetPosInParent](../usage-api/form-api/ApiCheckBoxForm/Methods/GetPosInParent.md) method to Form API.

#### ApiComboBoxForm methods

- Added the [ApiComboBoxForm/GetParent](../usage-api/form-api/ApiComboBoxForm/Methods/GetParent.md) method to Form API.
- Added the [ApiComboBoxForm/GetPosInParent](../usage-api/form-api/ApiComboBoxForm/Methods/GetPosInParent.md) method to Form API.

#### ApiComplexForm methods

- Added the [ApiComplexForm/GetParent](../usage-api/form-api/ApiComplexForm/Methods/GetParent.md) method to Form API.
- Added the [ApiComplexForm/GetPosInParent](../usage-api/form-api/ApiComplexForm/Methods/GetPosInParent.md) method to Form API.

#### ApiDateForm methods

- Added the [ApiDateForm/GetParent](../usage-api/form-api/ApiDateForm/Methods/GetParent.md) method to Form API.
- Added the [ApiDateForm/GetPosInParent](../usage-api/form-api/ApiDateForm/Methods/GetPosInParent.md) method to Form API.

#### ApiFormBase methods

- Added the [ApiFormBase/GetParent](../usage-api/form-api/ApiFormBase/Methods/GetParent.md) method to Form API.
- Added the [ApiFormBase/GetPosInParent](../usage-api/form-api/ApiFormBase/Methods/GetPosInParent.md) method to Form API.

#### ApiPictureForm methods

- Added the [ApiPictureForm/GetParent](../usage-api/form-api/ApiPictureForm/Methods/GetParent.md) method to Form API.
- Added the [ApiPictureForm/GetPosInParent](../usage-api/form-api/ApiPictureForm/Methods/GetPosInParent.md) method to Form API.

#### ApiSignatureForm methods

- Added the [ApiSignatureForm/GetImage](../usage-api/form-api/ApiSignatureForm/Methods/GetImage.md) method to Form API.
- Added the [ApiSignatureForm/GetParent](../usage-api/form-api/ApiSignatureForm/Methods/GetParent.md) method to Form API.
- Added the [ApiSignatureForm/GetPosInParent](../usage-api/form-api/ApiSignatureForm/Methods/GetPosInParent.md) method to Form API.
- Added the [ApiSignatureForm/SetImage](../usage-api/form-api/ApiSignatureForm/Methods/SetImage.md) method to Form API.

#### ApiTextForm methods

- Added the [ApiTextForm/GetParent](../usage-api/form-api/ApiTextForm/Methods/GetParent.md) method to Form API.
- Added the [ApiTextForm/GetPosInParent](../usage-api/form-api/ApiTextForm/Methods/GetPosInParent.md) method to Form API.

#### Form types

- Added the [ParagraphLikeContainer](../usage-api/form-api/Enumeration/ParagraphLikeContainer.md) type to the simple type definitions.

### Spreadsheet methods

#### Api methods

- Added the [Api/Calculate](../usage-api/spreadsheet-api/Api/Methods/Calculate.md) method to Spreadsheet API.
- Added the [Api/CreateMath](../usage-api/spreadsheet-api/Api/Methods/CreateMath.md) method to Spreadsheet API.
- Added the [Api/CreateShadow](../usage-api/spreadsheet-api/Api/Methods/CreateShadow.md) method to Spreadsheet API.
- Added the `Api/CreateShd` method to Spreadsheet API.
- Added the [Api/GetByInternalId](../usage-api/spreadsheet-api/Api/Methods/GetByInternalId.md) method to Spreadsheet API.
- Added the [Api/MergeShapes](../usage-api/spreadsheet-api/Api/Methods/MergeShapes.md) method to Spreadsheet API.
- Added the [Api/Redraw](../usage-api/spreadsheet-api/Api/Methods/Redraw.md) method to Spreadsheet API.

#### ApiAboveAverage methods

- Added the [ApiAboveAverage/GetStopIfTrue](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetStopIfTrue.md) method to Spreadsheet API.
- Added the [ApiAboveAverage/SetStopIfTrue](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetStopIfTrue.md) method to Spreadsheet API.

#### ApiBullet methods

- Added the [ApiBullet/ToJSON](../usage-api/spreadsheet-api/ApiBullet/Methods/ToJSON.md) method to Spreadsheet API.

#### ApiChart methods

- Added the [ApiChart/GetDescription](../usage-api/spreadsheet-api/ApiChart/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiChart/GetFill](../usage-api/spreadsheet-api/ApiChart/Methods/GetFill.md) method to Spreadsheet API.
- Added the [ApiChart/GetInternalId](../usage-api/spreadsheet-api/ApiChart/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiChart/GetLine](../usage-api/spreadsheet-api/ApiChart/Methods/GetLine.md) method to Spreadsheet API.
- Added the [ApiChart/GetLockAspect](../usage-api/spreadsheet-api/ApiChart/Methods/GetLockAspect.md) method to Spreadsheet API.
- Added the [ApiChart/GetPosX](../usage-api/spreadsheet-api/ApiChart/Methods/GetPosX.md) method to Spreadsheet API.
- Added the [ApiChart/GetPosY](../usage-api/spreadsheet-api/ApiChart/Methods/GetPosY.md) method to Spreadsheet API.
- Added the [ApiChart/GetPosition](../usage-api/spreadsheet-api/ApiChart/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiChart/GetShadow](../usage-api/spreadsheet-api/ApiChart/Methods/GetShadow.md) method to Spreadsheet API.
- Added the [ApiChart/GetTextRange](../usage-api/spreadsheet-api/ApiChart/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiChart/GetType](../usage-api/spreadsheet-api/ApiChart/Methods/GetType.md) method to Spreadsheet API.
- Added the [ApiChart/HasTextContent](../usage-api/spreadsheet-api/ApiChart/Methods/HasTextContent.md) method to Spreadsheet API.
- Added the [ApiChart/SetDataLabelsTextPr](../usage-api/spreadsheet-api/ApiChart/Methods/SetDataLabelsTextPr.md) method to Spreadsheet API.
- Added the [ApiChart/SetDescription](../usage-api/spreadsheet-api/ApiChart/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiChart/SetFill](../usage-api/spreadsheet-api/ApiChart/Methods/SetFill.md) method to Spreadsheet API.
- Added the [ApiChart/SetLine](../usage-api/spreadsheet-api/ApiChart/Methods/SetLine.md) method to Spreadsheet API.
- Added the [ApiChart/SetLockAspect](../usage-api/spreadsheet-api/ApiChart/Methods/SetLockAspect.md) method to Spreadsheet API.
- Added the [ApiChart/SetPointDataLabelTextPr](../usage-api/spreadsheet-api/ApiChart/Methods/SetPointDataLabelTextPr.md) method to Spreadsheet API.
- Added the [ApiChart/SetShadow](../usage-api/spreadsheet-api/ApiChart/Methods/SetShadow.md) method to Spreadsheet API.
- Added the [ApiChart/SetShowDataTable](../usage-api/spreadsheet-api/ApiChart/Methods/SetShowDataTable.md) method to Spreadsheet API.

#### ApiChartSeries methods

- Added the [ApiChartSeries/GetType](../usage-api/spreadsheet-api/ApiChartSeries/Methods/GetType.md) method to Spreadsheet API.

#### ApiColor methods

- Added the [ApiColor/GetTintAndShade](../usage-api/spreadsheet-api/ApiColor/Methods/GetTintAndShade.md) method to Spreadsheet API.

#### ApiColorScale methods

- Added the [ApiColorScale/GetStopIfTrue](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetStopIfTrue.md) method to Spreadsheet API.
- Added the [ApiColorScale/SetStopIfTrue](../usage-api/spreadsheet-api/ApiColorScale/Methods/SetStopIfTrue.md) method to Spreadsheet API.

#### ApiDatabar methods

- Added the [ApiDatabar/GetStopIfTrue](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetStopIfTrue.md) method to Spreadsheet API.
- Added the [ApiDatabar/SetStopIfTrue](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetStopIfTrue.md) method to Spreadsheet API.

#### ApiDocumentContent methods

- Added the [ApiDocumentContent/GetTextRange](../usage-api/spreadsheet-api/ApiDocumentContent/Methods/GetTextRange.md) method to Spreadsheet API.

#### ApiDrawing methods

- Added the [ApiDrawing/GetDescription](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetFill](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetFill.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetInternalId](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetLine](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetLine.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetLockAspect](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetLockAspect.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetPosX](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetPosX.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetPosY](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetPosY.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetPosition](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetShadow](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetShadow.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetTextRange](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetTitle](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiDrawing/HasTextContent](../usage-api/spreadsheet-api/ApiDrawing/Methods/HasTextContent.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetDescription](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetFill](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetFill.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetLine](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetLine.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetLockAspect](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetLockAspect.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetShadow](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetShadow.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetTitle](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetTitle.md) method to Spreadsheet API.

#### ApiFill methods

- Added the [ApiFill/GetColor](../usage-api/spreadsheet-api/ApiFill/Methods/GetColor.md) method to Spreadsheet API.
- Added the [ApiFill/GetTransparent](../usage-api/spreadsheet-api/ApiFill/Methods/GetTransparent.md) method to Spreadsheet API.
- Added the [ApiFill/SetTransparent](../usage-api/spreadsheet-api/ApiFill/Methods/SetTransparent.md) method to Spreadsheet API.

#### ApiFormatCondition methods

- Added the [ApiFormatCondition/GetStopIfTrue](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetStopIfTrue.md) method to Spreadsheet API.
- Added the [ApiFormatCondition/SetStopIfTrue](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetStopIfTrue.md) method to Spreadsheet API.

#### ApiGeometry methods

- Added the [ApiGeometry/GetClassType](../usage-api/spreadsheet-api/ApiGeometry/Methods/GetClassType.md) method to Spreadsheet API.

#### ApiGroup methods

- Added the [ApiGroup/GetDescription](../usage-api/spreadsheet-api/ApiGroup/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiGroup/GetFill](../usage-api/spreadsheet-api/ApiGroup/Methods/GetFill.md) method to Spreadsheet API.
- Added the [ApiGroup/GetInternalId](../usage-api/spreadsheet-api/ApiGroup/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiGroup/GetLine](../usage-api/spreadsheet-api/ApiGroup/Methods/GetLine.md) method to Spreadsheet API.
- Added the [ApiGroup/GetLockAspect](../usage-api/spreadsheet-api/ApiGroup/Methods/GetLockAspect.md) method to Spreadsheet API.
- Added the [ApiGroup/GetPosX](../usage-api/spreadsheet-api/ApiGroup/Methods/GetPosX.md) method to Spreadsheet API.
- Added the [ApiGroup/GetPosY](../usage-api/spreadsheet-api/ApiGroup/Methods/GetPosY.md) method to Spreadsheet API.
- Added the [ApiGroup/GetPosition](../usage-api/spreadsheet-api/ApiGroup/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiGroup/GetShadow](../usage-api/spreadsheet-api/ApiGroup/Methods/GetShadow.md) method to Spreadsheet API.
- Added the [ApiGroup/GetTextRange](../usage-api/spreadsheet-api/ApiGroup/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiGroup/GetTitle](../usage-api/spreadsheet-api/ApiGroup/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiGroup/HasTextContent](../usage-api/spreadsheet-api/ApiGroup/Methods/HasTextContent.md) method to Spreadsheet API.
- Added the [ApiGroup/SetDescription](../usage-api/spreadsheet-api/ApiGroup/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiGroup/SetFill](../usage-api/spreadsheet-api/ApiGroup/Methods/SetFill.md) method to Spreadsheet API.
- Added the [ApiGroup/SetLine](../usage-api/spreadsheet-api/ApiGroup/Methods/SetLine.md) method to Spreadsheet API.
- Added the [ApiGroup/SetLockAspect](../usage-api/spreadsheet-api/ApiGroup/Methods/SetLockAspect.md) method to Spreadsheet API.
- Added the [ApiGroup/SetShadow](../usage-api/spreadsheet-api/ApiGroup/Methods/SetShadow.md) method to Spreadsheet API.
- Added the [ApiGroup/SetTitle](../usage-api/spreadsheet-api/ApiGroup/Methods/SetTitle.md) method to Spreadsheet API.
- Added the [ApiGroup/Ungroup](../usage-api/spreadsheet-api/ApiGroup/Methods/Ungroup.md) method to Spreadsheet API.

#### ApiHeaderFooter class

- Added the [ApiHeaderFooter](../usage-api/spreadsheet-api/ApiHeaderFooter/ApiHeaderFooter.md) class to Spreadsheet API.
- Added the [ApiHeaderFooter/GetText](../usage-api/spreadsheet-api/ApiHeaderFooter/Methods/GetText.md) method to Spreadsheet API.
- Added the [ApiHeaderFooter/SetText](../usage-api/spreadsheet-api/ApiHeaderFooter/Methods/SetText.md) method to Spreadsheet API.

#### ApiHyperlink methods

- Added the [ApiHyperlink/Delete](../usage-api/spreadsheet-api/ApiHyperlink/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetAddress](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetAddress.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetName](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetRange](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetRange.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetScreenTip](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetScreenTip.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetSubAddress](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetSubAddress.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetTextRange](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetTextToDisplay](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetTextToDisplay.md) method to Spreadsheet API.
- Added the [ApiHyperlink/GetType](../usage-api/spreadsheet-api/ApiHyperlink/Methods/GetType.md) method to Spreadsheet API.
- Added the [ApiHyperlink/SetAddress](../usage-api/spreadsheet-api/ApiHyperlink/Methods/SetAddress.md) method to Spreadsheet API.
- Added the [ApiHyperlink/SetScreenTip](../usage-api/spreadsheet-api/ApiHyperlink/Methods/SetScreenTip.md) method to Spreadsheet API.
- Added the [ApiHyperlink/SetSubAddress](../usage-api/spreadsheet-api/ApiHyperlink/Methods/SetSubAddress.md) method to Spreadsheet API.
- Added the [ApiHyperlink/SetTextToDisplay](../usage-api/spreadsheet-api/ApiHyperlink/Methods/SetTextToDisplay.md) method to Spreadsheet API.

#### ApiIconSetCondition methods

- Added the [ApiIconSetCondition/GetStopIfTrue](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetStopIfTrue.md) method to Spreadsheet API.
- Added the [ApiIconSetCondition/SetStopIfTrue](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetStopIfTrue.md) method to Spreadsheet API.

#### ApiImage methods

- Added the [ApiImage/GetDescription](../usage-api/spreadsheet-api/ApiImage/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiImage/GetFill](../usage-api/spreadsheet-api/ApiImage/Methods/GetFill.md) method to Spreadsheet API.
- Added the [ApiImage/GetInternalId](../usage-api/spreadsheet-api/ApiImage/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiImage/GetLine](../usage-api/spreadsheet-api/ApiImage/Methods/GetLine.md) method to Spreadsheet API.
- Added the [ApiImage/GetLockAspect](../usage-api/spreadsheet-api/ApiImage/Methods/GetLockAspect.md) method to Spreadsheet API.
- Added the [ApiImage/GetPosX](../usage-api/spreadsheet-api/ApiImage/Methods/GetPosX.md) method to Spreadsheet API.
- Added the [ApiImage/GetPosY](../usage-api/spreadsheet-api/ApiImage/Methods/GetPosY.md) method to Spreadsheet API.
- Added the [ApiImage/GetPosition](../usage-api/spreadsheet-api/ApiImage/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiImage/GetShadow](../usage-api/spreadsheet-api/ApiImage/Methods/GetShadow.md) method to Spreadsheet API.
- Added the [ApiImage/GetTextRange](../usage-api/spreadsheet-api/ApiImage/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiImage/GetTitle](../usage-api/spreadsheet-api/ApiImage/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiImage/HasTextContent](../usage-api/spreadsheet-api/ApiImage/Methods/HasTextContent.md) method to Spreadsheet API.
- Added the [ApiImage/SetDescription](../usage-api/spreadsheet-api/ApiImage/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiImage/SetFill](../usage-api/spreadsheet-api/ApiImage/Methods/SetFill.md) method to Spreadsheet API.
- Added the [ApiImage/SetLine](../usage-api/spreadsheet-api/ApiImage/Methods/SetLine.md) method to Spreadsheet API.
- Added the [ApiImage/SetLockAspect](../usage-api/spreadsheet-api/ApiImage/Methods/SetLockAspect.md) method to Spreadsheet API.
- Added the [ApiImage/SetShadow](../usage-api/spreadsheet-api/ApiImage/Methods/SetShadow.md) method to Spreadsheet API.
- Added the [ApiImage/SetTitle](../usage-api/spreadsheet-api/ApiImage/Methods/SetTitle.md) method to Spreadsheet API.

#### ApiMath class

- Added the [ApiMath](../usage-api/spreadsheet-api/ApiMath/ApiMath.md) class to Spreadsheet API.
- Added the [ApiMath/GetClassType](../usage-api/spreadsheet-api/ApiMath/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiMath/GetText](../usage-api/spreadsheet-api/ApiMath/Methods/GetText.md) method to Spreadsheet API.

#### ApiOleObject methods

- Added the [ApiOleObject/GetDescription](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetFill](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetFill.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetInternalId](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetLine](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetLine.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetLockAspect](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetLockAspect.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetPosX](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetPosX.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetPosY](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetPosY.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetPosition](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetShadow](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetShadow.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetTextRange](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetTitle](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiOleObject/HasTextContent](../usage-api/spreadsheet-api/ApiOleObject/Methods/HasTextContent.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetDescription](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetFill](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetFill.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetLine](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetLine.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetLockAspect](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetLockAspect.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetShadow](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetShadow.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetTitle](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetTitle.md) method to Spreadsheet API.

#### ApiPage class

- Added the [ApiPage](../usage-api/spreadsheet-api/ApiPage/ApiPage.md) class to Spreadsheet API.
- Added the [ApiPage/GetCenterFooter](../usage-api/spreadsheet-api/ApiPage/Methods/GetCenterFooter.md) method to Spreadsheet API.
- Added the [ApiPage/GetCenterHeader](../usage-api/spreadsheet-api/ApiPage/Methods/GetCenterHeader.md) method to Spreadsheet API.
- Added the [ApiPage/GetLeftFooter](../usage-api/spreadsheet-api/ApiPage/Methods/GetLeftFooter.md) method to Spreadsheet API.
- Added the [ApiPage/GetLeftHeader](../usage-api/spreadsheet-api/ApiPage/Methods/GetLeftHeader.md) method to Spreadsheet API.
- Added the [ApiPage/GetRightFooter](../usage-api/spreadsheet-api/ApiPage/Methods/GetRightFooter.md) method to Spreadsheet API.
- Added the [ApiPage/GetRightHeader](../usage-api/spreadsheet-api/ApiPage/Methods/GetRightHeader.md) method to Spreadsheet API.

#### ApiPageSetup class

- Added the [ApiPageSetup](../usage-api/spreadsheet-api/ApiPageSetup/ApiPageSetup.md) class to Spreadsheet API.
- Added the [ApiPageSetup/GetAlignMarginsHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetAlignMarginsHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetBottomMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetBottomMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetCenterFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetCenterFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetCenterHeader](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetCenterHeader.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetCenterHorizontally](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetCenterHorizontally.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetCenterVertically](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetCenterVertically.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetDifferentFirstPageHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetDifferentFirstPageHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetEvenPage](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetEvenPage.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetFirstPage](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetFirstPage.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetFirstPageNumber](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetFirstPageNumber.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetFitToPagesTall](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetFitToPagesTall.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetFitToPagesWide](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetFitToPagesWide.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetFooterMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetFooterMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetHeaderMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetHeaderMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetLeftFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetLeftFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetLeftHeader](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetLeftHeader.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetLeftMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetLeftMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetOddAndEvenPagesHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetOddAndEvenPagesHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetOrientation](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetOrientation.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetPaperSize](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetPaperSize.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetParent](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetPrintArea](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetPrintArea.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetPrintGridlines](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetPrintGridlines.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetPrintHeadings](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetPrintHeadings.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetPrintTitleColumns](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetPrintTitleColumns.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetPrintTitleRows](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetPrintTitleRows.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetRightFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetRightFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetRightHeader](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetRightHeader.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetRightMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetRightMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetScaleWithDocHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetScaleWithDocHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetTopMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetTopMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/GetZoom](../usage-api/spreadsheet-api/ApiPageSetup/Methods/GetZoom.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetAlignMarginsHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetAlignMarginsHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetBottomMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetBottomMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetCenterFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetCenterFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetCenterHeader](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetCenterHeader.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetCenterHorizontally](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetCenterHorizontally.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetCenterVertically](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetCenterVertically.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetDifferentFirstPageHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetDifferentFirstPageHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetFirstPageNumber](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetFirstPageNumber.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetFitToPagesTall](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetFitToPagesTall.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetFitToPagesWide](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetFitToPagesWide.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetFooterMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetFooterMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetHeaderMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetHeaderMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetLeftFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetLeftFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetLeftHeader](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetLeftHeader.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetLeftMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetLeftMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetOddAndEvenPagesHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetOddAndEvenPagesHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetOrientation](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetOrientation.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetPaperSize](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetPaperSize.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetPrintArea](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetPrintArea.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetPrintGridlines](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetPrintGridlines.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetPrintHeadings](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetPrintHeadings.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetPrintTitleColumns](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetPrintTitleColumns.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetPrintTitleRows](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetPrintTitleRows.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetRightFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetRightFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetRightHeader](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetRightHeader.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetRightMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetRightMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetScaleWithDocHeaderFooter](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetScaleWithDocHeaderFooter.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetTopMargin](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetTopMargin.md) method to Spreadsheet API.
- Added the [ApiPageSetup/SetZoom](../usage-api/spreadsheet-api/ApiPageSetup/Methods/SetZoom.md) method to Spreadsheet API.

#### ApiParagraph methods

- Added the [ApiParagraph/GetTextRange](../usage-api/spreadsheet-api/ApiParagraph/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiParagraph/IsEmpty](../usage-api/spreadsheet-api/ApiParagraph/Methods/IsEmpty.md) method to Spreadsheet API.
- Added the [ApiParagraph/SetLanguage](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetLanguage.md) method to Spreadsheet API.
- Added the [ApiParagraph/ToHtml](../usage-api/spreadsheet-api/ApiParagraph/Methods/ToHtml.md) method to Spreadsheet API.

#### ApiPivotDataField methods

- Added the [ApiPivotDataField/Group](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/Group.md) method to Spreadsheet API.

#### ApiPivotField methods

- Added the [ApiPivotField/Group](../usage-api/spreadsheet-api/ApiPivotField/Methods/Group.md) method to Spreadsheet API.

#### ApiPivotTable methods

- Added the [ApiPivotTable/GetHasAutoFormat](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetHasAutoFormat.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetHasAutoFormat](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetHasAutoFormat.md) method to Spreadsheet API.

#### ApiRange methods

- Added the [ApiRange/GetHyperlinks](../usage-api/spreadsheet-api/ApiRange/Methods/GetHyperlinks.md) method to Spreadsheet API.
- Added the [ApiRange/RemoveDuplicates](../usage-api/spreadsheet-api/ApiRange/Methods/RemoveDuplicates.md) method to Spreadsheet API.

#### ApiRun methods

- Added the [ApiRun/GetTextRange](../usage-api/spreadsheet-api/ApiRun/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiRun/SetText](../usage-api/spreadsheet-api/ApiRun/Methods/SetText.md) method to Spreadsheet API.

#### ApiShadow class

- Added the [ApiShadow](../usage-api/spreadsheet-api/ApiShadow/ApiShadow.md) class to Spreadsheet API.
- Added the [ApiShadow/GetClassType](../usage-api/spreadsheet-api/ApiShadow/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiShadow/GetSettings](../usage-api/spreadsheet-api/ApiShadow/Methods/GetSettings.md) method to Spreadsheet API.

#### ApiShape methods

- Added the [ApiShape/GetDescription](../usage-api/spreadsheet-api/ApiShape/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiShape/GetInternalId](../usage-api/spreadsheet-api/ApiShape/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiShape/GetLockAspect](../usage-api/spreadsheet-api/ApiShape/Methods/GetLockAspect.md) method to Spreadsheet API.
- Added the [ApiShape/GetPosX](../usage-api/spreadsheet-api/ApiShape/Methods/GetPosX.md) method to Spreadsheet API.
- Added the [ApiShape/GetPosY](../usage-api/spreadsheet-api/ApiShape/Methods/GetPosY.md) method to Spreadsheet API.
- Added the [ApiShape/GetPosition](../usage-api/spreadsheet-api/ApiShape/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiShape/GetShadow](../usage-api/spreadsheet-api/ApiShape/Methods/GetShadow.md) method to Spreadsheet API.
- Added the [ApiShape/GetTextRange](../usage-api/spreadsheet-api/ApiShape/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiShape/GetTitle](../usage-api/spreadsheet-api/ApiShape/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiShape/GetVerticalTextAlign](../usage-api/spreadsheet-api/ApiShape/Methods/GetVerticalTextAlign.md) method to Spreadsheet API.
- Added the [ApiShape/HasTextContent](../usage-api/spreadsheet-api/ApiShape/Methods/HasTextContent.md) method to Spreadsheet API.
- Added the [ApiShape/SetDescription](../usage-api/spreadsheet-api/ApiShape/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiShape/SetLockAspect](../usage-api/spreadsheet-api/ApiShape/Methods/SetLockAspect.md) method to Spreadsheet API.
- Added the [ApiShape/SetShadow](../usage-api/spreadsheet-api/ApiShape/Methods/SetShadow.md) method to Spreadsheet API.
- Added the [ApiShape/SetTitle](../usage-api/spreadsheet-api/ApiShape/Methods/SetTitle.md) method to Spreadsheet API.

#### ApiShd class

- Added the `ApiShd` class to Spreadsheet API.
- Added the `ApiShd/GetClassType` method to Spreadsheet API.
- Added the `ApiShd/GetColor` method to Spreadsheet API.
- Added the `ApiShd/GetType` method to Spreadsheet API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/GetDescription](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetFill](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetFill.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetInternalId](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetLine](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetLine.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetLockAspect](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetLockAspect.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetPosX](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetPosX.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetPosY](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetPosY.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetPosition](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetShadow](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetShadow.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetTextRange](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetTextRange.md) method to Spreadsheet API.
- Added the [ApiSmartArt/GetTitle](../usage-api/spreadsheet-api/ApiSmartArt/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiSmartArt/HasTextContent](../usage-api/spreadsheet-api/ApiSmartArt/Methods/HasTextContent.md) method to Spreadsheet API.
- Added the [ApiSmartArt/SetDescription](../usage-api/spreadsheet-api/ApiSmartArt/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiSmartArt/SetFill](../usage-api/spreadsheet-api/ApiSmartArt/Methods/SetFill.md) method to Spreadsheet API.
- Added the [ApiSmartArt/SetLine](../usage-api/spreadsheet-api/ApiSmartArt/Methods/SetLine.md) method to Spreadsheet API.
- Added the [ApiSmartArt/SetLockAspect](../usage-api/spreadsheet-api/ApiSmartArt/Methods/SetLockAspect.md) method to Spreadsheet API.
- Added the [ApiSmartArt/SetShadow](../usage-api/spreadsheet-api/ApiSmartArt/Methods/SetShadow.md) method to Spreadsheet API.
- Added the [ApiSmartArt/SetTitle](../usage-api/spreadsheet-api/ApiSmartArt/Methods/SetTitle.md) method to Spreadsheet API.

#### ApiStroke methods

- Added the [ApiStroke/GetBeginArrow](../usage-api/spreadsheet-api/ApiStroke/Methods/GetBeginArrow.md) method to Spreadsheet API.
- Added the [ApiStroke/GetCapType](../usage-api/spreadsheet-api/ApiStroke/Methods/GetCapType.md) method to Spreadsheet API.
- Added the [ApiStroke/GetEndArrow](../usage-api/spreadsheet-api/ApiStroke/Methods/GetEndArrow.md) method to Spreadsheet API.
- Added the [ApiStroke/GetJoinType](../usage-api/spreadsheet-api/ApiStroke/Methods/GetJoinType.md) method to Spreadsheet API.
- Added the [ApiStroke/SetBeginArrow](../usage-api/spreadsheet-api/ApiStroke/Methods/SetBeginArrow.md) method to Spreadsheet API.
- Added the [ApiStroke/SetCapType](../usage-api/spreadsheet-api/ApiStroke/Methods/SetCapType.md) method to Spreadsheet API.
- Added the [ApiStroke/SetEndArrow](../usage-api/spreadsheet-api/ApiStroke/Methods/SetEndArrow.md) method to Spreadsheet API.
- Added the [ApiStroke/SetJoinType](../usage-api/spreadsheet-api/ApiStroke/Methods/SetJoinType.md) method to Spreadsheet API.

#### ApiTextPr methods

- Added the [ApiTextPr/SetColor](../usage-api/spreadsheet-api/ApiTextPr/Methods/SetColor.md) method to Spreadsheet API.
- Added the [ApiTextPr/SetLanguage](../usage-api/spreadsheet-api/ApiTextPr/Methods/SetLanguage.md) method to Spreadsheet API.

#### ApiTextRange class

- Added the [ApiTextRange](../usage-api/spreadsheet-api/ApiTextRange/ApiTextRange.md) class to Spreadsheet API.
- Added the [ApiTextRange/AddHyperlink](../usage-api/spreadsheet-api/ApiTextRange/Methods/AddHyperlink.md) method to Spreadsheet API.
- Added the [ApiTextRange/AddText](../usage-api/spreadsheet-api/ApiTextRange/Methods/AddText.md) method to Spreadsheet API.
- Added the [ApiTextRange/Delete](../usage-api/spreadsheet-api/ApiTextRange/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiTextRange/ExpandTo](../usage-api/spreadsheet-api/ApiTextRange/Methods/ExpandTo.md) method to Spreadsheet API.
- Added the [ApiTextRange/Find](../usage-api/spreadsheet-api/ApiTextRange/Methods/Find.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetAllParagraphs](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetAllParagraphs.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetClassType](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetEndPos](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetEndPos.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetParagraph](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetParagraph.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetRange](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetRange.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetStartPos](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetStartPos.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetText](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetText.md) method to Spreadsheet API.
- Added the [ApiTextRange/GetTextPr](../usage-api/spreadsheet-api/ApiTextRange/Methods/GetTextPr.md) method to Spreadsheet API.
- Added the [ApiTextRange/IntersectWith](../usage-api/spreadsheet-api/ApiTextRange/Methods/IntersectWith.md) method to Spreadsheet API.
- Added the [ApiTextRange/MoveCursorToPos](../usage-api/spreadsheet-api/ApiTextRange/Methods/MoveCursorToPos.md) method to Spreadsheet API.
- Added the [ApiTextRange/Replace](../usage-api/spreadsheet-api/ApiTextRange/Methods/Replace.md) method to Spreadsheet API.
- Added the [ApiTextRange/Select](../usage-api/spreadsheet-api/ApiTextRange/Methods/Select.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetBold](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetBold.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetCaps](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetCaps.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetColor](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetColor.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetDoubleStrikeout](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetDoubleStrikeout.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetEndPos](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetEndPos.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetFontFamily](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetFontFamily.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetFontSize](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetFontSize.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetHighlight](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetHighlight.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetItalic](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetItalic.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetLanguage](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetLanguage.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetSmallCaps](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetSmallCaps.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetSpacing](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetSpacing.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetStartPos](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetStartPos.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetStrikeout](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetStrikeout.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetText](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetText.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetTextPr](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetTextPr.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetUnderline](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetUnderline.md) method to Spreadsheet API.
- Added the [ApiTextRange/SetVertAlign](../usage-api/spreadsheet-api/ApiTextRange/Methods/SetVertAlign.md) method to Spreadsheet API.
- Added the [ApiTextRange/ToHtml](../usage-api/spreadsheet-api/ApiTextRange/Methods/ToHtml.md) method to Spreadsheet API.

#### ApiTop10 methods

- Added the [ApiTop10/GetStopIfTrue](../usage-api/spreadsheet-api/ApiTop10/Methods/GetStopIfTrue.md) method to Spreadsheet API.
- Added the [ApiTop10/SetStopIfTrue](../usage-api/spreadsheet-api/ApiTop10/Methods/SetStopIfTrue.md) method to Spreadsheet API.

#### ApiUniqueValues methods

- Added the [ApiUniqueValues/GetStopIfTrue](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetStopIfTrue.md) method to Spreadsheet API.
- Added the [ApiUniqueValues/SetStopIfTrue](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetStopIfTrue.md) method to Spreadsheet API.

#### ApiWorkbook methods

- Added the [ApiWorkbook/BreakLink](../usage-api/spreadsheet-api/ApiWorkbook/Methods/BreakLink.md) method to Spreadsheet API.
- Added the [ApiWorkbook/Calculate](../usage-api/spreadsheet-api/ApiWorkbook/Methods/Calculate.md) method to Spreadsheet API.
- Added the [ApiWorkbook/GetLinkSources](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetLinkSources.md) method to Spreadsheet API.
- Added the [ApiWorkbook/Redraw](../usage-api/spreadsheet-api/ApiWorkbook/Methods/Redraw.md) method to Spreadsheet API.

#### ApiWorksheet methods

- Added the [ApiWorksheet/GetHyperlinks](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetHyperlinks.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetPageSetup](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetPageSetup.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GroupDrawings](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GroupDrawings.md) method to Spreadsheet API.

#### Spreadsheet types

- Added the [ChartTypeLegacy](../usage-api/spreadsheet-api/Enumeration/ChartTypeLegacy.md) type to the simple type definitions.
- Added the [DrawingCellAnchor](../usage-api/spreadsheet-api/Enumeration/DrawingCellAnchor.md) type to the simple type definitions.
- Added the [LineCapType](../usage-api/spreadsheet-api/Enumeration/LineCapType.md) type to the simple type definitions.
- Added the [LineEndSize](../usage-api/spreadsheet-api/Enumeration/LineEndSize.md) type to the simple type definitions.
- Added the [LineEndType](../usage-api/spreadsheet-api/Enumeration/LineEndType.md) type to the simple type definitions.
- Added the [LineJoinType](../usage-api/spreadsheet-api/Enumeration/LineJoinType.md) type to the simple type definitions.
- Added the [PaperSize](../usage-api/spreadsheet-api/Enumeration/PaperSize.md) type to the simple type definitions.
- Added the [ShadowSettings](../usage-api/spreadsheet-api/Enumeration/ShadowSettings.md) type to the simple type definitions.
- Added the [ShapesMergeOperation](../usage-api/spreadsheet-api/Enumeration/ShapesMergeOperation.md) type to the simple type definitions.
- Added the `ShdType` type to the simple type definitions.
- Added the [ToHtmlOptions](../usage-api/spreadsheet-api/Enumeration/ToHtmlOptions.md) type to the simple type definitions.

### Presentation methods

#### Api methods

- Added the [Api/CreateMath](../usage-api/presentation-api/Api/Methods/CreateMath.md) method to Presentation API.
- Added the [Api/CreateShadow](../usage-api/presentation-api/Api/Methods/CreateShadow.md) method to Presentation API.
- Added the [Api/CreateShd](../usage-api/presentation-api/Api/Methods/CreateShd.md) method to Presentation API.
- Added the [Api/CreateTablePr](../usage-api/presentation-api/Api/Methods/CreateTablePr.md) method to Presentation API.
- Added the [Api/CreateTableRowPr](../usage-api/presentation-api/Api/Methods/CreateTableRowPr.md) method to Presentation API.
- Added the [Api/MergeShapes](../usage-api/presentation-api/Api/Methods/MergeShapes.md) method to Presentation API.

#### ApiBullet methods

- Added the [ApiBullet/ToJSON](../usage-api/presentation-api/ApiBullet/Methods/ToJSON.md) method to Presentation API.

#### ApiChart methods

- Added the [ApiChart/GetDescription](../usage-api/presentation-api/ApiChart/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiChart/GetFill](../usage-api/presentation-api/ApiChart/Methods/GetFill.md) method to Presentation API.
- Added the [ApiChart/GetLine](../usage-api/presentation-api/ApiChart/Methods/GetLine.md) method to Presentation API.
- Added the [ApiChart/GetLockAspect](../usage-api/presentation-api/ApiChart/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiChart/GetShadow](../usage-api/presentation-api/ApiChart/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiChart/GetTextRange](../usage-api/presentation-api/ApiChart/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiChart/GetType](../usage-api/presentation-api/ApiChart/Methods/GetType.md) method to Presentation API.
- Added the [ApiChart/GetVisitor](../usage-api/presentation-api/ApiChart/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiChart/HasTextContent](../usage-api/presentation-api/ApiChart/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiChart/SetDataLabelsTextPr](../usage-api/presentation-api/ApiChart/Methods/SetDataLabelsTextPr.md) method to Presentation API.
- Added the [ApiChart/SetDescription](../usage-api/presentation-api/ApiChart/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiChart/SetFill](../usage-api/presentation-api/ApiChart/Methods/SetFill.md) method to Presentation API.
- Added the [ApiChart/SetLine](../usage-api/presentation-api/ApiChart/Methods/SetLine.md) method to Presentation API.
- Added the [ApiChart/SetLockAspect](../usage-api/presentation-api/ApiChart/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiChart/SetPointDataLabelTextPr](../usage-api/presentation-api/ApiChart/Methods/SetPointDataLabelTextPr.md) method to Presentation API.
- Added the [ApiChart/SetShadow](../usage-api/presentation-api/ApiChart/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiChart/SetShowDataTable](../usage-api/presentation-api/ApiChart/Methods/SetShowDataTable.md) method to Presentation API.

#### ApiChartSeries methods

- Added the [ApiChartSeries/GetType](../usage-api/presentation-api/ApiChartSeries/Methods/GetType.md) method to Presentation API.

#### ApiColor methods

- Added the [ApiColor/GetTintAndShade](../usage-api/presentation-api/ApiColor/Methods/GetTintAndShade.md) method to Presentation API.

#### ApiDocumentContent methods

- Added the [ApiDocumentContent/GetTextRange](../usage-api/presentation-api/ApiDocumentContent/Methods/GetTextRange.md) method to Presentation API.

#### ApiDrawing methods

- Added the [ApiDrawing/GetDescription](../usage-api/presentation-api/ApiDrawing/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiDrawing/GetFill](../usage-api/presentation-api/ApiDrawing/Methods/GetFill.md) method to Presentation API.
- Added the [ApiDrawing/GetLine](../usage-api/presentation-api/ApiDrawing/Methods/GetLine.md) method to Presentation API.
- Added the [ApiDrawing/GetLockAspect](../usage-api/presentation-api/ApiDrawing/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiDrawing/GetShadow](../usage-api/presentation-api/ApiDrawing/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiDrawing/GetTextRange](../usage-api/presentation-api/ApiDrawing/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiDrawing/GetTitle](../usage-api/presentation-api/ApiDrawing/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiDrawing/GetVisitor](../usage-api/presentation-api/ApiDrawing/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiDrawing/HasTextContent](../usage-api/presentation-api/ApiDrawing/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiDrawing/SetDescription](../usage-api/presentation-api/ApiDrawing/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiDrawing/SetFill](../usage-api/presentation-api/ApiDrawing/Methods/SetFill.md) method to Presentation API.
- Added the [ApiDrawing/SetLine](../usage-api/presentation-api/ApiDrawing/Methods/SetLine.md) method to Presentation API.
- Added the [ApiDrawing/SetLockAspect](../usage-api/presentation-api/ApiDrawing/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiDrawing/SetShadow](../usage-api/presentation-api/ApiDrawing/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiDrawing/SetTitle](../usage-api/presentation-api/ApiDrawing/Methods/SetTitle.md) method to Presentation API.

#### ApiFill methods

- Added the [ApiFill/GetColor](../usage-api/presentation-api/ApiFill/Methods/GetColor.md) method to Presentation API.
- Added the [ApiFill/GetTransparent](../usage-api/presentation-api/ApiFill/Methods/GetTransparent.md) method to Presentation API.
- Added the [ApiFill/SetTransparent](../usage-api/presentation-api/ApiFill/Methods/SetTransparent.md) method to Presentation API.

#### ApiGeometry methods

- Added the [ApiGeometry/GetClassType](../usage-api/presentation-api/ApiGeometry/Methods/GetClassType.md) method to Presentation API.

#### ApiGroup methods

- Added the [ApiGroup/GetDescription](../usage-api/presentation-api/ApiGroup/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiGroup/GetFill](../usage-api/presentation-api/ApiGroup/Methods/GetFill.md) method to Presentation API.
- Added the [ApiGroup/GetLine](../usage-api/presentation-api/ApiGroup/Methods/GetLine.md) method to Presentation API.
- Added the [ApiGroup/GetLockAspect](../usage-api/presentation-api/ApiGroup/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiGroup/GetShadow](../usage-api/presentation-api/ApiGroup/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiGroup/GetTextRange](../usage-api/presentation-api/ApiGroup/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiGroup/GetTitle](../usage-api/presentation-api/ApiGroup/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiGroup/GetVisitor](../usage-api/presentation-api/ApiGroup/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiGroup/HasTextContent](../usage-api/presentation-api/ApiGroup/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiGroup/SetDescription](../usage-api/presentation-api/ApiGroup/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiGroup/SetFill](../usage-api/presentation-api/ApiGroup/Methods/SetFill.md) method to Presentation API.
- Added the [ApiGroup/SetLine](../usage-api/presentation-api/ApiGroup/Methods/SetLine.md) method to Presentation API.
- Added the [ApiGroup/SetLockAspect](../usage-api/presentation-api/ApiGroup/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiGroup/SetShadow](../usage-api/presentation-api/ApiGroup/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiGroup/SetTitle](../usage-api/presentation-api/ApiGroup/Methods/SetTitle.md) method to Presentation API.

#### ApiHyperlink methods

- Added the [ApiHyperlink/GetTextRange](../usage-api/presentation-api/ApiHyperlink/Methods/GetTextRange.md) method to Presentation API.

#### ApiImage methods

- Added the [ApiImage/GetDescription](../usage-api/presentation-api/ApiImage/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiImage/GetFill](../usage-api/presentation-api/ApiImage/Methods/GetFill.md) method to Presentation API.
- Added the [ApiImage/GetLine](../usage-api/presentation-api/ApiImage/Methods/GetLine.md) method to Presentation API.
- Added the [ApiImage/GetLockAspect](../usage-api/presentation-api/ApiImage/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiImage/GetShadow](../usage-api/presentation-api/ApiImage/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiImage/GetTextRange](../usage-api/presentation-api/ApiImage/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiImage/GetTitle](../usage-api/presentation-api/ApiImage/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiImage/GetVisitor](../usage-api/presentation-api/ApiImage/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiImage/HasTextContent](../usage-api/presentation-api/ApiImage/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiImage/SetDescription](../usage-api/presentation-api/ApiImage/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiImage/SetFill](../usage-api/presentation-api/ApiImage/Methods/SetFill.md) method to Presentation API.
- Added the [ApiImage/SetLine](../usage-api/presentation-api/ApiImage/Methods/SetLine.md) method to Presentation API.
- Added the [ApiImage/SetLockAspect](../usage-api/presentation-api/ApiImage/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiImage/SetShadow](../usage-api/presentation-api/ApiImage/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiImage/SetTitle](../usage-api/presentation-api/ApiImage/Methods/SetTitle.md) method to Presentation API.

#### ApiLayout methods

- Added the [ApiLayout/GetBackground](../usage-api/presentation-api/ApiLayout/Methods/GetBackground.md) method to Presentation API.
- Added the [ApiLayout/GetVisitor](../usage-api/presentation-api/ApiLayout/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiLayout/Search](../usage-api/presentation-api/ApiLayout/Methods/Search.md) method to Presentation API.

#### ApiMaster methods

- Added the [ApiMaster/GetBackground](../usage-api/presentation-api/ApiMaster/Methods/GetBackground.md) method to Presentation API.
- Added the [ApiMaster/GetVisitor](../usage-api/presentation-api/ApiMaster/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiMaster/Search](../usage-api/presentation-api/ApiMaster/Methods/Search.md) method to Presentation API.

#### ApiMath class

- Added the [ApiMath](../usage-api/presentation-api/ApiMath/ApiMath.md) class to Presentation API.
- Added the [ApiMath/GetClassType](../usage-api/presentation-api/ApiMath/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiMath/GetText](../usage-api/presentation-api/ApiMath/Methods/GetText.md) method to Presentation API.

#### ApiNotesPage methods

- Added the [ApiNotesPage/GetTheme](../usage-api/presentation-api/ApiNotesPage/Methods/GetTheme.md) method to Presentation API.

#### ApiOleObject methods

- Added the [ApiOleObject/GetDescription](../usage-api/presentation-api/ApiOleObject/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiOleObject/GetFill](../usage-api/presentation-api/ApiOleObject/Methods/GetFill.md) method to Presentation API.
- Added the [ApiOleObject/GetLine](../usage-api/presentation-api/ApiOleObject/Methods/GetLine.md) method to Presentation API.
- Added the [ApiOleObject/GetLockAspect](../usage-api/presentation-api/ApiOleObject/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiOleObject/GetShadow](../usage-api/presentation-api/ApiOleObject/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiOleObject/GetTextRange](../usage-api/presentation-api/ApiOleObject/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiOleObject/GetTitle](../usage-api/presentation-api/ApiOleObject/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiOleObject/GetVisitor](../usage-api/presentation-api/ApiOleObject/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiOleObject/HasTextContent](../usage-api/presentation-api/ApiOleObject/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiOleObject/SetDescription](../usage-api/presentation-api/ApiOleObject/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiOleObject/SetFill](../usage-api/presentation-api/ApiOleObject/Methods/SetFill.md) method to Presentation API.
- Added the [ApiOleObject/SetLine](../usage-api/presentation-api/ApiOleObject/Methods/SetLine.md) method to Presentation API.
- Added the [ApiOleObject/SetLockAspect](../usage-api/presentation-api/ApiOleObject/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiOleObject/SetShadow](../usage-api/presentation-api/ApiOleObject/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiOleObject/SetTitle](../usage-api/presentation-api/ApiOleObject/Methods/SetTitle.md) method to Presentation API.

#### ApiParagraph methods

- Added the [ApiParagraph/GetTextRange](../usage-api/presentation-api/ApiParagraph/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiParagraph/IsEmpty](../usage-api/presentation-api/ApiParagraph/Methods/IsEmpty.md) method to Presentation API.
- Added the [ApiParagraph/SetLanguage](../usage-api/presentation-api/ApiParagraph/Methods/SetLanguage.md) method to Presentation API.
- Added the [ApiParagraph/ToHtml](../usage-api/presentation-api/ApiParagraph/Methods/ToHtml.md) method to Presentation API.

#### ApiPresentation methods

- Added the [ApiPresentation/EnterText](../usage-api/presentation-api/ApiPresentation/Methods/EnterText.md) method to Presentation API.
- Added the [ApiPresentation/GetActiveShape](../usage-api/presentation-api/ApiPresentation/Methods/GetActiveShape.md) method to Presentation API.
- Added the [ApiPresentation/GetActiveTable](../usage-api/presentation-api/ApiPresentation/Methods/GetActiveTable.md) method to Presentation API.
- Added the [ApiPresentation/GetCurrentSentence](../usage-api/presentation-api/ApiPresentation/Methods/GetCurrentSentence.md) method to Presentation API.
- Added the [ApiPresentation/GetCurrentWord](../usage-api/presentation-api/ApiPresentation/Methods/GetCurrentWord.md) method to Presentation API.
- Added the [ApiPresentation/GetSelection](../usage-api/presentation-api/ApiPresentation/Methods/GetSelection.md) method to Presentation API.
- Added the [ApiPresentation/GetStyle](../usage-api/presentation-api/ApiPresentation/Methods/GetStyle.md) method to Presentation API.
- Added the [ApiPresentation/GetVisitor](../usage-api/presentation-api/ApiPresentation/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiPresentation/InsertFromFile](../usage-api/presentation-api/ApiPresentation/Methods/InsertFromFile.md) method to Presentation API.
- Added the [ApiPresentation/InsertParagraphBreak](../usage-api/presentation-api/ApiPresentation/Methods/InsertParagraphBreak.md) method to Presentation API.
- Added the [ApiPresentation/MoveCursorDown](../usage-api/presentation-api/ApiPresentation/Methods/MoveCursorDown.md) method to Presentation API.
- Added the [ApiPresentation/MoveCursorLeft](../usage-api/presentation-api/ApiPresentation/Methods/MoveCursorLeft.md) method to Presentation API.
- Added the [ApiPresentation/MoveCursorRight](../usage-api/presentation-api/ApiPresentation/Methods/MoveCursorRight.md) method to Presentation API.
- Added the [ApiPresentation/MoveCursorUp](../usage-api/presentation-api/ApiPresentation/Methods/MoveCursorUp.md) method to Presentation API.
- Added the [ApiPresentation/MoveToNextCell](../usage-api/presentation-api/ApiPresentation/Methods/MoveToNextCell.md) method to Presentation API.
- Added the [ApiPresentation/MoveToPrevCell](../usage-api/presentation-api/ApiPresentation/Methods/MoveToPrevCell.md) method to Presentation API.
- Added the [ApiPresentation/ReplaceCurrentSentence](../usage-api/presentation-api/ApiPresentation/Methods/ReplaceCurrentSentence.md) method to Presentation API.
- Added the [ApiPresentation/ReplaceCurrentWord](../usage-api/presentation-api/ApiPresentation/Methods/ReplaceCurrentWord.md) method to Presentation API.
- Added the [ApiPresentation/Search](../usage-api/presentation-api/ApiPresentation/Methods/Search.md) method to Presentation API.
- Added the [ApiPresentation/SearchAndReplace](../usage-api/presentation-api/ApiPresentation/Methods/SearchAndReplace.md) method to Presentation API.
- Added the [ApiPresentation/SelectCurrentSentence](../usage-api/presentation-api/ApiPresentation/Methods/SelectCurrentSentence.md) method to Presentation API.
- Added the [ApiPresentation/SelectCurrentWord](../usage-api/presentation-api/ApiPresentation/Methods/SelectCurrentWord.md) method to Presentation API.

#### ApiPresentationVisitor class

- Added the [ApiPresentationVisitor](../usage-api/presentation-api/ApiPresentationVisitor/ApiPresentationVisitor.md) class to Presentation API.
- Added the [ApiPresentationVisitor/Stop](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Stop.md) method to Presentation API.
- Added the [ApiPresentationVisitor/Traverse](../usage-api/presentation-api/ApiPresentationVisitor/Methods/Traverse.md) method to Presentation API.

#### ApiRun methods

- Added the [ApiRun/GetTextRange](../usage-api/presentation-api/ApiRun/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiRun/SetText](../usage-api/presentation-api/ApiRun/Methods/SetText.md) method to Presentation API.

#### ApiSelection methods

- Added the [ApiSelection/GetTextRange](../usage-api/presentation-api/ApiSelection/Methods/GetTextRange.md) method to Presentation API.

#### ApiShadow class

- Added the [ApiShadow](../usage-api/presentation-api/ApiShadow/ApiShadow.md) class to Presentation API.
- Added the [ApiShadow/GetClassType](../usage-api/presentation-api/ApiShadow/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiShadow/GetSettings](../usage-api/presentation-api/ApiShadow/Methods/GetSettings.md) method to Presentation API.

#### ApiShape methods

- Added the [ApiShape/GetDescription](../usage-api/presentation-api/ApiShape/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiShape/GetLockAspect](../usage-api/presentation-api/ApiShape/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiShape/GetShadow](../usage-api/presentation-api/ApiShape/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiShape/GetTextFit](../usage-api/presentation-api/ApiShape/Methods/GetTextFit.md) method to Presentation API.
- Added the [ApiShape/GetTextRange](../usage-api/presentation-api/ApiShape/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiShape/GetTitle](../usage-api/presentation-api/ApiShape/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiShape/GetVerticalTextAlign](../usage-api/presentation-api/ApiShape/Methods/GetVerticalTextAlign.md) method to Presentation API.
- Added the [ApiShape/GetVisitor](../usage-api/presentation-api/ApiShape/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiShape/HasTextContent](../usage-api/presentation-api/ApiShape/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiShape/RecalculateAutoFit](../usage-api/presentation-api/ApiShape/Methods/RecalculateAutoFit.md) method to Presentation API.
- Added the [ApiShape/SetDescription](../usage-api/presentation-api/ApiShape/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiShape/SetLockAspect](../usage-api/presentation-api/ApiShape/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiShape/SetShadow](../usage-api/presentation-api/ApiShape/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiShape/SetTextFit](../usage-api/presentation-api/ApiShape/Methods/SetTextFit.md) method to Presentation API.
- Added the [ApiShape/SetTitle](../usage-api/presentation-api/ApiShape/Methods/SetTitle.md) method to Presentation API.

#### ApiShd class

- Added the [ApiShd](../usage-api/presentation-api/ApiShd/ApiShd.md) class to Presentation API.
- Added the [ApiShd/GetClassType](../usage-api/presentation-api/ApiShd/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiShd/GetColor](../usage-api/presentation-api/ApiShd/Methods/GetColor.md) method to Presentation API.
- Added the [ApiShd/GetType](../usage-api/presentation-api/ApiShd/Methods/GetType.md) method to Presentation API.

#### ApiSlide methods

- Added the [ApiSlide/GetBackground](../usage-api/presentation-api/ApiSlide/Methods/GetBackground.md) method to Presentation API.
- Added the [ApiSlide/GetVisitor](../usage-api/presentation-api/ApiSlide/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiSlide/Search](../usage-api/presentation-api/ApiSlide/Methods/Search.md) method to Presentation API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/GetDescription](../usage-api/presentation-api/ApiSmartArt/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiSmartArt/GetFill](../usage-api/presentation-api/ApiSmartArt/Methods/GetFill.md) method to Presentation API.
- Added the [ApiSmartArt/GetLine](../usage-api/presentation-api/ApiSmartArt/Methods/GetLine.md) method to Presentation API.
- Added the [ApiSmartArt/GetLockAspect](../usage-api/presentation-api/ApiSmartArt/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiSmartArt/GetShadow](../usage-api/presentation-api/ApiSmartArt/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiSmartArt/GetTextRange](../usage-api/presentation-api/ApiSmartArt/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiSmartArt/GetTitle](../usage-api/presentation-api/ApiSmartArt/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiSmartArt/GetVisitor](../usage-api/presentation-api/ApiSmartArt/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiSmartArt/HasTextContent](../usage-api/presentation-api/ApiSmartArt/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiSmartArt/SetDescription](../usage-api/presentation-api/ApiSmartArt/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiSmartArt/SetFill](../usage-api/presentation-api/ApiSmartArt/Methods/SetFill.md) method to Presentation API.
- Added the [ApiSmartArt/SetLine](../usage-api/presentation-api/ApiSmartArt/Methods/SetLine.md) method to Presentation API.
- Added the [ApiSmartArt/SetLockAspect](../usage-api/presentation-api/ApiSmartArt/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiSmartArt/SetShadow](../usage-api/presentation-api/ApiSmartArt/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiSmartArt/SetTitle](../usage-api/presentation-api/ApiSmartArt/Methods/SetTitle.md) method to Presentation API.

#### ApiStroke methods

- Added the [ApiStroke/GetBeginArrow](../usage-api/presentation-api/ApiStroke/Methods/GetBeginArrow.md) method to Presentation API.
- Added the [ApiStroke/GetCapType](../usage-api/presentation-api/ApiStroke/Methods/GetCapType.md) method to Presentation API.
- Added the [ApiStroke/GetEndArrow](../usage-api/presentation-api/ApiStroke/Methods/GetEndArrow.md) method to Presentation API.
- Added the [ApiStroke/GetJoinType](../usage-api/presentation-api/ApiStroke/Methods/GetJoinType.md) method to Presentation API.
- Added the [ApiStroke/SetBeginArrow](../usage-api/presentation-api/ApiStroke/Methods/SetBeginArrow.md) method to Presentation API.
- Added the [ApiStroke/SetCapType](../usage-api/presentation-api/ApiStroke/Methods/SetCapType.md) method to Presentation API.
- Added the [ApiStroke/SetEndArrow](../usage-api/presentation-api/ApiStroke/Methods/SetEndArrow.md) method to Presentation API.
- Added the [ApiStroke/SetJoinType](../usage-api/presentation-api/ApiStroke/Methods/SetJoinType.md) method to Presentation API.

#### ApiStyle class

- Added the [ApiStyle](../usage-api/presentation-api/ApiStyle/ApiStyle.md) class to Presentation API.
- Added the [ApiStyle/GetClassType](../usage-api/presentation-api/ApiStyle/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiStyle/GetName](../usage-api/presentation-api/ApiStyle/Methods/GetName.md) method to Presentation API.
- Added the [ApiStyle/GetTablePr](../usage-api/presentation-api/ApiStyle/Methods/GetTablePr.md) method to Presentation API.
- Added the [ApiStyle/GetType](../usage-api/presentation-api/ApiStyle/Methods/GetType.md) method to Presentation API.
- Added the [ApiStyle/SetName](../usage-api/presentation-api/ApiStyle/Methods/SetName.md) method to Presentation API.
- Added the [ApiStyle/SetTablePr](../usage-api/presentation-api/ApiStyle/Methods/SetTablePr.md) method to Presentation API.

#### ApiTable methods

- Added the [ApiTable/AddColumns](../usage-api/presentation-api/ApiTable/Methods/AddColumns.md) method to Presentation API.
- Added the [ApiTable/AddElement](../usage-api/presentation-api/ApiTable/Methods/AddElement.md) method to Presentation API.
- Added the [ApiTable/AddRows](../usage-api/presentation-api/ApiTable/Methods/AddRows.md) method to Presentation API.
- Added the [ApiTable/Clear](../usage-api/presentation-api/ApiTable/Methods/Clear.md) method to Presentation API.
- Added the [ApiTable/GetCell](../usage-api/presentation-api/ApiTable/Methods/GetCell.md) method to Presentation API.
- Added the [ApiTable/GetColumnsCount](../usage-api/presentation-api/ApiTable/Methods/GetColumnsCount.md) method to Presentation API.
- Added the [ApiTable/GetDescription](../usage-api/presentation-api/ApiTable/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiTable/GetFill](../usage-api/presentation-api/ApiTable/Methods/GetFill.md) method to Presentation API.
- Added the [ApiTable/GetLine](../usage-api/presentation-api/ApiTable/Methods/GetLine.md) method to Presentation API.
- Added the [ApiTable/GetLockAspect](../usage-api/presentation-api/ApiTable/Methods/GetLockAspect.md) method to Presentation API.
- Added the [ApiTable/GetRowsCount](../usage-api/presentation-api/ApiTable/Methods/GetRowsCount.md) method to Presentation API.
- Added the [ApiTable/GetSelectedCells](../usage-api/presentation-api/ApiTable/Methods/GetSelectedCells.md) method to Presentation API.
- Added the [ApiTable/GetSelectedColumnsCells](../usage-api/presentation-api/ApiTable/Methods/GetSelectedColumnsCells.md) method to Presentation API.
- Added the [ApiTable/GetSelectedRows](../usage-api/presentation-api/ApiTable/Methods/GetSelectedRows.md) method to Presentation API.
- Added the [ApiTable/GetShadow](../usage-api/presentation-api/ApiTable/Methods/GetShadow.md) method to Presentation API.
- Added the [ApiTable/GetTableDescription](../usage-api/presentation-api/ApiTable/Methods/GetTableDescription.md) method to Presentation API.
- Added the [ApiTable/GetTableLook](../usage-api/presentation-api/ApiTable/Methods/GetTableLook.md) method to Presentation API.
- Added the [ApiTable/GetTableTitle](../usage-api/presentation-api/ApiTable/Methods/GetTableTitle.md) method to Presentation API.
- Added the [ApiTable/GetTextRange](../usage-api/presentation-api/ApiTable/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiTable/GetTitle](../usage-api/presentation-api/ApiTable/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiTable/GetVisitor](../usage-api/presentation-api/ApiTable/Methods/GetVisitor.md) method to Presentation API.
- Added the [ApiTable/HasTextContent](../usage-api/presentation-api/ApiTable/Methods/HasTextContent.md) method to Presentation API.
- Added the [ApiTable/SelectRange](../usage-api/presentation-api/ApiTable/Methods/SelectRange.md) method to Presentation API.
- Added the [ApiTable/SetBackgroundColor](../usage-api/presentation-api/ApiTable/Methods/SetBackgroundColor.md) method to Presentation API.
- Added the [ApiTable/SetDescription](../usage-api/presentation-api/ApiTable/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiTable/SetFill](../usage-api/presentation-api/ApiTable/Methods/SetFill.md) method to Presentation API.
- Added the [ApiTable/SetHeight](../usage-api/presentation-api/ApiTable/Methods/SetHeight.md) method to Presentation API.
- Added the [ApiTable/SetLine](../usage-api/presentation-api/ApiTable/Methods/SetLine.md) method to Presentation API.
- Added the [ApiTable/SetLockAspect](../usage-api/presentation-api/ApiTable/Methods/SetLockAspect.md) method to Presentation API.
- Added the [ApiTable/SetShadow](../usage-api/presentation-api/ApiTable/Methods/SetShadow.md) method to Presentation API.
- Added the [ApiTable/SetStyle](../usage-api/presentation-api/ApiTable/Methods/SetStyle.md) method to Presentation API.
- Added the [ApiTable/SetTableDescription](../usage-api/presentation-api/ApiTable/Methods/SetTableDescription.md) method to Presentation API.
- Added the [ApiTable/SetTableTitle](../usage-api/presentation-api/ApiTable/Methods/SetTableTitle.md) method to Presentation API.
- Added the [ApiTable/SetTitle](../usage-api/presentation-api/ApiTable/Methods/SetTitle.md) method to Presentation API.

#### ApiTableCell methods

- Added the [ApiTableCell/AddColumns](../usage-api/presentation-api/ApiTableCell/Methods/AddColumns.md) method to Presentation API.
- Added the [ApiTableCell/AddRows](../usage-api/presentation-api/ApiTableCell/Methods/AddRows.md) method to Presentation API.
- Added the [ApiTableCell/Clear](../usage-api/presentation-api/ApiTableCell/Methods/Clear.md) method to Presentation API.
- Added the [ApiTableCell/GetBackgroundColor](../usage-api/presentation-api/ApiTableCell/Methods/GetBackgroundColor.md) method to Presentation API.
- Added the [ApiTableCell/GetIndex](../usage-api/presentation-api/ApiTableCell/Methods/GetIndex.md) method to Presentation API.
- Added the [ApiTableCell/GetInternalId](../usage-api/presentation-api/ApiTableCell/Methods/GetInternalId.md) method to Presentation API.
- Added the [ApiTableCell/GetNext](../usage-api/presentation-api/ApiTableCell/Methods/GetNext.md) method to Presentation API.
- Added the [ApiTableCell/GetParentRow](../usage-api/presentation-api/ApiTableCell/Methods/GetParentRow.md) method to Presentation API.
- Added the [ApiTableCell/GetParentTable](../usage-api/presentation-api/ApiTableCell/Methods/GetParentTable.md) method to Presentation API.
- Added the [ApiTableCell/GetPrevious](../usage-api/presentation-api/ApiTableCell/Methods/GetPrevious.md) method to Presentation API.
- Added the [ApiTableCell/GetRowIndex](../usage-api/presentation-api/ApiTableCell/Methods/GetRowIndex.md) method to Presentation API.
- Added the [ApiTableCell/GetTextRange](../usage-api/presentation-api/ApiTableCell/Methods/GetTextRange.md) method to Presentation API.
- Added the [ApiTableCell/RemoveColumn](../usage-api/presentation-api/ApiTableCell/Methods/RemoveColumn.md) method to Presentation API.
- Added the [ApiTableCell/RemoveRow](../usage-api/presentation-api/ApiTableCell/Methods/RemoveRow.md) method to Presentation API.
- Added the [ApiTableCell/Select](../usage-api/presentation-api/ApiTableCell/Methods/Select.md) method to Presentation API.
- Added the [ApiTableCell/SetBackgroundColor](../usage-api/presentation-api/ApiTableCell/Methods/SetBackgroundColor.md) method to Presentation API.
- Added the [ApiTableCell/SetColumnBackgroundColor](../usage-api/presentation-api/ApiTableCell/Methods/SetColumnBackgroundColor.md) method to Presentation API.
- Added the [ApiTableCell/SetTextPr](../usage-api/presentation-api/ApiTableCell/Methods/SetTextPr.md) method to Presentation API.

#### ApiTablePr class

- Added the [ApiTablePr](../usage-api/presentation-api/ApiTablePr/ApiTablePr.md) class to Presentation API.
- Added the [ApiTablePr/GetClassType](../usage-api/presentation-api/ApiTablePr/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiTablePr/SetShd](../usage-api/presentation-api/ApiTablePr/Methods/SetShd.md) method to Presentation API.
- Added the [ApiTablePr/SetTableBorderAll](../usage-api/presentation-api/ApiTablePr/Methods/SetTableBorderAll.md) method to Presentation API.
- Added the [ApiTablePr/SetTableBorderBottom](../usage-api/presentation-api/ApiTablePr/Methods/SetTableBorderBottom.md) method to Presentation API.
- Added the [ApiTablePr/SetTableBorderInsideH](../usage-api/presentation-api/ApiTablePr/Methods/SetTableBorderInsideH.md) method to Presentation API.
- Added the [ApiTablePr/SetTableBorderInsideV](../usage-api/presentation-api/ApiTablePr/Methods/SetTableBorderInsideV.md) method to Presentation API.
- Added the [ApiTablePr/SetTableBorderLeft](../usage-api/presentation-api/ApiTablePr/Methods/SetTableBorderLeft.md) method to Presentation API.
- Added the [ApiTablePr/SetTableBorderRight](../usage-api/presentation-api/ApiTablePr/Methods/SetTableBorderRight.md) method to Presentation API.
- Added the [ApiTablePr/SetTableBorderTop](../usage-api/presentation-api/ApiTablePr/Methods/SetTableBorderTop.md) method to Presentation API.
- Added the [ApiTablePr/ToJSON](../usage-api/presentation-api/ApiTablePr/Methods/ToJSON.md) method to Presentation API.

#### ApiTableRow methods

- Added the [ApiTableRow/AddRows](../usage-api/presentation-api/ApiTableRow/Methods/AddRows.md) method to Presentation API.
- Added the [ApiTableRow/Clear](../usage-api/presentation-api/ApiTableRow/Methods/Clear.md) method to Presentation API.
- Added the [ApiTableRow/GetIndex](../usage-api/presentation-api/ApiTableRow/Methods/GetIndex.md) method to Presentation API.
- Added the [ApiTableRow/GetInternalId](../usage-api/presentation-api/ApiTableRow/Methods/GetInternalId.md) method to Presentation API.
- Added the [ApiTableRow/GetNext](../usage-api/presentation-api/ApiTableRow/Methods/GetNext.md) method to Presentation API.
- Added the [ApiTableRow/GetParentTable](../usage-api/presentation-api/ApiTableRow/Methods/GetParentTable.md) method to Presentation API.
- Added the [ApiTableRow/GetPrevious](../usage-api/presentation-api/ApiTableRow/Methods/GetPrevious.md) method to Presentation API.
- Added the [ApiTableRow/MergeCells](../usage-api/presentation-api/ApiTableRow/Methods/MergeCells.md) method to Presentation API.
- Added the [ApiTableRow/Remove](../usage-api/presentation-api/ApiTableRow/Methods/Remove.md) method to Presentation API.
- Added the [ApiTableRow/SetBackgroundColor](../usage-api/presentation-api/ApiTableRow/Methods/SetBackgroundColor.md) method to Presentation API.
- Added the [ApiTableRow/SetRowPr](../usage-api/presentation-api/ApiTableRow/Methods/SetRowPr.md) method to Presentation API.
- Added the [ApiTableRow/SetTextPr](../usage-api/presentation-api/ApiTableRow/Methods/SetTextPr.md) method to Presentation API.
- Added the [ApiTableRow/ToJSON](../usage-api/presentation-api/ApiTableRow/Methods/ToJSON.md) method to Presentation API.

#### ApiTableRowPr class

- Added the [ApiTableRowPr](../usage-api/presentation-api/ApiTableRowPr/ApiTableRowPr.md) class to Presentation API.
- Added the [ApiTableRowPr/GetClassType](../usage-api/presentation-api/ApiTableRowPr/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiTableRowPr/SetHeight](../usage-api/presentation-api/ApiTableRowPr/Methods/SetHeight.md) method to Presentation API.
- Added the [ApiTableRowPr/ToJSON](../usage-api/presentation-api/ApiTableRowPr/Methods/ToJSON.md) method to Presentation API.

#### ApiTableStylePr class

- Added the [ApiTableStylePr](../usage-api/presentation-api/ApiTableStylePr/ApiTableStylePr.md) class to Presentation API.
- Added the [ApiTableStylePr/GetClassType](../usage-api/presentation-api/ApiTableStylePr/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiTableStylePr/GetTablePr](../usage-api/presentation-api/ApiTableStylePr/Methods/GetTablePr.md) method to Presentation API.
- Added the [ApiTableStylePr/GetType](../usage-api/presentation-api/ApiTableStylePr/Methods/GetType.md) method to Presentation API.
- Added the [ApiTableStylePr/SetTablePr](../usage-api/presentation-api/ApiTableStylePr/Methods/SetTablePr.md) method to Presentation API.

#### ApiTextPr methods

- Added the [ApiTextPr/SetColor](../usage-api/presentation-api/ApiTextPr/Methods/SetColor.md) method to Presentation API.
- Added the [ApiTextPr/SetLanguage](../usage-api/presentation-api/ApiTextPr/Methods/SetLanguage.md) method to Presentation API.

#### ApiTextRange class

- Added the [ApiTextRange](../usage-api/presentation-api/ApiTextRange/ApiTextRange.md) class to Presentation API.
- Added the [ApiTextRange/AddHyperlink](../usage-api/presentation-api/ApiTextRange/Methods/AddHyperlink.md) method to Presentation API.
- Added the [ApiTextRange/AddText](../usage-api/presentation-api/ApiTextRange/Methods/AddText.md) method to Presentation API.
- Added the [ApiTextRange/Delete](../usage-api/presentation-api/ApiTextRange/Methods/Delete.md) method to Presentation API.
- Added the [ApiTextRange/ExpandTo](../usage-api/presentation-api/ApiTextRange/Methods/ExpandTo.md) method to Presentation API.
- Added the [ApiTextRange/Find](../usage-api/presentation-api/ApiTextRange/Methods/Find.md) method to Presentation API.
- Added the [ApiTextRange/GetAllParagraphs](../usage-api/presentation-api/ApiTextRange/Methods/GetAllParagraphs.md) method to Presentation API.
- Added the [ApiTextRange/GetClassType](../usage-api/presentation-api/ApiTextRange/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiTextRange/GetEndPos](../usage-api/presentation-api/ApiTextRange/Methods/GetEndPos.md) method to Presentation API.
- Added the [ApiTextRange/GetParagraph](../usage-api/presentation-api/ApiTextRange/Methods/GetParagraph.md) method to Presentation API.
- Added the [ApiTextRange/GetRange](../usage-api/presentation-api/ApiTextRange/Methods/GetRange.md) method to Presentation API.
- Added the [ApiTextRange/GetStartPos](../usage-api/presentation-api/ApiTextRange/Methods/GetStartPos.md) method to Presentation API.
- Added the [ApiTextRange/GetText](../usage-api/presentation-api/ApiTextRange/Methods/GetText.md) method to Presentation API.
- Added the [ApiTextRange/GetTextPr](../usage-api/presentation-api/ApiTextRange/Methods/GetTextPr.md) method to Presentation API.
- Added the [ApiTextRange/IntersectWith](../usage-api/presentation-api/ApiTextRange/Methods/IntersectWith.md) method to Presentation API.
- Added the [ApiTextRange/MoveCursorToPos](../usage-api/presentation-api/ApiTextRange/Methods/MoveCursorToPos.md) method to Presentation API.
- Added the [ApiTextRange/Replace](../usage-api/presentation-api/ApiTextRange/Methods/Replace.md) method to Presentation API.
- Added the [ApiTextRange/Select](../usage-api/presentation-api/ApiTextRange/Methods/Select.md) method to Presentation API.
- Added the [ApiTextRange/SetBold](../usage-api/presentation-api/ApiTextRange/Methods/SetBold.md) method to Presentation API.
- Added the [ApiTextRange/SetCaps](../usage-api/presentation-api/ApiTextRange/Methods/SetCaps.md) method to Presentation API.
- Added the [ApiTextRange/SetColor](../usage-api/presentation-api/ApiTextRange/Methods/SetColor.md) method to Presentation API.
- Added the [ApiTextRange/SetDoubleStrikeout](../usage-api/presentation-api/ApiTextRange/Methods/SetDoubleStrikeout.md) method to Presentation API.
- Added the [ApiTextRange/SetEndPos](../usage-api/presentation-api/ApiTextRange/Methods/SetEndPos.md) method to Presentation API.
- Added the [ApiTextRange/SetFontFamily](../usage-api/presentation-api/ApiTextRange/Methods/SetFontFamily.md) method to Presentation API.
- Added the [ApiTextRange/SetFontSize](../usage-api/presentation-api/ApiTextRange/Methods/SetFontSize.md) method to Presentation API.
- Added the [ApiTextRange/SetHighlight](../usage-api/presentation-api/ApiTextRange/Methods/SetHighlight.md) method to Presentation API.
- Added the [ApiTextRange/SetItalic](../usage-api/presentation-api/ApiTextRange/Methods/SetItalic.md) method to Presentation API.
- Added the [ApiTextRange/SetLanguage](../usage-api/presentation-api/ApiTextRange/Methods/SetLanguage.md) method to Presentation API.
- Added the [ApiTextRange/SetSmallCaps](../usage-api/presentation-api/ApiTextRange/Methods/SetSmallCaps.md) method to Presentation API.
- Added the [ApiTextRange/SetSpacing](../usage-api/presentation-api/ApiTextRange/Methods/SetSpacing.md) method to Presentation API.
- Added the [ApiTextRange/SetStartPos](../usage-api/presentation-api/ApiTextRange/Methods/SetStartPos.md) method to Presentation API.
- Added the [ApiTextRange/SetStrikeout](../usage-api/presentation-api/ApiTextRange/Methods/SetStrikeout.md) method to Presentation API.
- Added the [ApiTextRange/SetText](../usage-api/presentation-api/ApiTextRange/Methods/SetText.md) method to Presentation API.
- Added the [ApiTextRange/SetTextPr](../usage-api/presentation-api/ApiTextRange/Methods/SetTextPr.md) method to Presentation API.
- Added the [ApiTextRange/SetUnderline](../usage-api/presentation-api/ApiTextRange/Methods/SetUnderline.md) method to Presentation API.
- Added the [ApiTextRange/SetVertAlign](../usage-api/presentation-api/ApiTextRange/Methods/SetVertAlign.md) method to Presentation API.
- Added the [ApiTextRange/ToHtml](../usage-api/presentation-api/ApiTextRange/Methods/ToHtml.md) method to Presentation API.

#### ApiThemeColorScheme methods

- Added the [ApiThemeColorScheme/GetColor](../usage-api/presentation-api/ApiThemeColorScheme/Methods/GetColor.md) method to Presentation API.
- Added the [ApiThemeColorScheme/GetSchemeName](../usage-api/presentation-api/ApiThemeColorScheme/Methods/GetSchemeName.md) method to Presentation API.

#### ApiThemeFontScheme methods

- Added the [ApiThemeFontScheme/GetMajorFont](../usage-api/presentation-api/ApiThemeFontScheme/Methods/GetMajorFont.md) method to Presentation API.
- Added the [ApiThemeFontScheme/GetMinorFont](../usage-api/presentation-api/ApiThemeFontScheme/Methods/GetMinorFont.md) method to Presentation API.
- Added the [ApiThemeFontScheme/GetSchemeName](../usage-api/presentation-api/ApiThemeFontScheme/Methods/GetSchemeName.md) method to Presentation API.

#### Presentation types

- Added the [BorderType](../usage-api/presentation-api/Enumeration/BorderType.md) type to the simple type definitions.
- Added the [ChartTypeLegacy](../usage-api/presentation-api/Enumeration/ChartTypeLegacy.md) type to the simple type definitions.
- Added the [LineCapType](../usage-api/presentation-api/Enumeration/LineCapType.md) type to the simple type definitions.
- Added the [LineEndSize](../usage-api/presentation-api/Enumeration/LineEndSize.md) type to the simple type definitions.
- Added the [LineEndType](../usage-api/presentation-api/Enumeration/LineEndType.md) type to the simple type definitions.
- Added the [LineJoinType](../usage-api/presentation-api/Enumeration/LineJoinType.md) type to the simple type definitions.
- Added the [ShadowSettings](../usage-api/presentation-api/Enumeration/ShadowSettings.md) type to the simple type definitions.
- Added the [ShapesMergeOperation](../usage-api/presentation-api/Enumeration/ShapesMergeOperation.md) type to the simple type definitions.
- Added the [StyleType](../usage-api/presentation-api/Enumeration/StyleType.md) type to the simple type definitions.
- Added the [TableLook](../usage-api/presentation-api/Enumeration/TableLook.md) type to the simple type definitions.
- Added the [TableStyleOverrideType](../usage-api/presentation-api/Enumeration/TableStyleOverrideType.md) type to the simple type definitions.
- Added the [TextFitType](../usage-api/presentation-api/Enumeration/TextFitType.md) type to the simple type definitions.
- Added the [ThemeFontScript](../usage-api/presentation-api/Enumeration/ThemeFontScript.md) type to the simple type definitions.
- Added the [ToHtmlOptions](../usage-api/presentation-api/Enumeration/ToHtmlOptions.md) type to the simple type definitions.

### PDF methods

#### Api methods

- Added the [Api/CreateButtonField](../usage-api/pdf-api/Api/Methods/CreateButtonField.md) method to PDF API.
- Added the [Api/CreateGoToAction](../usage-api/pdf-api/Api/Methods/CreateGoToAction.md) method to PDF API.
- Added the [Api/CreateHideShowFormsAction](../usage-api/pdf-api/Api/Methods/CreateHideShowFormsAction.md) method to PDF API.
- Added the [Api/CreateImageStampAnnot](../usage-api/pdf-api/Api/Methods/CreateImageStampAnnot.md) method to PDF API.
- Added the [Api/CreateJsAction](../usage-api/pdf-api/Api/Methods/CreateJsAction.md) method to PDF API.
- Added the [Api/CreateLinkAnnot](../usage-api/pdf-api/Api/Methods/CreateLinkAnnot.md) method to PDF API.
- Added the [Api/CreateMath](../usage-api/pdf-api/Api/Methods/CreateMath.md) method to PDF API.
- Added the [Api/CreateNamedAction](../usage-api/pdf-api/Api/Methods/CreateNamedAction.md) method to PDF API.
- Added the [Api/CreateResetFormsAction](../usage-api/pdf-api/Api/Methods/CreateResetFormsAction.md) method to PDF API.
- Added the [Api/CreateShadow](../usage-api/pdf-api/Api/Methods/CreateShadow.md) method to PDF API.
- Added the [Api/CreateShd](../usage-api/pdf-api/Api/Methods/CreateShd.md) method to PDF API.
- Added the [Api/CreateSignatureField](../usage-api/pdf-api/Api/Methods/CreateSignatureField.md) method to PDF API.
- Added the [Api/CreateTableRowPr](../usage-api/pdf-api/Api/Methods/CreateTableRowPr.md) method to PDF API.
- Added the [Api/CreateUriAction](../usage-api/pdf-api/Api/Methods/CreateUriAction.md) method to PDF API.
- Added the [Api/MergeShapes](../usage-api/pdf-api/Api/Methods/MergeShapes.md) method to PDF API.

#### ApiActionCollection class

- Added the [ApiActionCollection](../usage-api/pdf-api/ApiActionCollection/ApiActionCollection.md) class to PDF API.
- Added the [ApiActionCollection/GetCalculate](../usage-api/pdf-api/ApiActionCollection/Methods/GetCalculate.md) method to PDF API.
- Added the [ApiActionCollection/GetClassType](../usage-api/pdf-api/ApiActionCollection/Methods/GetClassType.md) method to PDF API.
- Added the [ApiActionCollection/GetFormat](../usage-api/pdf-api/ApiActionCollection/Methods/GetFormat.md) method to PDF API.
- Added the [ApiActionCollection/GetKeystroke](../usage-api/pdf-api/ApiActionCollection/Methods/GetKeystroke.md) method to PDF API.
- Added the [ApiActionCollection/GetMouseDown](../usage-api/pdf-api/ApiActionCollection/Methods/GetMouseDown.md) method to PDF API.
- Added the [ApiActionCollection/GetMouseEnter](../usage-api/pdf-api/ApiActionCollection/Methods/GetMouseEnter.md) method to PDF API.
- Added the [ApiActionCollection/GetMouseExit](../usage-api/pdf-api/ApiActionCollection/Methods/GetMouseExit.md) method to PDF API.
- Added the [ApiActionCollection/GetMouseUp](../usage-api/pdf-api/ApiActionCollection/Methods/GetMouseUp.md) method to PDF API.
- Added the [ApiActionCollection/GetOnBlur](../usage-api/pdf-api/ApiActionCollection/Methods/GetOnBlur.md) method to PDF API.
- Added the [ApiActionCollection/GetOnFocus](../usage-api/pdf-api/ApiActionCollection/Methods/GetOnFocus.md) method to PDF API.
- Added the [ApiActionCollection/GetValidate](../usage-api/pdf-api/ApiActionCollection/Methods/GetValidate.md) method to PDF API.
- Added the [ApiActionCollection/SetCalculate](../usage-api/pdf-api/ApiActionCollection/Methods/SetCalculate.md) method to PDF API.
- Added the [ApiActionCollection/SetFormat](../usage-api/pdf-api/ApiActionCollection/Methods/SetFormat.md) method to PDF API.
- Added the [ApiActionCollection/SetKeystroke](../usage-api/pdf-api/ApiActionCollection/Methods/SetKeystroke.md) method to PDF API.
- Added the [ApiActionCollection/SetMouseDown](../usage-api/pdf-api/ApiActionCollection/Methods/SetMouseDown.md) method to PDF API.
- Added the [ApiActionCollection/SetMouseEnter](../usage-api/pdf-api/ApiActionCollection/Methods/SetMouseEnter.md) method to PDF API.
- Added the [ApiActionCollection/SetMouseExit](../usage-api/pdf-api/ApiActionCollection/Methods/SetMouseExit.md) method to PDF API.
- Added the [ApiActionCollection/SetMouseUp](../usage-api/pdf-api/ApiActionCollection/Methods/SetMouseUp.md) method to PDF API.
- Added the [ApiActionCollection/SetOnBlur](../usage-api/pdf-api/ApiActionCollection/Methods/SetOnBlur.md) method to PDF API.
- Added the [ApiActionCollection/SetOnFocus](../usage-api/pdf-api/ApiActionCollection/Methods/SetOnFocus.md) method to PDF API.
- Added the [ApiActionCollection/SetValidate](../usage-api/pdf-api/ApiActionCollection/Methods/SetValidate.md) method to PDF API.

#### ApiBaseAction class

- Added the [ApiBaseAction](../usage-api/pdf-api/ApiBaseAction/ApiBaseAction.md) class to PDF API.
- Added the [ApiBaseAction/GetNext](../usage-api/pdf-api/ApiBaseAction/Methods/GetNext.md) method to PDF API.
- Added the [ApiBaseAction/SetNext](../usage-api/pdf-api/ApiBaseAction/Methods/SetNext.md) method to PDF API.

#### ApiBaseWidget methods

- Added the [ApiBaseWidget/GetActions](../usage-api/pdf-api/ApiBaseWidget/Methods/GetActions.md) method to PDF API.
- Added the [ApiBaseWidget/GetParent](../usage-api/pdf-api/ApiBaseWidget/Methods/GetParent.md) method to PDF API.
- Added the [ApiBaseWidget/GetTextAlign](../usage-api/pdf-api/ApiBaseWidget/Methods/GetTextAlign.md) method to PDF API.
- Added the [ApiBaseWidget/SetTextAlign](../usage-api/pdf-api/ApiBaseWidget/Methods/SetTextAlign.md) method to PDF API.

#### ApiBullet methods

- Added the [ApiBullet/ToJSON](../usage-api/pdf-api/ApiBullet/Methods/ToJSON.md) method to PDF API.

#### ApiButtonWidget methods

- Added the [ApiButtonWidget/GetActions](../usage-api/pdf-api/ApiButtonWidget/Methods/GetActions.md) method to PDF API.
- Added the [ApiButtonWidget/GetParent](../usage-api/pdf-api/ApiButtonWidget/Methods/GetParent.md) method to PDF API.
- Added the [ApiButtonWidget/GetTextAlign](../usage-api/pdf-api/ApiButtonWidget/Methods/GetTextAlign.md) method to PDF API.
- Added the [ApiButtonWidget/SetTextAlign](../usage-api/pdf-api/ApiButtonWidget/Methods/SetTextAlign.md) method to PDF API.

#### ApiChart methods

- Added the [ApiChart/Fill](../usage-api/pdf-api/ApiChart/Methods/Fill.md) method to PDF API.
- Added the [ApiChart/GetDescription](../usage-api/pdf-api/ApiChart/Methods/GetDescription.md) method to PDF API.
- Added the [ApiChart/GetFill](../usage-api/pdf-api/ApiChart/Methods/GetFill.md) method to PDF API.
- Added the [ApiChart/GetFlipH](../usage-api/pdf-api/ApiChart/Methods/GetFlipH.md) method to PDF API.
- Added the [ApiChart/GetFlipV](../usage-api/pdf-api/ApiChart/Methods/GetFlipV.md) method to PDF API.
- Added the [ApiChart/GetLine](../usage-api/pdf-api/ApiChart/Methods/GetLine.md) method to PDF API.
- Added the [ApiChart/GetLockAspect](../usage-api/pdf-api/ApiChart/Methods/GetLockAspect.md) method to PDF API.
- Added the [ApiChart/GetLockValue](../usage-api/pdf-api/ApiChart/Methods/GetLockValue.md) method to PDF API.
- Added the [ApiChart/GetName](../usage-api/pdf-api/ApiChart/Methods/GetName.md) method to PDF API.
- Added the [ApiChart/GetShadow](../usage-api/pdf-api/ApiChart/Methods/GetShadow.md) method to PDF API.
- Added the [ApiChart/GetTextRange](../usage-api/pdf-api/ApiChart/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiChart/GetType](../usage-api/pdf-api/ApiChart/Methods/GetType.md) method to PDF API.
- Added the [ApiChart/HasTextContent](../usage-api/pdf-api/ApiChart/Methods/HasTextContent.md) method to PDF API.
- Added the [ApiChart/SetDescription](../usage-api/pdf-api/ApiChart/Methods/SetDescription.md) method to PDF API.
- Added the [ApiChart/SetFill](../usage-api/pdf-api/ApiChart/Methods/SetFill.md) method to PDF API.
- Added the [ApiChart/SetFlipH](../usage-api/pdf-api/ApiChart/Methods/SetFlipH.md) method to PDF API.
- Added the [ApiChart/SetFlipV](../usage-api/pdf-api/ApiChart/Methods/SetFlipV.md) method to PDF API.
- Added the [ApiChart/SetLine](../usage-api/pdf-api/ApiChart/Methods/SetLine.md) method to PDF API.
- Added the [ApiChart/SetLockAspect](../usage-api/pdf-api/ApiChart/Methods/SetLockAspect.md) method to PDF API.
- Added the [ApiChart/SetLockValue](../usage-api/pdf-api/ApiChart/Methods/SetLockValue.md) method to PDF API.
- Added the [ApiChart/SetName](../usage-api/pdf-api/ApiChart/Methods/SetName.md) method to PDF API.
- Added the [ApiChart/SetOutLine](../usage-api/pdf-api/ApiChart/Methods/SetOutLine.md) method to PDF API.
- Added the [ApiChart/SetShadow](../usage-api/pdf-api/ApiChart/Methods/SetShadow.md) method to PDF API.
- Added the [ApiChart/SetShowDataTable](../usage-api/pdf-api/ApiChart/Methods/SetShowDataTable.md) method to PDF API.
- Added the [ApiChart/Unselect](../usage-api/pdf-api/ApiChart/Methods/Unselect.md) method to PDF API.

#### ApiChartSeries methods

- Added the [ApiChartSeries/GetType](../usage-api/pdf-api/ApiChartSeries/Methods/GetType.md) method to PDF API.

#### ApiCheckboxWidget methods

- Added the [ApiCheckboxWidget/GetActions](../usage-api/pdf-api/ApiCheckboxWidget/Methods/GetActions.md) method to PDF API.
- Added the [ApiCheckboxWidget/GetParent](../usage-api/pdf-api/ApiCheckboxWidget/Methods/GetParent.md) method to PDF API.
- Added the [ApiCheckboxWidget/GetTextAlign](../usage-api/pdf-api/ApiCheckboxWidget/Methods/GetTextAlign.md) method to PDF API.
- Added the [ApiCheckboxWidget/SetTextAlign](../usage-api/pdf-api/ApiCheckboxWidget/Methods/SetTextAlign.md) method to PDF API.

#### ApiColor methods

- Added the [ApiColor/GetTintAndShade](../usage-api/pdf-api/ApiColor/Methods/GetTintAndShade.md) method to PDF API.

#### ApiComboboxField methods

- Added the [ApiComboboxField/GetFormattedValue](../usage-api/pdf-api/ApiComboboxField/Methods/GetFormattedValue.md) method to PDF API.
- Added the [ApiComboboxField/GetPlaceholder](../usage-api/pdf-api/ApiComboboxField/Methods/GetPlaceholder.md) method to PDF API.
- Added the [ApiComboboxField/GetRegularExp](../usage-api/pdf-api/ApiComboboxField/Methods/GetRegularExp.md) method to PDF API.
- Added the [ApiComboboxField/SetPlaceholder](../usage-api/pdf-api/ApiComboboxField/Methods/SetPlaceholder.md) method to PDF API.

#### ApiDocument methods

- Added the [ApiDocument/GetCalculateOrder](../usage-api/pdf-api/ApiDocument/Methods/GetCalculateOrder.md) method to PDF API.
- Added the [ApiDocument/GetSelectedText](../usage-api/pdf-api/ApiDocument/Methods/GetSelectedText.md) method to PDF API.
- Added the [ApiDocument/GetSelection](../usage-api/pdf-api/ApiDocument/Methods/GetSelection.md) method to PDF API.
- Added the [ApiDocument/GetSelectionQuads](../usage-api/pdf-api/ApiDocument/Methods/GetSelectionQuads.md) method to PDF API.
- Added the [ApiDocument/GetStyle](../usage-api/pdf-api/ApiDocument/Methods/GetStyle.md) method to PDF API.
- Added the [ApiDocument/Merge](../usage-api/pdf-api/ApiDocument/Methods/Merge.md) method to PDF API.
- Added the [ApiDocument/SetCalculateOrder](../usage-api/pdf-api/ApiDocument/Methods/SetCalculateOrder.md) method to PDF API.
- Added the [ApiDocument/SetSelection](../usage-api/pdf-api/ApiDocument/Methods/SetSelection.md) method to PDF API.
- Added the [ApiDocument/Split](../usage-api/pdf-api/ApiDocument/Methods/Split.md) method to PDF API.

#### ApiDocumentContent methods

- Added the [ApiDocumentContent/GetTextRange](../usage-api/pdf-api/ApiDocumentContent/Methods/GetTextRange.md) method to PDF API.

#### ApiDrawing methods

- Added the [ApiDrawing/Fill](../usage-api/pdf-api/ApiDrawing/Methods/Fill.md) method to PDF API.
- Added the [ApiDrawing/GetDescription](../usage-api/pdf-api/ApiDrawing/Methods/GetDescription.md) method to PDF API.
- Added the [ApiDrawing/GetFill](../usage-api/pdf-api/ApiDrawing/Methods/GetFill.md) method to PDF API.
- Added the [ApiDrawing/GetFlipH](../usage-api/pdf-api/ApiDrawing/Methods/GetFlipH.md) method to PDF API.
- Added the [ApiDrawing/GetFlipV](../usage-api/pdf-api/ApiDrawing/Methods/GetFlipV.md) method to PDF API.
- Added the [ApiDrawing/GetLine](../usage-api/pdf-api/ApiDrawing/Methods/GetLine.md) method to PDF API.
- Added the [ApiDrawing/GetLockAspect](../usage-api/pdf-api/ApiDrawing/Methods/GetLockAspect.md) method to PDF API.
- Added the [ApiDrawing/GetLockValue](../usage-api/pdf-api/ApiDrawing/Methods/GetLockValue.md) method to PDF API.
- Added the [ApiDrawing/GetName](../usage-api/pdf-api/ApiDrawing/Methods/GetName.md) method to PDF API.
- Added the [ApiDrawing/GetShadow](../usage-api/pdf-api/ApiDrawing/Methods/GetShadow.md) method to PDF API.
- Added the [ApiDrawing/GetTextRange](../usage-api/pdf-api/ApiDrawing/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiDrawing/GetTitle](../usage-api/pdf-api/ApiDrawing/Methods/GetTitle.md) method to PDF API.
- Added the [ApiDrawing/HasTextContent](../usage-api/pdf-api/ApiDrawing/Methods/HasTextContent.md) method to PDF API.
- Added the [ApiDrawing/SetDescription](../usage-api/pdf-api/ApiDrawing/Methods/SetDescription.md) method to PDF API.
- Added the [ApiDrawing/SetFill](../usage-api/pdf-api/ApiDrawing/Methods/SetFill.md) method to PDF API.
- Added the [ApiDrawing/SetFlipH](../usage-api/pdf-api/ApiDrawing/Methods/SetFlipH.md) method to PDF API.
- Added the [ApiDrawing/SetFlipV](../usage-api/pdf-api/ApiDrawing/Methods/SetFlipV.md) method to PDF API.
- Added the [ApiDrawing/SetLine](../usage-api/pdf-api/ApiDrawing/Methods/SetLine.md) method to PDF API.
- Added the [ApiDrawing/SetLockAspect](../usage-api/pdf-api/ApiDrawing/Methods/SetLockAspect.md) method to PDF API.
- Added the [ApiDrawing/SetLockValue](../usage-api/pdf-api/ApiDrawing/Methods/SetLockValue.md) method to PDF API.
- Added the [ApiDrawing/SetName](../usage-api/pdf-api/ApiDrawing/Methods/SetName.md) method to PDF API.
- Added the [ApiDrawing/SetOutLine](../usage-api/pdf-api/ApiDrawing/Methods/SetOutLine.md) method to PDF API.
- Added the [ApiDrawing/SetShadow](../usage-api/pdf-api/ApiDrawing/Methods/SetShadow.md) method to PDF API.
- Added the [ApiDrawing/SetTitle](../usage-api/pdf-api/ApiDrawing/Methods/SetTitle.md) method to PDF API.
- Added the [ApiDrawing/Unselect](../usage-api/pdf-api/ApiDrawing/Methods/Unselect.md) method to PDF API.

#### ApiFill methods

- Added the [ApiFill/GetColor](../usage-api/pdf-api/ApiFill/Methods/GetColor.md) method to PDF API.
- Added the [ApiFill/GetTransparent](../usage-api/pdf-api/ApiFill/Methods/GetTransparent.md) method to PDF API.
- Added the [ApiFill/SetTransparent](../usage-api/pdf-api/ApiFill/Methods/SetTransparent.md) method to PDF API.

#### ApiFreeTextAnnotation methods

- Added the [ApiFreeTextAnnotation/GetEndStyle](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/GetEndStyle.md) method to PDF API.
- Added the [ApiFreeTextAnnotation/SetEndStyle](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/SetEndStyle.md) method to PDF API.

#### ApiGeometry methods

- Added the [ApiGeometry/GetClassType](../usage-api/pdf-api/ApiGeometry/Methods/GetClassType.md) method to PDF API.

#### ApiGoToAction class

- Added the [ApiGoToAction](../usage-api/pdf-api/ApiGoToAction/ApiGoToAction.md) class to PDF API.
- Added the [ApiGoToAction/GetClassType](../usage-api/pdf-api/ApiGoToAction/Methods/GetClassType.md) method to PDF API.
- Added the [ApiGoToAction/GetPage](../usage-api/pdf-api/ApiGoToAction/Methods/GetPage.md) method to PDF API.
- Added the [ApiGoToAction/GetRect](../usage-api/pdf-api/ApiGoToAction/Methods/GetRect.md) method to PDF API.
- Added the [ApiGoToAction/GetType](../usage-api/pdf-api/ApiGoToAction/Methods/GetType.md) method to PDF API.
- Added the [ApiGoToAction/GetZoom](../usage-api/pdf-api/ApiGoToAction/Methods/GetZoom.md) method to PDF API.
- Added the [ApiGoToAction/SetPage](../usage-api/pdf-api/ApiGoToAction/Methods/SetPage.md) method to PDF API.
- Added the [ApiGoToAction/SetRect](../usage-api/pdf-api/ApiGoToAction/Methods/SetRect.md) method to PDF API.
- Added the [ApiGoToAction/SetType](../usage-api/pdf-api/ApiGoToAction/Methods/SetType.md) method to PDF API.
- Added the [ApiGoToAction/SetZoom](../usage-api/pdf-api/ApiGoToAction/Methods/SetZoom.md) method to PDF API.

#### ApiGroup methods

- Added the [ApiGroup/Fill](../usage-api/pdf-api/ApiGroup/Methods/Fill.md) method to PDF API.
- Added the [ApiGroup/GetDescription](../usage-api/pdf-api/ApiGroup/Methods/GetDescription.md) method to PDF API.
- Added the [ApiGroup/GetFill](../usage-api/pdf-api/ApiGroup/Methods/GetFill.md) method to PDF API.
- Added the [ApiGroup/GetFlipH](../usage-api/pdf-api/ApiGroup/Methods/GetFlipH.md) method to PDF API.
- Added the [ApiGroup/GetFlipV](../usage-api/pdf-api/ApiGroup/Methods/GetFlipV.md) method to PDF API.
- Added the [ApiGroup/GetLine](../usage-api/pdf-api/ApiGroup/Methods/GetLine.md) method to PDF API.
- Added the [ApiGroup/GetLockAspect](../usage-api/pdf-api/ApiGroup/Methods/GetLockAspect.md) method to PDF API.
- Added the [ApiGroup/GetLockValue](../usage-api/pdf-api/ApiGroup/Methods/GetLockValue.md) method to PDF API.
- Added the [ApiGroup/GetName](../usage-api/pdf-api/ApiGroup/Methods/GetName.md) method to PDF API.
- Added the [ApiGroup/GetShadow](../usage-api/pdf-api/ApiGroup/Methods/GetShadow.md) method to PDF API.
- Added the [ApiGroup/GetTextRange](../usage-api/pdf-api/ApiGroup/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiGroup/GetTitle](../usage-api/pdf-api/ApiGroup/Methods/GetTitle.md) method to PDF API.
- Added the [ApiGroup/HasTextContent](../usage-api/pdf-api/ApiGroup/Methods/HasTextContent.md) method to PDF API.
- Added the [ApiGroup/SetDescription](../usage-api/pdf-api/ApiGroup/Methods/SetDescription.md) method to PDF API.
- Added the [ApiGroup/SetFill](../usage-api/pdf-api/ApiGroup/Methods/SetFill.md) method to PDF API.
- Added the [ApiGroup/SetFlipH](../usage-api/pdf-api/ApiGroup/Methods/SetFlipH.md) method to PDF API.
- Added the [ApiGroup/SetFlipV](../usage-api/pdf-api/ApiGroup/Methods/SetFlipV.md) method to PDF API.
- Added the [ApiGroup/SetLine](../usage-api/pdf-api/ApiGroup/Methods/SetLine.md) method to PDF API.
- Added the [ApiGroup/SetLockAspect](../usage-api/pdf-api/ApiGroup/Methods/SetLockAspect.md) method to PDF API.
- Added the [ApiGroup/SetLockValue](../usage-api/pdf-api/ApiGroup/Methods/SetLockValue.md) method to PDF API.
- Added the [ApiGroup/SetName](../usage-api/pdf-api/ApiGroup/Methods/SetName.md) method to PDF API.
- Added the [ApiGroup/SetOutLine](../usage-api/pdf-api/ApiGroup/Methods/SetOutLine.md) method to PDF API.
- Added the [ApiGroup/SetShadow](../usage-api/pdf-api/ApiGroup/Methods/SetShadow.md) method to PDF API.
- Added the [ApiGroup/SetTitle](../usage-api/pdf-api/ApiGroup/Methods/SetTitle.md) method to PDF API.
- Added the [ApiGroup/Unselect](../usage-api/pdf-api/ApiGroup/Methods/Unselect.md) method to PDF API.

#### ApiHideShowFormsAction class

- Added the [ApiHideShowFormsAction](../usage-api/pdf-api/ApiHideShowFormsAction/ApiHideShowFormsAction.md) class to PDF API.
- Added the [ApiHideShowFormsAction/GetClassType](../usage-api/pdf-api/ApiHideShowFormsAction/Methods/GetClassType.md) method to PDF API.
- Added the [ApiHideShowFormsAction/GetNames](../usage-api/pdf-api/ApiHideShowFormsAction/Methods/GetNames.md) method to PDF API.
- Added the [ApiHideShowFormsAction/IsHide](../usage-api/pdf-api/ApiHideShowFormsAction/Methods/IsHide.md) method to PDF API.
- Added the [ApiHideShowFormsAction/SetHide](../usage-api/pdf-api/ApiHideShowFormsAction/Methods/SetHide.md) method to PDF API.
- Added the [ApiHideShowFormsAction/SetNames](../usage-api/pdf-api/ApiHideShowFormsAction/Methods/SetNames.md) method to PDF API.

#### ApiHyperlink methods

- Added the [ApiHyperlink/GetTextRange](../usage-api/pdf-api/ApiHyperlink/Methods/GetTextRange.md) method to PDF API.

#### ApiImage methods

- Added the [ApiImage/Fill](../usage-api/pdf-api/ApiImage/Methods/Fill.md) method to PDF API.
- Added the [ApiImage/GetDescription](../usage-api/pdf-api/ApiImage/Methods/GetDescription.md) method to PDF API.
- Added the [ApiImage/GetFill](../usage-api/pdf-api/ApiImage/Methods/GetFill.md) method to PDF API.
- Added the [ApiImage/GetFlipH](../usage-api/pdf-api/ApiImage/Methods/GetFlipH.md) method to PDF API.
- Added the [ApiImage/GetFlipV](../usage-api/pdf-api/ApiImage/Methods/GetFlipV.md) method to PDF API.
- Added the [ApiImage/GetLine](../usage-api/pdf-api/ApiImage/Methods/GetLine.md) method to PDF API.
- Added the [ApiImage/GetLockAspect](../usage-api/pdf-api/ApiImage/Methods/GetLockAspect.md) method to PDF API.
- Added the [ApiImage/GetLockValue](../usage-api/pdf-api/ApiImage/Methods/GetLockValue.md) method to PDF API.
- Added the [ApiImage/GetName](../usage-api/pdf-api/ApiImage/Methods/GetName.md) method to PDF API.
- Added the [ApiImage/GetShadow](../usage-api/pdf-api/ApiImage/Methods/GetShadow.md) method to PDF API.
- Added the [ApiImage/GetTextRange](../usage-api/pdf-api/ApiImage/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiImage/GetTitle](../usage-api/pdf-api/ApiImage/Methods/GetTitle.md) method to PDF API.
- Added the [ApiImage/HasTextContent](../usage-api/pdf-api/ApiImage/Methods/HasTextContent.md) method to PDF API.
- Added the [ApiImage/SetDescription](../usage-api/pdf-api/ApiImage/Methods/SetDescription.md) method to PDF API.
- Added the [ApiImage/SetFill](../usage-api/pdf-api/ApiImage/Methods/SetFill.md) method to PDF API.
- Added the [ApiImage/SetFlipH](../usage-api/pdf-api/ApiImage/Methods/SetFlipH.md) method to PDF API.
- Added the [ApiImage/SetFlipV](../usage-api/pdf-api/ApiImage/Methods/SetFlipV.md) method to PDF API.
- Added the [ApiImage/SetLine](../usage-api/pdf-api/ApiImage/Methods/SetLine.md) method to PDF API.
- Added the [ApiImage/SetLockAspect](../usage-api/pdf-api/ApiImage/Methods/SetLockAspect.md) method to PDF API.
- Added the [ApiImage/SetLockValue](../usage-api/pdf-api/ApiImage/Methods/SetLockValue.md) method to PDF API.
- Added the [ApiImage/SetName](../usage-api/pdf-api/ApiImage/Methods/SetName.md) method to PDF API.
- Added the [ApiImage/SetOutLine](../usage-api/pdf-api/ApiImage/Methods/SetOutLine.md) method to PDF API.
- Added the [ApiImage/SetShadow](../usage-api/pdf-api/ApiImage/Methods/SetShadow.md) method to PDF API.
- Added the [ApiImage/SetTitle](../usage-api/pdf-api/ApiImage/Methods/SetTitle.md) method to PDF API.
- Added the [ApiImage/Unselect](../usage-api/pdf-api/ApiImage/Methods/Unselect.md) method to PDF API.

#### ApiJsAction class

- Added the [ApiJsAction](../usage-api/pdf-api/ApiJsAction/ApiJsAction.md) class to PDF API.
- Added the [ApiJsAction/GetClassType](../usage-api/pdf-api/ApiJsAction/Methods/GetClassType.md) method to PDF API.
- Added the [ApiJsAction/GetScript](../usage-api/pdf-api/ApiJsAction/Methods/GetScript.md) method to PDF API.
- Added the [ApiJsAction/SetScript](../usage-api/pdf-api/ApiJsAction/Methods/SetScript.md) method to PDF API.

#### ApiLinkAnnotation methods

- Added the [ApiLinkAnnotation/GetAction](../usage-api/pdf-api/ApiLinkAnnotation/Methods/GetAction.md) method to PDF API.
- Added the [ApiLinkAnnotation/SetAction](../usage-api/pdf-api/ApiLinkAnnotation/Methods/SetAction.md) method to PDF API.

#### ApiMath class

- Added the [ApiMath](../usage-api/pdf-api/ApiMath/ApiMath.md) class to PDF API.
- Added the [ApiMath/GetClassType](../usage-api/pdf-api/ApiMath/Methods/GetClassType.md) method to PDF API.
- Added the [ApiMath/GetText](../usage-api/pdf-api/ApiMath/Methods/GetText.md) method to PDF API.

#### ApiNamedAction class

- Added the [ApiNamedAction](../usage-api/pdf-api/ApiNamedAction/ApiNamedAction.md) class to PDF API.
- Added the [ApiNamedAction/GetClassType](../usage-api/pdf-api/ApiNamedAction/Methods/GetClassType.md) method to PDF API.
- Added the [ApiNamedAction/GetName](../usage-api/pdf-api/ApiNamedAction/Methods/GetName.md) method to PDF API.
- Added the [ApiNamedAction/SetName](../usage-api/pdf-api/ApiNamedAction/Methods/SetName.md) method to PDF API.

#### ApiPage methods

- Added the [ApiPage/GetHeight](../usage-api/pdf-api/ApiPage/Methods/GetHeight.md) method to PDF API.
- Added the [ApiPage/GetSelection](../usage-api/pdf-api/ApiPage/Methods/GetSelection.md) method to PDF API.
- Added the [ApiPage/GetWidth](../usage-api/pdf-api/ApiPage/Methods/GetWidth.md) method to PDF API.

#### ApiParagraph methods

- Added the [ApiParagraph/GetTextRange](../usage-api/pdf-api/ApiParagraph/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiParagraph/IsEmpty](../usage-api/pdf-api/ApiParagraph/Methods/IsEmpty.md) method to PDF API.
- Added the [ApiParagraph/SetLanguage](../usage-api/pdf-api/ApiParagraph/Methods/SetLanguage.md) method to PDF API.

#### ApiResetFormsAction class

- Added the [ApiResetFormsAction](../usage-api/pdf-api/ApiResetFormsAction/ApiResetFormsAction.md) class to PDF API.
- Added the [ApiResetFormsAction/GetClassType](../usage-api/pdf-api/ApiResetFormsAction/Methods/GetClassType.md) method to PDF API.
- Added the [ApiResetFormsAction/GetNames](../usage-api/pdf-api/ApiResetFormsAction/Methods/GetNames.md) method to PDF API.
- Added the [ApiResetFormsAction/IsAllExcept](../usage-api/pdf-api/ApiResetFormsAction/Methods/IsAllExcept.md) method to PDF API.
- Added the [ApiResetFormsAction/SetAllExcept](../usage-api/pdf-api/ApiResetFormsAction/Methods/SetAllExcept.md) method to PDF API.
- Added the [ApiResetFormsAction/SetNames](../usage-api/pdf-api/ApiResetFormsAction/Methods/SetNames.md) method to PDF API.

#### ApiRichContent methods

- Added the [ApiRichContent/GetElementsCount](../usage-api/pdf-api/ApiRichContent/Methods/GetElementsCount.md) method to PDF API.
- Added the [ApiRichContent/GetText](../usage-api/pdf-api/ApiRichContent/Methods/GetText.md) method to PDF API.
- Added the [ApiRichContent/RemoveAllElements](../usage-api/pdf-api/ApiRichContent/Methods/RemoveAllElements.md) method to PDF API.
- Added the [ApiRichContent/RemoveElement](../usage-api/pdf-api/ApiRichContent/Methods/RemoveElement.md) method to PDF API.

#### ApiRichParaPr methods

- Added the [ApiRichParaPr/GetJc](../usage-api/pdf-api/ApiRichParaPr/Methods/GetJc.md) method to PDF API.
- Added the [ApiRichParaPr/SetJc](../usage-api/pdf-api/ApiRichParaPr/Methods/SetJc.md) method to PDF API.

#### ApiRichParagraph methods

- Added the [ApiRichParagraph/Delete](../usage-api/pdf-api/ApiRichParagraph/Methods/Delete.md) method to PDF API.
- Added the [ApiRichParagraph/GetElementsCount](../usage-api/pdf-api/ApiRichParagraph/Methods/GetElementsCount.md) method to PDF API.
- Added the [ApiRichParagraph/GetJc](../usage-api/pdf-api/ApiRichParagraph/Methods/GetJc.md) method to PDF API.
- Added the [ApiRichParagraph/GetLastRunWithText](../usage-api/pdf-api/ApiRichParagraph/Methods/GetLastRunWithText.md) method to PDF API.
- Added the [ApiRichParagraph/GetPosInParent](../usage-api/pdf-api/ApiRichParagraph/Methods/GetPosInParent.md) method to PDF API.
- Added the [ApiRichParagraph/GetText](../usage-api/pdf-api/ApiRichParagraph/Methods/GetText.md) method to PDF API.
- Added the [ApiRichParagraph/RemoveAllElements](../usage-api/pdf-api/ApiRichParagraph/Methods/RemoveAllElements.md) method to PDF API.
- Added the [ApiRichParagraph/RemoveElement](../usage-api/pdf-api/ApiRichParagraph/Methods/RemoveElement.md) method to PDF API.
- Added the [ApiRichParagraph/SetJc](../usage-api/pdf-api/ApiRichParagraph/Methods/SetJc.md) method to PDF API.

#### ApiRichRun methods

- Added the [ApiRichRun/AddText](../usage-api/pdf-api/ApiRichRun/Methods/AddText.md) method to PDF API.
- Added the [ApiRichRun/ClearContent](../usage-api/pdf-api/ApiRichRun/Methods/ClearContent.md) method to PDF API.
- Added the [ApiRichRun/Delete](../usage-api/pdf-api/ApiRichRun/Methods/Delete.md) method to PDF API.
- Added the [ApiRichRun/GetBold](../usage-api/pdf-api/ApiRichRun/Methods/GetBold.md) method to PDF API.
- Added the [ApiRichRun/GetColor](../usage-api/pdf-api/ApiRichRun/Methods/GetColor.md) method to PDF API.
- Added the [ApiRichRun/GetFontFamily](../usage-api/pdf-api/ApiRichRun/Methods/GetFontFamily.md) method to PDF API.
- Added the [ApiRichRun/GetFontSize](../usage-api/pdf-api/ApiRichRun/Methods/GetFontSize.md) method to PDF API.
- Added the [ApiRichRun/GetItalic](../usage-api/pdf-api/ApiRichRun/Methods/GetItalic.md) method to PDF API.
- Added the [ApiRichRun/GetStrikeout](../usage-api/pdf-api/ApiRichRun/Methods/GetStrikeout.md) method to PDF API.
- Added the [ApiRichRun/GetText](../usage-api/pdf-api/ApiRichRun/Methods/GetText.md) method to PDF API.
- Added the [ApiRichRun/GetUnderline](../usage-api/pdf-api/ApiRichRun/Methods/GetUnderline.md) method to PDF API.
- Added the [ApiRichRun/GetVertAlign](../usage-api/pdf-api/ApiRichRun/Methods/GetVertAlign.md) method to PDF API.
- Added the [ApiRichRun/RemoveAllElements](../usage-api/pdf-api/ApiRichRun/Methods/RemoveAllElements.md) method to PDF API.
- Added the [ApiRichRun/SetBold](../usage-api/pdf-api/ApiRichRun/Methods/SetBold.md) method to PDF API.
- Added the [ApiRichRun/SetColor](../usage-api/pdf-api/ApiRichRun/Methods/SetColor.md) method to PDF API.
- Added the [ApiRichRun/SetFontFamily](../usage-api/pdf-api/ApiRichRun/Methods/SetFontFamily.md) method to PDF API.
- Added the [ApiRichRun/SetFontSize](../usage-api/pdf-api/ApiRichRun/Methods/SetFontSize.md) method to PDF API.
- Added the [ApiRichRun/SetItalic](../usage-api/pdf-api/ApiRichRun/Methods/SetItalic.md) method to PDF API.
- Added the [ApiRichRun/SetStrikeout](../usage-api/pdf-api/ApiRichRun/Methods/SetStrikeout.md) method to PDF API.
- Added the [ApiRichRun/SetUnderline](../usage-api/pdf-api/ApiRichRun/Methods/SetUnderline.md) method to PDF API.
- Added the [ApiRichRun/SetVertAlign](../usage-api/pdf-api/ApiRichRun/Methods/SetVertAlign.md) method to PDF API.

#### ApiRichTextPr methods

- Added the [ApiRichTextPr/GetBold](../usage-api/pdf-api/ApiRichTextPr/Methods/GetBold.md) method to PDF API.
- Added the [ApiRichTextPr/GetColor](../usage-api/pdf-api/ApiRichTextPr/Methods/GetColor.md) method to PDF API.
- Added the [ApiRichTextPr/GetFontFamily](../usage-api/pdf-api/ApiRichTextPr/Methods/GetFontFamily.md) method to PDF API.
- Added the [ApiRichTextPr/GetFontSize](../usage-api/pdf-api/ApiRichTextPr/Methods/GetFontSize.md) method to PDF API.
- Added the [ApiRichTextPr/GetItalic](../usage-api/pdf-api/ApiRichTextPr/Methods/GetItalic.md) method to PDF API.
- Added the [ApiRichTextPr/GetStrikeout](../usage-api/pdf-api/ApiRichTextPr/Methods/GetStrikeout.md) method to PDF API.
- Added the [ApiRichTextPr/GetUnderline](../usage-api/pdf-api/ApiRichTextPr/Methods/GetUnderline.md) method to PDF API.
- Added the [ApiRichTextPr/GetVertAlign](../usage-api/pdf-api/ApiRichTextPr/Methods/GetVertAlign.md) method to PDF API.
- Added the [ApiRichTextPr/SetBold](../usage-api/pdf-api/ApiRichTextPr/Methods/SetBold.md) method to PDF API.
- Added the [ApiRichTextPr/SetColor](../usage-api/pdf-api/ApiRichTextPr/Methods/SetColor.md) method to PDF API.
- Added the [ApiRichTextPr/SetFontFamily](../usage-api/pdf-api/ApiRichTextPr/Methods/SetFontFamily.md) method to PDF API.
- Added the [ApiRichTextPr/SetFontSize](../usage-api/pdf-api/ApiRichTextPr/Methods/SetFontSize.md) method to PDF API.
- Added the [ApiRichTextPr/SetItalic](../usage-api/pdf-api/ApiRichTextPr/Methods/SetItalic.md) method to PDF API.
- Added the [ApiRichTextPr/SetStrikeout](../usage-api/pdf-api/ApiRichTextPr/Methods/SetStrikeout.md) method to PDF API.
- Added the [ApiRichTextPr/SetUnderline](../usage-api/pdf-api/ApiRichTextPr/Methods/SetUnderline.md) method to PDF API.
- Added the [ApiRichTextPr/SetVertAlign](../usage-api/pdf-api/ApiRichTextPr/Methods/SetVertAlign.md) method to PDF API.

#### ApiRun methods

- Added the [ApiRun/GetTextRange](../usage-api/pdf-api/ApiRun/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiRun/SetColor](../usage-api/pdf-api/ApiRun/Methods/SetColor.md) method to PDF API.
- Added the [ApiRun/SetText](../usage-api/pdf-api/ApiRun/Methods/SetText.md) method to PDF API.

#### ApiShadow class

- Added the [ApiShadow](../usage-api/pdf-api/ApiShadow/ApiShadow.md) class to PDF API.
- Added the [ApiShadow/GetClassType](../usage-api/pdf-api/ApiShadow/Methods/GetClassType.md) method to PDF API.
- Added the [ApiShadow/GetSettings](../usage-api/pdf-api/ApiShadow/Methods/GetSettings.md) method to PDF API.

#### ApiShape methods

- Added the [ApiShape/Fill](../usage-api/pdf-api/ApiShape/Methods/Fill.md) method to PDF API.
- Added the [ApiShape/GetDescription](../usage-api/pdf-api/ApiShape/Methods/GetDescription.md) method to PDF API.
- Added the [ApiShape/GetDocContent](../usage-api/pdf-api/ApiShape/Methods/GetDocContent.md) method to PDF API.
- Added the [ApiShape/GetFlipH](../usage-api/pdf-api/ApiShape/Methods/GetFlipH.md) method to PDF API.
- Added the [ApiShape/GetFlipV](../usage-api/pdf-api/ApiShape/Methods/GetFlipV.md) method to PDF API.
- Added the [ApiShape/GetLockAspect](../usage-api/pdf-api/ApiShape/Methods/GetLockAspect.md) method to PDF API.
- Added the [ApiShape/GetLockValue](../usage-api/pdf-api/ApiShape/Methods/GetLockValue.md) method to PDF API.
- Added the [ApiShape/GetName](../usage-api/pdf-api/ApiShape/Methods/GetName.md) method to PDF API.
- Added the [ApiShape/GetShadow](../usage-api/pdf-api/ApiShape/Methods/GetShadow.md) method to PDF API.
- Added the [ApiShape/GetTextFit](../usage-api/pdf-api/ApiShape/Methods/GetTextFit.md) method to PDF API.
- Added the [ApiShape/GetTextRange](../usage-api/pdf-api/ApiShape/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiShape/GetTitle](../usage-api/pdf-api/ApiShape/Methods/GetTitle.md) method to PDF API.
- Added the [ApiShape/GetVerticalTextAlign](../usage-api/pdf-api/ApiShape/Methods/GetVerticalTextAlign.md) method to PDF API.
- Added the [ApiShape/HasTextContent](../usage-api/pdf-api/ApiShape/Methods/HasTextContent.md) method to PDF API.
- Added the [ApiShape/SetDescription](../usage-api/pdf-api/ApiShape/Methods/SetDescription.md) method to PDF API.
- Added the [ApiShape/SetFlipH](../usage-api/pdf-api/ApiShape/Methods/SetFlipH.md) method to PDF API.
- Added the [ApiShape/SetFlipV](../usage-api/pdf-api/ApiShape/Methods/SetFlipV.md) method to PDF API.
- Added the [ApiShape/SetLockAspect](../usage-api/pdf-api/ApiShape/Methods/SetLockAspect.md) method to PDF API.
- Added the [ApiShape/SetLockValue](../usage-api/pdf-api/ApiShape/Methods/SetLockValue.md) method to PDF API.
- Added the [ApiShape/SetName](../usage-api/pdf-api/ApiShape/Methods/SetName.md) method to PDF API.
- Added the [ApiShape/SetOutLine](../usage-api/pdf-api/ApiShape/Methods/SetOutLine.md) method to PDF API.
- Added the [ApiShape/SetPaddings](../usage-api/pdf-api/ApiShape/Methods/SetPaddings.md) method to PDF API.
- Added the [ApiShape/SetShadow](../usage-api/pdf-api/ApiShape/Methods/SetShadow.md) method to PDF API.
- Added the [ApiShape/SetTextFit](../usage-api/pdf-api/ApiShape/Methods/SetTextFit.md) method to PDF API.
- Added the [ApiShape/SetTitle](../usage-api/pdf-api/ApiShape/Methods/SetTitle.md) method to PDF API.
- Added the [ApiShape/Unselect](../usage-api/pdf-api/ApiShape/Methods/Unselect.md) method to PDF API.

#### ApiShd class

- Added the [ApiShd](../usage-api/pdf-api/ApiShd/ApiShd.md) class to PDF API.
- Added the [ApiShd/GetClassType](../usage-api/pdf-api/ApiShd/Methods/GetClassType.md) method to PDF API.
- Added the [ApiShd/GetColor](../usage-api/pdf-api/ApiShd/Methods/GetColor.md) method to PDF API.
- Added the [ApiShd/GetType](../usage-api/pdf-api/ApiShd/Methods/GetType.md) method to PDF API.

#### ApiSignatureField class

- Added the [ApiSignatureField](../usage-api/pdf-api/ApiSignatureField/ApiSignatureField.md) class to PDF API.
- Added the [ApiSignatureField/AddWidget](../usage-api/pdf-api/ApiSignatureField/Methods/AddWidget.md) method to PDF API.
- Added the [ApiSignatureField/Delete](../usage-api/pdf-api/ApiSignatureField/Methods/Delete.md) method to PDF API.
- Added the [ApiSignatureField/GetAllWidgets](../usage-api/pdf-api/ApiSignatureField/Methods/GetAllWidgets.md) method to PDF API.
- Added the [ApiSignatureField/GetClassType](../usage-api/pdf-api/ApiSignatureField/Methods/GetClassType.md) method to PDF API.
- Added the [ApiSignatureField/GetFullName](../usage-api/pdf-api/ApiSignatureField/Methods/GetFullName.md) method to PDF API.
- Added the [ApiSignatureField/GetInternalId](../usage-api/pdf-api/ApiSignatureField/Methods/GetInternalId.md) method to PDF API.
- Added the [ApiSignatureField/GetPartialName](../usage-api/pdf-api/ApiSignatureField/Methods/GetPartialName.md) method to PDF API.
- Added the [ApiSignatureField/GetTooltip](../usage-api/pdf-api/ApiSignatureField/Methods/GetTooltip.md) method to PDF API.
- Added the [ApiSignatureField/GetValue](../usage-api/pdf-api/ApiSignatureField/Methods/GetValue.md) method to PDF API.
- Added the [ApiSignatureField/IsReadOnly](../usage-api/pdf-api/ApiSignatureField/Methods/IsReadOnly.md) method to PDF API.
- Added the [ApiSignatureField/IsRequired](../usage-api/pdf-api/ApiSignatureField/Methods/IsRequired.md) method to PDF API.
- Added the [ApiSignatureField/SetFullName](../usage-api/pdf-api/ApiSignatureField/Methods/SetFullName.md) method to PDF API.
- Added the [ApiSignatureField/SetPartialName](../usage-api/pdf-api/ApiSignatureField/Methods/SetPartialName.md) method to PDF API.
- Added the [ApiSignatureField/SetReadOnly](../usage-api/pdf-api/ApiSignatureField/Methods/SetReadOnly.md) method to PDF API.
- Added the [ApiSignatureField/SetRequired](../usage-api/pdf-api/ApiSignatureField/Methods/SetRequired.md) method to PDF API.
- Added the [ApiSignatureField/SetTooltip](../usage-api/pdf-api/ApiSignatureField/Methods/SetTooltip.md) method to PDF API.
- Added the [ApiSignatureField/SetValue](../usage-api/pdf-api/ApiSignatureField/Methods/SetValue.md) method to PDF API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/Fill](../usage-api/pdf-api/ApiSmartArt/Methods/Fill.md) method to PDF API.
- Added the [ApiSmartArt/GetDescription](../usage-api/pdf-api/ApiSmartArt/Methods/GetDescription.md) method to PDF API.
- Added the [ApiSmartArt/GetFill](../usage-api/pdf-api/ApiSmartArt/Methods/GetFill.md) method to PDF API.
- Added the [ApiSmartArt/GetFlipH](../usage-api/pdf-api/ApiSmartArt/Methods/GetFlipH.md) method to PDF API.
- Added the [ApiSmartArt/GetFlipV](../usage-api/pdf-api/ApiSmartArt/Methods/GetFlipV.md) method to PDF API.
- Added the [ApiSmartArt/GetLine](../usage-api/pdf-api/ApiSmartArt/Methods/GetLine.md) method to PDF API.
- Added the [ApiSmartArt/GetLockAspect](../usage-api/pdf-api/ApiSmartArt/Methods/GetLockAspect.md) method to PDF API.
- Added the [ApiSmartArt/GetLockValue](../usage-api/pdf-api/ApiSmartArt/Methods/GetLockValue.md) method to PDF API.
- Added the [ApiSmartArt/GetName](../usage-api/pdf-api/ApiSmartArt/Methods/GetName.md) method to PDF API.
- Added the [ApiSmartArt/GetShadow](../usage-api/pdf-api/ApiSmartArt/Methods/GetShadow.md) method to PDF API.
- Added the [ApiSmartArt/GetTextRange](../usage-api/pdf-api/ApiSmartArt/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiSmartArt/GetTitle](../usage-api/pdf-api/ApiSmartArt/Methods/GetTitle.md) method to PDF API.
- Added the [ApiSmartArt/HasTextContent](../usage-api/pdf-api/ApiSmartArt/Methods/HasTextContent.md) method to PDF API.
- Added the [ApiSmartArt/SetDescription](../usage-api/pdf-api/ApiSmartArt/Methods/SetDescription.md) method to PDF API.
- Added the [ApiSmartArt/SetFill](../usage-api/pdf-api/ApiSmartArt/Methods/SetFill.md) method to PDF API.
- Added the [ApiSmartArt/SetFlipH](../usage-api/pdf-api/ApiSmartArt/Methods/SetFlipH.md) method to PDF API.
- Added the [ApiSmartArt/SetFlipV](../usage-api/pdf-api/ApiSmartArt/Methods/SetFlipV.md) method to PDF API.
- Added the [ApiSmartArt/SetLine](../usage-api/pdf-api/ApiSmartArt/Methods/SetLine.md) method to PDF API.
- Added the [ApiSmartArt/SetLockAspect](../usage-api/pdf-api/ApiSmartArt/Methods/SetLockAspect.md) method to PDF API.
- Added the [ApiSmartArt/SetLockValue](../usage-api/pdf-api/ApiSmartArt/Methods/SetLockValue.md) method to PDF API.
- Added the [ApiSmartArt/SetName](../usage-api/pdf-api/ApiSmartArt/Methods/SetName.md) method to PDF API.
- Added the [ApiSmartArt/SetOutLine](../usage-api/pdf-api/ApiSmartArt/Methods/SetOutLine.md) method to PDF API.
- Added the [ApiSmartArt/SetShadow](../usage-api/pdf-api/ApiSmartArt/Methods/SetShadow.md) method to PDF API.
- Added the [ApiSmartArt/SetTitle](../usage-api/pdf-api/ApiSmartArt/Methods/SetTitle.md) method to PDF API.
- Added the [ApiSmartArt/Unselect](../usage-api/pdf-api/ApiSmartArt/Methods/Unselect.md) method to PDF API.

#### ApiStroke methods

- Added the [ApiStroke/GetBeginArrow](../usage-api/pdf-api/ApiStroke/Methods/GetBeginArrow.md) method to PDF API.
- Added the [ApiStroke/GetCapType](../usage-api/pdf-api/ApiStroke/Methods/GetCapType.md) method to PDF API.
- Added the [ApiStroke/GetEndArrow](../usage-api/pdf-api/ApiStroke/Methods/GetEndArrow.md) method to PDF API.
- Added the [ApiStroke/GetJoinType](../usage-api/pdf-api/ApiStroke/Methods/GetJoinType.md) method to PDF API.
- Added the [ApiStroke/SetBeginArrow](../usage-api/pdf-api/ApiStroke/Methods/SetBeginArrow.md) method to PDF API.
- Added the [ApiStroke/SetCapType](../usage-api/pdf-api/ApiStroke/Methods/SetCapType.md) method to PDF API.
- Added the [ApiStroke/SetEndArrow](../usage-api/pdf-api/ApiStroke/Methods/SetEndArrow.md) method to PDF API.
- Added the [ApiStroke/SetJoinType](../usage-api/pdf-api/ApiStroke/Methods/SetJoinType.md) method to PDF API.

#### ApiTable methods

- Added the [ApiTable/AddColumns](../usage-api/pdf-api/ApiTable/Methods/AddColumns.md) method to PDF API.
- Added the [ApiTable/AddElement](../usage-api/pdf-api/ApiTable/Methods/AddElement.md) method to PDF API.
- Added the [ApiTable/AddRows](../usage-api/pdf-api/ApiTable/Methods/AddRows.md) method to PDF API.
- Added the [ApiTable/Fill](../usage-api/pdf-api/ApiTable/Methods/Fill.md) method to PDF API.
- Added the [ApiTable/GetCell](../usage-api/pdf-api/ApiTable/Methods/GetCell.md) method to PDF API.
- Added the [ApiTable/GetColumnWidth](../usage-api/pdf-api/ApiTable/Methods/GetColumnWidth.md) method to PDF API.
- Added the [ApiTable/GetColumnsCount](../usage-api/pdf-api/ApiTable/Methods/GetColumnsCount.md) method to PDF API.
- Added the [ApiTable/GetDescription](../usage-api/pdf-api/ApiTable/Methods/GetDescription.md) method to PDF API.
- Added the [ApiTable/GetFill](../usage-api/pdf-api/ApiTable/Methods/GetFill.md) method to PDF API.
- Added the [ApiTable/GetFlipH](../usage-api/pdf-api/ApiTable/Methods/GetFlipH.md) method to PDF API.
- Added the [ApiTable/GetFlipV](../usage-api/pdf-api/ApiTable/Methods/GetFlipV.md) method to PDF API.
- Added the [ApiTable/GetLine](../usage-api/pdf-api/ApiTable/Methods/GetLine.md) method to PDF API.
- Added the [ApiTable/GetLockAspect](../usage-api/pdf-api/ApiTable/Methods/GetLockAspect.md) method to PDF API.
- Added the [ApiTable/GetLockValue](../usage-api/pdf-api/ApiTable/Methods/GetLockValue.md) method to PDF API.
- Added the [ApiTable/GetName](../usage-api/pdf-api/ApiTable/Methods/GetName.md) method to PDF API.
- Added the [ApiTable/GetRowsCount](../usage-api/pdf-api/ApiTable/Methods/GetRowsCount.md) method to PDF API.
- Added the [ApiTable/GetSelectedCells](../usage-api/pdf-api/ApiTable/Methods/GetSelectedCells.md) method to PDF API.
- Added the [ApiTable/GetSelectedColumnsCells](../usage-api/pdf-api/ApiTable/Methods/GetSelectedColumnsCells.md) method to PDF API.
- Added the [ApiTable/GetSelectedRows](../usage-api/pdf-api/ApiTable/Methods/GetSelectedRows.md) method to PDF API.
- Added the [ApiTable/GetShadow](../usage-api/pdf-api/ApiTable/Methods/GetShadow.md) method to PDF API.
- Added the [ApiTable/GetTableDescription](../usage-api/pdf-api/ApiTable/Methods/GetTableDescription.md) method to PDF API.
- Added the [ApiTable/GetTableLook](../usage-api/pdf-api/ApiTable/Methods/GetTableLook.md) method to PDF API.
- Added the [ApiTable/GetTableTitle](../usage-api/pdf-api/ApiTable/Methods/GetTableTitle.md) method to PDF API.
- Added the [ApiTable/GetTextRange](../usage-api/pdf-api/ApiTable/Methods/GetTextRange.md) method to PDF API.
- Added the [ApiTable/GetTitle](../usage-api/pdf-api/ApiTable/Methods/GetTitle.md) method to PDF API.
- Added the [ApiTable/HasTextContent](../usage-api/pdf-api/ApiTable/Methods/HasTextContent.md) method to PDF API.
- Added the [ApiTable/SelectRange](../usage-api/pdf-api/ApiTable/Methods/SelectRange.md) method to PDF API.
- Added the [ApiTable/SetBackgroundColor](../usage-api/pdf-api/ApiTable/Methods/SetBackgroundColor.md) method to PDF API.
- Added the [ApiTable/SetColumnWidth](../usage-api/pdf-api/ApiTable/Methods/SetColumnWidth.md) method to PDF API.
- Added the [ApiTable/SetDescription](../usage-api/pdf-api/ApiTable/Methods/SetDescription.md) method to PDF API.
- Added the [ApiTable/SetFill](../usage-api/pdf-api/ApiTable/Methods/SetFill.md) method to PDF API.
- Added the [ApiTable/SetFlipH](../usage-api/pdf-api/ApiTable/Methods/SetFlipH.md) method to PDF API.
- Added the [ApiTable/SetFlipV](../usage-api/pdf-api/ApiTable/Methods/SetFlipV.md) method to PDF API.
- Added the [ApiTable/SetHeight](../usage-api/pdf-api/ApiTable/Methods/SetHeight.md) method to PDF API.
- Added the [ApiTable/SetLine](../usage-api/pdf-api/ApiTable/Methods/SetLine.md) method to PDF API.
- Added the [ApiTable/SetLockAspect](../usage-api/pdf-api/ApiTable/Methods/SetLockAspect.md) method to PDF API.
- Added the [ApiTable/SetLockValue](../usage-api/pdf-api/ApiTable/Methods/SetLockValue.md) method to PDF API.
- Added the [ApiTable/SetName](../usage-api/pdf-api/ApiTable/Methods/SetName.md) method to PDF API.
- Added the [ApiTable/SetOutLine](../usage-api/pdf-api/ApiTable/Methods/SetOutLine.md) method to PDF API.
- Added the [ApiTable/SetShadow](../usage-api/pdf-api/ApiTable/Methods/SetShadow.md) method to PDF API.
- Added the [ApiTable/SetStyle](../usage-api/pdf-api/ApiTable/Methods/SetStyle.md) method to PDF API.
- Added the [ApiTable/SetTableDescription](../usage-api/pdf-api/ApiTable/Methods/SetTableDescription.md) method to PDF API.
- Added the [ApiTable/SetTableTitle](../usage-api/pdf-api/ApiTable/Methods/SetTableTitle.md) method to PDF API.
- Added the [ApiTable/SetTitle](../usage-api/pdf-api/ApiTable/Methods/SetTitle.md) method to PDF API.
- Added the [ApiTable/Unselect](../usage-api/pdf-api/ApiTable/Methods/Unselect.md) method to PDF API.

#### ApiTableCell methods

- Added the [ApiTableCell/AddColumns](../usage-api/pdf-api/ApiTableCell/Methods/AddColumns.md) method to PDF API.
- Added the [ApiTableCell/AddRows](../usage-api/pdf-api/ApiTableCell/Methods/AddRows.md) method to PDF API.
- Added the [ApiTableCell/Clear](../usage-api/pdf-api/ApiTableCell/Methods/Clear.md) method to PDF API.
- Added the [ApiTableCell/GetBackgroundColor](../usage-api/pdf-api/ApiTableCell/Methods/GetBackgroundColor.md) method to PDF API.
- Added the [ApiTableCell/GetIndex](../usage-api/pdf-api/ApiTableCell/Methods/GetIndex.md) method to PDF API.
- Added the [ApiTableCell/GetInternalId](../usage-api/pdf-api/ApiTableCell/Methods/GetInternalId.md) method to PDF API.
- Added the [ApiTableCell/GetNext](../usage-api/pdf-api/ApiTableCell/Methods/GetNext.md) method to PDF API.
- Added the [ApiTableCell/GetParentRow](../usage-api/pdf-api/ApiTableCell/Methods/GetParentRow.md) method to PDF API.
- Added the [ApiTableCell/GetParentTable](../usage-api/pdf-api/ApiTableCell/Methods/GetParentTable.md) method to PDF API.
- Added the [ApiTableCell/GetPrevious](../usage-api/pdf-api/ApiTableCell/Methods/GetPrevious.md) method to PDF API.
- Added the [ApiTableCell/GetRowIndex](../usage-api/pdf-api/ApiTableCell/Methods/GetRowIndex.md) method to PDF API.
- Added the [ApiTableCell/RemoveColumn](../usage-api/pdf-api/ApiTableCell/Methods/RemoveColumn.md) method to PDF API.
- Added the [ApiTableCell/RemoveRow](../usage-api/pdf-api/ApiTableCell/Methods/RemoveRow.md) method to PDF API.
- Added the [ApiTableCell/Select](../usage-api/pdf-api/ApiTableCell/Methods/Select.md) method to PDF API.
- Added the [ApiTableCell/SetBackgroundColor](../usage-api/pdf-api/ApiTableCell/Methods/SetBackgroundColor.md) method to PDF API.
- Added the [ApiTableCell/SetColumnBackgroundColor](../usage-api/pdf-api/ApiTableCell/Methods/SetColumnBackgroundColor.md) method to PDF API.
- Added the [ApiTableCell/SetTextPr](../usage-api/pdf-api/ApiTableCell/Methods/SetTextPr.md) method to PDF API.
- Added the [ApiTableCell/SetWidth](../usage-api/pdf-api/ApiTableCell/Methods/SetWidth.md) method to PDF API.

#### ApiTableRow methods

- Added the [ApiTableRow/AddRows](../usage-api/pdf-api/ApiTableRow/Methods/AddRows.md) method to PDF API.
- Added the [ApiTableRow/Clear](../usage-api/pdf-api/ApiTableRow/Methods/Clear.md) method to PDF API.
- Added the [ApiTableRow/GetHeight](../usage-api/pdf-api/ApiTableRow/Methods/GetHeight.md) method to PDF API.
- Added the [ApiTableRow/GetIndex](../usage-api/pdf-api/ApiTableRow/Methods/GetIndex.md) method to PDF API.
- Added the [ApiTableRow/GetInternalId](../usage-api/pdf-api/ApiTableRow/Methods/GetInternalId.md) method to PDF API.
- Added the [ApiTableRow/GetNext](../usage-api/pdf-api/ApiTableRow/Methods/GetNext.md) method to PDF API.
- Added the [ApiTableRow/GetParentTable](../usage-api/pdf-api/ApiTableRow/Methods/GetParentTable.md) method to PDF API.
- Added the [ApiTableRow/GetPrevious](../usage-api/pdf-api/ApiTableRow/Methods/GetPrevious.md) method to PDF API.
- Added the [ApiTableRow/MergeCells](../usage-api/pdf-api/ApiTableRow/Methods/MergeCells.md) method to PDF API.
- Added the [ApiTableRow/Remove](../usage-api/pdf-api/ApiTableRow/Methods/Remove.md) method to PDF API.
- Added the [ApiTableRow/SetBackgroundColor](../usage-api/pdf-api/ApiTableRow/Methods/SetBackgroundColor.md) method to PDF API.
- Added the [ApiTableRow/SetRowPr](../usage-api/pdf-api/ApiTableRow/Methods/SetRowPr.md) method to PDF API.
- Added the [ApiTableRow/SetTableHeader](../usage-api/pdf-api/ApiTableRow/Methods/SetTableHeader.md) method to PDF API.
- Added the [ApiTableRow/SetTextPr](../usage-api/pdf-api/ApiTableRow/Methods/SetTextPr.md) method to PDF API.

#### ApiTableRowPr class

- Added the [ApiTableRowPr](../usage-api/pdf-api/ApiTableRowPr/ApiTableRowPr.md) class to PDF API.
- Added the [ApiTableRowPr/GetClassType](../usage-api/pdf-api/ApiTableRowPr/Methods/GetClassType.md) method to PDF API.
- Added the [ApiTableRowPr/SetHeight](../usage-api/pdf-api/ApiTableRowPr/Methods/SetHeight.md) method to PDF API.
- Added the [ApiTableRowPr/SetTableHeader](../usage-api/pdf-api/ApiTableRowPr/Methods/SetTableHeader.md) method to PDF API.

#### ApiTextField methods

- Added the [ApiTextField/GetFormattedValue](../usage-api/pdf-api/ApiTextField/Methods/GetFormattedValue.md) method to PDF API.
- Added the [ApiTextField/GetPlaceholder](../usage-api/pdf-api/ApiTextField/Methods/GetPlaceholder.md) method to PDF API.
- Added the [ApiTextField/GetRegularExp](../usage-api/pdf-api/ApiTextField/Methods/GetRegularExp.md) method to PDF API.
- Added the [ApiTextField/SetPlaceholder](../usage-api/pdf-api/ApiTextField/Methods/SetPlaceholder.md) method to PDF API.

#### ApiTextPr methods

- Added the [ApiTextPr/SetColor](../usage-api/pdf-api/ApiTextPr/Methods/SetColor.md) method to PDF API.
- Added the [ApiTextPr/SetLanguage](../usage-api/pdf-api/ApiTextPr/Methods/SetLanguage.md) method to PDF API.

#### ApiTextRange class

- Added the [ApiTextRange](../usage-api/pdf-api/ApiTextRange/ApiTextRange.md) class to PDF API.
- Added the [ApiTextRange/AddHyperlink](../usage-api/pdf-api/ApiTextRange/Methods/AddHyperlink.md) method to PDF API.
- Added the [ApiTextRange/AddText](../usage-api/pdf-api/ApiTextRange/Methods/AddText.md) method to PDF API.
- Added the [ApiTextRange/Delete](../usage-api/pdf-api/ApiTextRange/Methods/Delete.md) method to PDF API.
- Added the [ApiTextRange/ExpandTo](../usage-api/pdf-api/ApiTextRange/Methods/ExpandTo.md) method to PDF API.
- Added the [ApiTextRange/Find](../usage-api/pdf-api/ApiTextRange/Methods/Find.md) method to PDF API.
- Added the [ApiTextRange/GetAllParagraphs](../usage-api/pdf-api/ApiTextRange/Methods/GetAllParagraphs.md) method to PDF API.
- Added the [ApiTextRange/GetClassType](../usage-api/pdf-api/ApiTextRange/Methods/GetClassType.md) method to PDF API.
- Added the [ApiTextRange/GetEndPos](../usage-api/pdf-api/ApiTextRange/Methods/GetEndPos.md) method to PDF API.
- Added the [ApiTextRange/GetParagraph](../usage-api/pdf-api/ApiTextRange/Methods/GetParagraph.md) method to PDF API.
- Added the [ApiTextRange/GetRange](../usage-api/pdf-api/ApiTextRange/Methods/GetRange.md) method to PDF API.
- Added the [ApiTextRange/GetStartPos](../usage-api/pdf-api/ApiTextRange/Methods/GetStartPos.md) method to PDF API.
- Added the [ApiTextRange/GetText](../usage-api/pdf-api/ApiTextRange/Methods/GetText.md) method to PDF API.
- Added the [ApiTextRange/GetTextPr](../usage-api/pdf-api/ApiTextRange/Methods/GetTextPr.md) method to PDF API.
- Added the [ApiTextRange/IntersectWith](../usage-api/pdf-api/ApiTextRange/Methods/IntersectWith.md) method to PDF API.
- Added the [ApiTextRange/MoveCursorToPos](../usage-api/pdf-api/ApiTextRange/Methods/MoveCursorToPos.md) method to PDF API.
- Added the [ApiTextRange/Replace](../usage-api/pdf-api/ApiTextRange/Methods/Replace.md) method to PDF API.
- Added the [ApiTextRange/Select](../usage-api/pdf-api/ApiTextRange/Methods/Select.md) method to PDF API.
- Added the [ApiTextRange/SetBold](../usage-api/pdf-api/ApiTextRange/Methods/SetBold.md) method to PDF API.
- Added the [ApiTextRange/SetCaps](../usage-api/pdf-api/ApiTextRange/Methods/SetCaps.md) method to PDF API.
- Added the [ApiTextRange/SetColor](../usage-api/pdf-api/ApiTextRange/Methods/SetColor.md) method to PDF API.
- Added the [ApiTextRange/SetDoubleStrikeout](../usage-api/pdf-api/ApiTextRange/Methods/SetDoubleStrikeout.md) method to PDF API.
- Added the [ApiTextRange/SetEndPos](../usage-api/pdf-api/ApiTextRange/Methods/SetEndPos.md) method to PDF API.
- Added the [ApiTextRange/SetFontFamily](../usage-api/pdf-api/ApiTextRange/Methods/SetFontFamily.md) method to PDF API.
- Added the [ApiTextRange/SetFontSize](../usage-api/pdf-api/ApiTextRange/Methods/SetFontSize.md) method to PDF API.
- Added the [ApiTextRange/SetHighlight](../usage-api/pdf-api/ApiTextRange/Methods/SetHighlight.md) method to PDF API.
- Added the [ApiTextRange/SetItalic](../usage-api/pdf-api/ApiTextRange/Methods/SetItalic.md) method to PDF API.
- Added the [ApiTextRange/SetLanguage](../usage-api/pdf-api/ApiTextRange/Methods/SetLanguage.md) method to PDF API.
- Added the [ApiTextRange/SetSmallCaps](../usage-api/pdf-api/ApiTextRange/Methods/SetSmallCaps.md) method to PDF API.
- Added the [ApiTextRange/SetSpacing](../usage-api/pdf-api/ApiTextRange/Methods/SetSpacing.md) method to PDF API.
- Added the [ApiTextRange/SetStartPos](../usage-api/pdf-api/ApiTextRange/Methods/SetStartPos.md) method to PDF API.
- Added the [ApiTextRange/SetStrikeout](../usage-api/pdf-api/ApiTextRange/Methods/SetStrikeout.md) method to PDF API.
- Added the [ApiTextRange/SetText](../usage-api/pdf-api/ApiTextRange/Methods/SetText.md) method to PDF API.
- Added the [ApiTextRange/SetTextPr](../usage-api/pdf-api/ApiTextRange/Methods/SetTextPr.md) method to PDF API.
- Added the [ApiTextRange/SetUnderline](../usage-api/pdf-api/ApiTextRange/Methods/SetUnderline.md) method to PDF API.
- Added the [ApiTextRange/SetVertAlign](../usage-api/pdf-api/ApiTextRange/Methods/SetVertAlign.md) method to PDF API.
- Added the [ApiTextRange/ToHtml](../usage-api/pdf-api/ApiTextRange/Methods/ToHtml.md) method to PDF API.

#### ApiUriAction class

- Added the [ApiUriAction](../usage-api/pdf-api/ApiUriAction/ApiUriAction.md) class to PDF API.
- Added the [ApiUriAction/GetClassType](../usage-api/pdf-api/ApiUriAction/Methods/GetClassType.md) method to PDF API.
- Added the [ApiUriAction/GetUri](../usage-api/pdf-api/ApiUriAction/Methods/GetUri.md) method to PDF API.
- Added the [ApiUriAction/SetUri](../usage-api/pdf-api/ApiUriAction/Methods/SetUri.md) method to PDF API.

#### PdfFile class

- Added the [PdfFile](../usage-api/pdf-api/PdfFile/PdfFile.md) class to PDF API.
- Added the [PdfFile/GetClassType](../usage-api/pdf-api/PdfFile/Methods/GetClassType.md) method to PDF API.
- Added the [PdfFile/ToBase64](../usage-api/pdf-api/PdfFile/Methods/ToBase64.md) method to PDF API.

#### PDF types

- Added the [ChartTypeLegacy](../usage-api/pdf-api/Enumeration/ChartTypeLegacy.md) type to the simple type definitions.
- Added the [DocQuads](../usage-api/pdf-api/Enumeration/DocQuads.md) type to the simple type definitions.
- Added the [DocSelection](../usage-api/pdf-api/Enumeration/DocSelection.md) type to the simple type definitions.
- Added the [DrawingLockType](../usage-api/pdf-api/Enumeration/DrawingLockType.md) type to the simple type definitions.
- Added the [GoToType](../usage-api/pdf-api/Enumeration/GoToType.md) type to the simple type definitions.
- Added the [HorTextAlign](../usage-api/pdf-api/Enumeration/HorTextAlign.md) type to the simple type definitions.
- Added the [LineCapType](../usage-api/pdf-api/Enumeration/LineCapType.md) type to the simple type definitions.
- Added the [LineEndSize](../usage-api/pdf-api/Enumeration/LineEndSize.md) type to the simple type definitions.
- Added the [LineEndType](../usage-api/pdf-api/Enumeration/LineEndType.md) type to the simple type definitions.
- Added the [LineJoinType](../usage-api/pdf-api/Enumeration/LineJoinType.md) type to the simple type definitions.
- Added the [NamedActionType](../usage-api/pdf-api/Enumeration/NamedActionType.md) type to the simple type definitions.
- Added the [PagePoint](../usage-api/pdf-api/Enumeration/PagePoint.md) type to the simple type definitions.
- Added the [PageSelection](../usage-api/pdf-api/Enumeration/PageSelection.md) type to the simple type definitions.
- Added the [SearchMatch](../usage-api/pdf-api/Enumeration/SearchMatch.md) type to the simple type definitions.
- Added the [SearchResults](../usage-api/pdf-api/Enumeration/SearchResults.md) type to the simple type definitions.
- Added the [ShadowSettings](../usage-api/pdf-api/Enumeration/ShadowSettings.md) type to the simple type definitions.
- Added the [ShapesMergeOperation](../usage-api/pdf-api/Enumeration/ShapesMergeOperation.md) type to the simple type definitions.
- Added the [TableLook](../usage-api/pdf-api/Enumeration/TableLook.md) type to the simple type definitions.
- Added the [TableWidth](../usage-api/pdf-api/Enumeration/TableWidth.md) type to the simple type definitions.
- Added the [TextFitType](../usage-api/pdf-api/Enumeration/TextFitType.md) type to the simple type definitions.
- Added the [TextVertAlign](../usage-api/pdf-api/Enumeration/TextVertAlign.md) type to the simple type definitions.
- Added the [ToHtmlOptions](../usage-api/pdf-api/Enumeration/ToHtmlOptions.md) type to the simple type definitions.
- Added the [WidgetTextAlign](../usage-api/pdf-api/Enumeration/WidgetTextAlign.md) type to the simple type definitions.

## Version 9.4.1

### Document methods

- Added the [Api/CompareDocuments](../usage-api/document-api/Api/Methods/CompareDocuments.md) method to Document API.

## Version 9.4

### Breaking changes

- Updated the [Api/CreateTable](../usage-api/document-api/Api/Methods/CreateTable.md) method in Document API - changed the parameter order from `Api.CreateTable(cols, rows)` to `Api.CreateTable(rows, cols)`.
- Updated the [Api/CreateTable](../usage-api/presentation-api/Api/Methods/CreateTable.md) method in Presentation API - changed the parameter order from `Api.CreateTable(cols, rows)` to `Api.CreateTable(rows, cols)`.

### Document methods

- Added the [Api/MergeDocuments](../usage-api/document-api/Api/Methods/MergeDocuments.md) method to Document API.

### Color methods

- Added the [Api/Color](../usage-api/document-api/Api/Methods/Color.md) method to Document API.
- Added the [Api/Color](../usage-api/spreadsheet-api/Api/Methods/Color.md) method to Spreadsheet API.
- Added the [Api/Color](../usage-api/presentation-api/Api/Methods/Color.md) method to Presentation API.
- Added the [Api/Color](../usage-api/pdf-api/Api/Methods/Color.md) method to PDF API.

### Signature form

- Added the [ApiSignatureForm](../usage-api/document-api/ApiSignatureForm/ApiSignatureForm.md) class to Document API.
- Added the [ApiSignatureForm/GetValue](../usage-api/document-api/ApiSignatureForm/Methods/GetValue.md) method to Document API.
- Added the [ApiSignatureForm/SetValue](../usage-api/document-api/ApiSignatureForm/Methods/SetValue.md) method to Document API.

- Added the [ApiSignatureForm](../usage-api/form-api/ApiSignatureForm/ApiSignatureForm.md) class to Form API.
- Added the [Api/CreateSignatureForm](../usage-api/form-api/Api/Methods/CreateSignatureForm.md) method to Form API.
- Added the [ApiSignatureForm/GetValue](../usage-api/form-api/ApiSignatureForm/Methods/GetValue.md) method to Form API.
- Added the [ApiSignatureForm/SetValue](../usage-api/form-api/ApiSignatureForm/Methods/SetValue.md) method to Form API.

### Form methods

- Added the [ApiFormBase/IsFilled](../usage-api/document-api/ApiFormBase/Methods/IsFilled.md) method to Document API.
- Added the [ApiFormBase/IsFilled](../usage-api/form-api/ApiFormBase/Methods/IsFilled.md) method to Form API.

### Highlight methods

- Added the [ApiDocument/GetFormsHighlight](../usage-api/document-api/ApiDocument/Methods/GetFormsHighlight.md) method to Document API.
- Added the [ApiDocument/GetControlsHighlight](../usage-api/document-api/ApiDocument/Methods/GetControlsHighlight.md) method to Document API.
- Added the [ApiDocument/GetFormsHighlight](../usage-api/form-api/ApiDocument/Methods/GetFormsHighlight.md) method to Form API.

### List object methods

- Added the [ApiWorksheet/AddListObject](../usage-api/spreadsheet-api/ApiWorksheet/Methods/AddListObject.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetListObjects](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetListObjects.md) method to Spreadsheet API.

- Added the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) class to Spreadsheet API.
- Added the [ApiListObject/GetActive](../usage-api/spreadsheet-api/ApiListObject/Methods/GetActive.md) method to Spreadsheet API.
- Added the [ApiListObject/GetName](../usage-api/spreadsheet-api/ApiListObject/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiListObject/SetName](../usage-api/spreadsheet-api/ApiListObject/Methods/SetName.md) method to Spreadsheet API.
- Added the [ApiListObject/GetDisplayName](../usage-api/spreadsheet-api/ApiListObject/Methods/GetDisplayName.md) method to Spreadsheet API.
- Added the [ApiListObject/SetDisplayName](../usage-api/spreadsheet-api/ApiListObject/Methods/SetDisplayName.md) method to Spreadsheet API.
- Added the [ApiListObject/GetAlternativeText](../usage-api/spreadsheet-api/ApiListObject/Methods/GetAlternativeText.md) method to Spreadsheet API.
- Added the [ApiListObject/SetAlternativeText](../usage-api/spreadsheet-api/ApiListObject/Methods/SetAlternativeText.md) method to Spreadsheet API.
- Added the [ApiListObject/GetComment](../usage-api/spreadsheet-api/ApiListObject/Methods/GetComment.md) method to Spreadsheet API.
- Added the [ApiListObject/SetComment](../usage-api/spreadsheet-api/ApiListObject/Methods/SetComment.md) method to Spreadsheet API.
- Added the [ApiListObject/GetSummary](../usage-api/spreadsheet-api/ApiListObject/Methods/GetSummary.md) method to Spreadsheet API.
- Added the [ApiListObject/SetSummary](../usage-api/spreadsheet-api/ApiListObject/Methods/SetSummary.md) method to Spreadsheet API.
- Added the [ApiListObject/GetParent](../usage-api/spreadsheet-api/ApiListObject/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiListObject/GetRange](../usage-api/spreadsheet-api/ApiListObject/Methods/GetRange.md) method to Spreadsheet API.
- Added the [ApiListObject/GetHeaderRowRange](../usage-api/spreadsheet-api/ApiListObject/Methods/GetHeaderRowRange.md) method to Spreadsheet API.
- Added the [ApiListObject/GetDataBodyRange](../usage-api/spreadsheet-api/ApiListObject/Methods/GetDataBodyRange.md) method to Spreadsheet API.
- Added the [ApiListObject/GetTotalsRowRange](../usage-api/spreadsheet-api/ApiListObject/Methods/GetTotalsRowRange.md) method to Spreadsheet API.
- Added the [ApiListObject/GetSourceType](../usage-api/spreadsheet-api/ApiListObject/Methods/GetSourceType.md) method to Spreadsheet API.
- Added the [ApiListObject/GetTableStyle](../usage-api/spreadsheet-api/ApiListObject/Methods/GetTableStyle.md) method to Spreadsheet API.
- Added the [ApiListObject/SetTableStyle](../usage-api/spreadsheet-api/ApiListObject/Methods/SetTableStyle.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowHeaders](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowHeaders.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowHeaders](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowHeaders.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowTotals](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowTotals.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowTotals](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowTotals.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowAutoFilter](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowAutoFilter.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowAutoFilter](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowAutoFilter.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowAutoFilterDropDown](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowAutoFilterDropDown.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowAutoFilterDropDown](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowAutoFilterDropDown.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowTableStyleColumnStripes](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowTableStyleColumnStripes.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowTableStyleColumnStripes](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowTableStyleColumnStripes.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowTableStyleFirstColumn](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowTableStyleFirstColumn.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowTableStyleFirstColumn](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowTableStyleFirstColumn.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowTableStyleLastColumn](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowTableStyleLastColumn.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowTableStyleLastColumn](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowTableStyleLastColumn.md) method to Spreadsheet API.
- Added the [ApiListObject/GetShowTableStyleRowStripes](../usage-api/spreadsheet-api/ApiListObject/Methods/GetShowTableStyleRowStripes.md) method to Spreadsheet API.
- Added the [ApiListObject/SetShowTableStyleRowStripes](../usage-api/spreadsheet-api/ApiListObject/Methods/SetShowTableStyleRowStripes.md) method to Spreadsheet API.
- Added the [ApiListObject/GetAutoFilter](../usage-api/spreadsheet-api/ApiListObject/Methods/GetAutoFilter.md) method to Spreadsheet API.
- Added the [ApiListObject/GetListColumns](../usage-api/spreadsheet-api/ApiListObject/Methods/GetListColumns.md) method to Spreadsheet API.
- Added the [ApiListObject/AddListColumn](../usage-api/spreadsheet-api/ApiListObject/Methods/AddListColumn.md) method to Spreadsheet API.
- Added the [ApiListObject/GetListRows](../usage-api/spreadsheet-api/ApiListObject/Methods/GetListRows.md) method to Spreadsheet API.
- Added the [ApiListObject/AddListRow](../usage-api/spreadsheet-api/ApiListObject/Methods/AddListRow.md) method to Spreadsheet API.
- Added the [ApiListObject/GetSort](../usage-api/spreadsheet-api/ApiListObject/Methods/GetSort.md) method to Spreadsheet API.
- Added the [ApiListObject/Resize](../usage-api/spreadsheet-api/ApiListObject/Methods/Resize.md) method to Spreadsheet API.
- Added the [ApiListObject/Unlist](../usage-api/spreadsheet-api/ApiListObject/Methods/Unlist.md) method to Spreadsheet API.
- Added the [ApiListObject/Delete](../usage-api/spreadsheet-api/ApiListObject/Methods/Delete.md) method to Spreadsheet API.
- Added the `Active` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `Name` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `DisplayName` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `AlternativeText` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `Comment` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `Summary` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `Parent` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `Range` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `HeaderRowRange` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `DataBodyRange` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `TotalsRowRange` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `SourceType` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `TableStyle` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowHeaders` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowTotals` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowAutoFilter` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowAutoFilterDropDown` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowTableStyleColumnStripes` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowTableStyleFirstColumn` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowTableStyleLastColumn` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `ShowTableStyleRowStripes` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `AutoFilter` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.
- Added the `Sort` property to the [ApiListObject](../usage-api/spreadsheet-api/ApiListObject/ApiListObject.md) object of Spreadsheet API.

- Added the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) class to Spreadsheet API.
- Added the [ApiListColumn/GetName](../usage-api/spreadsheet-api/ApiListColumn/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiListColumn/SetName](../usage-api/spreadsheet-api/ApiListColumn/Methods/SetName.md) method to Spreadsheet API.
- Added the [ApiListColumn/GetIndex](../usage-api/spreadsheet-api/ApiListColumn/Methods/GetIndex.md) method to Spreadsheet API.
- Added the [ApiListColumn/GetParent](../usage-api/spreadsheet-api/ApiListColumn/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiListColumn/GetRange](../usage-api/spreadsheet-api/ApiListColumn/Methods/GetRange.md) method to Spreadsheet API.
- Added the [ApiListColumn/GetDataBodyRange](../usage-api/spreadsheet-api/ApiListColumn/Methods/GetDataBodyRange.md) method to Spreadsheet API.
- Added the [ApiListColumn/GetTotalsCalculation](../usage-api/spreadsheet-api/ApiListColumn/Methods/GetTotalsCalculation.md) method to Spreadsheet API.
- Added the [ApiListColumn/SetTotalsCalculation](../usage-api/spreadsheet-api/ApiListColumn/Methods/SetTotalsCalculation.md) method to Spreadsheet API.
- Added the [ApiListColumn/GetTotal](../usage-api/spreadsheet-api/ApiListColumn/Methods/GetTotal.md) method to Spreadsheet API.
- Added the [ApiListColumn/Delete](../usage-api/spreadsheet-api/ApiListColumn/Methods/Delete.md) method to Spreadsheet API.
- Added the `Name` property to the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) object of Spreadsheet API.
- Added the `Index` property to the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) object of Spreadsheet API.
- Added the `Parent` property to the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) object of Spreadsheet API.
- Added the `Range` property to the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) object of Spreadsheet API.
- Added the `DataBodyRange` property to the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) object of Spreadsheet API.
- Added the `TotalsCalculation` property to the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) object of Spreadsheet API.
- Added the `Total` property to the [ApiListColumn](../usage-api/spreadsheet-api/ApiListColumn/ApiListColumn.md) object of Spreadsheet API.

- Added the [ApiListRow](../usage-api/spreadsheet-api/ApiListRow/ApiListRow.md) class to Spreadsheet API.
- Added the [ApiListRow/GetIndex](../usage-api/spreadsheet-api/ApiListRow/Methods/GetIndex.md) method to Spreadsheet API.
- Added the [ApiListRow/GetParent](../usage-api/spreadsheet-api/ApiListRow/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiListRow/GetRange](../usage-api/spreadsheet-api/ApiListRow/Methods/GetRange.md) method to Spreadsheet API.
- Added the [ApiListRow/Delete](../usage-api/spreadsheet-api/ApiListRow/Methods/Delete.md) method to Spreadsheet API.
- Added the `Index` property to the [ApiListRow](../usage-api/spreadsheet-api/ApiListRow/ApiListRow.md) object of Spreadsheet API.
- Added the `Parent` property to the [ApiListRow](../usage-api/spreadsheet-api/ApiListRow/ApiListRow.md) object of Spreadsheet API.
- Added the `Range` property to the [ApiListRow](../usage-api/spreadsheet-api/ApiListRow/ApiListRow.md) object of Spreadsheet API.

- Added the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) class to Spreadsheet API.
- Added the [ApiSort/GetSortFields](../usage-api/spreadsheet-api/ApiSort/Methods/GetSortFields.md) method to Spreadsheet API.
- Added the [ApiSort/GetMatchCase](../usage-api/spreadsheet-api/ApiSort/Methods/GetMatchCase.md) method to Spreadsheet API.
- Added the [ApiSort/SetMatchCase](../usage-api/spreadsheet-api/ApiSort/Methods/SetMatchCase.md) method to Spreadsheet API.
- Added the [ApiSort/GetHeader](../usage-api/spreadsheet-api/ApiSort/Methods/GetHeader.md) method to Spreadsheet API.
- Added the [ApiSort/GetOrientation](../usage-api/spreadsheet-api/ApiSort/Methods/GetOrientation.md) method to Spreadsheet API.
- Added the [ApiSort/SetOrientation](../usage-api/spreadsheet-api/ApiSort/Methods/SetOrientation.md) method to Spreadsheet API.
- Added the [ApiSort/GetSortMethod](../usage-api/spreadsheet-api/ApiSort/Methods/GetSortMethod.md) method to Spreadsheet API.
- Added the [ApiSort/SetSortMethod](../usage-api/spreadsheet-api/ApiSort/Methods/SetSortMethod.md) method to Spreadsheet API.
- Added the [ApiSort/GetParent](../usage-api/spreadsheet-api/ApiSort/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiSort/GetRng](../usage-api/spreadsheet-api/ApiSort/Methods/GetRng.md) method to Spreadsheet API.
- Added the [ApiSort/Apply](../usage-api/spreadsheet-api/ApiSort/Methods/Apply.md) method to Spreadsheet API.
- Added the `SortFields` property to the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) object of Spreadsheet API.
- Added the `MatchCase` property to the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) object of Spreadsheet API.
- Added the `Header` property to the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) object of Spreadsheet API.
- Added the `Orientation` property to the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) object of Spreadsheet API.
- Added the `SortMethod` property to the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) object of Spreadsheet API.
- Added the `Parent` property to the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) object of Spreadsheet API.
- Added the `Rng` property to the [ApiSort](../usage-api/spreadsheet-api/ApiSort/ApiSort.md) object of Spreadsheet API.

- Added the [ApiSortFields](../usage-api/spreadsheet-api/ApiSortFields/ApiSortFields.md) class to Spreadsheet API.
- Added the [ApiSortFields/GetParent](../usage-api/spreadsheet-api/ApiSortFields/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiSortFields/GetCount](../usage-api/spreadsheet-api/ApiSortFields/Methods/GetCount.md) method to Spreadsheet API.
- Added the [ApiSortFields/Item](../usage-api/spreadsheet-api/ApiSortFields/Methods/Item.md) method to Spreadsheet API.
- Added the [ApiSortFields/Add](../usage-api/spreadsheet-api/ApiSortFields/Methods/Add.md) method to Spreadsheet API.
- Added the [ApiSortFields/Add2](../usage-api/spreadsheet-api/ApiSortFields/Methods/Add2.md) method to Spreadsheet API.
- Added the [ApiSortFields/Clear](../usage-api/spreadsheet-api/ApiSortFields/Methods/Clear.md) method to Spreadsheet API.
- Added the `Parent` property to the [ApiSortFields](../usage-api/spreadsheet-api/ApiSortFields/ApiSortFields.md) object of Spreadsheet API.
- Added the `Count` property to the [ApiSortFields](../usage-api/spreadsheet-api/ApiSortFields/ApiSortFields.md) object of Spreadsheet API.

- Added the [ApiSortField](../usage-api/spreadsheet-api/ApiSortField/ApiSortField.md) class to Spreadsheet API.
- Added the [ApiSortField/GetParent](../usage-api/spreadsheet-api/ApiSortField/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiSortField/GetKey](../usage-api/spreadsheet-api/ApiSortField/Methods/GetKey.md) method to Spreadsheet API.
- Added the [ApiSortField/GetSortOn](../usage-api/spreadsheet-api/ApiSortField/Methods/GetSortOn.md) method to Spreadsheet API.
- Added the [ApiSortField/SetSortOn](../usage-api/spreadsheet-api/ApiSortField/Methods/SetSortOn.md) method to Spreadsheet API.
- Added the [ApiSortField/GetOrder](../usage-api/spreadsheet-api/ApiSortField/Methods/GetOrder.md) method to Spreadsheet API.
- Added the [ApiSortField/SetOrder](../usage-api/spreadsheet-api/ApiSortField/Methods/SetOrder.md) method to Spreadsheet API.
- Added the [ApiSortField/GetPriority](../usage-api/spreadsheet-api/ApiSortField/Methods/GetPriority.md) method to Spreadsheet API.
- Added the [ApiSortField/SetPriority](../usage-api/spreadsheet-api/ApiSortField/Methods/SetPriority.md) method to Spreadsheet API.
- Added the [ApiSortField/GetSortOnValue](../usage-api/spreadsheet-api/ApiSortField/Methods/GetSortOnValue.md) method to Spreadsheet API.
- Added the [ApiSortField/SetSortOnColor](../usage-api/spreadsheet-api/ApiSortField/Methods/SetSortOnColor.md) method to Spreadsheet API.
- Added the [ApiSortField/ModifyKey](../usage-api/spreadsheet-api/ApiSortField/Methods/ModifyKey.md) method to Spreadsheet API.
- Added the [ApiSortField/Delete](../usage-api/spreadsheet-api/ApiSortField/Methods/Delete.md) method to Spreadsheet API.
- Added the `Parent` property to the [ApiSortField](../usage-api/spreadsheet-api/ApiSortField/ApiSortField.md) object of Spreadsheet API.
- Added the `Key` property to the [ApiSortField](../usage-api/spreadsheet-api/ApiSortField/ApiSortField.md) object of Spreadsheet API.
- Added the `SortOn` property to the [ApiSortField](../usage-api/spreadsheet-api/ApiSortField/ApiSortField.md) object of Spreadsheet API.
- Added the `Order` property to the [ApiSortField](../usage-api/spreadsheet-api/ApiSortField/ApiSortField.md) object of Spreadsheet API.
- Added the `Priority` property to the [ApiSortField](../usage-api/spreadsheet-api/ApiSortField/ApiSortField.md) object of Spreadsheet API.
- Added the `SortOnValue` property to the [ApiSortField](../usage-api/spreadsheet-api/ApiSortField/ApiSortField.md) object of Spreadsheet API.

### Spreadsheet methods

- Added the [Api/GetDefNames](../usage-api/spreadsheet-api/Api/Methods/GetDefNames.md) method to Spreadsheet API.
- Added the [ApiRange/FillDown](../usage-api/spreadsheet-api/ApiRange/Methods/FillDown.md) method to Spreadsheet API.
- Added the [ApiRange/FillUp](../usage-api/spreadsheet-api/ApiRange/Methods/FillUp.md) method to Spreadsheet API.
- Added the [ApiRange/FillRight](../usage-api/spreadsheet-api/ApiRange/Methods/FillRight.md) method to Spreadsheet API.
- Added the [ApiRange/FillLeft](../usage-api/spreadsheet-api/ApiRange/Methods/FillLeft.md) method to Spreadsheet API.
- Added the [ApiRange/SetFormula](../usage-api/spreadsheet-api/ApiRange/Methods/SetFormula.md) method to Spreadsheet API.

### Text form methods

- Added the [ApiTextForm/GetFormat](../usage-api/document-api/ApiTextForm/Methods/GetFormat.md) method to Document API.
- Added the [ApiTextForm/SetFormat](../usage-api/document-api/ApiTextForm/Methods/SetFormat.md) method to Document API.
- Added the [ApiTextForm/GetAllowedSymbols](../usage-api/document-api/ApiTextForm/Methods/GetAllowedSymbols.md) method to Document API.
- Added the [ApiTextForm/SetAllowedSymbols](../usage-api/document-api/ApiTextForm/Methods/SetAllowedSymbols.md) method to Document API.

- Added the [ApiTextForm/GetFormat](../usage-api/form-api/ApiTextForm/Methods/GetFormat.md) method to Form API.
- Added the [ApiTextForm/SetFormat](../usage-api/form-api/ApiTextForm/Methods/SetFormat.md) method to Form API.
- Added the [ApiTextForm/GetAllowedSymbols](../usage-api/form-api/ApiTextForm/Methods/GetAllowedSymbols.md) method to Form API.
- Added the [ApiTextForm/SetAllowedSymbols](../usage-api/form-api/ApiTextForm/Methods/SetAllowedSymbols.md) method to Form API.

### Paragraph properties methods

- Added the [ApiParaPr/GetTopBorder](../usage-api/document-api/ApiParaPr/Methods/GetTopBorder.md) method to Document API.
- Added the [ApiParaPr/GetLeftBorder](../usage-api/document-api/ApiParaPr/Methods/GetLeftBorder.md) method to Document API.
- Added the [ApiParaPr/GetRightBorder](../usage-api/document-api/ApiParaPr/Methods/GetRightBorder.md) method to Document API.
- Added the [ApiParaPr/GetBottomBorder](../usage-api/document-api/ApiParaPr/Methods/GetBottomBorder.md) method to Document API.
- Added the [ApiParaPr/GetBetweenBorder](../usage-api/document-api/ApiParaPr/Methods/GetBetweenBorder.md) method to Document API.
- Added the [ApiParaPr/GetKeepLines](../usage-api/document-api/ApiParaPr/Methods/GetKeepLines.md) method to Document API.
- Added the [ApiParaPr/GetKeepNext](../usage-api/document-api/ApiParaPr/Methods/GetKeepNext.md) method to Document API.
- Added the [ApiParaPr/GetNumPr](../usage-api/document-api/ApiParaPr/Methods/GetNumPr.md) method to Document API.
- Added the [ApiParaPr/GetPageBreakBefore](../usage-api/document-api/ApiParaPr/Methods/GetPageBreakBefore.md) method to Document API.
- Added the [ApiParaPr/GetTabs](../usage-api/document-api/ApiParaPr/Methods/GetTabs.md) method to Document API.
- Added the [ApiParaPr/GetWidowControl](../usage-api/document-api/ApiParaPr/Methods/GetWidowControl.md) method to Document API.
- Added the [ApiParaPr/GetContextualSpacing](../usage-api/document-api/ApiParaPr/Methods/GetContextualSpacing.md) method to Document API.

### Content control methods

- Added the [ApiInlineLvlSdt/SetColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetColor.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetColor.md) method to Document API.

## Version 9.3

### Autofilter methods

- Added the [ApiWorksheet/GetAutoFilter](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAutoFilter.md) method to Spreadsheet API.
- Added the [ApiAutoFilter/ApplyFilter](../usage-api/spreadsheet-api/ApiAutoFilter/Methods/ApplyFilter.md) method to Spreadsheet API.
- Added the [ApiAutoFilter/GetFilterMode](../usage-api/spreadsheet-api/ApiAutoFilter/Methods/GetFilterMode.md) method to Spreadsheet API.
- Added the [ApiAutoFilter/GetFilters](../usage-api/spreadsheet-api/ApiAutoFilter/Methods/GetFilters.md) method to Spreadsheet API.
- Added the [ApiAutoFilter/GetParent](../usage-api/spreadsheet-api/ApiAutoFilter/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiAutoFilter/GetRange](../usage-api/spreadsheet-api/ApiAutoFilter/Methods/GetRange.md) method to Spreadsheet API.
- Added the [ApiAutoFilter/ShowAllData](../usage-api/spreadsheet-api/ApiAutoFilter/Methods/ShowAllData.md) method to Spreadsheet API.

### Filter methods

- Added the [ApiFilter/GetCriteria1](../usage-api/spreadsheet-api/ApiFilter/Methods/GetCriteria1.md) method to Spreadsheet API.
- Added the [ApiFilter/GetCriteria2](../usage-api/spreadsheet-api/ApiFilter/Methods/GetCriteria2.md) method to Spreadsheet API.
- Added the [ApiFilter/GetOn](../usage-api/spreadsheet-api/ApiFilter/Methods/GetOn.md) method to Spreadsheet API.
- Added the [ApiFilter/GetOperator](../usage-api/spreadsheet-api/ApiFilter/Methods/GetOperator.md) method to Spreadsheet API.
- Added the [ApiFilter/GetParent](../usage-api/spreadsheet-api/ApiFilter/Methods/GetParent.md) method to Spreadsheet API.

### Validation methods

- Added the [ApiRange/GetValidation](../usage-api/spreadsheet-api/ApiRange/Methods/GetValidation.md) method to Spreadsheet API.
- Added the [ApiValidation/Add](../usage-api/spreadsheet-api/ApiValidation/Methods/Add.md) method to Spreadsheet API.
- Added the [ApiValidation/Delete](../usage-api/spreadsheet-api/ApiValidation/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiValidation/Modify](../usage-api/spreadsheet-api/ApiValidation/Methods/Modify.md) method to Spreadsheet API.
- Added the [ApiValidation/GetAlertStyle](../usage-api/spreadsheet-api/ApiValidation/Methods/GetAlertStyle.md) method to Spreadsheet API.
- Added the [ApiValidation/GetErrorMessage](../usage-api/spreadsheet-api/ApiValidation/Methods/GetErrorMessage.md) method to Spreadsheet API.
- Added the [ApiValidation/GetErrorTitle](../usage-api/spreadsheet-api/ApiValidation/Methods/GetErrorTitle.md) method to Spreadsheet API.
- Added the [ApiValidation/GetFormula1](../usage-api/spreadsheet-api/ApiValidation/Methods/GetFormula1.md) method to Spreadsheet API.
- Added the [ApiValidation/GetFormula2](../usage-api/spreadsheet-api/ApiValidation/Methods/GetFormula2.md) method to Spreadsheet API.
- Added the [ApiValidation/GetIgnoreBlank](../usage-api/spreadsheet-api/ApiValidation/Methods/GetIgnoreBlank.md) method to Spreadsheet API.
- Added the [ApiValidation/GetInCellDropdown](../usage-api/spreadsheet-api/ApiValidation/Methods/GetInCellDropdown.md) method to Spreadsheet API.
- Added the [ApiValidation/GetInputMessage](../usage-api/spreadsheet-api/ApiValidation/Methods/GetInputMessage.md) method to Spreadsheet API.
- Added the [ApiValidation/GetInputTitle](../usage-api/spreadsheet-api/ApiValidation/Methods/GetInputTitle.md) method to Spreadsheet API.
- Added the [ApiValidation/GetOperator](../usage-api/spreadsheet-api/ApiValidation/Methods/GetOperator.md) method to Spreadsheet API.
- Added the [ApiValidation/GetParent](../usage-api/spreadsheet-api/ApiValidation/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiValidation/GetShowError](../usage-api/spreadsheet-api/ApiValidation/Methods/GetShowError.md) method to Spreadsheet API.
- Added the [ApiValidation/GetShowInput](../usage-api/spreadsheet-api/ApiValidation/Methods/GetShowInput.md) method to Spreadsheet API.
- Added the [ApiValidation/GetType](../usage-api/spreadsheet-api/ApiValidation/Methods/GetType.md) method to Spreadsheet API.
- Added the [ApiValidation/SetErrorMessage](../usage-api/spreadsheet-api/ApiValidation/Methods/SetErrorMessage.md) method to Spreadsheet API.
- Added the [ApiValidation/SetErrorTitle](../usage-api/spreadsheet-api/ApiValidation/Methods/SetErrorTitle.md) method to Spreadsheet API.
- Added the [ApiValidation/SetIgnoreBlank](../usage-api/spreadsheet-api/ApiValidation/Methods/SetIgnoreBlank.md) method to Spreadsheet API.
- Added the [ApiValidation/SetInCellDropdown](../usage-api/spreadsheet-api/ApiValidation/Methods/SetInCellDropdown.md) method to Spreadsheet API.
- Added the [ApiValidation/SetInputMessage](../usage-api/spreadsheet-api/ApiValidation/Methods/SetInputMessage.md) method to Spreadsheet API.
- Added the [ApiValidation/SetInputTitle](../usage-api/spreadsheet-api/ApiValidation/Methods/SetInputTitle.md) method to Spreadsheet API.
- Added the [ApiValidation/SetShowError](../usage-api/spreadsheet-api/ApiValidation/Methods/SetShowError.md) method to Spreadsheet API.
- Added the [ApiValidation/SetShowInput](../usage-api/spreadsheet-api/ApiValidation/Methods/SetShowInput.md) method to Spreadsheet API.

### Color methods

- Added the [Api/AutoColor](../usage-api/document-api/Api/Methods/AutoColor.md) method to Document API.
- Added the [Api/RGB](../usage-api/document-api/Api/Methods/RGB.md) method to Document API.
- Added the [Api/RGBA](../usage-api/document-api/Api/Methods/RGBA.md) method to Document API.
- Added the [Api/HexColor](../usage-api/document-api/Api/Methods/HexColor.md) method to Document API.
- Added the [Api/ThemeColor](../usage-api/document-api/Api/Methods/ThemeColor.md) method to Document API.

- Added the [ApiColor/GetClassType](../usage-api/document-api/ApiColor/Methods/GetClassType.md) method to Document API.
- Added the [ApiColor/IsAutoColor](../usage-api/document-api/ApiColor/Methods/IsAutoColor.md) method to Document API.
- Added the [ApiColor/IsThemeColor](../usage-api/document-api/ApiColor/Methods/IsThemeColor.md) method to Document API.
- Added the [ApiColor/GetRGB](../usage-api/document-api/ApiColor/Methods/GetRGB.md) method to Document API.
- Added the [ApiColor/GetRGBA](../usage-api/document-api/ApiColor/Methods/GetRGBA.md) method to Document API.
- Added the [ApiColor/GetHex](../usage-api/document-api/ApiColor/Methods/GetHex.md) method to Document API.

- Updated the [ApiRange/SetColor](../usage-api/document-api/ApiRange/Methods/SetColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiRange/SetShd](../usage-api/document-api/ApiRange/Methods/SetShd.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiDocument/SetFormsHighlight](../usage-api/document-api/ApiDocument/Methods/SetFormsHighlight.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiDocument/SetControlsHighlight](../usage-api/document-api/ApiDocument/Methods/SetControlsHighlight.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiParagraph/SetColor](../usage-api/document-api/ApiParagraph/Methods/SetColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiRun/SetColor](../usage-api/document-api/ApiRun/Methods/SetColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiRun/SetShd](../usage-api/document-api/ApiRun/Methods/SetShd.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiTable/SetBackgroundColor](../usage-api/document-api/ApiTable/Methods/SetBackgroundColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiTableRow/SetBackgroundColor](../usage-api/document-api/ApiTableRow/Methods/SetBackgroundColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiTableCell/SetBackgroundColor](../usage-api/document-api/ApiTableCell/Methods/SetBackgroundColor.md) method in Document API to accept `ApiColor` instances.
- Added the [ApiTableCell/GetBackgroundColor](../usage-api/document-api/ApiTableCell/Methods/GetBackgroundColor.md) method to Document API.
- Updated the [ApiTableCell/SetColumnBackgroundColor](../usage-api/document-api/ApiTableCell/Methods/SetColumnBackgroundColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiTextPr/SetColor](../usage-api/document-api/ApiTextPr/Methods/SetColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiTextPr/GetColor](../usage-api/document-api/ApiTextPr/Methods/GetColor.md) method in Document API.
- Updated the [ApiTextPr/SetShd](../usage-api/document-api/ApiTextPr/Methods/SetShd.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiTextPr/GetShd](../usage-api/document-api/ApiTextPr/Methods/GetShd.md) method in Document API.
- Updated the [ApiParaPr/SetShd](../usage-api/document-api/ApiParaPr/Methods/SetShd.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiParaPr/GetShd](../usage-api/document-api/ApiParaPr/Methods/GetShd.md) method in Document API.
- Updated the [ApiInlineLvlSdt/SetBorderColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetBorderColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiInlineLvlSdt/GetBorderColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetBorderColor.md) method in Document API.
- Updated the [ApiInlineLvlSdt/SetBackgroundColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetBackgroundColor.md) method in Document API to accept `ApiColor` instances.
- Updated the [ApiInlineLvlSdt/GetBackgroundColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetBackgroundColor.md) method in Document API.
- Updated the [ApiFormBase/SetBorderColor](../usage-api/document-api/ApiFormBase/Methods/SetBorderColor.md) method in Document API to accept `ApiColor` instances.
- Added the [ApiFormBase/GetBorderColor](../usage-api/document-api/ApiFormBase/Methods/GetBorderColor.md) method to Document API.
- Updated the [ApiFormBase/SetBackgroundColor](../usage-api/document-api/ApiFormBase/Methods/SetBackgroundColor.md) method in Document API to accept `ApiColor` instances.
- Added the [ApiFormBase/GetBackgroundColor](../usage-api/document-api/ApiFormBase/Methods/GetBackgroundColor.md) method to Document API.
- Updated the [Api/CreateSolidFill](../usage-api/document-api/Api/Methods/CreateSolidFill.md) method in Document API to accept `ApiColor` instances.
- Updated the [Api/CreatePatternFill](../usage-api/document-api/Api/Methods/CreatePatternFill.md) method in Document API to accept `ApiColor` instances.
- Updated the [Api/CreateGradientStop](../usage-api/document-api/Api/Methods/CreateGradientStop.md) method in Document API to accept `ApiColor` instances.
- Updated the [Api/CreateThemeColorScheme](../usage-api/presentation-api/Api/Methods/CreateThemeColorScheme.md) method in Presentation API.

### Footnote/endnote methods

- Added the [ApiDocument/GetCurrentFootEndnote](../usage-api/document-api/ApiDocument/Methods/GetCurrentFootEndnote.md) method to Document API.
- Added the [ApiDocumentContent/IsFootnote](../usage-api/document-api/ApiDocumentContent/Methods/IsFootnote.md) method to Document API.
- Added the [ApiDocumentContent/IsEndnote](../usage-api/document-api/ApiDocumentContent/Methods/IsEndnote.md) method to Document API.
- Added the [ApiDocumentContent/SelectNoteReference](../usage-api/document-api/ApiDocumentContent/Methods/SelectNoteReference.md) method to Document API.

### Transition methods

- Added the [Api/CreateSlideShowTransition](../usage-api/presentation-api/Api/Methods/CreateSlideShowTransition.md) method to the Presentation API.
- Added the [ApiSlide/GetSlideShowTransition](../usage-api/presentation-api/ApiSlide/Methods/GetSlideShowTransition.md) method to the Presentation API.
- Added the [ApiSlide/SetSlideShowTransition](../usage-api/presentation-api/ApiSlide/Methods/SetSlideShowTransition.md) method to the Presentation API.

- Added the [ApiSlideShowTransition/GetEntryEffect](../usage-api/presentation-api/ApiSlideShowTransition/Methods/GetEntryEffect.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/SetEntryEffect](../usage-api/presentation-api/ApiSlideShowTransition/Methods/SetEntryEffect.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/GetDuration](../usage-api/presentation-api/ApiSlideShowTransition/Methods/GetDuration.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/SetDuration](../usage-api/presentation-api/ApiSlideShowTransition/Methods/SetDuration.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/GetSpeed](../usage-api/presentation-api/ApiSlideShowTransition/Methods/GetSpeed.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/SetSpeed](../usage-api/presentation-api/ApiSlideShowTransition/Methods/SetSpeed.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/GetAdvanceOnClick](../usage-api/presentation-api/ApiSlideShowTransition/Methods/GetAdvanceOnClick.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/SetAdvanceOnClick](../usage-api/presentation-api/ApiSlideShowTransition/Methods/SetAdvanceOnClick.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/GetAdvanceOnTime](../usage-api/presentation-api/ApiSlideShowTransition/Methods/GetAdvanceOnTime.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/SetAdvanceOnTime](../usage-api/presentation-api/ApiSlideShowTransition/Methods/SetAdvanceOnTime.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/GetAdvanceTime](../usage-api/presentation-api/ApiSlideShowTransition/Methods/GetAdvanceTime.md) method to the Presentation API.
- Added the [ApiSlideShowTransition/SetAdvanceTime](../usage-api/presentation-api/ApiSlideShowTransition/Methods/SetAdvanceTime.md) method to the Presentation API.

### Hyperlink methods

- Added the [Api/CreateHyperlink](../usage-api/presentation-api/Api/Methods/CreateHyperlink.md) method to the Presentation API.
- Added the [ApiDrawing/SetHyperlink](../usage-api/presentation-api/ApiDrawing/Methods/SetHyperlink.md) method to the Presentation API.

### Fill and Stroke methods

- Added the [ApiShape/SetFill](../usage-api/document-api/ApiShape/Methods/SetFill.md) method to the Document API.
- Added the [ApiShape/GetFill](../usage-api/document-api/ApiShape/Methods/GetFill.md) method to the Document API.
- Added the [ApiShape/SetLine](../usage-api/document-api/ApiShape/Methods/SetLine.md) method to the Document API.
- Added the [ApiShape/GetLine](../usage-api/document-api/ApiShape/Methods/GetLine.md) method to the Document API.
- Added the [ApiFill/GetType](../usage-api/document-api/ApiFill/Methods/GetType.md) method to the Document API.
- Added the [ApiStroke/GetWidth](../usage-api/document-api/ApiStroke/Methods/GetWidth.md) method to the Document API.
- Added the [ApiStroke/GetFill](../usage-api/document-api/ApiStroke/Methods/GetFill.md) method to the Document API.
- Added the [ApiStroke/GetDashType](../usage-api/document-api/ApiStroke/Methods/GetDashType.md) method to the Document API.

- Added the [ApiShape/SetFill](../usage-api/spreadsheet-api/ApiShape/Methods/SetFill.md) method to the Spreadsheet API.
- Added the [ApiShape/GetFill](../usage-api/spreadsheet-api/ApiShape/Methods/GetFill.md) method to the Spreadsheet API.
- Added the [ApiShape/SetLine](../usage-api/spreadsheet-api/ApiShape/Methods/SetLine.md) method to the Spreadsheet API.
- Added the [ApiShape/GetLine](../usage-api/spreadsheet-api/ApiShape/Methods/GetLine.md) method to the Spreadsheet API.
- Added the [ApiFill/GetType](../usage-api/spreadsheet-api/ApiFill/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiStroke/GetWidth](../usage-api/spreadsheet-api/ApiStroke/Methods/GetWidth.md) method to the Spreadsheet API.
- Added the [ApiStroke/GetFill](../usage-api/spreadsheet-api/ApiStroke/Methods/GetFill.md) method to the Spreadsheet API.
- Added the [ApiStroke/GetDashType](../usage-api/spreadsheet-api/ApiStroke/Methods/GetDashType.md) method to the Spreadsheet API.

- Added the [ApiShape/SetFill](../usage-api/presentation-api/ApiShape/Methods/SetFill.md) method to the Presentation API.
- Added the [ApiShape/GetFill](../usage-api/presentation-api/ApiShape/Methods/GetFill.md) method to the Presentation API.
- Added the [ApiShape/SetLine](../usage-api/presentation-api/ApiShape/Methods/SetLine.md) method to the Presentation API.
- Added the [ApiShape/GetLine](../usage-api/presentation-api/ApiShape/Methods/GetLine.md) method to the Presentation API.
- Added the [ApiFill/GetType](../usage-api/presentation-api/ApiFill/Methods/GetType.md) method to the Presentation API.
- Added the [ApiStroke/GetWidth](../usage-api/presentation-api/ApiStroke/Methods/GetWidth.md) method to the Presentation API.
- Added the [ApiStroke/GetFill](../usage-api/presentation-api/ApiStroke/Methods/GetFill.md) method to the Presentation API.
- Added the [ApiStroke/GetDashType](../usage-api/presentation-api/ApiStroke/Methods/GetDashType.md) method to the Presentation API.

### Animation methods

- Added the [ApiSlide/GetTimeLine](../usage-api/presentation-api/ApiSlide/Methods/GetTimeLine.md) method to the Presentation API.

- Added the [ApiTimeLine/GetClassType](../usage-api/presentation-api/ApiTimeLine/Methods/GetClassType.md) method to the Presentation API.
- Added the [ApiTimeLine/GetMainSequence](../usage-api/presentation-api/ApiTimeLine/Methods/GetMainSequence.md) method to the Presentation API.
- Added the [ApiTimeLine/GetInteractiveSequences](../usage-api/presentation-api/ApiTimeLine/Methods/GetInteractiveSequences.md) method to the Presentation API.

- Added the [ApiAnimationSequence/GetClassType](../usage-api/presentation-api/ApiAnimationSequence/Methods/GetClassType.md) method to the Presentation API.
- Added the [ApiAnimationSequence/GetCount](../usage-api/presentation-api/ApiAnimationSequence/Methods/GetCount.md) method to the Presentation API.
- Added the [ApiAnimationSequence/GetEffect](../usage-api/presentation-api/ApiAnimationSequence/Methods/GetEffect.md) method to the Presentation API.
- Added the [ApiAnimationSequence/AddEffect](../usage-api/presentation-api/ApiAnimationSequence/Methods/AddEffect.md) method to the Presentation API.
- Added the [ApiAnimationSequence/RemoveAllEffects](../usage-api/presentation-api/ApiAnimationSequence/Methods/RemoveAllEffects.md) method to the Presentation API.

- Added the [ApiAnimationEffect/GetClassType](../usage-api/presentation-api/ApiAnimationEffect/Methods/GetClassType.md) method to the Presentation API.
- Added the [ApiAnimationEffect/GetEffectType](../usage-api/presentation-api/ApiAnimationEffect/Methods/GetEffectType.md) method to the Presentation API.
- Added the [ApiAnimationEffect/GetTriggerType](../usage-api/presentation-api/ApiAnimationEffect/Methods/GetTriggerType.md) method to the Presentation API.
- Added the [ApiAnimationEffect/SetTriggerType](../usage-api/presentation-api/ApiAnimationEffect/Methods/SetTriggerType.md) method to the Presentation API.
- Added the [ApiAnimationEffect/GetDuration](../usage-api/presentation-api/ApiAnimationEffect/Methods/GetDuration.md) method to the Presentation API.
- Added the [ApiAnimationEffect/SetDuration](../usage-api/presentation-api/ApiAnimationEffect/Methods/SetDuration.md) method to the Presentation API.
- Added the [ApiAnimationEffect/GetDelay](../usage-api/presentation-api/ApiAnimationEffect/Methods/GetDelay.md) method to the Presentation API.
- Added the [ApiAnimationEffect/SetDelay](../usage-api/presentation-api/ApiAnimationEffect/Methods/SetDelay.md) method to the Presentation API.
- Added the [ApiAnimationEffect/GetShape](../usage-api/presentation-api/ApiAnimationEffect/Methods/GetShape.md) method to the Presentation API.
- Added the [ApiAnimationEffect/GetRepeatCount](../usage-api/presentation-api/ApiAnimationEffect/Methods/GetRepeatCount.md) method to the Presentation API.
- Added the [ApiAnimationEffect/SetRepeatCount](../usage-api/presentation-api/ApiAnimationEffect/Methods/SetRepeatCount.md) method to the Presentation API.
- Added the [ApiAnimationEffect/Delete](../usage-api/presentation-api/ApiAnimationEffect/Methods/Delete.md) method to the Presentation API.
- Added the [ApiAnimationEffect/MoveTo](../usage-api/presentation-api/ApiAnimationEffect/Methods/MoveTo.md) method to the Presentation API.

### Form methods

- Added the [ApiFormBase/SetLock](../usage-api/form-api/ApiFormBase/Methods/SetLock.md) method to the Form API.
- Added the [ApiFormBase/GetLock](../usage-api/form-api/ApiFormBase/Methods/GetLock.md) method to the Form API.
- Added the [ApiFormBase/SetLock](../usage-api/document-api/ApiFormBase/Methods/SetLock.md) method to the Document API.
- Added the [ApiFormBase/GetLock](../usage-api/document-api/ApiFormBase/Methods/GetLock.md) method to the Document API.

### Changed methods

- Updated the [Api/CreateStroke](../usage-api/document-api/Api/Methods/CreateStroke.md) method in Document API - added `sDash` parameter.
- Updated the [Api/CreateStroke](../usage-api/spreadsheet-api/Api/Methods/CreateStroke.md) method in Spreadsheet API - added `sDash` parameter.
- Updated the [Api/CreateStroke](../usage-api/presentation-api/Api/Methods/CreateStroke.md) method in Presentation API - added `sDash` parameter.
- Updated the [ApiDrawing/Select](../usage-api/document-api/ApiDrawing/Methods/Select.md) method in Document API - added `isReplace` parameter.
- Updated the [ApiDrawing/Select](../usage-api/spreadsheet-api/ApiDrawing/Methods/Select.md) method in Spreadsheet API - added `isReplace` parameter.
- Updated the [ApiDrawing/Select](../usage-api/presentation-api/ApiDrawing/Methods/Select.md) method in Presentation API - added `isReplace` parameter.
- Updated the [ApiDrawing/SetHorPosition](../usage-api/document-api/ApiDrawing/Methods/SetHorPosition.md) method in Document API - added `bPercent` parameter.
- Updated the [ApiDrawing/SetVerPosition](../usage-api/document-api/ApiDrawing/Methods/SetVerPosition.md) method in Document API - added `bPercent` parameter.

### Drawing methods

- Added the [ApiDocument/GetDrawingsByName](../usage-api/document-api/ApiDocument/Methods/GetDrawingsByName.md) method to the Document API.
- Added the [ApiDrawing/GetFlipH](../usage-api/document-api/ApiDrawing/Methods/GetFlipH.md) method to the Document API.
- Added the [ApiDrawing/GetFlipV](../usage-api/document-api/ApiDrawing/Methods/GetFlipV.md) method to the Document API.
- Added the [ApiDrawing/Unselect](../usage-api/document-api/ApiDrawing/Methods/Unselect.md) method to the Document API.
- Added the [ApiDrawing/SetRelativeHeight](../usage-api/document-api/ApiDrawing/Methods/SetRelativeHeight.md) method to the Document API.
- Added the [ApiDrawing/SetRelativeWidth](../usage-api/document-api/ApiDrawing/Methods/SetRelativeWidth.md) method to the Document API.

- Added the [ApiWorkbook/GetDrawingsByName](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetDrawingsByName.md) method to the Spreadsheet API.
- Added the [ApiDrawing/GetFlipH](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetFlipH.md) method to the Spreadsheet API.
- Added the [ApiDrawing/GetFlipV](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetFlipV.md) method to the Spreadsheet API.
- Added the [ApiDrawing/Unselect](../usage-api/spreadsheet-api/ApiDrawing/Methods/Unselect.md) method to the Spreadsheet API.
- Added the [ApiWorksheet/GetSelectedShapes](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetSelectedShapes.md) method to the Spreadsheet API.
- Added the [ApiWorksheet/GetSelectedDrawings](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetSelectedDrawings.md) method to the Spreadsheet API.
- Added the [ApiDrawing/Fill](../usage-api/spreadsheet-api/ApiDrawing/Methods/Fill.md) method to the Spreadsheet API.
- Added the [ApiDrawing/SetOutLine](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetOutLine.md) method to the Spreadsheet API.

- Added the [ApiPresentation/GetDrawingsByName](../usage-api/presentation-api/ApiPresentation/Methods/GetDrawingsByName.md) method to the Presentation API.
- Added the [ApiDrawing/GetFlipH](../usage-api/presentation-api/ApiDrawing/Methods/GetFlipH.md) method to the Presentation API.
- Added the [ApiDrawing/GetFlipV](../usage-api/presentation-api/ApiDrawing/Methods/GetFlipV.md) method to the Presentation API.
- Added the [ApiDrawing/Unselect](../usage-api/presentation-api/ApiDrawing/Methods/Unselect.md) method to the Presentation API.
- Added the [ApiDrawing/Fill](../usage-api/presentation-api/ApiDrawing/Methods/Fill.md) method to the Presentation API.
- Added the [ApiDrawing/SetOutLine](../usage-api/presentation-api/ApiDrawing/Methods/SetOutLine.md) method to the Presentation API.
- Added the [ApiShape/SetPaddings](../usage-api/presentation-api/ApiShape/Methods/SetPaddings.md) method to the Presentation API.

### ApiTable methods

- Added the [ApiTable/SetSize](../usage-api/presentation-api/ApiTable/Methods/SetSize.md) method to the Presentation API.

### ApiChart methods

- Added the [ApiChart/GetTitle](../usage-api/document-api/ApiChart/Methods/GetTitle.md) method to the Document API.
- Added the [ApiChart/GetTitle](../usage-api/spreadsheet-api/ApiChart/Methods/GetTitle.md) method to the Spreadsheet API.
- Added the [ApiChart/GetTitle](../usage-api/presentation-api/ApiChart/Methods/GetTitle.md) method to the Presentation API.

### PDF methods

- Added the PDF API.

#### Api methods

- Added the [Api/CentimetersToPoints](../usage-api/pdf-api/Api/Methods/CentimetersToPoints.md) method to the PDF API.
- Added the [Api/CreateBlipFill](../usage-api/pdf-api/Api/Methods/CreateBlipFill.md) method to the PDF API.
- Added the [Api/CreateBullet](../usage-api/pdf-api/Api/Methods/CreateBullet.md) method to the PDF API.
- Added the [Api/CreateCaretAnnot](../usage-api/pdf-api/Api/Methods/CreateCaretAnnot.md) method to the PDF API.
- Added the [Api/CreateChart](../usage-api/pdf-api/Api/Methods/CreateChart.md) method to the PDF API.
- Added the [Api/CreateCheckboxField](../usage-api/pdf-api/Api/Methods/CreateCheckboxField.md) method to the PDF API.
- Added the [Api/CreateCircleAnnot](../usage-api/pdf-api/Api/Methods/CreateCircleAnnot.md) method to the PDF API.
- Added the [Api/CreateComboboxField](../usage-api/pdf-api/Api/Methods/CreateComboboxField.md) method to the PDF API.
- Added the [Api/CreateCustomGeometry](../usage-api/pdf-api/Api/Methods/CreateCustomGeometry.md) method to the PDF API.
- Added the [Api/CreateDateField](../usage-api/pdf-api/Api/Methods/CreateDateField.md) method to the PDF API.
- Added the [Api/CreateFreeTextAnnot](../usage-api/pdf-api/Api/Methods/CreateFreeTextAnnot.md) method to the PDF API.
- Added the [Api/CreateGradientStop](../usage-api/pdf-api/Api/Methods/CreateGradientStop.md) method to the PDF API.
- Added the [Api/CreateHighlightAnnot](../usage-api/pdf-api/Api/Methods/CreateHighlightAnnot.md) method to the PDF API.
- Added the [Api/CreateImage](../usage-api/pdf-api/Api/Methods/CreateImage.md) method to the PDF API.
- Added the [Api/CreateImageField](../usage-api/pdf-api/Api/Methods/CreateImageField.md) method to the PDF API.
- Added the [Api/CreateInkAnnot](../usage-api/pdf-api/Api/Methods/CreateInkAnnot.md) method to the PDF API.
- Added the [Api/CreateLineAnnot](../usage-api/pdf-api/Api/Methods/CreateLineAnnot.md) method to the PDF API.
- Added the [Api/CreateLinearGradientFill](../usage-api/pdf-api/Api/Methods/CreateLinearGradientFill.md) method to the PDF API.
- Added the [Api/CreateListboxField](../usage-api/pdf-api/Api/Methods/CreateListboxField.md) method to the PDF API.
- Added the [Api/CreateNoFill](../usage-api/pdf-api/Api/Methods/CreateNoFill.md) method to the PDF API.
- Added the [Api/CreateNumbering](../usage-api/pdf-api/Api/Methods/CreateNumbering.md) method to the PDF API.
- Added the [Api/CreateParagraph](../usage-api/pdf-api/Api/Methods/CreateParagraph.md) method to the PDF API.
- Added the [Api/CreatePatternFill](../usage-api/pdf-api/Api/Methods/CreatePatternFill.md) method to the PDF API.
- Added the [Api/CreatePolyLineAnnot](../usage-api/pdf-api/Api/Methods/CreatePolyLineAnnot.md) method to the PDF API.
- Added the [Api/CreatePolygonAnnot](../usage-api/pdf-api/Api/Methods/CreatePolygonAnnot.md) method to the PDF API.
- Added the [Api/CreatePresetColor](../usage-api/pdf-api/Api/Methods/CreatePresetColor.md) method to the PDF API.
- Added the [Api/CreatePresetGeometry](../usage-api/pdf-api/Api/Methods/CreatePresetGeometry.md) method to the PDF API.
- Added the [Api/CreateRGBColor](../usage-api/pdf-api/Api/Methods/CreateRGBColor.md) method to the PDF API.
- Added the [Api/CreateRadialGradientFill](../usage-api/pdf-api/Api/Methods/CreateRadialGradientFill.md) method to the PDF API.
- Added the [Api/CreateRadiobuttonField](../usage-api/pdf-api/Api/Methods/CreateRadiobuttonField.md) method to the PDF API.
- Added the [Api/CreateRedactAnnot](../usage-api/pdf-api/Api/Methods/CreateRedactAnnot.md) method to the PDF API.
- Added the [Api/CreateRichParaPr](../usage-api/pdf-api/Api/Methods/CreateRichParaPr.md) method to the PDF API.
- Added the [Api/CreateRichParagraph](../usage-api/pdf-api/Api/Methods/CreateRichParagraph.md) method to the PDF API.
- Added the [Api/CreateRichRun](../usage-api/pdf-api/Api/Methods/CreateRichRun.md) method to the PDF API.
- Added the [Api/CreateRichTextPr](../usage-api/pdf-api/Api/Methods/CreateRichTextPr.md) method to the PDF API.
- Added the [Api/CreateRun](../usage-api/pdf-api/Api/Methods/CreateRun.md) method to the PDF API.
- Added the [Api/CreateSchemeColor](../usage-api/pdf-api/Api/Methods/CreateSchemeColor.md) method to the PDF API.
- Added the [Api/CreateShape](../usage-api/pdf-api/Api/Methods/CreateShape.md) method to the PDF API.
- Added the [Api/CreateSolidFill](../usage-api/pdf-api/Api/Methods/CreateSolidFill.md) method to the PDF API.
- Added the [Api/CreateSquareAnnot](../usage-api/pdf-api/Api/Methods/CreateSquareAnnot.md) method to the PDF API.
- Added the [Api/CreateStampAnnot](../usage-api/pdf-api/Api/Methods/CreateStampAnnot.md) method to the PDF API.
- Added the [Api/CreateStrikeoutAnnot](../usage-api/pdf-api/Api/Methods/CreateStrikeoutAnnot.md) method to the PDF API.
- Added the [Api/CreateStroke](../usage-api/pdf-api/Api/Methods/CreateStroke.md) method to the PDF API.
- Added the [Api/CreateTable](../usage-api/pdf-api/Api/Methods/CreateTable.md) method to the PDF API.
- Added the [Api/CreateTextAnnot](../usage-api/pdf-api/Api/Methods/CreateTextAnnot.md) method to the PDF API.
- Added the [Api/CreateTextField](../usage-api/pdf-api/Api/Methods/CreateTextField.md) method to the PDF API.
- Added the [Api/CreateTextPr](../usage-api/pdf-api/Api/Methods/CreateTextPr.md) method to the PDF API.
- Added the [Api/CreateUnderlineAnnot](../usage-api/pdf-api/Api/Methods/CreateUnderlineAnnot.md) method to the PDF API.
- Added the [Api/EmusToMillimeters](../usage-api/pdf-api/Api/Methods/EmusToMillimeters.md) method to the PDF API.
- Added the [Api/EmusToPoints](../usage-api/pdf-api/Api/Methods/EmusToPoints.md) method to the PDF API.
- Added the [Api/GetDocument](../usage-api/pdf-api/Api/Methods/GetDocument.md) method to the PDF API.
- Added the [Api/GetFullName](../usage-api/pdf-api/Api/Methods/GetFullName.md) method to the PDF API.
- Added the [Api/InchesToPoints](../usage-api/pdf-api/Api/Methods/InchesToPoints.md) method to the PDF API.
- Added the [Api/LinesToPoints](../usage-api/pdf-api/Api/Methods/LinesToPoints.md) method to the PDF API.
- Added the [Api/MillimetersToEmus](../usage-api/pdf-api/Api/Methods/MillimetersToEmus.md) method to the PDF API.
- Added the [Api/MillimetersToPixels](../usage-api/pdf-api/Api/Methods/MillimetersToPixels.md) method to the PDF API.
- Added the [Api/MillimetersToPoints](../usage-api/pdf-api/Api/Methods/MillimetersToPoints.md) method to the PDF API.
- Added the [Api/PicasToPoints](../usage-api/pdf-api/Api/Methods/PicasToPoints.md) method to the PDF API.
- Added the [Api/PixelsToEmus](../usage-api/pdf-api/Api/Methods/PixelsToEmus.md) method to the PDF API.
- Added the [Api/PixelsToPoints](../usage-api/pdf-api/Api/Methods/PixelsToPoints.md) method to the PDF API.
- Added the [Api/PointsToCentimeters](../usage-api/pdf-api/Api/Methods/PointsToCentimeters.md) method to the PDF API.
- Added the [Api/PointsToEmus](../usage-api/pdf-api/Api/Methods/PointsToEmus.md) method to the PDF API.
- Added the [Api/PointsToInches](../usage-api/pdf-api/Api/Methods/PointsToInches.md) method to the PDF API.
- Added the [Api/PointsToLines](../usage-api/pdf-api/Api/Methods/PointsToLines.md) method to the PDF API.
- Added the [Api/PointsToMillimeters](../usage-api/pdf-api/Api/Methods/PointsToMillimeters.md) method to the PDF API.
- Added the [Api/PointsToPicas](../usage-api/pdf-api/Api/Methods/PointsToPicas.md) method to the PDF API.
- Added the [Api/PointsToPixels](../usage-api/pdf-api/Api/Methods/PointsToPixels.md) method to the PDF API.
- Added the [Api/PointsToTwips](../usage-api/pdf-api/Api/Methods/PointsToTwips.md) method to the PDF API.
- Added the [Api/TwipsToPoints](../usage-api/pdf-api/Api/Methods/TwipsToPoints.md) method to the PDF API.

#### ApiBaseAnnotation methods

- Added the [ApiBaseAnnotation/AddReply](../usage-api/pdf-api/ApiBaseAnnotation/Methods/AddReply.md) method to the PDF API.
- Added the [ApiBaseAnnotation/Delete](../usage-api/pdf-api/ApiBaseAnnotation/Methods/Delete.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetAuthorName](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetAuthorName.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetBorderColor](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetBorderColor.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetBorderEffectIntensity](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetBorderEffectIntensity.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetBorderEffectStyle](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetBorderEffectStyle.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetBorderStyle](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetBorderStyle.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetBorderWidth](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetBorderWidth.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetContents](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetContents.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetCreationDate](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetCreationDate.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetDashPattern](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetDashPattern.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetDisplay](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetDisplay.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetFillColor](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetFillColor.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetModDate](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetModDate.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetOpacity](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetOpacity.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetPosition](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetPosition.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetRect](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetRect.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetReplies](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetReplies.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetSubject](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetSubject.md) method to the PDF API.
- Added the [ApiBaseAnnotation/GetUniqueName](../usage-api/pdf-api/ApiBaseAnnotation/Methods/GetUniqueName.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetAuthorName](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetAuthorName.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetBorderColor](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetBorderColor.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetBorderEffectIntensity](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetBorderEffectIntensity.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetBorderEffectStyle](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetBorderEffectStyle.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetBorderStyle](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetBorderStyle.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetBorderWidth](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetBorderWidth.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetContents](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetContents.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetCreationDate](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetCreationDate.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetDashPattern](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetDashPattern.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetDisplay](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetDisplay.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetFillColor](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetFillColor.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetModDate](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetModDate.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetOpacity](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetOpacity.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetPosition](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetPosition.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetRect](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetRect.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetSubject](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetSubject.md) method to the PDF API.
- Added the [ApiBaseAnnotation/SetUniqueName](../usage-api/pdf-api/ApiBaseAnnotation/Methods/SetUniqueName.md) method to the PDF API.

#### ApiBaseField methods

- Added the [ApiBaseField/AddWidget](../usage-api/pdf-api/ApiBaseField/Methods/AddWidget.md) method to the PDF API.
- Added the [ApiBaseField/Delete](../usage-api/pdf-api/ApiBaseField/Methods/Delete.md) method to the PDF API.
- Added the [ApiBaseField/GetAllWidgets](../usage-api/pdf-api/ApiBaseField/Methods/GetAllWidgets.md) method to the PDF API.
- Added the [ApiBaseField/GetFullName](../usage-api/pdf-api/ApiBaseField/Methods/GetFullName.md) method to the PDF API.
- Added the [ApiBaseField/GetPartialName](../usage-api/pdf-api/ApiBaseField/Methods/GetPartialName.md) method to the PDF API.
- Added the [ApiBaseField/GetValue](../usage-api/pdf-api/ApiBaseField/Methods/GetValue.md) method to the PDF API.
- Added the [ApiBaseField/IsReadOnly](../usage-api/pdf-api/ApiBaseField/Methods/IsReadOnly.md) method to the PDF API.
- Added the [ApiBaseField/IsRequired](../usage-api/pdf-api/ApiBaseField/Methods/IsRequired.md) method to the PDF API.
- Added the [ApiBaseField/SetFullName](../usage-api/pdf-api/ApiBaseField/Methods/SetFullName.md) method to the PDF API.
- Added the [ApiBaseField/SetPartialName](../usage-api/pdf-api/ApiBaseField/Methods/SetPartialName.md) method to the PDF API.
- Added the [ApiBaseField/SetReadOnly](../usage-api/pdf-api/ApiBaseField/Methods/SetReadOnly.md) method to the PDF API.
- Added the [ApiBaseField/SetRequired](../usage-api/pdf-api/ApiBaseField/Methods/SetRequired.md) method to the PDF API.
- Added the [ApiBaseField/SetValue](../usage-api/pdf-api/ApiBaseField/Methods/SetValue.md) method to the PDF API.

#### ApiBaseListField methods

- Added the [ApiBaseListField/AddOption](../usage-api/pdf-api/ApiBaseListField/Methods/AddOption.md) method to the PDF API.
- Added the [ApiBaseListField/GetOption](../usage-api/pdf-api/ApiBaseListField/Methods/GetOption.md) method to the PDF API.
- Added the [ApiBaseListField/GetOptions](../usage-api/pdf-api/ApiBaseListField/Methods/GetOptions.md) method to the PDF API.
- Added the [ApiBaseListField/GetValueIndexes](../usage-api/pdf-api/ApiBaseListField/Methods/GetValueIndexes.md) method to the PDF API.
- Added the [ApiBaseListField/IsCommitOnSelChange](../usage-api/pdf-api/ApiBaseListField/Methods/IsCommitOnSelChange.md) method to the PDF API.
- Added the [ApiBaseListField/MoveOption](../usage-api/pdf-api/ApiBaseListField/Methods/MoveOption.md) method to the PDF API.
- Added the [ApiBaseListField/RemoveOption](../usage-api/pdf-api/ApiBaseListField/Methods/RemoveOption.md) method to the PDF API.
- Added the [ApiBaseListField/SetCommitOnSelChange](../usage-api/pdf-api/ApiBaseListField/Methods/SetCommitOnSelChange.md) method to the PDF API.
- Added the [ApiBaseListField/SetValueIndexes](../usage-api/pdf-api/ApiBaseListField/Methods/SetValueIndexes.md) method to the PDF API.

#### ApiBaseMarkupAnnotation methods

- Added the [ApiBaseMarkupAnnotation/GetQuads](../usage-api/pdf-api/ApiBaseMarkupAnnotation/Methods/GetQuads.md) method to the PDF API.
- Added the [ApiBaseMarkupAnnotation/SetQuads](../usage-api/pdf-api/ApiBaseMarkupAnnotation/Methods/SetQuads.md) method to the PDF API.

#### ApiBaseWidget methods

- Added the [ApiBaseWidget/Delete](../usage-api/pdf-api/ApiBaseWidget/Methods/Delete.md) method to the PDF API.
- Added the [ApiBaseWidget/GetBackgroundColor](../usage-api/pdf-api/ApiBaseWidget/Methods/GetBackgroundColor.md) method to the PDF API.
- Added the [ApiBaseWidget/GetBorderColor](../usage-api/pdf-api/ApiBaseWidget/Methods/GetBorderColor.md) method to the PDF API.
- Added the [ApiBaseWidget/GetBorderStyle](../usage-api/pdf-api/ApiBaseWidget/Methods/GetBorderStyle.md) method to the PDF API.
- Added the [ApiBaseWidget/GetBorderWidth](../usage-api/pdf-api/ApiBaseWidget/Methods/GetBorderWidth.md) method to the PDF API.
- Added the [ApiBaseWidget/GetClassType](../usage-api/pdf-api/ApiBaseWidget/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiBaseWidget/GetPosition](../usage-api/pdf-api/ApiBaseWidget/Methods/GetPosition.md) method to the PDF API.
- Added the [ApiBaseWidget/GetRect](../usage-api/pdf-api/ApiBaseWidget/Methods/GetRect.md) method to the PDF API.
- Added the [ApiBaseWidget/GetTextColor](../usage-api/pdf-api/ApiBaseWidget/Methods/GetTextColor.md) method to the PDF API.
- Added the [ApiBaseWidget/GetTextSize](../usage-api/pdf-api/ApiBaseWidget/Methods/GetTextSize.md) method to the PDF API.
- Added the [ApiBaseWidget/IsAutoFit](../usage-api/pdf-api/ApiBaseWidget/Methods/IsAutoFit.md) method to the PDF API.
- Added the [ApiBaseWidget/SetAutoFit](../usage-api/pdf-api/ApiBaseWidget/Methods/SetAutoFit.md) method to the PDF API.
- Added the [ApiBaseWidget/SetBackgroundColor](../usage-api/pdf-api/ApiBaseWidget/Methods/SetBackgroundColor.md) method to the PDF API.
- Added the [ApiBaseWidget/SetBorderColor](../usage-api/pdf-api/ApiBaseWidget/Methods/SetBorderColor.md) method to the PDF API.
- Added the [ApiBaseWidget/SetBorderStyle](../usage-api/pdf-api/ApiBaseWidget/Methods/SetBorderStyle.md) method to the PDF API.
- Added the [ApiBaseWidget/SetBorderWidth](../usage-api/pdf-api/ApiBaseWidget/Methods/SetBorderWidth.md) method to the PDF API.
- Added the [ApiBaseWidget/SetPosition](../usage-api/pdf-api/ApiBaseWidget/Methods/SetPosition.md) method to the PDF API.
- Added the [ApiBaseWidget/SetRect](../usage-api/pdf-api/ApiBaseWidget/Methods/SetRect.md) method to the PDF API.
- Added the [ApiBaseWidget/SetTextColor](../usage-api/pdf-api/ApiBaseWidget/Methods/SetTextColor.md) method to the PDF API.
- Added the [ApiBaseWidget/SetTextSize](../usage-api/pdf-api/ApiBaseWidget/Methods/SetTextSize.md) method to the PDF API.

#### ApiBullet methods

- Added the [ApiBullet/GetClassType](../usage-api/pdf-api/ApiBullet/Methods/GetClassType.md) method to the PDF API.

#### ApiButtonField methods

- Added the [ApiButtonField/GetClassType](../usage-api/pdf-api/ApiButtonField/Methods/GetClassType.md) method to the PDF API.

#### ApiButtonWidget methods

- Added the [ApiButtonWidget/GetBehavior](../usage-api/pdf-api/ApiButtonWidget/Methods/GetBehavior.md) method to the PDF API.
- Added the [ApiButtonWidget/GetClassType](../usage-api/pdf-api/ApiButtonWidget/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiButtonWidget/GetIconXPos](../usage-api/pdf-api/ApiButtonWidget/Methods/GetIconXPos.md) method to the PDF API.
- Added the [ApiButtonWidget/GetIconYPos](../usage-api/pdf-api/ApiButtonWidget/Methods/GetIconYPos.md) method to the PDF API.
- Added the [ApiButtonWidget/GetLabel](../usage-api/pdf-api/ApiButtonWidget/Methods/GetLabel.md) method to the PDF API.
- Added the [ApiButtonWidget/GetLayout](../usage-api/pdf-api/ApiButtonWidget/Methods/GetLayout.md) method to the PDF API.
- Added the [ApiButtonWidget/GetScaleHow](../usage-api/pdf-api/ApiButtonWidget/Methods/GetScaleHow.md) method to the PDF API.
- Added the [ApiButtonWidget/GetScaleWhen](../usage-api/pdf-api/ApiButtonWidget/Methods/GetScaleWhen.md) method to the PDF API.
- Added the [ApiButtonWidget/IsFitBounds](../usage-api/pdf-api/ApiButtonWidget/Methods/IsFitBounds.md) method to the PDF API.
- Added the [ApiButtonWidget/SetBehavior](../usage-api/pdf-api/ApiButtonWidget/Methods/SetBehavior.md) method to the PDF API.
- Added the [ApiButtonWidget/SetFitBounds](../usage-api/pdf-api/ApiButtonWidget/Methods/SetFitBounds.md) method to the PDF API.
- Added the [ApiButtonWidget/SetIconXPos](../usage-api/pdf-api/ApiButtonWidget/Methods/SetIconXPos.md) method to the PDF API.
- Added the [ApiButtonWidget/SetIconYPos](../usage-api/pdf-api/ApiButtonWidget/Methods/SetIconYPos.md) method to the PDF API.
- Added the [ApiButtonWidget/SetImage](../usage-api/pdf-api/ApiButtonWidget/Methods/SetImage.md) method to the PDF API.
- Added the [ApiButtonWidget/SetLabel](../usage-api/pdf-api/ApiButtonWidget/Methods/SetLabel.md) method to the PDF API.
- Added the [ApiButtonWidget/SetLayout](../usage-api/pdf-api/ApiButtonWidget/Methods/SetLayout.md) method to the PDF API.
- Added the [ApiButtonWidget/SetScaleHow](../usage-api/pdf-api/ApiButtonWidget/Methods/SetScaleHow.md) method to the PDF API.
- Added the [ApiButtonWidget/SetScaleWhen](../usage-api/pdf-api/ApiButtonWidget/Methods/SetScaleWhen.md) method to the PDF API.

#### ApiCaretAnnotation methods

- Added the [ApiCaretAnnotation/GetClassType](../usage-api/pdf-api/ApiCaretAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiCaretAnnotation/GetQuads](../usage-api/pdf-api/ApiCaretAnnotation/Methods/GetQuads.md) method to the PDF API.
- Added the [ApiCaretAnnotation/SetQuads](../usage-api/pdf-api/ApiCaretAnnotation/Methods/SetQuads.md) method to the PDF API.

#### ApiChart methods

- Added the [ApiChart/ApplyChartStyle](../usage-api/pdf-api/ApiChart/Methods/ApplyChartStyle.md) method to the PDF API.
- Added the [ApiChart/GetAllSeries](../usage-api/pdf-api/ApiChart/Methods/GetAllSeries.md) method to the PDF API.
- Added the [ApiChart/GetChartType](../usage-api/pdf-api/ApiChart/Methods/GetChartType.md) method to the PDF API.
- Added the [ApiChart/GetClassType](../usage-api/pdf-api/ApiChart/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiChart/GetSeries](../usage-api/pdf-api/ApiChart/Methods/GetSeries.md) method to the PDF API.
- Added the [ApiChart/RemoveSeria](../usage-api/pdf-api/ApiChart/Methods/RemoveSeria.md) method to the PDF API.
- Added the [ApiChart/SetAxisNumFormat](../usage-api/pdf-api/ApiChart/Methods/SetAxisNumFormat.md) method to the PDF API.
- Added the [ApiChart/SetCategoryName](../usage-api/pdf-api/ApiChart/Methods/SetCategoryName.md) method to the PDF API.
- Added the [ApiChart/SetDataPointFill](../usage-api/pdf-api/ApiChart/Methods/SetDataPointFill.md) method to the PDF API.
- Added the [ApiChart/SetDataPointNumFormat](../usage-api/pdf-api/ApiChart/Methods/SetDataPointNumFormat.md) method to the PDF API.
- Added the [ApiChart/SetDataPointOutLine](../usage-api/pdf-api/ApiChart/Methods/SetDataPointOutLine.md) method to the PDF API.
- Added the [ApiChart/SetHorAxisLabelsFontSize](../usage-api/pdf-api/ApiChart/Methods/SetHorAxisLabelsFontSize.md) method to the PDF API.
- Added the [ApiChart/SetHorAxisMajorTickMark](../usage-api/pdf-api/ApiChart/Methods/SetHorAxisMajorTickMark.md) method to the PDF API.
- Added the [ApiChart/SetHorAxisMinorTickMark](../usage-api/pdf-api/ApiChart/Methods/SetHorAxisMinorTickMark.md) method to the PDF API.
- Added the [ApiChart/SetHorAxisOrientation](../usage-api/pdf-api/ApiChart/Methods/SetHorAxisOrientation.md) method to the PDF API.
- Added the [ApiChart/SetHorAxisTickLabelPosition](../usage-api/pdf-api/ApiChart/Methods/SetHorAxisTickLabelPosition.md) method to the PDF API.
- Added the [ApiChart/SetHorAxisTitle](../usage-api/pdf-api/ApiChart/Methods/SetHorAxisTitle.md) method to the PDF API.
- Added the [ApiChart/SetLegendFill](../usage-api/pdf-api/ApiChart/Methods/SetLegendFill.md) method to the PDF API.
- Added the [ApiChart/SetLegendFontSize](../usage-api/pdf-api/ApiChart/Methods/SetLegendFontSize.md) method to the PDF API.
- Added the [ApiChart/SetLegendOutLine](../usage-api/pdf-api/ApiChart/Methods/SetLegendOutLine.md) method to the PDF API.
- Added the [ApiChart/SetLegendPos](../usage-api/pdf-api/ApiChart/Methods/SetLegendPos.md) method to the PDF API.
- Added the [ApiChart/SetMajorHorizontalGridlines](../usage-api/pdf-api/ApiChart/Methods/SetMajorHorizontalGridlines.md) method to the PDF API.
- Added the [ApiChart/SetMajorVerticalGridlines](../usage-api/pdf-api/ApiChart/Methods/SetMajorVerticalGridlines.md) method to the PDF API.
- Added the [ApiChart/SetMarkerFill](../usage-api/pdf-api/ApiChart/Methods/SetMarkerFill.md) method to the PDF API.
- Added the [ApiChart/SetMarkerOutLine](../usage-api/pdf-api/ApiChart/Methods/SetMarkerOutLine.md) method to the PDF API.
- Added the [ApiChart/SetMinorHorizontalGridlines](../usage-api/pdf-api/ApiChart/Methods/SetMinorHorizontalGridlines.md) method to the PDF API.
- Added the [ApiChart/SetMinorVerticalGridlines](../usage-api/pdf-api/ApiChart/Methods/SetMinorVerticalGridlines.md) method to the PDF API.
- Added the [ApiChart/SetPlotAreaFill](../usage-api/pdf-api/ApiChart/Methods/SetPlotAreaFill.md) method to the PDF API.
- Added the [ApiChart/SetPlotAreaOutLine](../usage-api/pdf-api/ApiChart/Methods/SetPlotAreaOutLine.md) method to the PDF API.
- Added the [ApiChart/SetSeriaName](../usage-api/pdf-api/ApiChart/Methods/SetSeriaName.md) method to the PDF API.
- Added the [ApiChart/SetSeriaNumFormat](../usage-api/pdf-api/ApiChart/Methods/SetSeriaNumFormat.md) method to the PDF API.
- Added the [ApiChart/SetSeriaValues](../usage-api/pdf-api/ApiChart/Methods/SetSeriaValues.md) method to the PDF API.
- Added the [ApiChart/SetSeriesFill](../usage-api/pdf-api/ApiChart/Methods/SetSeriesFill.md) method to the PDF API.
- Added the [ApiChart/SetSeriesOutLine](../usage-api/pdf-api/ApiChart/Methods/SetSeriesOutLine.md) method to the PDF API.
- Added the [ApiChart/SetShowDataLabels](../usage-api/pdf-api/ApiChart/Methods/SetShowDataLabels.md) method to the PDF API.
- Added the [ApiChart/SetShowPointDataLabel](../usage-api/pdf-api/ApiChart/Methods/SetShowPointDataLabel.md) method to the PDF API.
- Added the [ApiChart/SetTitle](../usage-api/pdf-api/ApiChart/Methods/SetTitle.md) method to the PDF API.
- Added the [ApiChart/SetTitleFill](../usage-api/pdf-api/ApiChart/Methods/SetTitleFill.md) method to the PDF API.
- Added the [ApiChart/SetTitleOutLine](../usage-api/pdf-api/ApiChart/Methods/SetTitleOutLine.md) method to the PDF API.
- Added the [ApiChart/SetVerAxisOrientation](../usage-api/pdf-api/ApiChart/Methods/SetVerAxisOrientation.md) method to the PDF API.
- Added the [ApiChart/SetVerAxisTitle](../usage-api/pdf-api/ApiChart/Methods/SetVerAxisTitle.md) method to the PDF API.
- Added the [ApiChart/SetVertAxisLabelsFontSize](../usage-api/pdf-api/ApiChart/Methods/SetVertAxisLabelsFontSize.md) method to the PDF API.
- Added the [ApiChart/SetVertAxisMajorTickMark](../usage-api/pdf-api/ApiChart/Methods/SetVertAxisMajorTickMark.md) method to the PDF API.
- Added the [ApiChart/SetVertAxisMinorTickMark](../usage-api/pdf-api/ApiChart/Methods/SetVertAxisMinorTickMark.md) method to the PDF API.
- Added the [ApiChart/SetVertAxisTickLabelPosition](../usage-api/pdf-api/ApiChart/Methods/SetVertAxisTickLabelPosition.md) method to the PDF API.
- Added the [ApiChart/SetXValues](../usage-api/pdf-api/ApiChart/Methods/SetXValues.md) method to the PDF API.

#### ApiChartSeries methods

- Added the [ApiChartSeries/ChangeChartType](../usage-api/pdf-api/ApiChartSeries/Methods/ChangeChartType.md) method to the PDF API.
- Added the [ApiChartSeries/GetChartType](../usage-api/pdf-api/ApiChartSeries/Methods/GetChartType.md) method to the PDF API.
- Added the [ApiChartSeries/GetClassType](../usage-api/pdf-api/ApiChartSeries/Methods/GetClassType.md) method to the PDF API.

#### ApiCheckboxField methods

- Added the [ApiCheckboxField/AddOption](../usage-api/pdf-api/ApiCheckboxField/Methods/AddOption.md) method to the PDF API.
- Added the [ApiCheckboxField/GetClassType](../usage-api/pdf-api/ApiCheckboxField/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiCheckboxField/IsToggleToOff](../usage-api/pdf-api/ApiCheckboxField/Methods/IsToggleToOff.md) method to the PDF API.
- Added the [ApiCheckboxField/SetToggleToOff](../usage-api/pdf-api/ApiCheckboxField/Methods/SetToggleToOff.md) method to the PDF API.

#### ApiCheckboxWidget methods

- Added the [ApiCheckboxWidget/GetCheckStyle](../usage-api/pdf-api/ApiCheckboxWidget/Methods/GetCheckStyle.md) method to the PDF API.
- Added the [ApiCheckboxWidget/GetClassType](../usage-api/pdf-api/ApiCheckboxWidget/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiCheckboxWidget/GetExportValue](../usage-api/pdf-api/ApiCheckboxWidget/Methods/GetExportValue.md) method to the PDF API.
- Added the [ApiCheckboxWidget/IsChecked](../usage-api/pdf-api/ApiCheckboxWidget/Methods/IsChecked.md) method to the PDF API.
- Added the [ApiCheckboxWidget/IsCheckedByDefault](../usage-api/pdf-api/ApiCheckboxWidget/Methods/IsCheckedByDefault.md) method to the PDF API.
- Added the [ApiCheckboxWidget/SetCheckStyle](../usage-api/pdf-api/ApiCheckboxWidget/Methods/SetCheckStyle.md) method to the PDF API.
- Added the [ApiCheckboxWidget/SetChecked](../usage-api/pdf-api/ApiCheckboxWidget/Methods/SetChecked.md) method to the PDF API.
- Added the [ApiCheckboxWidget/SetCheckedByDefault](../usage-api/pdf-api/ApiCheckboxWidget/Methods/SetCheckedByDefault.md) method to the PDF API.
- Added the [ApiCheckboxWidget/SetExportValue](../usage-api/pdf-api/ApiCheckboxWidget/Methods/SetExportValue.md) method to the PDF API.

#### ApiCircleAnnotation methods

- Added the [ApiCircleAnnotation/GetClassType](../usage-api/pdf-api/ApiCircleAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiCircleAnnotation/GetRectDiff](../usage-api/pdf-api/ApiCircleAnnotation/Methods/GetRectDiff.md) method to the PDF API.
- Added the [ApiCircleAnnotation/SetRectDiff](../usage-api/pdf-api/ApiCircleAnnotation/Methods/SetRectDiff.md) method to the PDF API.

#### ApiColor methods

- Added the [ApiColor/FromJSON](../usage-api/pdf-api/ApiColor/Methods/FromJSON.md) method to the PDF API.
- Added the [ApiColor/GetClassType](../usage-api/pdf-api/ApiColor/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiColor/GetHex](../usage-api/pdf-api/ApiColor/Methods/GetHex.md) method to the PDF API.
- Added the [ApiColor/GetRGB](../usage-api/pdf-api/ApiColor/Methods/GetRGB.md) method to the PDF API.
- Added the [ApiColor/ToJSON](../usage-api/pdf-api/ApiColor/Methods/ToJSON.md) method to the PDF API.

#### ApiComboboxField methods

- Added the [ApiComboboxField/AddOption](../usage-api/pdf-api/ApiComboboxField/Methods/AddOption.md) method to the PDF API.
- Added the [ApiComboboxField/ClearFormat](../usage-api/pdf-api/ApiComboboxField/Methods/ClearFormat.md) method to the PDF API.
- Added the [ApiComboboxField/GetClassType](../usage-api/pdf-api/ApiComboboxField/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiComboboxField/GetOption](../usage-api/pdf-api/ApiComboboxField/Methods/GetOption.md) method to the PDF API.
- Added the [ApiComboboxField/GetOptions](../usage-api/pdf-api/ApiComboboxField/Methods/GetOptions.md) method to the PDF API.
- Added the [ApiComboboxField/GetValueIndexes](../usage-api/pdf-api/ApiComboboxField/Methods/GetValueIndexes.md) method to the PDF API.
- Added the [ApiComboboxField/IsCommitOnSelChange](../usage-api/pdf-api/ApiComboboxField/Methods/IsCommitOnSelChange.md) method to the PDF API.
- Added the [ApiComboboxField/IsEditable](../usage-api/pdf-api/ApiComboboxField/Methods/IsEditable.md) method to the PDF API.
- Added the [ApiComboboxField/MoveOption](../usage-api/pdf-api/ApiComboboxField/Methods/MoveOption.md) method to the PDF API.
- Added the [ApiComboboxField/RemoveOption](../usage-api/pdf-api/ApiComboboxField/Methods/RemoveOption.md) method to the PDF API.
- Added the [ApiComboboxField/SetCommitOnSelChange](../usage-api/pdf-api/ApiComboboxField/Methods/SetCommitOnSelChange.md) method to the PDF API.
- Added the [ApiComboboxField/SetDateFormat](../usage-api/pdf-api/ApiComboboxField/Methods/SetDateFormat.md) method to the PDF API.
- Added the [ApiComboboxField/SetEditable](../usage-api/pdf-api/ApiComboboxField/Methods/SetEditable.md) method to the PDF API.
- Added the [ApiComboboxField/SetMask](../usage-api/pdf-api/ApiComboboxField/Methods/SetMask.md) method to the PDF API.
- Added the [ApiComboboxField/SetNumberFormat](../usage-api/pdf-api/ApiComboboxField/Methods/SetNumberFormat.md) method to the PDF API.
- Added the [ApiComboboxField/SetPercentageFormat](../usage-api/pdf-api/ApiComboboxField/Methods/SetPercentageFormat.md) method to the PDF API.
- Added the [ApiComboboxField/SetRegularExp](../usage-api/pdf-api/ApiComboboxField/Methods/SetRegularExp.md) method to the PDF API.
- Added the [ApiComboboxField/SetSpecialFormat](../usage-api/pdf-api/ApiComboboxField/Methods/SetSpecialFormat.md) method to the PDF API.
- Added the [ApiComboboxField/SetTimeFormat](../usage-api/pdf-api/ApiComboboxField/Methods/SetTimeFormat.md) method to the PDF API.
- Added the [ApiComboboxField/SetValidateRange](../usage-api/pdf-api/ApiComboboxField/Methods/SetValidateRange.md) method to the PDF API.
- Added the [ApiComboboxField/SetValueIndexes](../usage-api/pdf-api/ApiComboboxField/Methods/SetValueIndexes.md) method to the PDF API.

#### ApiDocument methods

- Added the [ApiDocument/AddPage](../usage-api/pdf-api/ApiDocument/Methods/AddPage.md) method to the PDF API.
- Added the [ApiDocument/ApplyRedact](../usage-api/pdf-api/ApiDocument/Methods/ApplyRedact.md) method to the PDF API.
- Added the [ApiDocument/GetAllFields](../usage-api/pdf-api/ApiDocument/Methods/GetAllFields.md) method to the PDF API.
- Added the [ApiDocument/GetClassType](../usage-api/pdf-api/ApiDocument/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiDocument/GetFieldByName](../usage-api/pdf-api/ApiDocument/Methods/GetFieldByName.md) method to the PDF API.
- Added the [ApiDocument/GetPage](../usage-api/pdf-api/ApiDocument/Methods/GetPage.md) method to the PDF API.
- Added the [ApiDocument/GetPagesCount](../usage-api/pdf-api/ApiDocument/Methods/GetPagesCount.md) method to the PDF API.
- Added the [ApiDocument/RemovePage](../usage-api/pdf-api/ApiDocument/Methods/RemovePage.md) method to the PDF API.
- Added the [ApiDocument/SearchAndRedact](../usage-api/pdf-api/ApiDocument/Methods/SearchAndRedact.md) method to the PDF API.

#### ApiDocumentContent methods

- Added the [ApiDocumentContent/AddElement](../usage-api/pdf-api/ApiDocumentContent/Methods/AddElement.md) method to the PDF API.
- Added the [ApiDocumentContent/GetAllParagraphs](../usage-api/pdf-api/ApiDocumentContent/Methods/GetAllParagraphs.md) method to the PDF API.
- Added the [ApiDocumentContent/GetClassType](../usage-api/pdf-api/ApiDocumentContent/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiDocumentContent/GetCurrentParagraph](../usage-api/pdf-api/ApiDocumentContent/Methods/GetCurrentParagraph.md) method to the PDF API.
- Added the [ApiDocumentContent/GetCurrentRun](../usage-api/pdf-api/ApiDocumentContent/Methods/GetCurrentRun.md) method to the PDF API.
- Added the [ApiDocumentContent/GetElement](../usage-api/pdf-api/ApiDocumentContent/Methods/GetElement.md) method to the PDF API.
- Added the [ApiDocumentContent/GetElementsCount](../usage-api/pdf-api/ApiDocumentContent/Methods/GetElementsCount.md) method to the PDF API.
- Added the [ApiDocumentContent/GetInternalId](../usage-api/pdf-api/ApiDocumentContent/Methods/GetInternalId.md) method to the PDF API.
- Added the [ApiDocumentContent/GetText](../usage-api/pdf-api/ApiDocumentContent/Methods/GetText.md) method to the PDF API.
- Added the [ApiDocumentContent/Push](../usage-api/pdf-api/ApiDocumentContent/Methods/Push.md) method to the PDF API.
- Added the [ApiDocumentContent/RemoveAllElements](../usage-api/pdf-api/ApiDocumentContent/Methods/RemoveAllElements.md) method to the PDF API.
- Added the [ApiDocumentContent/RemoveElement](../usage-api/pdf-api/ApiDocumentContent/Methods/RemoveElement.md) method to the PDF API.

#### ApiDrawing methods

- Added the [ApiDrawing/Copy](../usage-api/pdf-api/ApiDrawing/Methods/Copy.md) method to the PDF API.
- Added the [ApiDrawing/Delete](../usage-api/pdf-api/ApiDrawing/Methods/Delete.md) method to the PDF API.
- Added the [ApiDrawing/GetClassType](../usage-api/pdf-api/ApiDrawing/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiDrawing/GetHeight](../usage-api/pdf-api/ApiDrawing/Methods/GetHeight.md) method to the PDF API.
- Added the [ApiDrawing/GetParentPage](../usage-api/pdf-api/ApiDrawing/Methods/GetParentPage.md) method to the PDF API.
- Added the [ApiDrawing/GetPosX](../usage-api/pdf-api/ApiDrawing/Methods/GetPosX.md) method to the PDF API.
- Added the [ApiDrawing/GetPosY](../usage-api/pdf-api/ApiDrawing/Methods/GetPosY.md) method to the PDF API.
- Added the [ApiDrawing/GetRotation](../usage-api/pdf-api/ApiDrawing/Methods/GetRotation.md) method to the PDF API.
- Added the [ApiDrawing/GetWidth](../usage-api/pdf-api/ApiDrawing/Methods/GetWidth.md) method to the PDF API.
- Added the [ApiDrawing/Select](../usage-api/pdf-api/ApiDrawing/Methods/Select.md) method to the PDF API.
- Added the [ApiDrawing/SetPosX](../usage-api/pdf-api/ApiDrawing/Methods/SetPosX.md) method to the PDF API.
- Added the [ApiDrawing/SetPosY](../usage-api/pdf-api/ApiDrawing/Methods/SetPosY.md) method to the PDF API.
- Added the [ApiDrawing/SetPosition](../usage-api/pdf-api/ApiDrawing/Methods/SetPosition.md) method to the PDF API.
- Added the [ApiDrawing/SetRotation](../usage-api/pdf-api/ApiDrawing/Methods/SetRotation.md) method to the PDF API.
- Added the [ApiDrawing/SetSize](../usage-api/pdf-api/ApiDrawing/Methods/SetSize.md) method to the PDF API.

#### ApiFill methods

- Added the [ApiFill/GetClassType](../usage-api/pdf-api/ApiFill/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiFill/GetType](../usage-api/pdf-api/ApiFill/Methods/GetType.md) method to the PDF API.

#### ApiFreeTextAnnotation methods

- Added the [ApiFreeTextAnnotation/GetCallout](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/GetCallout.md) method to the PDF API.
- Added the [ApiFreeTextAnnotation/GetClassType](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiFreeTextAnnotation/GetContent](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/GetContent.md) method to the PDF API.
- Added the [ApiFreeTextAnnotation/GetIntent](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/GetIntent.md) method to the PDF API.
- Added the [ApiFreeTextAnnotation/GetRectDiff](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/GetRectDiff.md) method to the PDF API.
- Added the [ApiFreeTextAnnotation/SetCallout](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/SetCallout.md) method to the PDF API.
- Added the [ApiFreeTextAnnotation/SetIntent](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/SetIntent.md) method to the PDF API.
- Added the [ApiFreeTextAnnotation/SetRectDiff](../usage-api/pdf-api/ApiFreeTextAnnotation/Methods/SetRectDiff.md) method to the PDF API.

#### ApiGeometry methods

- Added the [ApiGeometry/AddAdj](../usage-api/pdf-api/ApiGeometry/Methods/AddAdj.md) method to the PDF API.
- Added the [ApiGeometry/AddConnectionPoint](../usage-api/pdf-api/ApiGeometry/Methods/AddConnectionPoint.md) method to the PDF API.
- Added the [ApiGeometry/AddGuide](../usage-api/pdf-api/ApiGeometry/Methods/AddGuide.md) method to the PDF API.
- Added the [ApiGeometry/AddPath](../usage-api/pdf-api/ApiGeometry/Methods/AddPath.md) method to the PDF API.
- Added the [ApiGeometry/GetAdjValue](../usage-api/pdf-api/ApiGeometry/Methods/GetAdjValue.md) method to the PDF API.
- Added the [ApiGeometry/GetPath](../usage-api/pdf-api/ApiGeometry/Methods/GetPath.md) method to the PDF API.
- Added the [ApiGeometry/GetPathCount](../usage-api/pdf-api/ApiGeometry/Methods/GetPathCount.md) method to the PDF API.
- Added the [ApiGeometry/GetPaths](../usage-api/pdf-api/ApiGeometry/Methods/GetPaths.md) method to the PDF API.
- Added the [ApiGeometry/GetPreset](../usage-api/pdf-api/ApiGeometry/Methods/GetPreset.md) method to the PDF API.
- Added the [ApiGeometry/IsCustom](../usage-api/pdf-api/ApiGeometry/Methods/IsCustom.md) method to the PDF API.
- Added the [ApiGeometry/SetAdjValue](../usage-api/pdf-api/ApiGeometry/Methods/SetAdjValue.md) method to the PDF API.
- Added the [ApiGeometry/SetTextRect](../usage-api/pdf-api/ApiGeometry/Methods/SetTextRect.md) method to the PDF API.

#### ApiGradientStop methods

- Added the [ApiGradientStop/GetClassType](../usage-api/pdf-api/ApiGradientStop/Methods/GetClassType.md) method to the PDF API.

#### ApiGroup methods

- Added the [ApiGroup/GetClassType](../usage-api/pdf-api/ApiGroup/Methods/GetClassType.md) method to the PDF API.

#### ApiHighlightAnnotation methods

- Added the [ApiHighlightAnnotation/GetClassType](../usage-api/pdf-api/ApiHighlightAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiHighlightAnnotation/GetQuads](../usage-api/pdf-api/ApiHighlightAnnotation/Methods/GetQuads.md) method to the PDF API.
- Added the [ApiHighlightAnnotation/SetQuads](../usage-api/pdf-api/ApiHighlightAnnotation/Methods/SetQuads.md) method to the PDF API.

#### ApiHyperlink methods

- Added the [ApiHyperlink/GetClassType](../usage-api/pdf-api/ApiHyperlink/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiHyperlink/GetElement](../usage-api/pdf-api/ApiHyperlink/Methods/GetElement.md) method to the PDF API.
- Added the [ApiHyperlink/GetElementsCount](../usage-api/pdf-api/ApiHyperlink/Methods/GetElementsCount.md) method to the PDF API.
- Added the [ApiHyperlink/GetLinkedText](../usage-api/pdf-api/ApiHyperlink/Methods/GetLinkedText.md) method to the PDF API.
- Added the [ApiHyperlink/GetScreenTipText](../usage-api/pdf-api/ApiHyperlink/Methods/GetScreenTipText.md) method to the PDF API.
- Added the [ApiHyperlink/SetLink](../usage-api/pdf-api/ApiHyperlink/Methods/SetLink.md) method to the PDF API.
- Added the [ApiHyperlink/SetScreenTipText](../usage-api/pdf-api/ApiHyperlink/Methods/SetScreenTipText.md) method to the PDF API.

#### ApiImage methods

- Added the [ApiImage/GetClassType](../usage-api/pdf-api/ApiImage/Methods/GetClassType.md) method to the PDF API.

#### ApiInkAnnotation methods

- Added the [ApiInkAnnotation/GetClassType](../usage-api/pdf-api/ApiInkAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiInkAnnotation/GetPathList](../usage-api/pdf-api/ApiInkAnnotation/Methods/GetPathList.md) method to the PDF API.
- Added the [ApiInkAnnotation/SetPathList](../usage-api/pdf-api/ApiInkAnnotation/Methods/SetPathList.md) method to the PDF API.

#### ApiLineAnnotation methods

- Added the [ApiLineAnnotation/GetClassType](../usage-api/pdf-api/ApiLineAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiLineAnnotation/GetEndPoint](../usage-api/pdf-api/ApiLineAnnotation/Methods/GetEndPoint.md) method to the PDF API.
- Added the [ApiLineAnnotation/GetEndStyle](../usage-api/pdf-api/ApiLineAnnotation/Methods/GetEndStyle.md) method to the PDF API.
- Added the [ApiLineAnnotation/GetStartPoint](../usage-api/pdf-api/ApiLineAnnotation/Methods/GetStartPoint.md) method to the PDF API.
- Added the [ApiLineAnnotation/GetStartStyle](../usage-api/pdf-api/ApiLineAnnotation/Methods/GetStartStyle.md) method to the PDF API.
- Added the [ApiLineAnnotation/SetEndPoint](../usage-api/pdf-api/ApiLineAnnotation/Methods/SetEndPoint.md) method to the PDF API.
- Added the [ApiLineAnnotation/SetEndStyle](../usage-api/pdf-api/ApiLineAnnotation/Methods/SetEndStyle.md) method to the PDF API.
- Added the [ApiLineAnnotation/SetStartPoint](../usage-api/pdf-api/ApiLineAnnotation/Methods/SetStartPoint.md) method to the PDF API.
- Added the [ApiLineAnnotation/SetStartStyle](../usage-api/pdf-api/ApiLineAnnotation/Methods/SetStartStyle.md) method to the PDF API.

#### ApiListboxField methods

- Added the [ApiListboxField/AddOption](../usage-api/pdf-api/ApiListboxField/Methods/AddOption.md) method to the PDF API.
- Added the [ApiListboxField/GetClassType](../usage-api/pdf-api/ApiListboxField/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiListboxField/GetOption](../usage-api/pdf-api/ApiListboxField/Methods/GetOption.md) method to the PDF API.
- Added the [ApiListboxField/GetOptions](../usage-api/pdf-api/ApiListboxField/Methods/GetOptions.md) method to the PDF API.
- Added the [ApiListboxField/GetValueIndexes](../usage-api/pdf-api/ApiListboxField/Methods/GetValueIndexes.md) method to the PDF API.
- Added the [ApiListboxField/IsCommitOnSelChange](../usage-api/pdf-api/ApiListboxField/Methods/IsCommitOnSelChange.md) method to the PDF API.
- Added the [ApiListboxField/IsMultipleSelection](../usage-api/pdf-api/ApiListboxField/Methods/IsMultipleSelection.md) method to the PDF API.
- Added the [ApiListboxField/MoveOption](../usage-api/pdf-api/ApiListboxField/Methods/MoveOption.md) method to the PDF API.
- Added the [ApiListboxField/RemoveOption](../usage-api/pdf-api/ApiListboxField/Methods/RemoveOption.md) method to the PDF API.
- Added the [ApiListboxField/SetCommitOnSelChange](../usage-api/pdf-api/ApiListboxField/Methods/SetCommitOnSelChange.md) method to the PDF API.
- Added the [ApiListboxField/SetMultipleSelection](../usage-api/pdf-api/ApiListboxField/Methods/SetMultipleSelection.md) method to the PDF API.
- Added the [ApiListboxField/SetValueIndexes](../usage-api/pdf-api/ApiListboxField/Methods/SetValueIndexes.md) method to the PDF API.

#### ApiPage methods

- Added the [ApiPage/AddObject](../usage-api/pdf-api/ApiPage/Methods/AddObject.md) method to the PDF API.
- Added the [ApiPage/GetAllAnnots](../usage-api/pdf-api/ApiPage/Methods/GetAllAnnots.md) method to the PDF API.
- Added the [ApiPage/GetAllDrawings](../usage-api/pdf-api/ApiPage/Methods/GetAllDrawings.md) method to the PDF API.
- Added the [ApiPage/GetAllWidgets](../usage-api/pdf-api/ApiPage/Methods/GetAllWidgets.md) method to the PDF API.
- Added the [ApiPage/GetClassType](../usage-api/pdf-api/ApiPage/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiPage/GetIndex](../usage-api/pdf-api/ApiPage/Methods/GetIndex.md) method to the PDF API.
- Added the [ApiPage/GetRotation](../usage-api/pdf-api/ApiPage/Methods/GetRotation.md) method to the PDF API.
- Added the [ApiPage/GetSelectedText](../usage-api/pdf-api/ApiPage/Methods/GetSelectedText.md) method to the PDF API.
- Added the [ApiPage/GetSelectionQuads](../usage-api/pdf-api/ApiPage/Methods/GetSelectionQuads.md) method to the PDF API.
- Added the [ApiPage/RecognizeContent](../usage-api/pdf-api/ApiPage/Methods/RecognizeContent.md) method to the PDF API.
- Added the [ApiPage/Search](../usage-api/pdf-api/ApiPage/Methods/Search.md) method to the PDF API.
- Added the [ApiPage/SetRotation](../usage-api/pdf-api/ApiPage/Methods/SetRotation.md) method to the PDF API.
- Added the [ApiPage/SetSelection](../usage-api/pdf-api/ApiPage/Methods/SetSelection.md) method to the PDF API.

#### ApiParaPr methods

- Added the [ApiParaPr/GetClassType](../usage-api/pdf-api/ApiParaPr/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiParaPr/GetIndFirstLine](../usage-api/pdf-api/ApiParaPr/Methods/GetIndFirstLine.md) method to the PDF API.
- Added the [ApiParaPr/GetIndLeft](../usage-api/pdf-api/ApiParaPr/Methods/GetIndLeft.md) method to the PDF API.
- Added the [ApiParaPr/GetIndRight](../usage-api/pdf-api/ApiParaPr/Methods/GetIndRight.md) method to the PDF API.
- Added the [ApiParaPr/GetJc](../usage-api/pdf-api/ApiParaPr/Methods/GetJc.md) method to the PDF API.
- Added the [ApiParaPr/GetOutlineLvl](../usage-api/pdf-api/ApiParaPr/Methods/GetOutlineLvl.md) method to the PDF API.
- Added the [ApiParaPr/GetSpacingAfter](../usage-api/pdf-api/ApiParaPr/Methods/GetSpacingAfter.md) method to the PDF API.
- Added the [ApiParaPr/GetSpacingBefore](../usage-api/pdf-api/ApiParaPr/Methods/GetSpacingBefore.md) method to the PDF API.
- Added the [ApiParaPr/GetSpacingLineRule](../usage-api/pdf-api/ApiParaPr/Methods/GetSpacingLineRule.md) method to the PDF API.
- Added the [ApiParaPr/GetSpacingLineValue](../usage-api/pdf-api/ApiParaPr/Methods/GetSpacingLineValue.md) method to the PDF API.
- Added the [ApiParaPr/SetBullet](../usage-api/pdf-api/ApiParaPr/Methods/SetBullet.md) method to the PDF API.
- Added the [ApiParaPr/SetIndFirstLine](../usage-api/pdf-api/ApiParaPr/Methods/SetIndFirstLine.md) method to the PDF API.
- Added the [ApiParaPr/SetIndLeft](../usage-api/pdf-api/ApiParaPr/Methods/SetIndLeft.md) method to the PDF API.
- Added the [ApiParaPr/SetIndRight](../usage-api/pdf-api/ApiParaPr/Methods/SetIndRight.md) method to the PDF API.
- Added the [ApiParaPr/SetJc](../usage-api/pdf-api/ApiParaPr/Methods/SetJc.md) method to the PDF API.
- Added the [ApiParaPr/SetOutlineLvl](../usage-api/pdf-api/ApiParaPr/Methods/SetOutlineLvl.md) method to the PDF API.
- Added the [ApiParaPr/SetSpacingAfter](../usage-api/pdf-api/ApiParaPr/Methods/SetSpacingAfter.md) method to the PDF API.
- Added the [ApiParaPr/SetSpacingBefore](../usage-api/pdf-api/ApiParaPr/Methods/SetSpacingBefore.md) method to the PDF API.
- Added the [ApiParaPr/SetSpacingLine](../usage-api/pdf-api/ApiParaPr/Methods/SetSpacingLine.md) method to the PDF API.
- Added the [ApiParaPr/SetTabs](../usage-api/pdf-api/ApiParaPr/Methods/SetTabs.md) method to the PDF API.

#### ApiParagraph methods

- Added the [ApiParagraph/AddElement](../usage-api/pdf-api/ApiParagraph/Methods/AddElement.md) method to the PDF API.
- Added the [ApiParagraph/AddLineBreak](../usage-api/pdf-api/ApiParagraph/Methods/AddLineBreak.md) method to the PDF API.
- Added the [ApiParagraph/AddTabStop](../usage-api/pdf-api/ApiParagraph/Methods/AddTabStop.md) method to the PDF API.
- Added the [ApiParagraph/AddText](../usage-api/pdf-api/ApiParagraph/Methods/AddText.md) method to the PDF API.
- Added the [ApiParagraph/Copy](../usage-api/pdf-api/ApiParagraph/Methods/Copy.md) method to the PDF API.
- Added the [ApiParagraph/Delete](../usage-api/pdf-api/ApiParagraph/Methods/Delete.md) method to the PDF API.
- Added the [ApiParagraph/GetClassType](../usage-api/pdf-api/ApiParagraph/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiParagraph/GetElement](../usage-api/pdf-api/ApiParagraph/Methods/GetElement.md) method to the PDF API.
- Added the [ApiParagraph/GetElementsCount](../usage-api/pdf-api/ApiParagraph/Methods/GetElementsCount.md) method to the PDF API.
- Added the [ApiParagraph/GetFontNames](../usage-api/pdf-api/ApiParagraph/Methods/GetFontNames.md) method to the PDF API.
- Added the [ApiParagraph/GetIndFirstLine](../usage-api/pdf-api/ApiParagraph/Methods/GetIndFirstLine.md) method to the PDF API.
- Added the [ApiParagraph/GetIndLeft](../usage-api/pdf-api/ApiParagraph/Methods/GetIndLeft.md) method to the PDF API.
- Added the [ApiParagraph/GetIndRight](../usage-api/pdf-api/ApiParagraph/Methods/GetIndRight.md) method to the PDF API.
- Added the [ApiParagraph/GetInternalId](../usage-api/pdf-api/ApiParagraph/Methods/GetInternalId.md) method to the PDF API.
- Added the [ApiParagraph/GetJc](../usage-api/pdf-api/ApiParagraph/Methods/GetJc.md) method to the PDF API.
- Added the [ApiParagraph/GetLastRunWithText](../usage-api/pdf-api/ApiParagraph/Methods/GetLastRunWithText.md) method to the PDF API.
- Added the [ApiParagraph/GetNext](../usage-api/pdf-api/ApiParagraph/Methods/GetNext.md) method to the PDF API.
- Added the [ApiParagraph/GetOutlineLvl](../usage-api/pdf-api/ApiParagraph/Methods/GetOutlineLvl.md) method to the PDF API.
- Added the [ApiParagraph/GetParaPr](../usage-api/pdf-api/ApiParagraph/Methods/GetParaPr.md) method to the PDF API.
- Added the [ApiParagraph/GetPrevious](../usage-api/pdf-api/ApiParagraph/Methods/GetPrevious.md) method to the PDF API.
- Added the [ApiParagraph/GetSpacingAfter](../usage-api/pdf-api/ApiParagraph/Methods/GetSpacingAfter.md) method to the PDF API.
- Added the [ApiParagraph/GetSpacingBefore](../usage-api/pdf-api/ApiParagraph/Methods/GetSpacingBefore.md) method to the PDF API.
- Added the [ApiParagraph/GetSpacingLineRule](../usage-api/pdf-api/ApiParagraph/Methods/GetSpacingLineRule.md) method to the PDF API.
- Added the [ApiParagraph/GetSpacingLineValue](../usage-api/pdf-api/ApiParagraph/Methods/GetSpacingLineValue.md) method to the PDF API.
- Added the [ApiParagraph/InsertParagraph](../usage-api/pdf-api/ApiParagraph/Methods/InsertParagraph.md) method to the PDF API.
- Added the [ApiParagraph/Last](../usage-api/pdf-api/ApiParagraph/Methods/Last.md) method to the PDF API.
- Added the [ApiParagraph/Push](../usage-api/pdf-api/ApiParagraph/Methods/Push.md) method to the PDF API.
- Added the [ApiParagraph/RemoveAllElements](../usage-api/pdf-api/ApiParagraph/Methods/RemoveAllElements.md) method to the PDF API.
- Added the [ApiParagraph/RemoveElement](../usage-api/pdf-api/ApiParagraph/Methods/RemoveElement.md) method to the PDF API.
- Added the [ApiParagraph/Select](../usage-api/pdf-api/ApiParagraph/Methods/Select.md) method to the PDF API.
- Added the [ApiParagraph/SetBold](../usage-api/pdf-api/ApiParagraph/Methods/SetBold.md) method to the PDF API.
- Added the [ApiParagraph/SetBullet](../usage-api/pdf-api/ApiParagraph/Methods/SetBullet.md) method to the PDF API.
- Added the [ApiParagraph/SetCaps](../usage-api/pdf-api/ApiParagraph/Methods/SetCaps.md) method to the PDF API.
- Added the [ApiParagraph/SetDoubleStrikeout](../usage-api/pdf-api/ApiParagraph/Methods/SetDoubleStrikeout.md) method to the PDF API.
- Added the [ApiParagraph/SetFontFamily](../usage-api/pdf-api/ApiParagraph/Methods/SetFontFamily.md) method to the PDF API.
- Added the [ApiParagraph/SetFontSize](../usage-api/pdf-api/ApiParagraph/Methods/SetFontSize.md) method to the PDF API.
- Added the [ApiParagraph/SetHighlight](../usage-api/pdf-api/ApiParagraph/Methods/SetHighlight.md) method to the PDF API.
- Added the [ApiParagraph/SetIndFirstLine](../usage-api/pdf-api/ApiParagraph/Methods/SetIndFirstLine.md) method to the PDF API.
- Added the [ApiParagraph/SetIndLeft](../usage-api/pdf-api/ApiParagraph/Methods/SetIndLeft.md) method to the PDF API.
- Added the [ApiParagraph/SetIndRight](../usage-api/pdf-api/ApiParagraph/Methods/SetIndRight.md) method to the PDF API.
- Added the [ApiParagraph/SetItalic](../usage-api/pdf-api/ApiParagraph/Methods/SetItalic.md) method to the PDF API.
- Added the [ApiParagraph/SetJc](../usage-api/pdf-api/ApiParagraph/Methods/SetJc.md) method to the PDF API.
- Added the [ApiParagraph/SetOutlineLvl](../usage-api/pdf-api/ApiParagraph/Methods/SetOutlineLvl.md) method to the PDF API.
- Added the [ApiParagraph/SetSmallCaps](../usage-api/pdf-api/ApiParagraph/Methods/SetSmallCaps.md) method to the PDF API.
- Added the [ApiParagraph/SetSpacing](../usage-api/pdf-api/ApiParagraph/Methods/SetSpacing.md) method to the PDF API.
- Added the [ApiParagraph/SetSpacingAfter](../usage-api/pdf-api/ApiParagraph/Methods/SetSpacingAfter.md) method to the PDF API.
- Added the [ApiParagraph/SetSpacingBefore](../usage-api/pdf-api/ApiParagraph/Methods/SetSpacingBefore.md) method to the PDF API.
- Added the [ApiParagraph/SetSpacingLine](../usage-api/pdf-api/ApiParagraph/Methods/SetSpacingLine.md) method to the PDF API.
- Added the [ApiParagraph/SetStrikeout](../usage-api/pdf-api/ApiParagraph/Methods/SetStrikeout.md) method to the PDF API.
- Added the [ApiParagraph/SetTabs](../usage-api/pdf-api/ApiParagraph/Methods/SetTabs.md) method to the PDF API.
- Added the [ApiParagraph/SetTextPr](../usage-api/pdf-api/ApiParagraph/Methods/SetTextPr.md) method to the PDF API.
- Added the [ApiParagraph/SetUnderline](../usage-api/pdf-api/ApiParagraph/Methods/SetUnderline.md) method to the PDF API.
- Added the [ApiParagraph/ToJSON](../usage-api/pdf-api/ApiParagraph/Methods/ToJSON.md) method to the PDF API.

#### ApiPath methods

- Added the [ApiPath/ArcTo](../usage-api/pdf-api/ApiPath/Methods/ArcTo.md) method to the PDF API.
- Added the [ApiPath/Close](../usage-api/pdf-api/ApiPath/Methods/Close.md) method to the PDF API.
- Added the [ApiPath/CubicBezTo](../usage-api/pdf-api/ApiPath/Methods/CubicBezTo.md) method to the PDF API.
- Added the [ApiPath/GetCommand](../usage-api/pdf-api/ApiPath/Methods/GetCommand.md) method to the PDF API.
- Added the [ApiPath/GetCommandCount](../usage-api/pdf-api/ApiPath/Methods/GetCommandCount.md) method to the PDF API.
- Added the [ApiPath/GetCommands](../usage-api/pdf-api/ApiPath/Methods/GetCommands.md) method to the PDF API.
- Added the [ApiPath/GetFill](../usage-api/pdf-api/ApiPath/Methods/GetFill.md) method to the PDF API.
- Added the [ApiPath/GetHeight](../usage-api/pdf-api/ApiPath/Methods/GetHeight.md) method to the PDF API.
- Added the [ApiPath/GetStroke](../usage-api/pdf-api/ApiPath/Methods/GetStroke.md) method to the PDF API.
- Added the [ApiPath/GetWidth](../usage-api/pdf-api/ApiPath/Methods/GetWidth.md) method to the PDF API.
- Added the [ApiPath/LineTo](../usage-api/pdf-api/ApiPath/Methods/LineTo.md) method to the PDF API.
- Added the [ApiPath/MoveTo](../usage-api/pdf-api/ApiPath/Methods/MoveTo.md) method to the PDF API.
- Added the [ApiPath/QuadBezTo](../usage-api/pdf-api/ApiPath/Methods/QuadBezTo.md) method to the PDF API.
- Added the [ApiPath/SetFill](../usage-api/pdf-api/ApiPath/Methods/SetFill.md) method to the PDF API.
- Added the [ApiPath/SetHeight](../usage-api/pdf-api/ApiPath/Methods/SetHeight.md) method to the PDF API.
- Added the [ApiPath/SetStroke](../usage-api/pdf-api/ApiPath/Methods/SetStroke.md) method to the PDF API.
- Added the [ApiPath/SetWidth](../usage-api/pdf-api/ApiPath/Methods/SetWidth.md) method to the PDF API.

#### ApiPathCommand methods

- Added the [ApiPathCommand/GetHR](../usage-api/pdf-api/ApiPathCommand/Methods/GetHR.md) method to the PDF API.
- Added the [ApiPathCommand/GetStartAngle](../usage-api/pdf-api/ApiPathCommand/Methods/GetStartAngle.md) method to the PDF API.
- Added the [ApiPathCommand/GetSweepAngle](../usage-api/pdf-api/ApiPathCommand/Methods/GetSweepAngle.md) method to the PDF API.
- Added the [ApiPathCommand/GetType](../usage-api/pdf-api/ApiPathCommand/Methods/GetType.md) method to the PDF API.
- Added the [ApiPathCommand/GetWR](../usage-api/pdf-api/ApiPathCommand/Methods/GetWR.md) method to the PDF API.
- Added the [ApiPathCommand/GetX](../usage-api/pdf-api/ApiPathCommand/Methods/GetX.md) method to the PDF API.
- Added the [ApiPathCommand/GetX0](../usage-api/pdf-api/ApiPathCommand/Methods/GetX0.md) method to the PDF API.
- Added the [ApiPathCommand/GetX1](../usage-api/pdf-api/ApiPathCommand/Methods/GetX1.md) method to the PDF API.
- Added the [ApiPathCommand/GetX2](../usage-api/pdf-api/ApiPathCommand/Methods/GetX2.md) method to the PDF API.
- Added the [ApiPathCommand/GetY](../usage-api/pdf-api/ApiPathCommand/Methods/GetY.md) method to the PDF API.
- Added the [ApiPathCommand/GetY0](../usage-api/pdf-api/ApiPathCommand/Methods/GetY0.md) method to the PDF API.
- Added the [ApiPathCommand/GetY1](../usage-api/pdf-api/ApiPathCommand/Methods/GetY1.md) method to the PDF API.
- Added the [ApiPathCommand/GetY2](../usage-api/pdf-api/ApiPathCommand/Methods/GetY2.md) method to the PDF API.

#### ApiPolyLineAnnotation methods

- Added the [ApiPolyLineAnnotation/GetClassType](../usage-api/pdf-api/ApiPolyLineAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiPolyLineAnnotation/GetEndStyle](../usage-api/pdf-api/ApiPolyLineAnnotation/Methods/GetEndStyle.md) method to the PDF API.
- Added the [ApiPolyLineAnnotation/GetStartStyle](../usage-api/pdf-api/ApiPolyLineAnnotation/Methods/GetStartStyle.md) method to the PDF API.
- Added the [ApiPolyLineAnnotation/GetVertices](../usage-api/pdf-api/ApiPolyLineAnnotation/Methods/GetVertices.md) method to the PDF API.
- Added the [ApiPolyLineAnnotation/SetEndStyle](../usage-api/pdf-api/ApiPolyLineAnnotation/Methods/SetEndStyle.md) method to the PDF API.
- Added the [ApiPolyLineAnnotation/SetStartStyle](../usage-api/pdf-api/ApiPolyLineAnnotation/Methods/SetStartStyle.md) method to the PDF API.
- Added the [ApiPolyLineAnnotation/SetVertices](../usage-api/pdf-api/ApiPolyLineAnnotation/Methods/SetVertices.md) method to the PDF API.

#### ApiPolygonAnnotation methods

- Added the [ApiPolygonAnnotation/GetClassType](../usage-api/pdf-api/ApiPolygonAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiPolygonAnnotation/GetVertices](../usage-api/pdf-api/ApiPolygonAnnotation/Methods/GetVertices.md) method to the PDF API.
- Added the [ApiPolygonAnnotation/SetVertices](../usage-api/pdf-api/ApiPolygonAnnotation/Methods/SetVertices.md) method to the PDF API.

#### ApiPresetColor methods

- Added the [ApiPresetColor/GetClassType](../usage-api/pdf-api/ApiPresetColor/Methods/GetClassType.md) method to the PDF API.

#### ApiRGBColor methods

- Added the [ApiRGBColor/GetClassType](../usage-api/pdf-api/ApiRGBColor/Methods/GetClassType.md) method to the PDF API.

#### ApiRadiobuttonField methods

- Added the [ApiRadiobuttonField/AddOption](../usage-api/pdf-api/ApiRadiobuttonField/Methods/AddOption.md) method to the PDF API.
- Added the [ApiRadiobuttonField/GetClassType](../usage-api/pdf-api/ApiRadiobuttonField/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiRadiobuttonField/IsCheckInUnison](../usage-api/pdf-api/ApiRadiobuttonField/Methods/IsCheckInUnison.md) method to the PDF API.
- Added the [ApiRadiobuttonField/IsToggleToOff](../usage-api/pdf-api/ApiRadiobuttonField/Methods/IsToggleToOff.md) method to the PDF API.
- Added the [ApiRadiobuttonField/SetCheckInUnison](../usage-api/pdf-api/ApiRadiobuttonField/Methods/SetCheckInUnison.md) method to the PDF API.
- Added the [ApiRadiobuttonField/SetToggleToOff](../usage-api/pdf-api/ApiRadiobuttonField/Methods/SetToggleToOff.md) method to the PDF API.

#### ApiRedactAnnotation methods

- Added the [ApiRedactAnnotation/GetClassType](../usage-api/pdf-api/ApiRedactAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiRedactAnnotation/GetQuads](../usage-api/pdf-api/ApiRedactAnnotation/Methods/GetQuads.md) method to the PDF API.
- Added the [ApiRedactAnnotation/SetQuads](../usage-api/pdf-api/ApiRedactAnnotation/Methods/SetQuads.md) method to the PDF API.

#### ApiRichContent methods

- Added the [ApiRichContent/AddElement](../usage-api/pdf-api/ApiRichContent/Methods/AddElement.md) method to the PDF API.
- Added the [ApiRichContent/GetClassType](../usage-api/pdf-api/ApiRichContent/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiRichContent/GetContent](../usage-api/pdf-api/ApiRichContent/Methods/GetContent.md) method to the PDF API.
- Added the [ApiRichContent/GetCurrentParagraph](../usage-api/pdf-api/ApiRichContent/Methods/GetCurrentParagraph.md) method to the PDF API.
- Added the [ApiRichContent/GetCurrentRun](../usage-api/pdf-api/ApiRichContent/Methods/GetCurrentRun.md) method to the PDF API.
- Added the [ApiRichContent/GetElement](../usage-api/pdf-api/ApiRichContent/Methods/GetElement.md) method to the PDF API.
- Added the [ApiRichContent/Push](../usage-api/pdf-api/ApiRichContent/Methods/Push.md) method to the PDF API.

#### ApiRichParaPr methods

- Added the [ApiRichParaPr/GetClassType](../usage-api/pdf-api/ApiRichParaPr/Methods/GetClassType.md) method to the PDF API.

#### ApiRichParagraph methods

- Added the [ApiRichParagraph/AddElement](../usage-api/pdf-api/ApiRichParagraph/Methods/AddElement.md) method to the PDF API.
- Added the [ApiRichParagraph/AddText](../usage-api/pdf-api/ApiRichParagraph/Methods/AddText.md) method to the PDF API.
- Added the [ApiRichParagraph/Copy](../usage-api/pdf-api/ApiRichParagraph/Methods/Copy.md) method to the PDF API.
- Added the [ApiRichParagraph/GetClassType](../usage-api/pdf-api/ApiRichParagraph/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiRichParagraph/GetElement](../usage-api/pdf-api/ApiRichParagraph/Methods/GetElement.md) method to the PDF API.
- Added the [ApiRichParagraph/GetNext](../usage-api/pdf-api/ApiRichParagraph/Methods/GetNext.md) method to the PDF API.
- Added the [ApiRichParagraph/GetParaPr](../usage-api/pdf-api/ApiRichParagraph/Methods/GetParaPr.md) method to the PDF API.
- Added the [ApiRichParagraph/GetPrevious](../usage-api/pdf-api/ApiRichParagraph/Methods/GetPrevious.md) method to the PDF API.
- Added the [ApiRichParagraph/Last](../usage-api/pdf-api/ApiRichParagraph/Methods/Last.md) method to the PDF API.
- Added the [ApiRichParagraph/Push](../usage-api/pdf-api/ApiRichParagraph/Methods/Push.md) method to the PDF API.
- Added the [ApiRichParagraph/SetParaPr](../usage-api/pdf-api/ApiRichParagraph/Methods/SetParaPr.md) method to the PDF API.
- Added the [ApiRichParagraph/SetReadingOrder](../usage-api/pdf-api/ApiRichParagraph/Methods/SetReadingOrder.md) method to the PDF API.

#### ApiRichRun methods

- Added the [ApiRichRun/Copy](../usage-api/pdf-api/ApiRichRun/Methods/Copy.md) method to the PDF API.
- Added the [ApiRichRun/GetClassType](../usage-api/pdf-api/ApiRichRun/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiRichRun/GetParentParagraph](../usage-api/pdf-api/ApiRichRun/Methods/GetParentParagraph.md) method to the PDF API.
- Added the [ApiRichRun/GetTextPr](../usage-api/pdf-api/ApiRichRun/Methods/GetTextPr.md) method to the PDF API.
- Added the [ApiRichRun/SetTextPr](../usage-api/pdf-api/ApiRichRun/Methods/SetTextPr.md) method to the PDF API.

#### ApiRichTextPr methods

- Added the [ApiRichTextPr/GetClassType](../usage-api/pdf-api/ApiRichTextPr/Methods/GetClassType.md) method to the PDF API.

#### ApiRun methods

- Added the [ApiRun/AddLineBreak](../usage-api/pdf-api/ApiRun/Methods/AddLineBreak.md) method to the PDF API.
- Added the [ApiRun/AddTabStop](../usage-api/pdf-api/ApiRun/Methods/AddTabStop.md) method to the PDF API.
- Added the [ApiRun/AddText](../usage-api/pdf-api/ApiRun/Methods/AddText.md) method to the PDF API.
- Added the [ApiRun/ClearContent](../usage-api/pdf-api/ApiRun/Methods/ClearContent.md) method to the PDF API.
- Added the [ApiRun/Copy](../usage-api/pdf-api/ApiRun/Methods/Copy.md) method to the PDF API.
- Added the [ApiRun/Delete](../usage-api/pdf-api/ApiRun/Methods/Delete.md) method to the PDF API.
- Added the [ApiRun/GetBold](../usage-api/pdf-api/ApiRun/Methods/GetBold.md) method to the PDF API.
- Added the [ApiRun/GetCaps](../usage-api/pdf-api/ApiRun/Methods/GetCaps.md) method to the PDF API.
- Added the [ApiRun/GetClassType](../usage-api/pdf-api/ApiRun/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiRun/GetDoubleStrikeout](../usage-api/pdf-api/ApiRun/Methods/GetDoubleStrikeout.md) method to the PDF API.
- Added the [ApiRun/GetFill](../usage-api/pdf-api/ApiRun/Methods/GetFill.md) method to the PDF API.
- Added the [ApiRun/GetFontFamily](../usage-api/pdf-api/ApiRun/Methods/GetFontFamily.md) method to the PDF API.
- Added the [ApiRun/GetFontNames](../usage-api/pdf-api/ApiRun/Methods/GetFontNames.md) method to the PDF API.
- Added the [ApiRun/GetFontSize](../usage-api/pdf-api/ApiRun/Methods/GetFontSize.md) method to the PDF API.
- Added the [ApiRun/GetHighlight](../usage-api/pdf-api/ApiRun/Methods/GetHighlight.md) method to the PDF API.
- Added the [ApiRun/GetItalic](../usage-api/pdf-api/ApiRun/Methods/GetItalic.md) method to the PDF API.
- Added the [ApiRun/GetOutLine](../usage-api/pdf-api/ApiRun/Methods/GetOutLine.md) method to the PDF API.
- Added the [ApiRun/GetSmallCaps](../usage-api/pdf-api/ApiRun/Methods/GetSmallCaps.md) method to the PDF API.
- Added the [ApiRun/GetSpacing](../usage-api/pdf-api/ApiRun/Methods/GetSpacing.md) method to the PDF API.
- Added the [ApiRun/GetStrikeout](../usage-api/pdf-api/ApiRun/Methods/GetStrikeout.md) method to the PDF API.
- Added the [ApiRun/GetTextFill](../usage-api/pdf-api/ApiRun/Methods/GetTextFill.md) method to the PDF API.
- Added the [ApiRun/GetTextPr](../usage-api/pdf-api/ApiRun/Methods/GetTextPr.md) method to the PDF API.
- Added the [ApiRun/GetUnderline](../usage-api/pdf-api/ApiRun/Methods/GetUnderline.md) method to the PDF API.
- Added the [ApiRun/RemoveAllElements](../usage-api/pdf-api/ApiRun/Methods/RemoveAllElements.md) method to the PDF API.
- Added the [ApiRun/SetBold](../usage-api/pdf-api/ApiRun/Methods/SetBold.md) method to the PDF API.
- Added the [ApiRun/SetCaps](../usage-api/pdf-api/ApiRun/Methods/SetCaps.md) method to the PDF API.
- Added the [ApiRun/SetDoubleStrikeout](../usage-api/pdf-api/ApiRun/Methods/SetDoubleStrikeout.md) method to the PDF API.
- Added the [ApiRun/SetFill](../usage-api/pdf-api/ApiRun/Methods/SetFill.md) method to the PDF API.
- Added the [ApiRun/SetFontFamily](../usage-api/pdf-api/ApiRun/Methods/SetFontFamily.md) method to the PDF API.
- Added the [ApiRun/SetFontSize](../usage-api/pdf-api/ApiRun/Methods/SetFontSize.md) method to the PDF API.
- Added the [ApiRun/SetHighlight](../usage-api/pdf-api/ApiRun/Methods/SetHighlight.md) method to the PDF API.
- Added the [ApiRun/SetItalic](../usage-api/pdf-api/ApiRun/Methods/SetItalic.md) method to the PDF API.
- Added the [ApiRun/SetLanguage](../usage-api/pdf-api/ApiRun/Methods/SetLanguage.md) method to the PDF API.
- Added the [ApiRun/SetOutLine](../usage-api/pdf-api/ApiRun/Methods/SetOutLine.md) method to the PDF API.
- Added the [ApiRun/SetSmallCaps](../usage-api/pdf-api/ApiRun/Methods/SetSmallCaps.md) method to the PDF API.
- Added the [ApiRun/SetSpacing](../usage-api/pdf-api/ApiRun/Methods/SetSpacing.md) method to the PDF API.
- Added the [ApiRun/SetStrikeout](../usage-api/pdf-api/ApiRun/Methods/SetStrikeout.md) method to the PDF API.
- Added the [ApiRun/SetTextFill](../usage-api/pdf-api/ApiRun/Methods/SetTextFill.md) method to the PDF API.
- Added the [ApiRun/SetTextPr](../usage-api/pdf-api/ApiRun/Methods/SetTextPr.md) method to the PDF API.
- Added the [ApiRun/SetUnderline](../usage-api/pdf-api/ApiRun/Methods/SetUnderline.md) method to the PDF API.
- Added the [ApiRun/SetVertAlign](../usage-api/pdf-api/ApiRun/Methods/SetVertAlign.md) method to the PDF API.

#### ApiSchemeColor methods

- Added the [ApiSchemeColor/GetClassType](../usage-api/pdf-api/ApiSchemeColor/Methods/GetClassType.md) method to the PDF API.

#### ApiShape methods

- Added the [ApiShape/GetClassType](../usage-api/pdf-api/ApiShape/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiShape/GetContent](../usage-api/pdf-api/ApiShape/Methods/GetContent.md) method to the PDF API.
- Added the [ApiShape/GetFill](../usage-api/pdf-api/ApiShape/Methods/GetFill.md) method to the PDF API.
- Added the [ApiShape/GetGeometry](../usage-api/pdf-api/ApiShape/Methods/GetGeometry.md) method to the PDF API.
- Added the [ApiShape/GetLine](../usage-api/pdf-api/ApiShape/Methods/GetLine.md) method to the PDF API.
- Added the [ApiShape/SetFill](../usage-api/pdf-api/ApiShape/Methods/SetFill.md) method to the PDF API.
- Added the [ApiShape/SetGeometry](../usage-api/pdf-api/ApiShape/Methods/SetGeometry.md) method to the PDF API.
- Added the [ApiShape/SetLine](../usage-api/pdf-api/ApiShape/Methods/SetLine.md) method to the PDF API.
- Added the [ApiShape/SetVerticalTextAlign](../usage-api/pdf-api/ApiShape/Methods/SetVerticalTextAlign.md) method to the PDF API.

#### ApiSmartArt methods

- Added the [ApiSmartArt/GetClassType](../usage-api/pdf-api/ApiSmartArt/Methods/GetClassType.md) method to the PDF API.

#### ApiSquareAnnotation methods

- Added the [ApiSquareAnnotation/GetClassType](../usage-api/pdf-api/ApiSquareAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiSquareAnnotation/GetRectDiff](../usage-api/pdf-api/ApiSquareAnnotation/Methods/GetRectDiff.md) method to the PDF API.
- Added the [ApiSquareAnnotation/SetRectDiff](../usage-api/pdf-api/ApiSquareAnnotation/Methods/SetRectDiff.md) method to the PDF API.

#### ApiStampAnnotation methods

- Added the [ApiStampAnnotation/GetClassType](../usage-api/pdf-api/ApiStampAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiStampAnnotation/GetRotation](../usage-api/pdf-api/ApiStampAnnotation/Methods/GetRotation.md) method to the PDF API.
- Added the [ApiStampAnnotation/GetScale](../usage-api/pdf-api/ApiStampAnnotation/Methods/GetScale.md) method to the PDF API.
- Added the [ApiStampAnnotation/GetType](../usage-api/pdf-api/ApiStampAnnotation/Methods/GetType.md) method to the PDF API.
- Added the [ApiStampAnnotation/SetRotation](../usage-api/pdf-api/ApiStampAnnotation/Methods/SetRotation.md) method to the PDF API.
- Added the [ApiStampAnnotation/SetScale](../usage-api/pdf-api/ApiStampAnnotation/Methods/SetScale.md) method to the PDF API.

#### ApiStrikeoutAnnotation methods

- Added the [ApiStrikeoutAnnotation/GetClassType](../usage-api/pdf-api/ApiStrikeoutAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiStrikeoutAnnotation/GetQuads](../usage-api/pdf-api/ApiStrikeoutAnnotation/Methods/GetQuads.md) method to the PDF API.
- Added the [ApiStrikeoutAnnotation/SetQuads](../usage-api/pdf-api/ApiStrikeoutAnnotation/Methods/SetQuads.md) method to the PDF API.

#### ApiStroke methods

- Added the [ApiStroke/GetClassType](../usage-api/pdf-api/ApiStroke/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiStroke/GetDashType](../usage-api/pdf-api/ApiStroke/Methods/GetDashType.md) method to the PDF API.
- Added the [ApiStroke/GetFill](../usage-api/pdf-api/ApiStroke/Methods/GetFill.md) method to the PDF API.
- Added the [ApiStroke/GetWidth](../usage-api/pdf-api/ApiStroke/Methods/GetWidth.md) method to the PDF API.

#### ApiTable methods

- Added the [ApiTable/AddColumn](../usage-api/pdf-api/ApiTable/Methods/AddColumn.md) method to the PDF API.
- Added the [ApiTable/AddRow](../usage-api/pdf-api/ApiTable/Methods/AddRow.md) method to the PDF API.
- Added the [ApiTable/GetClassType](../usage-api/pdf-api/ApiTable/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiTable/GetRow](../usage-api/pdf-api/ApiTable/Methods/GetRow.md) method to the PDF API.
- Added the [ApiTable/MergeCells](../usage-api/pdf-api/ApiTable/Methods/MergeCells.md) method to the PDF API.
- Added the [ApiTable/RemoveColumn](../usage-api/pdf-api/ApiTable/Methods/RemoveColumn.md) method to the PDF API.
- Added the [ApiTable/RemoveRow](../usage-api/pdf-api/ApiTable/Methods/RemoveRow.md) method to the PDF API.
- Added the [ApiTable/SetShd](../usage-api/pdf-api/ApiTable/Methods/SetShd.md) method to the PDF API.
- Added the [ApiTable/SetTableLook](../usage-api/pdf-api/ApiTable/Methods/SetTableLook.md) method to the PDF API.

#### ApiTableCell methods

- Added the [ApiTableCell/GetClassType](../usage-api/pdf-api/ApiTableCell/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiTableCell/GetContent](../usage-api/pdf-api/ApiTableCell/Methods/GetContent.md) method to the PDF API.
- Added the [ApiTableCell/SetCellBorderBottom](../usage-api/pdf-api/ApiTableCell/Methods/SetCellBorderBottom.md) method to the PDF API.
- Added the [ApiTableCell/SetCellBorderLeft](../usage-api/pdf-api/ApiTableCell/Methods/SetCellBorderLeft.md) method to the PDF API.
- Added the [ApiTableCell/SetCellBorderRight](../usage-api/pdf-api/ApiTableCell/Methods/SetCellBorderRight.md) method to the PDF API.
- Added the [ApiTableCell/SetCellBorderTop](../usage-api/pdf-api/ApiTableCell/Methods/SetCellBorderTop.md) method to the PDF API.
- Added the [ApiTableCell/SetCellMarginBottom](../usage-api/pdf-api/ApiTableCell/Methods/SetCellMarginBottom.md) method to the PDF API.
- Added the [ApiTableCell/SetCellMarginLeft](../usage-api/pdf-api/ApiTableCell/Methods/SetCellMarginLeft.md) method to the PDF API.
- Added the [ApiTableCell/SetCellMarginRight](../usage-api/pdf-api/ApiTableCell/Methods/SetCellMarginRight.md) method to the PDF API.
- Added the [ApiTableCell/SetCellMarginTop](../usage-api/pdf-api/ApiTableCell/Methods/SetCellMarginTop.md) method to the PDF API.
- Added the [ApiTableCell/SetShd](../usage-api/pdf-api/ApiTableCell/Methods/SetShd.md) method to the PDF API.
- Added the [ApiTableCell/SetTextDirection](../usage-api/pdf-api/ApiTableCell/Methods/SetTextDirection.md) method to the PDF API.
- Added the [ApiTableCell/SetVerticalAlign](../usage-api/pdf-api/ApiTableCell/Methods/SetVerticalAlign.md) method to the PDF API.

#### ApiTableRow methods

- Added the [ApiTableRow/GetCell](../usage-api/pdf-api/ApiTableRow/Methods/GetCell.md) method to the PDF API.
- Added the [ApiTableRow/GetCellsCount](../usage-api/pdf-api/ApiTableRow/Methods/GetCellsCount.md) method to the PDF API.
- Added the [ApiTableRow/GetClassType](../usage-api/pdf-api/ApiTableRow/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiTableRow/SetHeight](../usage-api/pdf-api/ApiTableRow/Methods/SetHeight.md) method to the PDF API.

#### ApiTextAnnotation methods

- Added the [ApiTextAnnotation/GetClassType](../usage-api/pdf-api/ApiTextAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiTextAnnotation/GetIconType](../usage-api/pdf-api/ApiTextAnnotation/Methods/GetIconType.md) method to the PDF API.
- Added the [ApiTextAnnotation/SetIconType](../usage-api/pdf-api/ApiTextAnnotation/Methods/SetIconType.md) method to the PDF API.

#### ApiTextField methods

- Added the [ApiTextField/ClearFormat](../usage-api/pdf-api/ApiTextField/Methods/ClearFormat.md) method to the PDF API.
- Added the [ApiTextField/GetCharLimit](../usage-api/pdf-api/ApiTextField/Methods/GetCharLimit.md) method to the PDF API.
- Added the [ApiTextField/GetClassType](../usage-api/pdf-api/ApiTextField/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiTextField/IsComb](../usage-api/pdf-api/ApiTextField/Methods/IsComb.md) method to the PDF API.
- Added the [ApiTextField/IsMultiline](../usage-api/pdf-api/ApiTextField/Methods/IsMultiline.md) method to the PDF API.
- Added the [ApiTextField/IsScrollLongText](../usage-api/pdf-api/ApiTextField/Methods/IsScrollLongText.md) method to the PDF API.
- Added the [ApiTextField/SetCharLimit](../usage-api/pdf-api/ApiTextField/Methods/SetCharLimit.md) method to the PDF API.
- Added the [ApiTextField/SetComb](../usage-api/pdf-api/ApiTextField/Methods/SetComb.md) method to the PDF API.
- Added the [ApiTextField/SetDateFormat](../usage-api/pdf-api/ApiTextField/Methods/SetDateFormat.md) method to the PDF API.
- Added the [ApiTextField/SetMask](../usage-api/pdf-api/ApiTextField/Methods/SetMask.md) method to the PDF API.
- Added the [ApiTextField/SetMultiline](../usage-api/pdf-api/ApiTextField/Methods/SetMultiline.md) method to the PDF API.
- Added the [ApiTextField/SetNumberFormat](../usage-api/pdf-api/ApiTextField/Methods/SetNumberFormat.md) method to the PDF API.
- Added the [ApiTextField/SetPercentageFormat](../usage-api/pdf-api/ApiTextField/Methods/SetPercentageFormat.md) method to the PDF API.
- Added the [ApiTextField/SetRegularExp](../usage-api/pdf-api/ApiTextField/Methods/SetRegularExp.md) method to the PDF API.
- Added the [ApiTextField/SetScrollLongText](../usage-api/pdf-api/ApiTextField/Methods/SetScrollLongText.md) method to the PDF API.
- Added the [ApiTextField/SetSpecialFormat](../usage-api/pdf-api/ApiTextField/Methods/SetSpecialFormat.md) method to the PDF API.
- Added the [ApiTextField/SetTimeFormat](../usage-api/pdf-api/ApiTextField/Methods/SetTimeFormat.md) method to the PDF API.
- Added the [ApiTextField/SetValidateRange](../usage-api/pdf-api/ApiTextField/Methods/SetValidateRange.md) method to the PDF API.

#### ApiTextPr methods

- Added the [ApiTextPr/GetBold](../usage-api/pdf-api/ApiTextPr/Methods/GetBold.md) method to the PDF API.
- Added the [ApiTextPr/GetCaps](../usage-api/pdf-api/ApiTextPr/Methods/GetCaps.md) method to the PDF API.
- Added the [ApiTextPr/GetClassType](../usage-api/pdf-api/ApiTextPr/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiTextPr/GetDoubleStrikeout](../usage-api/pdf-api/ApiTextPr/Methods/GetDoubleStrikeout.md) method to the PDF API.
- Added the [ApiTextPr/GetFill](../usage-api/pdf-api/ApiTextPr/Methods/GetFill.md) method to the PDF API.
- Added the [ApiTextPr/GetFontFamily](../usage-api/pdf-api/ApiTextPr/Methods/GetFontFamily.md) method to the PDF API.
- Added the [ApiTextPr/GetFontSize](../usage-api/pdf-api/ApiTextPr/Methods/GetFontSize.md) method to the PDF API.
- Added the [ApiTextPr/GetHighlight](../usage-api/pdf-api/ApiTextPr/Methods/GetHighlight.md) method to the PDF API.
- Added the [ApiTextPr/GetItalic](../usage-api/pdf-api/ApiTextPr/Methods/GetItalic.md) method to the PDF API.
- Added the [ApiTextPr/GetOutLine](../usage-api/pdf-api/ApiTextPr/Methods/GetOutLine.md) method to the PDF API.
- Added the [ApiTextPr/GetSmallCaps](../usage-api/pdf-api/ApiTextPr/Methods/GetSmallCaps.md) method to the PDF API.
- Added the [ApiTextPr/GetSpacing](../usage-api/pdf-api/ApiTextPr/Methods/GetSpacing.md) method to the PDF API.
- Added the [ApiTextPr/GetStrikeout](../usage-api/pdf-api/ApiTextPr/Methods/GetStrikeout.md) method to the PDF API.
- Added the [ApiTextPr/GetTextFill](../usage-api/pdf-api/ApiTextPr/Methods/GetTextFill.md) method to the PDF API.
- Added the [ApiTextPr/GetUnderline](../usage-api/pdf-api/ApiTextPr/Methods/GetUnderline.md) method to the PDF API.
- Added the [ApiTextPr/SetBold](../usage-api/pdf-api/ApiTextPr/Methods/SetBold.md) method to the PDF API.
- Added the [ApiTextPr/SetCaps](../usage-api/pdf-api/ApiTextPr/Methods/SetCaps.md) method to the PDF API.
- Added the [ApiTextPr/SetDoubleStrikeout](../usage-api/pdf-api/ApiTextPr/Methods/SetDoubleStrikeout.md) method to the PDF API.
- Added the [ApiTextPr/SetFill](../usage-api/pdf-api/ApiTextPr/Methods/SetFill.md) method to the PDF API.
- Added the [ApiTextPr/SetFontFamily](../usage-api/pdf-api/ApiTextPr/Methods/SetFontFamily.md) method to the PDF API.
- Added the [ApiTextPr/SetFontSize](../usage-api/pdf-api/ApiTextPr/Methods/SetFontSize.md) method to the PDF API.
- Added the [ApiTextPr/SetHighlight](../usage-api/pdf-api/ApiTextPr/Methods/SetHighlight.md) method to the PDF API.
- Added the [ApiTextPr/SetItalic](../usage-api/pdf-api/ApiTextPr/Methods/SetItalic.md) method to the PDF API.
- Added the [ApiTextPr/SetOutLine](../usage-api/pdf-api/ApiTextPr/Methods/SetOutLine.md) method to the PDF API.
- Added the [ApiTextPr/SetSmallCaps](../usage-api/pdf-api/ApiTextPr/Methods/SetSmallCaps.md) method to the PDF API.
- Added the [ApiTextPr/SetSpacing](../usage-api/pdf-api/ApiTextPr/Methods/SetSpacing.md) method to the PDF API.
- Added the [ApiTextPr/SetStrikeout](../usage-api/pdf-api/ApiTextPr/Methods/SetStrikeout.md) method to the PDF API.
- Added the [ApiTextPr/SetTextFill](../usage-api/pdf-api/ApiTextPr/Methods/SetTextFill.md) method to the PDF API.
- Added the [ApiTextPr/SetUnderline](../usage-api/pdf-api/ApiTextPr/Methods/SetUnderline.md) method to the PDF API.
- Added the [ApiTextPr/SetVertAlign](../usage-api/pdf-api/ApiTextPr/Methods/SetVertAlign.md) method to the PDF API.

#### ApiUnderlineAnnotation methods

- Added the [ApiUnderlineAnnotation/GetClassType](../usage-api/pdf-api/ApiUnderlineAnnotation/Methods/GetClassType.md) method to the PDF API.
- Added the [ApiUnderlineAnnotation/GetQuads](../usage-api/pdf-api/ApiUnderlineAnnotation/Methods/GetQuads.md) method to the PDF API.
- Added the [ApiUnderlineAnnotation/SetQuads](../usage-api/pdf-api/ApiUnderlineAnnotation/Methods/SetQuads.md) method to the PDF API.

#### ApiUniColor methods

- Added the [ApiUniColor/GetClassType](../usage-api/pdf-api/ApiUniColor/Methods/GetClassType.md) method to the PDF API.

#### ApiUnsupported methods

- Added the [ApiUnsupported/GetClassType](../usage-api/pdf-api/ApiUnsupported/Methods/GetClassType.md) method to the PDF API.

## Version 9.2

### CheckBoxForm methods

- Added the [ApiCheckBoxForm/GetLabel](../usage-api/form-api/ApiCheckBoxForm/Methods/GetLabel.md) method to the Form API.
- Added the [ApiCheckBoxForm/SetLabel](../usage-api/form-api/ApiCheckBoxForm/Methods/SetLabel.md) method to the Form API.
- Added the [ApiCheckBoxForm/GetLabel](../usage-api/document-api/ApiCheckBoxForm/Methods/GetLabel.md) method to the Document API.
- Added the [ApiCheckBoxForm/SetLabel](../usage-api/document-api/ApiCheckBoxForm/Methods/SetLabel.md) method to the Document API.

### Form methods

- Added the [ApiCheckBoxForm/Delete](../usage-api/form-api/ApiCheckBoxForm/Methods/Delete.md) method to the Form API.
- Added the [ApiCheckBoxForm/GetInternalId](../usage-api/form-api/ApiCheckBoxForm/Methods/GetInternalId.md) method to the Form API.
- Added the [ApiComboBoxForm/Delete](../usage-api/form-api/ApiComboBoxForm/Methods/Delete.md) method to the Form API.
- Added the [ApiComboBoxForm/GetInternalId](../usage-api/form-api/ApiComboBoxForm/Methods/GetInternalId.md) method to the Form API.
- Added the [ApiComplexForm/Delete](../usage-api/form-api/ApiComplexForm/Methods/Delete.md) method to the Form API.
- Added the [ApiComplexForm/GetInternalId](../usage-api/form-api/ApiComplexForm/Methods/GetInternalId.md) method to the Form API.
- Added the [ApiDateForm/Delete](../usage-api/form-api/ApiDateForm/Methods/Delete.md) method to the Form API.
- Added the [ApiDateForm/GetInternalId](../usage-api/form-api/ApiDateForm/Methods/GetInternalId.md) method to the Form API.
- Added the [ApiFormBase/Delete](../usage-api/form-api/ApiFormBase/Methods/Delete.md) method to the Form API.
- Added the [ApiFormBase/GetInternalId](../usage-api/form-api/ApiFormBase/Methods/GetInternalId.md) method to the Form API.
- Added the [ApiPictureForm/Delete](../usage-api/form-api/ApiPictureForm/Methods/Delete.md) method to the Form API.
- Added the [ApiPictureForm/GetInternalId](../usage-api/form-api/ApiPictureForm/Methods/GetInternalId.md) method to the Form API.
- Added the [ApiTextForm/Delete](../usage-api/form-api/ApiTextForm/Methods/Delete.md) method to the Form API.
- Added the [ApiTextForm/GetInternalId](../usage-api/form-api/ApiTextForm/Methods/GetInternalId.md) method to the Form API.
- Added the [ApiCheckBoxForm/Delete](../usage-api/document-api/ApiCheckBoxForm/Methods/Delete.md) method to the Document API.
- Added the [ApiCheckBoxForm/GetInternalId](../usage-api/document-api/ApiCheckBoxForm/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiComboBoxForm/Delete](../usage-api/document-api/ApiComboBoxForm/Methods/Delete.md) method to the Document API.
- Added the [ApiComboBoxForm/GetInternalId](../usage-api/document-api/ApiComboBoxForm/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiComplexForm/Delete](../usage-api/document-api/ApiComplexForm/Methods/Delete.md) method to the Document API.
- Added the [ApiComplexForm/GetInternalId](../usage-api/document-api/ApiComplexForm/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiDateForm/Delete](../usage-api/document-api/ApiDateForm/Methods/Delete.md) method to the Document API.
- Added the [ApiDateForm/GetInternalId](../usage-api/document-api/ApiDateForm/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiFormBase/Delete](../usage-api/document-api/ApiFormBase/Methods/Delete.md) method to the Document API.
- Added the [ApiFormBase/GetInternalId](../usage-api/document-api/ApiFormBase/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiPictureForm/Delete](../usage-api/document-api/ApiPictureForm/Methods/Delete.md) method to the Document API.
- Added the [ApiPictureForm/GetInternalId](../usage-api/document-api/ApiPictureForm/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiTextForm/Delete](../usage-api/document-api/ApiTextForm/Methods/Delete.md) method to the Document API.
- Added the [ApiTextForm/GetInternalId](../usage-api/document-api/ApiTextForm/Methods/GetInternalId.md) method to the Document API.

### Paragraph methods

- Added the [ApiParagraph/GetFontNames](../usage-api/presentation-api/ApiParagraph/Methods/GetFontNames.md) method to the Presentation API.
- Added the [ApiParagraph/GetInternalId](../usage-api/presentation-api/ApiParagraph/Methods/GetInternalId.md) method to the Presentation API.
- Added the [ApiParagraph/GetLastRunWithText](../usage-api/presentation-api/ApiParagraph/Methods/GetLastRunWithText.md) method to the Presentation API.
- Added the [ApiParagraph/InsertParagraph](../usage-api/presentation-api/ApiParagraph/Methods/InsertParagraph.md) method to the Presentation API.
- Added the [ApiParagraph/Last](../usage-api/presentation-api/ApiParagraph/Methods/Last.md) method to the Presentation API.
- Added the [ApiParagraph/Push](../usage-api/presentation-api/ApiParagraph/Methods/Push.md) method to the Presentation API.
- Added the [ApiParagraph/SetBold](../usage-api/presentation-api/ApiParagraph/Methods/SetBold.md) method to the Presentation API.
- Added the [ApiParagraph/SetCaps](../usage-api/presentation-api/ApiParagraph/Methods/SetCaps.md) method to the Presentation API.
- Added the [ApiParagraph/SetColor](../usage-api/presentation-api/ApiParagraph/Methods/SetColor.md) method to the Presentation API.
- Added the [ApiParagraph/SetDoubleStrikeout](../usage-api/presentation-api/ApiParagraph/Methods/SetDoubleStrikeout.md) method to the Presentation API.
- Added the [ApiParagraph/SetFontFamily](../usage-api/presentation-api/ApiParagraph/Methods/SetFontFamily.md) method to the Presentation API.
- Added the [ApiParagraph/SetFontSize](../usage-api/presentation-api/ApiParagraph/Methods/SetFontSize.md) method to the Presentation API.
- Added the [ApiParagraph/SetItalic](../usage-api/presentation-api/ApiParagraph/Methods/SetItalic.md) method to the Presentation API.
- Added the [ApiParagraph/SetSmallCaps](../usage-api/presentation-api/ApiParagraph/Methods/SetSmallCaps.md) method to the Presentation API.
- Added the [ApiParagraph/SetSpacing](../usage-api/presentation-api/ApiParagraph/Methods/SetSpacing.md) method to the Presentation API.
- Added the [ApiParagraph/SetStrikeout](../usage-api/presentation-api/ApiParagraph/Methods/SetStrikeout.md) method to the Presentation API.
- Added the [ApiParagraph/SetTextPr](../usage-api/presentation-api/ApiParagraph/Methods/SetTextPr.md) method to the Presentation API.
- Added the [ApiParagraph/SetUnderline](../usage-api/presentation-api/ApiParagraph/Methods/SetUnderline.md) method to the Presentation API.
- Added the [ApiParagraph/ToJSON](../usage-api/presentation-api/ApiParagraph/Methods/ToJSON.md) method to the Presentation API.
- Added the [ApiParagraph/GetFontNames](../usage-api/spreadsheet-api/ApiParagraph/Methods/GetFontNames.md) method to the Spreadsheet API.
- Added the [ApiParagraph/GetInternalId](../usage-api/spreadsheet-api/ApiParagraph/Methods/GetInternalId.md) method to the Spreadsheet API.
- Added the [ApiParagraph/GetLastRunWithText](../usage-api/spreadsheet-api/ApiParagraph/Methods/GetLastRunWithText.md) method to the Spreadsheet API.
- Added the [ApiParagraph/InsertParagraph](../usage-api/spreadsheet-api/ApiParagraph/Methods/InsertParagraph.md) method to the Spreadsheet API.
- Added the [ApiParagraph/Last](../usage-api/spreadsheet-api/ApiParagraph/Methods/Last.md) method to the Spreadsheet API.
- Added the [ApiParagraph/Push](../usage-api/spreadsheet-api/ApiParagraph/Methods/Push.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetBold](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetBold.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetCaps](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetCaps.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetColor](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetColor.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetDoubleStrikeout](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetDoubleStrikeout.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetFontFamily](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetFontFamily.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetFontSize](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetFontSize.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetItalic](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetItalic.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetSmallCaps](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetSmallCaps.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetSpacing](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetSpacing.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetStrikeout](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetStrikeout.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetTextPr](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetTextPr.md) method to the Spreadsheet API.
- Added the [ApiParagraph/SetUnderline](../usage-api/spreadsheet-api/ApiParagraph/Methods/SetUnderline.md) method to the Spreadsheet API.
- Added the [ApiParagraph/ToJSON](../usage-api/spreadsheet-api/ApiParagraph/Methods/ToJSON.md) method to the Spreadsheet API.
- Added the [ApiParagraph/GetInternalId](../usage-api/document-api/ApiParagraph/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiParagraph/GetParaId](../usage-api/document-api/ApiParagraph/Methods/GetParaId.md) method to the Document API.
- Added the [ApiParagraph/SetParaId](../usage-api/document-api/ApiParagraph/Methods/SetParaId.md) method to the Document API.

### Presentation methods

- Added the [Api/EmusToMillimeters](../usage-api/presentation-api/Api/Methods/EmusToMillimeters.md) method to the Presentation API.
- Added the [Api/MillimetersToEmus](../usage-api/presentation-api/Api/Methods/MillimetersToEmus.md) method to the Presentation API.
- Added the [ApiDocumentContent/GetAllParagraphs](../usage-api/presentation-api/ApiDocumentContent/Methods/GetAllParagraphs.md) method to the Presentation API.
- Added the [ApiDocumentContent/GetCurrentParagraph](../usage-api/presentation-api/ApiDocumentContent/Methods/GetCurrentParagraph.md) method to the Presentation API.
- Added the [ApiDocumentContent/GetCurrentRun](../usage-api/presentation-api/ApiDocumentContent/Methods/GetCurrentRun.md) method to the Presentation API.
- Added the [ApiDocumentContent/GetText](../usage-api/presentation-api/ApiDocumentContent/Methods/GetText.md) method to the Presentation API.

### Spreadsheet methods

- Added the [Api/EmusToMillimeters](../usage-api/spreadsheet-api/Api/Methods/EmusToMillimeters.md) method to the Spreadsheet API.
- Added the [Api/MillimetersToEmus](../usage-api/spreadsheet-api/Api/Methods/MillimetersToEmus.md) method to the Spreadsheet API.
- Added the [ApiDocumentContent/GetAllParagraphs](../usage-api/spreadsheet-api/ApiDocumentContent/Methods/GetAllParagraphs.md) method to the Spreadsheet API.
- Added the [ApiDocumentContent/GetCurrentParagraph](../usage-api/spreadsheet-api/ApiDocumentContent/Methods/GetCurrentParagraph.md) method to the Spreadsheet API.
- Added the [ApiDocumentContent/GetCurrentRun](../usage-api/spreadsheet-api/ApiDocumentContent/Methods/GetCurrentRun.md) method to the Spreadsheet API.
- Added the [ApiDocumentContent/GetText](../usage-api/spreadsheet-api/ApiDocumentContent/Methods/GetText.md) method to the Spreadsheet API.

### Document methods

- Added the [Api/EmusToMillimeters](../usage-api/document-api/Api/Methods/EmusToMillimeters.md) method to the Document API.
- Added the [Api/MillimetersToEmus](../usage-api/document-api/Api/Methods/MillimetersToEmus.md) method to the Document API.
- Added the [ApiDocument/EnterText](../usage-api/document-api/ApiDocument/Methods/EnterText.md) method to the Document API.
- Added the [ApiDocument/InsertParagraphBreak](../usage-api/document-api/ApiDocument/Methods/InsertParagraphBreak.md) method to the Document API.
- Added the [ApiDocument/MoveCursorDown](../usage-api/document-api/ApiDocument/Methods/MoveCursorDown.md) method to the Document API.
- Added the [ApiDocument/MoveCursorLeft](../usage-api/document-api/ApiDocument/Methods/MoveCursorLeft.md) method to the Document API.
- Added the [ApiDocument/MoveCursorRight](../usage-api/document-api/ApiDocument/Methods/MoveCursorRight.md) method to the Document API.
- Added the [ApiDocument/MoveCursorUp](../usage-api/document-api/ApiDocument/Methods/MoveCursorUp.md) method to the Document API.
- Added the [ApiTable/GetInternalId](../usage-api/document-api/ApiTable/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiTableCell/GetInternalId](../usage-api/document-api/ApiTableCell/Methods/GetInternalId.md) method to the Document API.
- Added the [ApiTableRow/GetInternalId](../usage-api/document-api/ApiTableRow/Methods/GetInternalId.md) method to the Document API.

## Version 9.1

### Conditional formatting methods

- Added the [ApiFormatCondition](../usage-api/spreadsheet-api/ApiFormatCondition/ApiFormatCondition.md) class to the Spreadsheet API.
- Added the [ApiFormatCondition/Delete](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/Modify](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/Modify.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/ModifyAppliesToRange](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/ModifyAppliesToRange.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetAppliesTo](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetAppliesTo.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetDateOperator](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetDateOperator.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetFillColor](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetFillColor.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetFont](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetFont.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetFormula1](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetFormula1.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetFormula2](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetFormula2.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetNumberFormat](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetOperator](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetOperator.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetParent](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetPriority](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetPriority.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetPTCondition](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetPTCondition.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetScopeType](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetScopeType.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetText](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetText.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetTextOperator](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetTextOperator.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/GetType](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetBorders](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetBorders.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetDateOperator](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetDateOperator.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetFillColor](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetFillColor.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetFirstPriority](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetFirstPriority.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetLastPriority](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetLastPriority.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetNumberFormat](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetPriority](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetPriority.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetScopeType](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetScopeType.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetText](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetText.md) method to the Spreadsheet API.
- Added the [ApiFormatCondition/SetTextOperator](../usage-api/spreadsheet-api/ApiFormatCondition/Methods/SetTextOperator.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions](../usage-api/spreadsheet-api/ApiFormatConditions/ApiFormatConditions.md) class to the Spreadsheet API.
- Added the [ApiFormatConditions/Add](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/Add.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/AddAboveAverage](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/AddAboveAverage.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/AddColorScale](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/AddColorScale.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/AddDatabar](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/AddDatabar.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/AddIconSetCondition](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/AddIconSetCondition.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/AddTop10](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/AddTop10.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/AddUniqueValues](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/AddUniqueValues.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/Delete](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/GetCount](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/GetCount.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/GetItem](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/GetItem.md) method to the Spreadsheet API.
- Added the [ApiFormatConditions/GetParent](../usage-api/spreadsheet-api/ApiFormatConditions/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiRange/GetFormatConditions](../usage-api/spreadsheet-api/ApiRange/Methods/GetFormatConditions.md) method to the Spreadsheet API.
- Added the `FormatConditions` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the [XlContainsOperator](../usage-api/spreadsheet-api/Enumeration/XlContainsOperator.md) type to the simple type definitions.
- Added the [XlFormatConditionOperator](../usage-api/spreadsheet-api/Enumeration/XlFormatConditionOperator.md) type to the simple type definitions.
- Added the [XlFormatConditionType](../usage-api/spreadsheet-api/Enumeration/XlFormatConditionType.md) type to the simple type definitions.
- Added the [XlPivotConditionScope](../usage-api/spreadsheet-api/Enumeration/XlPivotConditionScope.md) type to the simple type definitions.
- Added the [XlTimePeriods](../usage-api/spreadsheet-api/Enumeration/XlTimePeriods.md) type to the simple type definitions.

### Above average methods

- Added the [ApiAboveAverage](../usage-api/spreadsheet-api/ApiAboveAverage/ApiAboveAverage.md) class to the Spreadsheet API.
- Added the [ApiAboveAverage/Delete](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetAboveBelow](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetAboveBelow.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetAppliesTo](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetAppliesTo.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetFillColor](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetFillColor.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetFont](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetFont.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetNumberFormat](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetNumStdDev](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetNumStdDev.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetParent](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetPriority](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetPriority.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetPTCondition](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetPTCondition.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetScopeType](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetScopeType.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/GetType](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/ModifyAppliesToRange](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/ModifyAppliesToRange.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetAboveBelow](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetAboveBelow.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetFillColor](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetFillColor.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetFirstPriority](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetFirstPriority.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetLastPriority](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetLastPriority.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetNumStdDev](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetNumStdDev.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetNumberFormat](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetPriority](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetPriority.md) method to the Spreadsheet API.
- Added the [ApiAboveAverage/SetScopeType](../usage-api/spreadsheet-api/ApiAboveAverage/Methods/SetScopeType.md) method to the Spreadsheet API.

### Color scale methods

- Added the [ApiColorScale](../usage-api/spreadsheet-api/ApiColorScale/ApiColorScale.md) class to the Spreadsheet API.
- Added the [ApiColorScale/Delete](../usage-api/spreadsheet-api/ApiColorScale/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiColorScale/GetAppliesTo](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetAppliesTo.md) method to the Spreadsheet API.
- Added the [ApiColorScale/GetColorScaleCriteria](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetColorScaleCriteria.md) method to the Spreadsheet API.
- Added the [ApiColorScale/GetParent](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiColorScale/GetPriority](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetPriority.md) method to the Spreadsheet API.
- Added the [ApiColorScale/GetPTCondition](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetPTCondition.md) method to the Spreadsheet API.
- Added the [ApiColorScale/GetScopeType](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetScopeType.md) method to the Spreadsheet API.
- Added the [ApiColorScale/GetType](../usage-api/spreadsheet-api/ApiColorScale/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiColorScale/ModifyAppliesToRange](../usage-api/spreadsheet-api/ApiColorScale/Methods/ModifyAppliesToRange.md) method to the Spreadsheet API.
- Added the [ApiColorScale/SetFirstPriority](../usage-api/spreadsheet-api/ApiColorScale/Methods/SetFirstPriority.md) method to the Spreadsheet API.
- Added the [ApiColorScale/SetLastPriority](../usage-api/spreadsheet-api/ApiColorScale/Methods/SetLastPriority.md) method to the Spreadsheet API.
- Added the [ApiColorScale/SetPriority](../usage-api/spreadsheet-api/ApiColorScale/Methods/SetPriority.md) method to the Spreadsheet API.
- Added the [ApiColorScale/SetScopeType](../usage-api/spreadsheet-api/ApiColorScale/Methods/SetScopeType.md) method to the Spreadsheet API.
- Added the [ApiColorScaleCriterion](../usage-api/spreadsheet-api/ApiColorScaleCriterion/ApiColorScaleCriterion.md) class to the Spreadsheet API.
- Added the [ApiColorScaleCriterion/GetColor](../usage-api/spreadsheet-api/ApiColorScaleCriterion/Methods/GetColor.md) method to the Spreadsheet API.
- Added the [ApiColorScaleCriterion/GetIndex](../usage-api/spreadsheet-api/ApiColorScaleCriterion/Methods/GetIndex.md) method to the Spreadsheet API.
- Added the [ApiColorScaleCriterion/GetType](../usage-api/spreadsheet-api/ApiColorScaleCriterion/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiColorScaleCriterion/GetValue](../usage-api/spreadsheet-api/ApiColorScaleCriterion/Methods/GetValue.md) method to the Spreadsheet API.
- Added the [ApiColorScaleCriterion/SetColor](../usage-api/spreadsheet-api/ApiColorScaleCriterion/Methods/SetColor.md) method to the Spreadsheet API.
- Added the [ApiColorScaleCriterion/SetType](../usage-api/spreadsheet-api/ApiColorScaleCriterion/Methods/SetType.md) method to the Spreadsheet API.
- Added the [ApiColorScaleCriterion/SetValue](../usage-api/spreadsheet-api/ApiColorScaleCriterion/Methods/SetValue.md) method to the Spreadsheet API.
- Added the [XlConditionValueTypes](../usage-api/spreadsheet-api/Enumeration/XlConditionValueTypes.md) type to the simple type definitions.

### Databar methods

- Added the [ApiDatabar](../usage-api/spreadsheet-api/ApiDatabar/ApiDatabar.md) class to the Spreadsheet API.
- Added the [ApiDatabar/Delete](../usage-api/spreadsheet-api/ApiDatabar/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetAppliesTo](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetAppliesTo.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetAxisColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetAxisColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetAxisPosition](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetAxisPosition.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetBarColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetBarColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetBarBorderColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetBarBorderColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetBarFillType](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetBarFillType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetDirection](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetDirection.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetFormula](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetFormula.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetMaxPointType](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetMaxPointType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetMaxPointValue](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetMaxPointValue.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetMinPointType](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetMinPointType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetMinPointValue](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetMinPointValue.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetNegativeBarColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetNegativeBarColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetNegativeBorderColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetNegativeBorderColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetParent](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetPercentMax](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetPercentMax.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetPercentMin](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetPercentMin.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetPriority](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetPriority.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetPTCondition](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetPTCondition.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetScopeType](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetScopeType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetShowValue](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetShowValue.md) method to the Spreadsheet API.
- Added the [ApiDatabar/GetType](../usage-api/spreadsheet-api/ApiDatabar/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/ModifyAppliesToRange](../usage-api/spreadsheet-api/ApiDatabar/Methods/ModifyAppliesToRange.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetAxisColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetAxisColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetAxisPosition](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetAxisPosition.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetBarBorderColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetBarBorderColor.md) method to the Spreadsheet API.v
- Added the [ApiDatabar/SetBarColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetBarColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetBarFillType](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetBarFillType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetDirection](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetDirection.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetFirstPriority](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetFirstPriority.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetLastPriority](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetLastPriority.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetMaxPointType](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetMaxPointType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetMaxPointValue](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetMaxPointValue.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetMinPointType](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetMinPointType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetMinPointValue](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetMinPointValue.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetNegativeBarColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetNegativeBarColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetNegativeBorderColor](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetNegativeBorderColor.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetPercentMax](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetPercentMax.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetPercentMin](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetPercentMin.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetPriority](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetPriority.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetScopeType](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetScopeType.md) method to the Spreadsheet API.
- Added the [ApiDatabar/SetShowValue](../usage-api/spreadsheet-api/ApiDatabar/Methods/SetShowValue.md) method to the Spreadsheet API.
- Added the [XlDataBarAxisPosition](../usage-api/spreadsheet-api/Enumeration/XlDataBarAxisPosition.md) type to the simple type definitions.
- Added the [XlDataBarFillType](../usage-api/spreadsheet-api/Enumeration/XlDataBarFillType.md) type to the simple type definitions.
- Added the [XlReadingOrder](../usage-api/spreadsheet-api/Enumeration/XlReadingOrder.md) type to the simple type definitions.

### Icon set methods

- Added the [ApiIconCriterion](../usage-api/spreadsheet-api/ApiIconCriterion/ApiIconCriterion.md) class to the Spreadsheet API.
- Added the [ApiIconCriterion/GetIcon](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/GetIcon.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/GetIndex](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/GetIndex.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/GetOperator](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/GetOperator.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/GetType](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/GetValue](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/GetValue.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/SetIcon](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/SetIcon.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/SetOperator](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/SetOperator.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/SetType](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/SetType.md) method to the Spreadsheet API.
- Added the [ApiIconCriterion/SetValue](../usage-api/spreadsheet-api/ApiIconCriterion/Methods/SetValue.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition](../usage-api/spreadsheet-api/ApiIconSetCondition/ApiIconSetCondition.md) class to the Spreadsheet API.
- Added the [ApiIconSetCondition/Delete](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetAppliesTo](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetAppliesTo.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetFormula](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetFormula.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetIconCriteria](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetIconCriteria.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetIconSet](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetIconSet.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetParent](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetPercentileValues](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetPercentileValues.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetPriority](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetPriority.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetPTCondition](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetPTCondition.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetReverseOrder](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetReverseOrder.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetScopeType](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetScopeType.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetShowIconOnly](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetShowIconOnly.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/GetType](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/ModifyAppliesToRange](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/ModifyAppliesToRange.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetFirstPriority](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetFirstPriority.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetIconSet](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetIconSet.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetLastPriority](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetLastPriority.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetPercentileValues](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetPercentileValues.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetPriority](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetPriority.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetReverseOrder](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetReverseOrder.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetScopeType](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetScopeType.md) method to the Spreadsheet API.
- Added the [ApiIconSetCondition/SetShowIconOnly](../usage-api/spreadsheet-api/ApiIconSetCondition/Methods/SetShowIconOnly.md) method to the Spreadsheet API.
- Added the [XlIcon](../usage-api/spreadsheet-api/Enumeration/XlIcon.md) type to the simple type definitions.
- Added the [XlIconSet](../usage-api/spreadsheet-api/Enumeration/XlIconSet.md) type to the simple type definitions.

### Top 10 methods

- Added the [ApiTop10](../usage-api/spreadsheet-api/ApiTop10/ApiTop10.md) class to the Spreadsheet API.
- Added the [ApiTop10/Delete](../usage-api/spreadsheet-api/ApiTop10/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetAppliesTo](../usage-api/spreadsheet-api/ApiTop10/Methods/GetAppliesTo.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetFillColor](../usage-api/spreadsheet-api/ApiTop10/Methods/GetFillColor.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetFont](../usage-api/spreadsheet-api/ApiTop10/Methods/GetFont.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetNumberFormat](../usage-api/spreadsheet-api/ApiTop10/Methods/GetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetParent](../usage-api/spreadsheet-api/ApiTop10/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetPercent](../usage-api/spreadsheet-api/ApiTop10/Methods/GetPercent.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetPriority](../usage-api/spreadsheet-api/ApiTop10/Methods/GetPriority.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetPTCondition](../usage-api/spreadsheet-api/ApiTop10/Methods/GetPTCondition.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetRank](../usage-api/spreadsheet-api/ApiTop10/Methods/GetRank.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetScopeType](../usage-api/spreadsheet-api/ApiTop10/Methods/GetScopeType.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetTopBottom](../usage-api/spreadsheet-api/ApiTop10/Methods/GetTopBottom.md) method to the Spreadsheet API.
- Added the [ApiTop10/GetType](../usage-api/spreadsheet-api/ApiTop10/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiTop10/ModifyAppliesToRange](../usage-api/spreadsheet-api/ApiTop10/Methods/ModifyAppliesToRange.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetFillColor](../usage-api/spreadsheet-api/ApiTop10/Methods/SetFillColor.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetFirstPriority](../usage-api/spreadsheet-api/ApiTop10/Methods/SetFirstPriority.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetLastPriority](../usage-api/spreadsheet-api/ApiTop10/Methods/SetLastPriority.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetNumberFormat](../usage-api/spreadsheet-api/ApiTop10/Methods/SetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetPercent](../usage-api/spreadsheet-api/ApiTop10/Methods/SetPercent.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetPriority](../usage-api/spreadsheet-api/ApiTop10/Methods/SetPriority.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetRank](../usage-api/spreadsheet-api/ApiTop10/Methods/SetRank.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetScopeType](../usage-api/spreadsheet-api/ApiTop10/Methods/SetScopeType.md) method to the Spreadsheet API.
- Added the [ApiTop10/SetTopBottom](../usage-api/spreadsheet-api/ApiTop10/Methods/SetTopBottom.md) method to the Spreadsheet API.
- Added the [XlTopBottom](../usage-api/spreadsheet-api/Enumeration/XlTopBottom.md) type to the simple type definitions.

### Unique values methods

- Added the [ApiUniqueValues](../usage-api/spreadsheet-api/ApiUniqueValues/ApiUniqueValues.md) class to the Spreadsheet API.
- Added the [ApiUniqueValues/Delete](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/Delete.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetAppliesTo](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetAppliesTo.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetDupeUnique](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetDupeUnique.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetFillColor](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetFillColor.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetFont](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetFont.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetNumberFormat](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetParent](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetParent.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetPriority](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetPriority.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetPTCondition](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetPTCondition.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetScopeType](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetScopeType.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/GetType](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/ModifyAppliesToRange](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/ModifyAppliesToRange.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/SetDupeUnique](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetDupeUnique.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/SetFillColor](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetFillColor.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/SetFirstPriority](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetFirstPriority.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/SetLastPriority](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetLastPriority.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/SetNumberFormat](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetNumberFormat.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/SetPriority](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetPriority.md) method to the Spreadsheet API.
- Added the [ApiUniqueValues/SetScopeType](../usage-api/spreadsheet-api/ApiUniqueValues/Methods/SetScopeType.md) method to the Spreadsheet API.
- Added the [XlDuplicateValues](../usage-api/spreadsheet-api/Enumeration/XlDuplicateValues.md) type to the simple type definitions.

### Geometry methods

- Added the [Api/CreateCustomGeometry](../usage-api/document-api/Api/Methods/CreateCustomGeometry.md) method to the Document API.
- Added the [Api/CreatePresetGeometry](../usage-api/document-api/Api/Methods/CreatePresetGeometry.md) method to the Document API.
- Added the [ApiGeometry](../usage-api/document-api/ApiGeometry/ApiGeometry.md) class to the Document API.
- Added the [ApiGeometry/AddAdj](../usage-api/document-api/ApiGeometry/Methods/AddAdj.md) method to the Document API.
- Added the [ApiGeometry/AddConnectionPoint](../usage-api/document-api/ApiGeometry/Methods/AddConnectionPoint.md) method to the Document API.
- Added the [ApiGeometry/AddGuide](../usage-api/document-api/ApiGeometry/Methods/AddGuide.md) method to the Document API.
- Added the [ApiGeometry/AddPath](../usage-api/document-api/ApiGeometry/Methods/AddPath.md) method to the Document API.
- Added the [ApiGeometry/GetAdjValue](../usage-api/document-api/ApiGeometry/Methods/GetAdjValue.md) method to the Document API.
- Added the [ApiGeometry/GetPath](../usage-api/document-api/ApiGeometry/Methods/GetPath.md) method to the Document API.
- Added the [ApiGeometry/GetPathCount](../usage-api/document-api/ApiGeometry/Methods/GetPathCount.md) method to the Document API.
- Added the [ApiGeometry/GetPaths](../usage-api/document-api/ApiGeometry/Methods/GetPaths.md) method to the Document API.
- Added the [ApiGeometry/GetPreset](../usage-api/document-api/ApiGeometry/Methods/GetPreset.md) method to the Document API.
- Added the [ApiGeometry/IsCustom](../usage-api/document-api/ApiGeometry/Methods/IsCustom.md) method to the Document API.
- Added the [ApiGeometry/SetAdjValue](../usage-api/document-api/ApiGeometry/Methods/SetAdjValue.md) method to the Document API.
- Added the [ApiGeometry/SetTextRect](../usage-api/document-api/ApiGeometry/Methods/SetTextRect.md) method to the Document API.
- Added the [ApiShape/GetGeometry](../usage-api/document-api/ApiShape/Methods/GetGeometry.md) method to the Document API.
- Added the [ApiShape/SetGeometry](../usage-api/document-api/ApiShape/Methods/SetGeometry.md) method to the Document API.
- Added the [Api/CreateCustomGeometry](../usage-api/spreadsheet-api/Api/Methods/CreateCustomGeometry.md) method to the Spreadsheet API.
- Added the [Api/CreatePresetGeometry](../usage-api/spreadsheet-api/Api/Methods/CreatePresetGeometry.md) method to the Spreadsheet API.
- Added the [ApiGeometry](../usage-api/spreadsheet-api/ApiGeometry/ApiGeometry.md) class to the Spreadsheet API.
- Added the [ApiGeometry/AddAdj](../usage-api/spreadsheet-api/ApiGeometry/Methods/AddAdj.md) method to the Spreadsheet API.
- Added the [ApiGeometry/AddConnectionPoint](../usage-api/spreadsheet-api/ApiGeometry/Methods/AddConnectionPoint.md) method to the Spreadsheet API.
- Added the [ApiGeometry/AddGuide](../usage-api/spreadsheet-api/ApiGeometry/Methods/AddGuide.md) method to the Spreadsheet API.
- Added the [ApiGeometry/AddPath](../usage-api/spreadsheet-api/ApiGeometry/Methods/AddPath.md) method to the Spreadsheet API.
- Added the [ApiGeometry/GetAdjValue](../usage-api/spreadsheet-api/ApiGeometry/Methods/GetAdjValue.md) method to the Spreadsheet API.
- Added the [ApiGeometry/GetPath](../usage-api/spreadsheet-api/ApiGeometry/Methods/GetPath.md) method to the Spreadsheet API.
- Added the [ApiGeometry/GetPathCount](../usage-api/spreadsheet-api/ApiGeometry/Methods/GetPathCount.md) method to the Spreadsheet API.
- Added the [ApiGeometry/GetPaths](../usage-api/spreadsheet-api/ApiGeometry/Methods/GetPaths.md) method to the Spreadsheet API.
- Added the [ApiGeometry/GetPreset](../usage-api/spreadsheet-api/ApiGeometry/Methods/GetPreset.md) method to the Spreadsheet API.
- Added the [ApiGeometry/IsCustom](../usage-api/spreadsheet-api/ApiGeometry/Methods/IsCustom.md) method to the Spreadsheet API.
- Added the [ApiGeometry/SetAdjValue](../usage-api/spreadsheet-api/ApiGeometry/Methods/SetAdjValue.md) method to the Spreadsheet API.
- Added the [ApiGeometry/SetTextRect](../usage-api/spreadsheet-api/ApiGeometry/Methods/SetTextRect.md) method to the Spreadsheet API.
- Added the [ApiShape/GetGeometry](../usage-api/spreadsheet-api/ApiShape/Methods/GetGeometry.md) method to the Spreadsheet API.
- Added the [ApiShape/SetGeometry](../usage-api/spreadsheet-api/ApiShape/Methods/SetGeometry.md) method to the Spreadsheet API.
- Added the [Api/CreateCustomGeometry](../usage-api/presentation-api/Api/Methods/CreateCustomGeometry.md) method to the Presentation API.
- Added the [Api/CreatePresetGeometry](../usage-api/presentation-api/Api/Methods/CreatePresetGeometry.md) method to the Presentation API.
- Added the [ApiGeometry](../usage-api/presentation-api/ApiGeometry/ApiGeometry.md) class to the Presentation API.
- Added the [ApiGeometry/AddAdj](../usage-api/presentation-api/ApiGeometry/Methods/AddAdj.md) method to the Presentation API.
- Added the [ApiGeometry/AddConnectionPoint](../usage-api/presentation-api/ApiGeometry/Methods/AddConnectionPoint.md) method to the Presentation API.
- Added the [ApiGeometry/AddGuide](../usage-api/presentation-api/ApiGeometry/Methods/AddGuide.md) method to the Presentation API.
- Added the [ApiGeometry/AddPath](../usage-api/presentation-api/ApiGeometry/Methods/AddPath.md) method to the Presentation API.
- Added the [ApiGeometry/GetAdjValue](../usage-api/presentation-api/ApiGeometry/Methods/GetAdjValue.md) method to the Presentation API.
- Added the [ApiGeometry/GetPath](../usage-api/presentation-api/ApiGeometry/Methods/GetPath.md) method to the Presentation API.
- Added the [ApiGeometry/GetPathCount](../usage-api/presentation-api/ApiGeometry/Methods/GetPathCount.md) method to the Presentation API.
- Added the [ApiGeometry/GetPaths](../usage-api/presentation-api/ApiGeometry/Methods/GetPaths.md) method to the Presentation API.
- Added the [ApiGeometry/GetPreset](../usage-api/presentation-api/ApiGeometry/Methods/GetPreset.md) method to the Presentation API.
- Added the [ApiGeometry/IsCustom](../usage-api/presentation-api/ApiGeometry/Methods/IsCustom.md) method to the Presentation API.
- Added the [ApiGeometry/SetAdjValue](../usage-api/presentation-api/ApiGeometry/Methods/SetAdjValue.md) method to the Presentation API.
- Added the [ApiGeometry/SetTextRect](../usage-api/presentation-api/ApiGeometry/Methods/SetTextRect.md) method to the Presentation API.
- Added the [ApiShape/GetGeometry](../usage-api/presentation-api/ApiShape/Methods/GetGeometry.md) method to the Presentation API.
- Added the [ApiShape/SetGeometry](../usage-api/presentation-api/ApiShape/Methods/SetGeometry.md) method to the Presentation API.
- Added the [GeometryFormulaType](../usage-api/document-api/Enumeration/GeometryFormulaType.md) type to the simple type definitions.

### Path methods

- Added the [ApiPath](../usage-api/document-api/ApiPath/ApiPath.md) class to the Document API.
- Added the [ApiPath/ArcTo](../usage-api/document-api/ApiPath/Methods/ArcTo.md) method to the Document API.
- Added the [ApiPath/CubicBezTo](../usage-api/document-api/ApiPath/Methods/CubicBezTo.md) method to the Document API.
- Added the [ApiPath/Close](../usage-api/document-api/ApiPath/Methods/Close.md) method to the Document API.
- Added the [ApiPath/GetCommand](../usage-api/document-api/ApiPath/Methods/GetCommand.md) method to the Document API.
- Added the [ApiPath/GetCommandCount](../usage-api/document-api/ApiPath/Methods/GetCommandCount.md) method to the Document API.
- Added the [ApiPath/GetCommands](../usage-api/document-api/ApiPath/Methods/GetCommands.md) method to the Document API.
- Added the [ApiPath/GetFill](../usage-api/document-api/ApiPath/Methods/GetFill.md) method to the Document API.
- Added the [ApiPath/GetHeight](../usage-api/document-api/ApiPath/Methods/GetHeight.md) method to the Document API.
- Added the [ApiPath/GetStroke](../usage-api/document-api/ApiPath/Methods/GetStroke.md) method to the Document API.
- Added the [ApiPath/GetWidth](../usage-api/document-api/ApiPath/Methods/GetWidth.md) method to the Document API.
- Added the [ApiPath/LineTo](../usage-api/document-api/ApiPath/Methods/LineTo.md) method to the Document API.
- Added the [ApiPath/MoveTo](../usage-api/document-api/ApiPath/Methods/MoveTo.md) method to the Document API.
- Added the [ApiPath/QuadBezTo](../usage-api/document-api/ApiPath/Methods/QuadBezTo.md) method to the Document API.
- Added the [ApiPath/SetFill](../usage-api/document-api/ApiPath/Methods/SetFill.md) method to the Document API.
- Added the [ApiPath/SetHeight](../usage-api/document-api/ApiPath/Methods/SetHeight.md) method to the Document API.
- Added the [ApiPath/SetStroke](../usage-api/document-api/ApiPath/Methods/SetStroke.md) method to the Document API.
- Added the [ApiPath/SetWidth](../usage-api/document-api/ApiPath/Methods/SetWidth.md) method to the Document API.
- Added the [ApiPath](../usage-api/spreadsheet-api/ApiPath/ApiPath.md) class to the Spreadsheet API.
- Added the [ApiPath/ArcTo](../usage-api/spreadsheet-api/ApiPath/Methods/ArcTo.md) method to the Spreadsheet API.
- Added the [ApiPath/CubicBezTo](../usage-api/spreadsheet-api/ApiPath/Methods/CubicBezTo.md) method to the Spreadsheet API.
- Added the [ApiPath/Close](../usage-api/document-api/ApiPath/Methods/Close.md) method to the Spreadsheet API.
- Added the [ApiPath/GetCommand](../usage-api/spreadsheet-api/ApiPath/Methods/GetCommand.md) method to the Spreadsheet API.
- Added the [ApiPath/GetCommandCount](../usage-api/spreadsheet-api/ApiPath/Methods/GetCommandCount.md) method to the Spreadsheet API.
- Added the [ApiPath/GetCommands](../usage-api/spreadsheet-api/ApiPath/Methods/GetCommands.md) method to the Spreadsheet API.
- Added the [ApiPath/GetFill](../usage-api/spreadsheet-api/ApiPath/Methods/GetFill.md) method to the Spreadsheet API.
- Added the [ApiPath/GetHeight](../usage-api/spreadsheet-api/ApiPath/Methods/GetHeight.md) method to the Spreadsheet API.
- Added the [ApiPath/GetStroke](../usage-api/spreadsheet-api/ApiPath/Methods/GetStroke.md) method to the Spreadsheet API.
- Added the [ApiPath/GetWidth](../usage-api/spreadsheet-api/ApiPath/Methods/GetWidth.md) method to the Spreadsheet API.
- Added the [ApiPath/LineTo](../usage-api/spreadsheet-api/ApiPath/Methods/LineTo.md) method to the Spreadsheet API.
- Added the [ApiPath/MoveTo](../usage-api/spreadsheet-api/ApiPath/Methods/MoveTo.md) method to the Spreadsheet API.
- Added the [ApiPath/QuadBezTo](../usage-api/spreadsheet-api/ApiPath/Methods/QuadBezTo.md) method to the Spreadsheet API.
- Added the [ApiPath/SetFill](../usage-api/spreadsheet-api/ApiPath/Methods/SetFill.md) method to the Spreadsheet API.
- Added the [ApiPath/SetHeight](../usage-api/spreadsheet-api/ApiPath/Methods/SetHeight.md) method to the Spreadsheet API.
- Added the [ApiPath/SetStroke](../usage-api/spreadsheet-api/ApiPath/Methods/SetStroke.md) method to the Spreadsheet API.
- Added the [ApiPath/SetWidth](../usage-api/spreadsheet-api/ApiPath/Methods/SetWidth.md) method to the Spreadsheet API.
- Added the [ApiPath](../usage-api/presentation-api/ApiPath/ApiPath.md) class to the Presentation API.
- Added the [ApiPath/ArcTo](../usage-api/presentation-api/ApiPath/Methods/ArcTo.md) method to the Presentation API.
- Added the [ApiPath/CubicBezTo](../usage-api/presentation-api/ApiPath/Methods/CubicBezTo.md) method to the Presentation API.
- Added the [ApiPath/Close](../usage-api/presentation-api/ApiPath/Methods/Close.md) method to the Presentation API.
- Added the [ApiPath/GetCommand](../usage-api/presentation-api/ApiPath/Methods/GetCommand.md) method to the Presentation API.
- Added the [ApiPath/GetCommandCount](../usage-api/presentation-api/ApiPath/Methods/GetCommandCount.md) method to the Presentation API.
- Added the [ApiPath/GetCommands](../usage-api/presentation-api/ApiPath/Methods/GetCommands.md) method to the Presentation API.
- Added the [ApiPath/GetFill](../usage-api/presentation-api/ApiPath/Methods/GetFill.md) method to the Presentation API.
- Added the [ApiPath/GetHeight](../usage-api/presentation-api/ApiPath/Methods/GetHeight.md) method to the Presentation API.
- Added the [ApiPath/GetStroke](../usage-api/presentation-api/ApiPath/Methods/GetStroke.md) method to the Presentation API.
- Added the [ApiPath/GetWidth](../usage-api/presentation-api/ApiPath/Methods/GetWidth.md) method to the Presentation API.
- Added the [ApiPath/LineTo](../usage-api/presentation-api/ApiPath/Methods/LineTo.md) method to the Presentation API.
- Added the [ApiPath/MoveTo](../usage-api/presentation-api/ApiPath/Methods/MoveTo.md) method to the Presentation API.
- Added the [ApiPath/QuadBezTo](../usage-api/presentation-api/ApiPath/Methods/QuadBezTo.md) method to the Presentation API.
- Added the [ApiPath/SetFill](../usage-api/presentation-api/ApiPath/Methods/SetFill.md) method to the Presentation API.
- Added the [ApiPath/SetHeight](../usage-api/presentation-api/ApiPath/Methods/SetHeight.md) method to the Presentation API.
- Added the [ApiPath/SetStroke](../usage-api/presentation-api/ApiPath/Methods/SetStroke.md) method to the Presentation API.
- Added the [ApiPath/SetWidth](../usage-api/presentation-api/ApiPath/Methods/SetWidth.md) method to the Presentation API.
- Added the [PathFillType](../usage-api/document-api/Enumeration/PathFillType.md) type to the simple type definitions.

### Path command methods

- Added the [ApiPathCommand](../usage-api/document-api/ApiPathCommand/ApiPathCommand.md) class to the Document API.
- Added the [ApiPathCommand/GetType](../usage-api/document-api/ApiPathCommand/Methods/GetType.md) method to the Document API.
- Added the [ApiPathCommand/GetX](../usage-api/document-api/ApiPathCommand/Methods/GetX.md) method to the Document API.
- Added the [ApiPathCommand/GetY](../usage-api/document-api/ApiPathCommand/Methods/GetY.md) method to the Document API.
- Added the [ApiPathCommand/GetX0](../usage-api/document-api/ApiPathCommand/Methods/GetX0.md) method to the Document API.
- Added the [ApiPathCommand/GetY0](../usage-api/document-api/ApiPathCommand/Methods/GetY0.md) method to the Document API.
- Added the [ApiPathCommand/GetX1](../usage-api/document-api/ApiPathCommand/Methods/GetX1.md) method to the Document API.
- Added the [ApiPathCommand/GetY1](../usage-api/document-api/ApiPathCommand/Methods/GetY1.md) method to the Document API.
- Added the [ApiPathCommand/GetX2](../usage-api/document-api/ApiPathCommand/Methods/GetX2.md) method to the Document API.
- Added the [ApiPathCommand/GetY2](../usage-api/document-api/ApiPathCommand/Methods/GetY2.md) method to the Document API.
- Added the [ApiPathCommand/GetWR](../usage-api/document-api/ApiPathCommand/Methods/GetWR.md) method to the Document API.
- Added the [ApiPathCommand/GetHR](../usage-api/document-api/ApiPathCommand/Methods/GetHR.md) method to the Presentation API.
- Added the [ApiPathCommand/GetStartAngle](../usage-api/document-api/ApiPathCommand/Methods/GetStartAngle.md) method to the Document API.
- Added the [ApiPathCommand/GetSweepAngle](../usage-api/document-api/ApiPathCommand/Methods/GetSweepAngle.md) method to the Document API.
- Added the [ApiPathCommand](../usage-api/spreadsheet-api/ApiPathCommand/ApiPathCommand.md) class to the Spreadsheet API.
- Added the [ApiPathCommand/GetType](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetType.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetX](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetX.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetY](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetY.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetX0](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetX0.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetY0](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetY0.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetX1](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetX1.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetY1](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetY1.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetX2](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetX2.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetY2](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetY2.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetWR](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetWR.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetHR](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetHR.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetStartAngle](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetStartAngle.md) method to the Spreadsheet API.
- Added the [ApiPathCommand/GetSweepAngle](../usage-api/spreadsheet-api/ApiPathCommand/Methods/GetSweepAngle.md) method to the Spreadsheet API.
- Added the [ApiPathCommand](../usage-api/presentation-api/ApiPathCommand/ApiPathCommand.md) class to the Presentation API.
- Added the [ApiPathCommand/GetType](../usage-api/presentation-api/ApiPathCommand/Methods/GetType.md) method to the Presentation API.
- Added the [ApiPathCommand/GetX](../usage-api/presentation-api/ApiPathCommand/Methods/GetX.md) method to the Presentation API.
- Added the [ApiPathCommand/GetY](../usage-api/presentation-api/ApiPathCommand/Methods/GetY.md) method to the Presentation API.
- Added the [ApiPathCommand/GetX0](../usage-api/presentation-api/ApiPathCommand/Methods/GetX0.md) method to the Presentation API.
- Added the [ApiPathCommand/GetY0](../usage-api/presentation-api/ApiPathCommand/Methods/GetY0.md) method to the Presentation API.
- Added the [ApiPathCommand/GetX1](../usage-api/presentation-api/ApiPathCommand/Methods/GetX1.md) method to the Presentation API.
- Added the [ApiPathCommand/GetY1](../usage-api/presentation-api/ApiPathCommand/Methods/GetY1.md) method to the Presentation API.
- Added the [ApiPathCommand/GetX2](../usage-api/presentation-api/ApiPathCommand/Methods/GetX2.md) method to the Presentation API.
- Added the [ApiPathCommand/GetY2](../usage-api/presentation-api/ApiPathCommand/Methods/GetY2.md) method to the Presentation API.
- Added the [ApiPathCommand/GetWR](../usage-api/presentation-api/ApiPathCommand/Methods/GetWR.md) method to the Presentation API.
- Added the [ApiPathCommand/GetHR](../usage-api/presentation-api/ApiPathCommand/Methods/GetHR.md) method to the Presentation API.
- Added the [ApiPathCommand/GetStartAngle](../usage-api/presentation-api/ApiPathCommand/Methods/GetStartAngle.md) method to the Presentation API.
- Added the [ApiPathCommand/GetSweepAngle](../usage-api/presentation-api/ApiPathCommand/Methods/GetSweepAngle.md) method to the Presentation API.
- Added the [PathCommandType](../usage-api/document-api/Enumeration/PathCommandType.md) type to the simple type definitions.

### Custom XML methods

- Added the [ApiCustomXmlNode](../usage-api/spreadsheet-api/ApiCustomXmlNode/ApiCustomXmlNode.md) class to Spreadsheet API.
- Added the [ApiCustomXmlNode/Add](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/Add.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/Delete](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/DeleteAttribute](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/DeleteAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetAttribute](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetAttributes](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetAttributes.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetClassType](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetNodeName](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetNodeName.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetNodes](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetNodes.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetNodeValue](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetNodeValue.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetParent](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetText](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetText.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetXml](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetXml.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/GetXPath](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/GetXPath.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/SetAttribute](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/SetAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/SetNodeValue](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/SetNodeValue.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/SetText](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/SetText.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/SetXml](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/SetXml.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode/UpdateAttribute](../usage-api/spreadsheet-api/ApiCustomXmlNode/Methods/UpdateAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart](../usage-api/spreadsheet-api/ApiCustomXmlPart/ApiCustomXmlPart.md) class to Spreadsheet API.
- Added the [ApiCustomXmlPart/Delete](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/DeleteAttribute](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/DeleteAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/DeleteElement](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/DeleteElement.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/GetAttribute](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/GetAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/GetClassType](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/GetId](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/GetId.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/GetNodes](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/GetNodes.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/GetXml](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/GetXml.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/InsertAttribute](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/InsertAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/InsertElement](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/InsertElement.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/UpdateAttribute](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/UpdateAttribute.md) method to Spreadsheet API.
- Added the [ApiCustomXmlPart/UpdateElement](../usage-api/spreadsheet-api/ApiCustomXmlPart/Methods/UpdateElement.md) method to Spreadsheet API.
- Added the [ApiCustomXmlParts](../usage-api/spreadsheet-api/ApiCustomXmlParts/ApiCustomXmlParts.md) class to Spreadsheet API.
- Added the [ApiCustomXmlParts/Add](../usage-api/spreadsheet-api/ApiCustomXmlParts/Methods/Add.md) method to Spreadsheet API.
- Added the [ApiCustomXmlParts/GetAll](../usage-api/spreadsheet-api/ApiCustomXmlParts/Methods/GetAll.md) method to Spreadsheet API.
- Added the [ApiCustomXmlParts/GetById](../usage-api/spreadsheet-api/ApiCustomXmlParts/Methods/GetById.md) method to Spreadsheet API.
- Added the [ApiCustomXmlParts/GetByNamespace](../usage-api/spreadsheet-api/ApiCustomXmlParts/Methods/GetByNamespace.md) method to Spreadsheet API.
- Added the [ApiCustomXmlParts/GetClassType](../usage-api/spreadsheet-api/ApiCustomXmlParts/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiCustomXmlParts/GetCount](../usage-api/spreadsheet-api/ApiCustomXmlParts/Methods/GetCount.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetCustomXmlParts](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetCustomXmlParts.md) method to Spreadsheet API.
- Added the [ApiCustomXmlNode](../usage-api/presentation-api/ApiCustomXmlNode/ApiCustomXmlNode.md) class to Presentation API.
- Added the [ApiCustomXmlNode/Add](../usage-api/presentation-api/ApiCustomXmlNode/Methods/Add.md) method to Presentation API.
- Added the [ApiCustomXmlNode/Delete](../usage-api/presentation-api/ApiCustomXmlNode/Methods/Delete.md) method to Presentation API.
- Added the [ApiCustomXmlNode/DeleteAttribute](../usage-api/presentation-api/ApiCustomXmlNode/Methods/DeleteAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetAttribute](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetAttributes](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetAttributes.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetClassType](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetNodeName](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetNodeName.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetNodes](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetNodes.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetNodeValue](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetNodeValue.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetParent](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetParent.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetText](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetText.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetXml](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetXml.md) method to Presentation API.
- Added the [ApiCustomXmlNode/GetXPath](../usage-api/presentation-api/ApiCustomXmlNode/Methods/GetXPath.md) method to Presentation API.
- Added the [ApiCustomXmlNode/SetAttribute](../usage-api/presentation-api/ApiCustomXmlNode/Methods/SetAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlNode/SetNodeValue](../usage-api/presentation-api/ApiCustomXmlNode/Methods/SetNodeValue.md) method to Presentation API.
- Added the [ApiCustomXmlNode/SetText](../usage-api/presentation-api/ApiCustomXmlNode/Methods/SetText.md) method to Presentation API.
- Added the [ApiCustomXmlNode/SetXml](../usage-api/presentation-api/ApiCustomXmlNode/Methods/SetXml.md) method to Presentation API.
- Added the [ApiCustomXmlNode/UpdateAttribute](../usage-api/presentation-api/ApiCustomXmlNode/Methods/UpdateAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlPart](../usage-api/presentation-api/ApiCustomXmlPart/ApiCustomXmlPart.md) class to Presentation API.
- Added the [ApiCustomXmlPart/Delete](../usage-api/presentation-api/ApiCustomXmlPart/Methods/Delete.md) method to Presentation API.
- Added the [ApiCustomXmlPart/DeleteAttribute](../usage-api/presentation-api/ApiCustomXmlPart/Methods/DeleteAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlPart/DeleteElement](../usage-api/presentation-api/ApiCustomXmlPart/Methods/DeleteElement.md) method to Presentation API.
- Added the [ApiCustomXmlPart/GetAttribute](../usage-api/presentation-api/ApiCustomXmlPart/Methods/GetAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlPart/GetClassType](../usage-api/presentation-api/ApiCustomXmlPart/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiCustomXmlPart/GetId](../usage-api/presentation-api/ApiCustomXmlPart/Methods/GetId.md) method to Presentation API.
- Added the [ApiCustomXmlPart/GetNodes](../usage-api/presentation-api/ApiCustomXmlPart/Methods/GetNodes.md) method to Presentation API.
- Added the [ApiCustomXmlPart/GetXml](../usage-api/presentation-api/ApiCustomXmlPart/Methods/GetXml.md) method to Presentation API.
- Added the [ApiCustomXmlPart/InsertAttribute](../usage-api/presentation-api/ApiCustomXmlPart/Methods/InsertAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlPart/InsertElement](../usage-api/presentation-api/ApiCustomXmlPart/Methods/InsertElement.md) method to Presentation API.
- Added the [ApiCustomXmlPart/UpdateAttribute](../usage-api/presentation-api/ApiCustomXmlPart/Methods/UpdateAttribute.md) method to Presentation API.
- Added the [ApiCustomXmlPart/UpdateElement](../usage-api/presentation-api/ApiCustomXmlPart/Methods/UpdateElement.md) method to Presentation API.
- Added the [ApiCustomXmlParts](../usage-api/presentation-api/ApiCustomXmlParts/ApiCustomXmlParts.md) class to Presentation API.
- Added the [ApiCustomXmlParts/Add](../usage-api/presentation-api/ApiCustomXmlParts/Methods/Add.md) method to Presentation API.
- Added the [ApiCustomXmlParts/GetAll](../usage-api/presentation-api/ApiCustomXmlParts/Methods/GetAll.md) method to Presentation API.
- Added the [ApiCustomXmlParts/GetById](../usage-api/presentation-api/ApiCustomXmlParts/Methods/GetById.md) method to Presentation API.
- Added the [ApiCustomXmlParts/GetByNamespace](../usage-api/presentation-api/ApiCustomXmlParts/Methods/GetByNamespace.md) method to Presentation API.
- Added the [ApiCustomXmlParts/GetClassType](../usage-api/presentation-api/ApiCustomXmlParts/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiCustomXmlParts/GetCount](../usage-api/presentation-api/ApiCustomXmlParts/Methods/GetCount.md) method to Presentation API.
- Added the [ApiPresentation/GetCustomXmlParts](../usage-api/presentation-api/ApiPresentation/Methods/GetCustomXmlParts.md) method to Presentation API.

### Conversion methods

- Added the [Api/CentimetersToPoints](../usage-api/document-api/Api/Methods/CentimetersToPoints.md) method to the Document API.
- Added the [Api/EmusToPoints](../usage-api/document-api/Api/Methods/EmusToPoints.md) method to the Document API.
- Added the [Api/InchesToPoints](../usage-api/document-api/Api/Methods/InchesToPoints.md) method to the Document API.
- Added the [Api/LinesToPoints](../usage-api/document-api/Api/Methods/LinesToPoints.md) method to the Document API.
- Added the [Api/MillimetersToPixels](../usage-api/document-api/Api/Methods/MillimetersToPixels.md) method to the Document API.
- Added the [Api/MillimetersToPoints](../usage-api/document-api/Api/Methods/MillimetersToPoints.md) method to the Document API.
- Added the [Api/PicasToPoints](../usage-api/document-api/Api/Methods/PicasToPoints.md) method to the Document API.
- Added the [Api/PixelsToEmus](../usage-api/document-api/Api/Methods/PixelsToEmus.md) method to the Document API.
- Added the [Api/PixelsToPoints](../usage-api/document-api/Api/Methods/PixelsToPoints.md) method to the Document API.
- Added the [Api/PointsToCentimeters](../usage-api/document-api/Api/Methods/PointsToCentimeters.md) method to the Document API.
- Added the [Api/PointsToEmus](../usage-api/document-api/Api/Methods/PointsToEmus.md) method to the Document API.
- Added the [Api/PointsToInches](../usage-api/document-api/Api/Methods/PointsToInches.md) method to the Document API.
- Added the [Api/PointsToLines](../usage-api/document-api/Api/Methods/PointsToLines.md) method to the Document API.
- Added the [Api/PointsToMillimeters](../usage-api/document-api/Api/Methods/PointsToMillimeters.md) method to the Document API.
- Added the [Api/PointsToPicas](../usage-api/document-api/Api/Methods/PointsToPicas.md) method to the Document API.
- Added the [Api/PointsToPixels](../usage-api/document-api/Api/Methods/PointsToPixels.md) method to the Document API.
- Added the [Api/PointsToTwips](../usage-api/document-api/Api/Methods/PointsToTwips.md) method to the Document API.
- Added the [Api/TwipsToPoints](../usage-api/document-api/Api/Methods/TwipsToPoints.md) method to the Document API.
- Added the [Api/CentimetersToPoints](../usage-api/spreadsheet-api/Api/Methods/CentimetersToPoints.md) method to the Spreadsheet API.
- Added the [Api/EmusToPoints](../usage-api/spreadsheet-api/Api/Methods/EmusToPoints.md) method to the Spreadsheet API.
- Added the [Api/InchesToPoints](../usage-api/spreadsheet-api/Api/Methods/InchesToPoints.md) method to the Spreadsheet API.
- Added the [Api/LinesToPoints](../usage-api/spreadsheet-api/Api/Methods/LinesToPoints.md) method to the Spreadsheet API.
- Added the [Api/MillimetersToPixels](../usage-api/spreadsheet-api/Api/Methods/MillimetersToPixels.md) method to the Spreadsheet API.
- Added the [Api/MillimetersToPoints](../usage-api/spreadsheet-api/Api/Methods/MillimetersToPoints.md) method to the Spreadsheet API.
- Added the [Api/PicasToPoints](../usage-api/spreadsheet-api/Api/Methods/PicasToPoints.md) method to the Spreadsheet API.
- Added the [Api/PixelsToEmus](../usage-api/spreadsheet-api/Api/Methods/PixelsToEmus.md) method to the Spreadsheet API.
- Added the [Api/PixelsToPoints](../usage-api/spreadsheet-api/Api/Methods/PixelsToPoints.md) method to the Spreadsheet API.
- Added the [Api/PointsToCentimeters](../usage-api/spreadsheet-api/Api/Methods/PointsToCentimeters.md) method to the Spreadsheet API.
- Added the [Api/PointsToEmus](../usage-api/spreadsheet-api/Api/Methods/PointsToEmus.md) method to the Spreadsheet API.
- Added the [Api/PointsToInches](../usage-api/spreadsheet-api/Api/Methods/PointsToInches.md) method to the Spreadsheet API.
- Added the [Api/PointsToLines](../usage-api/spreadsheet-api/Api/Methods/PointsToLines.md) method to the Spreadsheet API.
- Added the [Api/PointsToMillimeters](../usage-api/spreadsheet-api/Api/Methods/PointsToMillimeters.md) method to the Spreadsheet API.
- Added the [Api/PointsToPicas](../usage-api/spreadsheet-api/Api/Methods/PointsToPicas.md) method to the Spreadsheet API.
- Added the [Api/PointsToPixels](../usage-api/spreadsheet-api/Api/Methods/PointsToPixels.md) method to the Spreadsheet API.
- Added the [Api/PointsToTwips](../usage-api/spreadsheet-api/Api/Methods/PointsToTwips.md) method to the Spreadsheet API.
- Added the [Api/TwipsToPoints](../usage-api/spreadsheet-api/Api/Methods/TwipsToPoints.md) method to the Spreadsheet API.
- Added the [Api/CentimetersToPoints](../usage-api/presentation-api/Api/Methods/CentimetersToPoints.md) method to the Presentation API.
- Added the [Api/EmusToPoints](../usage-api/presentation-api/Api/Methods/EmusToPoints.md) method to the Presentation API.
- Added the [Api/InchesToPoints](../usage-api/presentation-api/Api/Methods/InchesToPoints.md) method to the Presentation API.
- Added the [Api/LinesToPoints](../usage-api/presentation-api/Api/Methods/LinesToPoints.md) method to the Presentation API.
- Added the [Api/MillimetersToPixels](../usage-api/presentation-api/Api/Methods/MillimetersToPixels.md) method to the Presentation API.
- Added the [Api/MillimetersToPoints](../usage-api/presentation-api/Api/Methods/MillimetersToPoints.md) method to the Presentation API.
- Added the [Api/PicasToPoints](../usage-api/presentation-api/Api/Methods/PicasToPoints.md) method to the Presentation API.
- Added the [Api/PixelsToEmus](../usage-api/presentation-api/Api/Methods/PixelsToEmus.md) method to the Presentation API.
- Added the [Api/PixelsToPoints](../usage-api/presentation-api/Api/Methods/PixelsToPoints.md) method to the Presentation API.
- Added the [Api/PointsToCentimeters](../usage-api/presentation-api/Api/Methods/PointsToCentimeters.md) method to the Presentation API.
- Added the [Api/PointsToEmus](../usage-api/presentation-api/Api/Methods/PointsToEmus.md) method to the Presentation API.
- Added the [Api/PointsToInches](../usage-api/presentation-api/Api/Methods/PointsToInches.md) method to the Presentation API.
- Added the [Api/PointsToLines](../usage-api/presentation-api/Api/Methods/PointsToLines.md) method to the Presentation API.
- Added the [Api/PointsToMillimeters](../usage-api/presentation-api/Api/Methods/PointsToMillimeters.md) method to the Presentation API.
- Added the [Api/PointsToPicas](../usage-api/presentation-api/Api/Methods/PointsToPicas.md) method to the Presentation API.
- Added the [Api/PointsToPixels](../usage-api/presentation-api/Api/Methods/PointsToPixels.md) method to the Presentation API.
- Added the [Api/PointsToTwips](../usage-api/presentation-api/Api/Methods/PointsToTwips.md) method to the Presentation API.
- Added the [Api/TwipsToPoints](../usage-api/presentation-api/Api/Methods/TwipsToPoints.md) method to the Presentation API.

### Methods for managing properties

- Added the [Api/CreateParaPr](../usage-api/document-api/Api/Methods/CreateParaPr.md) method to the Document API.
- Added the [Api/CreateTableCellPr](../usage-api/document-api/Api/Methods/CreateTableCellPr.md) method to the Document API.
- Added the [Api/CreateTablePr](../usage-api/document-api/Api/Methods/CreateTablePr.md) method to the Document API.
- Added the [Api/CreateTableRowPr](../usage-api/document-api/Api/Methods/CreateTableRowPr.md) method to the Document API.
- Added the [Api/CreateTableStylePr](../usage-api/document-api/Api/Methods/CreateTableStylePr.md) method to the Document API.
- Added the [ApiStyle/SetConditionalTableStyle](../usage-api/document-api/ApiStyle/Methods/SetConditionalTableStyle.md) method to the Document API.
- Added the [ApiStyle/SetParaPr](../usage-api/document-api/ApiStyle/Methods/SetParaPr.md) method to the Document API.
- Added the [ApiStyle/SetTableCellPr](../usage-api/document-api/ApiStyle/Methods/SetTableCellPr.md) method to the Document API.
- Added the [ApiStyle/SetTablePr](../usage-api/document-api/ApiStyle/Methods/SetTablePr.md) method to the Document API.
- Added the [ApiStyle/SetTableRowPr](../usage-api/document-api/ApiStyle/Methods/SetTableRowPr.md) method to the Document API.
- Added the [ApiStyle/SetTextPr](../usage-api/document-api/ApiStyle/Methods/SetTextPr.md) method to the Document API.
- Added the [ApiTableStylePr/SetParaPr](../usage-api/document-api/ApiTableStylePr/Methods/SetParaPr.md) method to the Document API.
- Added the [ApiTableStylePr/SetTableCellPr](../usage-api/document-api/ApiTableStylePr/Methods/SetTableCellPr.md) method to the Document API.
- Added the [ApiTableStylePr/SetTablePr](../usage-api/document-api/ApiTableStylePr/Methods/SetTablePr.md) method to the Document API.
- Added the [ApiTableStylePr/SetTableRowPr](../usage-api/document-api/ApiTableStylePr/Methods/SetTableRowPr.md) method to the Document API.
- Added the [ApiTableStylePr/SetTextPr](../usage-api/document-api/ApiTableStylePr/Methods/SetTextPr.md) method to the Document API.

### Section methods

- Added the [ApiSection/GetFooterDistance](../usage-api/document-api/ApiSection/Methods/GetFooterDistance.md) method to the Document API.
- Added the [ApiSection/GetHeaderDistance](../usage-api/document-api/ApiSection/Methods/GetHeaderDistance.md) method to the Document API.
- Added the [ApiSection/GetPageMarginBottom](../usage-api/document-api/ApiSection/Methods/GetPageMarginBottom.md) method to the Document API.
- Added the [ApiSection/GetPageMarginLeft](../usage-api/document-api/ApiSection/Methods/GetPageMarginLeft.md) method to the Document API.
- Added the [ApiSection/GetPageMarginRight](../usage-api/document-api/ApiSection/Methods/GetPageMarginRight.md) method to the Document API.
- Added the [ApiSection/GetPageMarginTop](../usage-api/document-api/ApiSection/Methods/GetPageMarginTop.md) method to the Document API.

### Workbook methods

- Added the [ApiWorkbook/GetActiveChart](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetActiveChart.md) method to the Spreadsheet API.
- Added the [ApiWorkbook/GetActiveSheet](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetActiveSheet.md) method to the Spreadsheet API.
- Added the [ApiWorkbook/GetAllPivotTables](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetAllPivotTables.md) method to the Spreadsheet API.
- Added the [ApiWorkbook/GetCustomProperties](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetCustomProperties.md) method to the Spreadsheet API.
- Added the [ApiWorkbook/GetName](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetName.md) method to the Spreadsheet API.
- Added the [ApiWorkbook/GetSheets](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetSheets.md) method to the Spreadsheet API.
- Added the [ApiWorkbook/GetTheme](../usage-api/spreadsheet-api/ApiWorkbook/Methods/GetTheme.md) method to the Spreadsheet API.
- Added the [ApiWorkbook/Save](../usage-api/spreadsheet-api/ApiWorkbook/Methods/Save.md) method to the Spreadsheet API.

### Pivot tables methods

- Added the [ApiPivotField/AutoSort](../usage-api/spreadsheet-api/ApiPivotField/Methods/AutoSort.md) method to the Spreadsheet API.
- Added the [ApiPivotField/GetPivotFilters](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetPivotFilters.md) method to the Spreadsheet API.
- Added the [ApiPivotFilters](../usage-api/spreadsheet-api/ApiPivotFilters/ApiPivotFilters.md) class to the Spreadsheet API.
- Added the [ApiPivotFilters/Add](../usage-api/spreadsheet-api/ApiPivotFilters/Methods/Add.md) method to the Spreadsheet API.
- Added the [ApiPivotItem/GetVisible](../usage-api/spreadsheet-api/ApiPivotItem/Methods/GetVisible.md) method to the Spreadsheet API.
- Added the [ApiPivotItem/SetVisible](../usage-api/spreadsheet-api/ApiPivotItem/Methods/SetVisible.md) method to the Spreadsheet API.
- Added the `AutoSortField` property to the [ApiPivotField](../usage-api/spreadsheet-api/ApiPivotField/ApiPivotField.md) object of Spreadsheet API.
- Added the `AutoSortOrder` property to the [ApiPivotField](../usage-api/spreadsheet-api/ApiPivotField/ApiPivotField.md) object of Spreadsheet API.
- Added the `PivotFilters` property to the [ApiPivotField](../usage-api/spreadsheet-api/ApiPivotField/ApiPivotField.md) object of Spreadsheet API.
- Added the `Visible` property to the [ApiPivotItem](../usage-api/spreadsheet-api/ApiPivotItem/ApiPivotItem.md) object of Spreadsheet API.
- Added the [XlPivotFilterType](../usage-api/spreadsheet-api/Enumeration/XlPivotFilterType.md) type to the simple type definitions.

### Range methods

- Added the [ApiRange/ClearContents](../usage-api/spreadsheet-api/ApiRange/Methods/ClearContents.md) method to the Spreadsheet API.
- Added the [ApiRange/ClearFormats](../usage-api/spreadsheet-api/ApiRange/Methods/ClearFormats.md) method to the Spreadsheet API.
- Added the [ApiRange/ClearHyperlinks](../usage-api/spreadsheet-api/ApiRange/Methods/ClearHyperlinks.md) method to the Spreadsheet API.
- Added the [ApiRange/GetCellsCount](../usage-api/spreadsheet-api/ApiRange/Methods/GetCellsCount.md) method to the Spreadsheet API.
- Added the [ApiRange/GetColumnsCount](../usage-api/spreadsheet-api/ApiRange/Methods/GetColumnsCount.md) method to the Spreadsheet API.
- Added the [ApiRange/GetCurrentRegion](../usage-api/spreadsheet-api/ApiRange/Methods/GetCurrentRegion.md) method to the Spreadsheet API.
- Added the [ApiRange/GetEntireColumn](../usage-api/spreadsheet-api/ApiRange/Methods/GetEntireColumn.md) method to the Spreadsheet API.
- Added the [ApiRange/GetEntireRow](../usage-api/spreadsheet-api/ApiRange/Methods/GetEntireRow.md) method to the Spreadsheet API.
- Added the [ApiRange/GetRange](../usage-api/spreadsheet-api/ApiRange/Methods/GetRange.md) method to the Spreadsheet API.
- Added the [ApiRange/GetRowsCount](../usage-api/spreadsheet-api/ApiRange/Methods/GetRowsCount.md) method to the Spreadsheet API.
- Added the [ApiRange/Offset](../usage-api/spreadsheet-api/ApiRange/Methods/Offset.md) method to the Spreadsheet API.
- Added the [ApiRange/Resize](../usage-api/spreadsheet-api/ApiRange/Methods/Resize.md) method to the Spreadsheet API.
- Added the [ApiRange/SetReadingOrder](../usage-api/spreadsheet-api/ApiRange/Methods/SetReadingOrder.md) method to the Spreadsheet API.
- Added the `CellsCount` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the `ColumnsCount` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the `CurrentRegion` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the `EntireColumn` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the `EntireRow` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the `RowsCount` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.

### Presentation methods

- Added the [ApiLayout/GetAllTables](../usage-api/presentation-api/ApiLayout/Methods/GetAllTables.md) method to the Presentation API.
- Added the [ApiMaster/GetAllTables](../usage-api/presentation-api/ApiMaster/Methods/GetAllTables.md) method to the Presentation API.
- Added the [ApiNotesPage/GetBodyShapeText](../usage-api/presentation-api/ApiNotesPage/Methods/GetBodyShapeText.md) method to the Presentation API.
- Added the [ApiPresentation/GetAllTables](../usage-api/presentation-api/ApiPresentation/Methods/GetAllTables.md) method to the Presentation API.
- Added the [ApiSlide/GetAllTables](../usage-api/presentation-api/ApiSlide/Methods/GetAllTables.md) method to the Presentation API.

### Other methods

- Added the [ApiDocument/GetDocumentVisitor](../usage-api/document-api/ApiDocument/Methods/GetDocumentVisitor.md) method to the Document API.
- Added the [ApiDocument/GoToPage](../usage-api/document-api/ApiDocument/Methods/GoToPage.md) method to the Document API.
- Added the [ApiDocumentContent/GetDocumentVisitor](../usage-api/document-api/ApiDocumentContent/Methods/GetDocumentVisitor.md) method to the Document API.
- Added the [ApiParagraph/SetReadingOrder](../usage-api/document-api/ApiParagraph/Methods/SetReadingOrder.md) method to the Document API.
- Added the [ApiDrawing/Select](../usage-api/spreadsheet-api/ApiDrawing/Methods/Select.md) method to the Spreadsheet API.
- Added the [ApiTheme/GetClassType](../usage-api/spreadsheet-api/ApiTheme/Methods/GetClassType.md) method to the Spreadsheet API.
- Added the [ApiTheme/GetName](../usage-api/spreadsheet-api/ApiTheme/Methods/GetName.md) method to the Spreadsheet API.
- Added the [ApiFormBase/GetPlaceholderText](../usage-api/form-api/ApiFormBase/Methods/GetPlaceholderText.md) method to Form API.
- Added the [ReadingOrder](../usage-api/document-api/Enumeration/ReadingOrder.md) type to the simple type definitions.
- Added the [XlPivotFilterType](../usage-api/spreadsheet-api/Enumeration/XlPivotFilterType.md) type to the simple type definitions.

## Version 9.0

### Content control methods

- Added the [Api/CreateCheckBoxContentControl](../usage-api/document-api/Api/Methods/CreateCheckBoxContentControl.md) method to Document API.
- Added the [Api/CreateComboBoxContentControl](../usage-api/document-api/Api/Methods/CreateComboBoxContentControl.md) method to Document API.
- Added the [Api/CreateDatePickerContentControl](../usage-api/document-api/Api/Methods/CreateDatePickerContentControl.md) method to Document API.
- Added the [Api/CreateDropDownListContentControl](../usage-api/document-api/Api/Methods/CreateDropDownListContentControl.md) method to Document API.
- Added the [Api/CreatePictureContentControl](../usage-api/document-api/Api/Methods/CreatePictureContentControl.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetAppearance](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetAppearance.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetBackgroundColor](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetBackgroundColor.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetBorderColor](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetBorderColor.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetDataBinding](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetDataBinding.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetDataForXmlMapping](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetDataForXmlMapping.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetId](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetId.md) method to Document API.
- Added the [ApiBlockLvlSdt/IsPicture](../usage-api/document-api/ApiBlockLvlSdt/Methods/IsPicture.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetAppearance](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetAppearance.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetBackgroundColor](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetBorderColor](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetDataBinding](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetDataBinding.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetId](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetId.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetPicture](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetPicture.md) method to Document API.
- Added the [ApiBlockLvlSdt/UpdateFromXmlMapping](../usage-api/document-api/ApiBlockLvlSdt/Methods/UpdateFromXmlMapping.md) method to Document API.
- Added the [ApiDocument/AddCheckBoxContentControl](../usage-api/document-api/ApiDocument/Methods/AddCheckBoxContentControl.md) method to Document API.
- Added the [ApiDocument/AddComboBoxContentControl](../usage-api/document-api/ApiDocument/Methods/AddComboBoxContentControl.md) method to Document API.
- Added the [ApiDocument/AddDatePickerContentControl](../usage-api/document-api/ApiDocument/Methods/AddDatePickerContentControl.md) method to Document API.
- Added the [ApiDocument/AddDropDownListContentControl](../usage-api/document-api/ApiDocument/Methods/AddDropDownListContentControl.md) method to Document API.
- Added the [ApiDocument/AddPictureContentControl](../usage-api/document-api/ApiDocument/Methods/AddPictureContentControl.md) method to Document API.
- Added the [ApiDocumentContent/GetCurrentContentControl](../usage-api/document-api/ApiDocumentContent/Methods/GetCurrentContentControl.md) method to Document API.
- Added the [ApiInlineLvlSdt/AddListItem](../usage-api/document-api/ApiInlineLvlSdt/Methods/AddListItem.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetBackgroundColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetBackgroundColor.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetBorderColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetBorderColor.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetDataBinding](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetDataBinding.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetDataForXmlMapping](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetDataForXmlMapping.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetDate](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetDate.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetId](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetId.md) method to Document API.
- Added the [ApiInlineLvlSdt/IsCheckBox](../usage-api/document-api/ApiInlineLvlSdt/Methods/IsCheckBox.md) method to Document API.
- Added the [ApiInlineLvlSdt/IsCheckBoxChecked](../usage-api/document-api/ApiInlineLvlSdt/Methods/IsCheckBoxChecked.md) method to Document API.
- Added the [ApiInlineLvlSdt/IsComboBox](../usage-api/document-api/ApiInlineLvlSdt/Methods/IsComboBox.md) method to Document API.
- Added the [ApiInlineLvlSdt/IsDatePicker](../usage-api/document-api/ApiInlineLvlSdt/Methods/IsDatePicker.md) method to Document API.
- Added the [ApiInlineLvlSdt/IsDropDownList](../usage-api/document-api/ApiInlineLvlSdt/Methods/IsDropDownList.md) method to Document API.
- Added the [ApiInlineLvlSdt/IsPicture](../usage-api/document-api/ApiInlineLvlSdt/Methods/IsPicture.md) method to Document API.
- Added the [ApiInlineLvlSdt/RemoveListItem](../usage-api/document-api/ApiInlineLvlSdt/Methods/RemoveListItem.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetBackgroundColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetBorderColor](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetCheckBoxChecked](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetCheckBoxChecked.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetDate](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetDate.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetDateFormat](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetDateFormat.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetPicture](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetPicture.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetPictureSize](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetPictureSize.md) method to Document API.
- Added the [ApiInlineLvlSdt/Select](../usage-api/document-api/ApiInlineLvlSdt/Methods/Select.md) method to Document API.
- Added the [ApiInlineLvlSdt/SelectListItem](../usage-api/document-api/ApiInlineLvlSdt/Methods/SelectListItem.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetDataBinding](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetDataBinding.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetId](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetId.md) method to Document API.
- Added the [ApiInlineLvlSdt/UpdateFromXmlMapping](../usage-api/document-api/ApiInlineLvlSdt/Methods/UpdateFromXmlMapping.md) method to Document API.
- Added the [ContentControlCheckBoxPr](../usage-api/document-api/Enumeration/ContentControlCheckBoxPr.md) type to the simple type definitions.
- Added the [ContentControlDatePr](../usage-api/document-api/Enumeration/ContentControlDatePr.md) type to the simple type definitions.
- Added the [ContentControlListItem](../usage-api/document-api/Enumeration/ContentControlListItem.md) type to the simple type definitions.

### Custom XML methods

- Added the [ApiCustomXmlNode](../usage-api/document-api/ApiCustomXmlNode/ApiCustomXmlNode.md) class to Document API.
- Added the [ApiCustomXmlNode/Add](../usage-api/document-api/ApiCustomXmlNode/Methods/Add.md) method to Document API.
- Added the [ApiCustomXmlNode/Delete](../usage-api/document-api/ApiCustomXmlNode/Methods/Delete.md) method to Document API.
- Added the [ApiCustomXmlNode/DeleteAttribute](../usage-api/document-api/ApiCustomXmlNode/Methods/DeleteAttribute.md) method to Document API.
- Added the [ApiCustomXmlNode/GetAttribute](../usage-api/document-api/ApiCustomXmlNode/Methods/GetAttribute.md) method to Document API.
- Added the [ApiCustomXmlNode/GetAttributes](../usage-api/document-api/ApiCustomXmlNode/Methods/GetAttributes.md) method to Document API.
- Added the [ApiCustomXmlNode/GetClassType](../usage-api/document-api/ApiCustomXmlNode/Methods/GetClassType.md) method to Document API.
- Added the [ApiCustomXmlNode/GetNodeName](../usage-api/document-api/ApiCustomXmlNode/Methods/GetNodeName.md) method to Document API.
- Added the [ApiCustomXmlNode/GetNodes](../usage-api/document-api/ApiCustomXmlNode/Methods/GetNodes.md) method to Document API.
- Added the [ApiCustomXmlNode/GetNodeValue](../usage-api/document-api/ApiCustomXmlNode/Methods/GetNodeValue.md) method to Document API.
- Added the [ApiCustomXmlNode/GetParent](../usage-api/document-api/ApiCustomXmlNode/Methods/GetParent.md) method to Document API.
- Added the [ApiCustomXmlNode/GetText](../usage-api/document-api/ApiCustomXmlNode/Methods/GetText.md) method to Document API.
- Added the [ApiCustomXmlNode/GetXml](../usage-api/document-api/ApiCustomXmlNode/Methods/GetXml.md) method to Document API.
- Added the [ApiCustomXmlNode/GetXPath](../usage-api/document-api/ApiCustomXmlNode/Methods/GetXPath.md) method to Document API.
- Added the [ApiCustomXmlNode/SetAttribute](../usage-api/document-api/ApiCustomXmlNode/Methods/SetAttribute.md) method to Document API.
- Added the [ApiCustomXmlNode/SetNodeValue](../usage-api/document-api/ApiCustomXmlNode/Methods/SetNodeValue.md) method to Document API.
- Added the [ApiCustomXmlNode/SetText](../usage-api/document-api/ApiCustomXmlNode/Methods/SetText.md) method to Document API.
- Added the [ApiCustomXmlNode/SetXml](../usage-api/document-api/ApiCustomXmlNode/Methods/SetXml.md) method to Document API.
- Added the [ApiCustomXmlNode/UpdateAttribute](../usage-api/document-api/ApiCustomXmlNode/Methods/UpdateAttribute.md) method to Document API.
- Added the [ApiCustomXmlPart](../usage-api/document-api/ApiCustomXmlPart/ApiCustomXmlPart.md) class to Document API.
- Added the [ApiCustomXmlPart/Delete](../usage-api/document-api/ApiCustomXmlPart/Methods/Delete.md) method to Document API.
- Added the [ApiCustomXmlPart/DeleteAttribute](../usage-api/document-api/ApiCustomXmlPart/Methods/DeleteAttribute.md) method to Document API.
- Added the [ApiCustomXmlPart/DeleteElement](../usage-api/document-api/ApiCustomXmlPart/Methods/DeleteElement.md) method to Document API.
- Added the [ApiCustomXmlPart/GetAttribute](../usage-api/document-api/ApiCustomXmlPart/Methods/GetAttribute.md) method to Document API.
- Added the [ApiCustomXmlPart/GetClassType](../usage-api/document-api/ApiCustomXmlPart/Methods/GetClassType.md) method to Document API.
- Added the [ApiCustomXmlPart/GetId](../usage-api/document-api/ApiCustomXmlPart/Methods/GetId.md) method to Document API.
- Added the [ApiCustomXmlPart/GetNodes](../usage-api/document-api/ApiCustomXmlPart/Methods/GetNodes.md) method to Document API.
- Added the [ApiCustomXmlPart/GetXml](../usage-api/document-api/ApiCustomXmlPart/Methods/GetXml.md) method to Document API.
- Added the [ApiCustomXmlPart/InsertAttribute](../usage-api/document-api/ApiCustomXmlPart/Methods/InsertAttribute.md) method to Document API.
- Added the [ApiCustomXmlPart/InsertElement](../usage-api/document-api/ApiCustomXmlPart/Methods/InsertElement.md) method to Document API.
- Added the [ApiCustomXmlPart/UpdateAttribute](../usage-api/document-api/ApiCustomXmlPart/Methods/UpdateAttribute.md) method to Document API.
- Added the [ApiCustomXmlPart/UpdateElement](../usage-api/document-api/ApiCustomXmlPart/Methods/UpdateElement.md) method to Document API.
- Added the [ApiCustomXmlParts](../usage-api/document-api/ApiCustomXmlParts/ApiCustomXmlParts.md) class to Document API.
- Added the [ApiCustomXmlParts/Add](../usage-api/document-api/ApiCustomXmlParts/Methods/Add.md) method to Document API.
- Added the [ApiCustomXmlParts/GetAll](../usage-api/document-api/ApiCustomXmlParts/Methods/GetAll.md) method to Document API.
- Added the [ApiCustomXmlParts/GetById](../usage-api/document-api/ApiCustomXmlParts/Methods/GetById.md) method to Document API.
- Added the [ApiCustomXmlParts/GetByNamespace](../usage-api/document-api/ApiCustomXmlParts/Methods/GetByNamespace.md) method to Document API.
- Added the [ApiCustomXmlParts/GetClassType](../usage-api/document-api/ApiCustomXmlParts/Methods/GetClassType.md) method to Document API.
- Added the [ApiCustomXmlParts/GetCount](../usage-api/document-api/ApiCustomXmlParts/Methods/GetCount.md) method to Document API.
- Added the [ApiDocument/GetCustomXmlParts](../usage-api/document-api/ApiDocument/Methods/GetCustomXmlParts.md) method to Document API.
- Added the [CustomXmlNodeAttribute](../usage-api/document-api/Enumeration/CustomXmlNodeAttribute.md) type to the simple type definitions.
- Added the [XmlMapping](../usage-api/document-api/Enumeration/XmlMapping.md) type to the simple type definitions.

### Form methods

- Added the [ApiCheckBoxForm/GetChoiceName](../usage-api/document-api/ApiCheckBoxForm/Methods/GetChoiceName.md) method to Document API.
- Added the [ApiCheckBoxForm/SetChoiceName](../usage-api/document-api/ApiCheckBoxForm/Methods/SetChoiceName.md) method to Document API.
- Added the [ApiComplexForm/Add](../usage-api/document-api/ApiComplexForm/Methods/Add.md) method to Document API.
- Added the [ApiComplexForm/ClearContent](../usage-api/document-api/ApiComplexForm/Methods/ClearContent.md) method to Document API.
- Added the [ApiComplexForm/GetSubForms](../usage-api/document-api/ApiComplexForm/Methods/GetSubForms.md) method to Document API.
- Added the [ApiDateForm/GetDate](../usage-api/document-api/ApiDateForm/Methods/GetDate.md) method to Document API.
- Added the [ApiDateForm/SetDate](../usage-api/document-api/ApiDateForm/Methods/SetDate.md) method to Document API.
- Added the [ApiDocument/GetFormsByKey](../usage-api/document-api/ApiDocument/Methods/GetFormsByKey.md) method to Document API.
- Added the [ApiDocument/GetFormsByRole](../usage-api/document-api/ApiDocument/Methods/GetFormsByRole.md) method to Document API.
- Added the [ApiDocument/GetFormKeysByRole](../usage-api/document-api/ApiDocument/Methods/GetFormKeysByRole.md) method to Document API.
- Added the [ApiDocument/GetFormValueByKey](../usage-api/document-api/ApiDocument/Methods/GetFormValueByKey.md) method to Document API.
- Added the [ApiFormBase/GetRole](../usage-api/document-api/ApiFormBase/Methods/GetRole.md) method to Document API.
- Added the [ApiFormBase/GetTag](../usage-api/document-api/ApiFormBase/Methods/GetTag.md) method to Document API.
- Added the [ApiFormBase/SetRole](../usage-api/document-api/ApiFormBase/Methods/SetRole.md) method to Document API.
- Added the [ApiFormBase/SetTag](../usage-api/document-api/ApiFormBase/Methods/SetTag.md) method to Document API.
- Added the [Api/CreateComplexForm](../usage-api/form-api/Api/Methods/CreateComplexForm.md) method to Form API.
- Added the [ApiDocument/GetFormRoles](../usage-api/form-api/ApiDocument/Methods/GetFormRoles.md) method to Form API.
- Added the [ApiFormRoles](../usage-api/form-api/ApiFormRoles/ApiFormRoles.md) class to Form API.
- Added the [ApiFormRoles/Add](../usage-api/form-api/ApiFormRoles/Methods/Add.md) method to Form API.
- Added the [ApiFormRoles/GetAllRoles](../usage-api/form-api/ApiFormRoles/Methods/GetAllRoles.md) method to Form API.
- Added the [ApiFormRoles/GetCount](../usage-api/form-api/ApiFormRoles/Methods/GetCount.md) method to Form API.
- Added the [ApiFormRoles/GetRoleColor](../usage-api/form-api/ApiFormRoles/Methods/GetRoleColor.md) method to Form API.
- Added the [ApiFormRoles/HaveRole](../usage-api/form-api/ApiFormRoles/Methods/HaveRole.md) method to Form API.
- Added the [ApiFormRoles/MoveDown](../usage-api/form-api/ApiFormRoles/Methods/MoveDown.md) method to Form API.
- Added the [ApiFormRoles/MoveUp](../usage-api/form-api/ApiFormRoles/Methods/MoveUp.md) method to Form API.
- Added the [ApiFormRoles/Remove](../usage-api/form-api/ApiFormRoles/Methods/Remove.md) method to Form API.
- Added the [ApiFormRoles/SetRoleColor](../usage-api/form-api/ApiFormRoles/Methods/SetRoleColor.md) method to Form API.
- Added the `role` property to the [FormPrBase](../usage-api/form-api/Enumeration/FormPrBase.md) object.
- Added the [DateFormPr](../usage-api/form-api/Enumeration/DateFormPr.md) type to the simple type definitions.
- Added the [RoleProperties](../usage-api/form-api/Enumeration/RoleProperties.md) type to the simple type definitions.

### Custom properties methods

- Added the [ApiCustomProperties](../usage-api/document-api/ApiCustomProperties/ApiCustomProperties.md) class to Document API.
- Added the [ApiDocument/GetCustomProperties](../usage-api/document-api/ApiDocument/Methods/GetCustomProperties.md) method to Document API.
- Added the [ApiCustomProperties/Add](../usage-api/document-api/ApiCustomProperties/Methods/Add.md) method to Document API.
- Added the [ApiCustomProperties/GetClassType](../usage-api/document-api/ApiCustomProperties/Methods/GetClassType.md) method to Document API.
- Added the [ApiCustomProperties/Get](../usage-api/document-api/ApiCustomProperties/Methods/Get.md) method to Document API.
- Added the [Api/GetCustomProperties](../usage-api/spreadsheet-api/Api/Methods/GetCustomProperties.md) method to Spreadsheet API.
- Added the [ApiCustomProperties](../usage-api/spreadsheet-api/ApiCustomProperties/ApiCustomProperties.md) class to Spreadsheet API.
- Added the [ApiCustomProperties/Add](../usage-api/spreadsheet-api/ApiCustomProperties/Methods/Add.md) method to Spreadsheet API.
- Added the [ApiCustomProperties/GetClassType](../usage-api/spreadsheet-api/ApiCustomProperties/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiCustomProperties/Get](../usage-api/spreadsheet-api/ApiCustomProperties/Methods/Get.md) method to Spreadsheet API.
- Added the [ApiCustomProperties](../usage-api/presentation-api/ApiCustomProperties/ApiCustomProperties.md) class to Presentation API.
- Added the [ApiCustomProperties/Add](../usage-api/presentation-api/ApiCustomProperties/Methods/Add.md) method to Presentation API.
- Added the [ApiCustomProperties/GetClassType](../usage-api/presentation-api/ApiCustomProperties/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiCustomProperties/Get](../usage-api/presentation-api/ApiCustomProperties/Methods/Get.md) method to Presentation API.
- Added the [ApiPresentation/GetCustomProperties](../usage-api/presentation-api/ApiPresentation/Methods/GetCustomProperties.md) method to Presentation API.

### Core methods

- Added the [ApiCore](../usage-api/document-api/ApiCore/ApiCore.md) class to Document API.
- Added the [ApiCore/GetCategory](../usage-api/document-api/ApiCore/Methods/GetCategory.md) method to Document API.
- Added the [ApiCore/GetClassType](../usage-api/document-api/ApiCore/Methods/GetClassType.md) method to Document API.
- Added the [ApiCore/GetContentStatus](../usage-api/document-api/ApiCore/Methods/GetContentStatus.md) method to Document API.
- Added the [ApiCore/GetCreated](../usage-api/document-api/ApiCore/Methods/GetCreated.md) method to Document API.
- Added the [ApiCore/GetCreator](../usage-api/document-api/ApiCore/Methods/GetCreator.md) method to Document API.
- Added the [ApiCore/GetDescription](../usage-api/document-api/ApiCore/Methods/GetDescription.md) method to Document API.
- Added the [ApiCore/GetIdentifier](../usage-api/document-api/ApiCore/Methods/GetIdentifier.md) method to Document API.
- Added the [ApiCore/GetKeywords](../usage-api/document-api/ApiCore/Methods/GetKeywords.md) method to Document API.
- Added the [ApiCore/GetLanguage](../usage-api/document-api/ApiCore/Methods/GetLanguage.md) method to Document API.
- Added the [ApiCore/GetLastModifiedBy](../usage-api/document-api/ApiCore/Methods/GetLastModifiedBy.md) method to Document API.
- Added the [ApiCore/GetLastPrinted](../usage-api/document-api/ApiCore/Methods/GetLastPrinted.md) method to Document API.
- Added the [ApiCore/GetModified](../usage-api/document-api/ApiCore/Methods/GetModified.md) method to Document API.
- Added the [ApiCore/GetRevision](../usage-api/document-api/ApiCore/Methods/GetRevision.md) method to Document API.
- Added the [ApiCore/GetSubject](../usage-api/document-api/ApiCore/Methods/GetSubject.md) method to Document API.
- Added the [ApiCore/GetTitle](../usage-api/document-api/ApiCore/Methods/GetTitle.md) method to Document API.
- Added the [ApiCore/GetVersion](../usage-api/document-api/ApiCore/Methods/GetVersion.md) method to Document API.
- Added the [ApiCore/SetCategory](../usage-api/document-api/ApiCore/Methods/SetCategory.md) method to Document API.
- Added the [ApiCore/SetContentStatus](../usage-api/document-api/ApiCore/Methods/SetContentStatus.md) method to Document API.
- Added the [ApiCore/SetCreated](../usage-api/document-api/ApiCore/Methods/SetCreated.md) method to Document API.
- Added the [ApiCore/SetCreator](../usage-api/document-api/ApiCore/Methods/SetCreator.md) method to Document API.
- Added the [ApiCore/SetDescription](../usage-api/document-api/ApiCore/Methods/SetDescription.md) method to Document API.
- Added the [ApiCore/SetIdentifier](../usage-api/document-api/ApiCore/Methods/SetIdentifier.md) method to Document API.
- Added the [ApiCore/SetKeywords](../usage-api/document-api/ApiCore/Methods/SetKeywords.md) method to Document API.
- Added the [ApiCore/SetLanguage](../usage-api/document-api/ApiCore/Methods/SetLanguage.md) method to Document API.
- Added the [ApiCore/SetLastModifiedBy](../usage-api/document-api/ApiCore/Methods/SetLastModifiedBy.md) method to Document API.
- Added the [ApiCore/SetLastPrinted](../usage-api/document-api/ApiCore/Methods/SetLastPrinted.md) method to Document API.
- Added the [ApiCore/SetModified](../usage-api/document-api/ApiCore/Methods/SetModified.md) method to Document API.
- Added the [ApiCore/SetRevision](../usage-api/document-api/ApiCore/Methods/SetRevision.md) method to Document API.
- Added the [ApiCore/SetSubject](../usage-api/document-api/ApiCore/Methods/SetSubject.md) method to Document API.
- Added the [ApiCore/SetTitle](../usage-api/document-api/ApiCore/Methods/SetTitle.md) method to Document API.
- Added the [ApiCore/SetVersion](../usage-api/document-api/ApiCore/Methods/SetVersion.md) method to Document API.
- Added the [ApiDocument/GetCore](../usage-api/document-api/ApiDocument/Methods/GetCore.md) method to Document API.
- Added the [Api/GetCore](../usage-api/spreadsheet-api/Api/Methods/GetCore.md) method to Spreadsheet API.
- Added the [ApiCore](../usage-api/spreadsheet-api/ApiCore/ApiCore.md) class to Spreadsheet API.
- Added the [ApiCore/GetCategory](../usage-api/spreadsheet-api/ApiCore/Methods/GetCategory.md) method to Spreadsheet API.
- Added the [ApiCore/GetClassType](../usage-api/spreadsheet-api/ApiCore/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiCore/GetContentStatus](../usage-api/spreadsheet-api/ApiCore/Methods/GetContentStatus.md) method to Spreadsheet API.
- Added the [ApiCore/GetCreated](../usage-api/spreadsheet-api/ApiCore/Methods/GetCreated.md) method to Spreadsheet API.
- Added the [ApiCore/GetCreator](../usage-api/spreadsheet-api/ApiCore/Methods/GetCreator.md) method to Spreadsheet API.
- Added the [ApiCore/GetDescription](../usage-api/spreadsheet-api/ApiCore/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiCore/GetIdentifier](../usage-api/spreadsheet-api/ApiCore/Methods/GetIdentifier.md) method to Spreadsheet API.
- Added the [ApiCore/GetKeywords](../usage-api/spreadsheet-api/ApiCore/Methods/GetKeywords.md) method to Spreadsheet API.
- Added the [ApiCore/GetLanguage](../usage-api/spreadsheet-api/ApiCore/Methods/GetLanguage.md) method to Spreadsheet API.
- Added the [ApiCore/GetLastModifiedBy](../usage-api/spreadsheet-api/ApiCore/Methods/GetLastModifiedBy.md) method to Spreadsheet API.
- Added the [ApiCore/GetLastPrinted](../usage-api/spreadsheet-api/ApiCore/Methods/GetLastPrinted.md) method to Spreadsheet API.
- Added the [ApiCore/GetModified](../usage-api/spreadsheet-api/ApiCore/Methods/GetModified.md) method to Spreadsheet API.
- Added the [ApiCore/GetRevision](../usage-api/spreadsheet-api/ApiCore/Methods/GetRevision.md) method to Spreadsheet API.
- Added the [ApiCore/GetSubject](../usage-api/spreadsheet-api/ApiCore/Methods/GetSubject.md) method to Spreadsheet API.
- Added the [ApiCore/GetTitle](../usage-api/spreadsheet-api/ApiCore/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiCore/GetVersion](../usage-api/spreadsheet-api/ApiCore/Methods/GetVersion.md) method to Spreadsheet API.
- Added the [ApiCore/SetCategory](../usage-api/spreadsheet-api/ApiCore/Methods/SetCategory.md) method to Spreadsheet API.
- Added the [ApiCore/SetContentStatus](../usage-api/spreadsheet-api/ApiCore/Methods/SetContentStatus.md) method to Spreadsheet API.
- Added the [ApiCore/SetCreated](../usage-api/spreadsheet-api/ApiCore/Methods/SetCreated.md) method to Spreadsheet API.
- Added the [ApiCore/SetCreator](../usage-api/spreadsheet-api/ApiCore/Methods/SetCreator.md) method to Spreadsheet API.
- Added the [ApiCore/SetDescription](../usage-api/spreadsheet-api/ApiCore/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiCore/SetIdentifier](../usage-api/spreadsheet-api/ApiCore/Methods/SetIdentifier.md) method to Spreadsheet API.
- Added the [ApiCore/SetKeywords](../usage-api/spreadsheet-api/ApiCore/Methods/SetKeywords.md) method to Spreadsheet API.
- Added the [ApiCore/SetLanguage](../usage-api/spreadsheet-api/ApiCore/Methods/SetLanguage.md) method to Spreadsheet API.
- Added the [ApiCore/SetLastModifiedBy](../usage-api/spreadsheet-api/ApiCore/Methods/SetLastModifiedBy.md) method to Spreadsheet API.
- Added the [ApiCore/SetLastPrinted](../usage-api/spreadsheet-api/ApiCore/Methods/SetLastPrinted.md) method to Spreadsheet API.
- Added the [ApiCore/SetModified](../usage-api/spreadsheet-api/ApiCore/Methods/SetModified.md) method to Spreadsheet API.
- Added the [ApiCore/SetRevision](../usage-api/spreadsheet-api/ApiCore/Methods/SetRevision.md) method to Spreadsheet API.
- Added the [ApiCore/SetSubject](../usage-api/spreadsheet-api/ApiCore/Methods/SetSubject.md) method to Spreadsheet API.
- Added the [ApiCore/SetTitle](../usage-api/spreadsheet-api/ApiCore/Methods/SetTitle.md) method to Spreadsheet API.
- Added the [ApiCore/SetVersion](../usage-api/spreadsheet-api/ApiCore/Methods/SetVersion.md) method to Spreadsheet API.
- Added the [ApiCore](../usage-api/presentation-api/ApiCore/ApiCore.md) class to Presentation API.
- Added the [ApiCore/GetCategory](../usage-api/presentation-api/ApiCore/Methods/GetCategory.md) method to Presentation API.
- Added the [ApiCore/GetClassType](../usage-api/presentation-api/ApiCore/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiCore/GetContentStatus](../usage-api/presentation-api/ApiCore/Methods/GetContentStatus.md) method to Presentation API.
- Added the [ApiCore/GetCreated](../usage-api/presentation-api/ApiCore/Methods/GetCreated.md) method to Presentation API.
- Added the [ApiCore/GetCreator](../usage-api/presentation-api/ApiCore/Methods/GetCreator.md) method to Presentation API.
- Added the [ApiCore/GetDescription](../usage-api/presentation-api/ApiCore/Methods/GetDescription.md) method to Presentation API.
- Added the [ApiCore/GetIdentifier](../usage-api/presentation-api/ApiCore/Methods/GetIdentifier.md) method to Presentation API.
- Added the [ApiCore/GetKeywords](../usage-api/presentation-api/ApiCore/Methods/GetKeywords.md) method to Presentation API.
- Added the [ApiCore/GetLanguage](../usage-api/presentation-api/ApiCore/Methods/GetLanguage.md) method to Presentation API.
- Added the [ApiCore/GetLastModifiedBy](../usage-api/presentation-api/ApiCore/Methods/GetLastModifiedBy.md) method to Presentation API.
- Added the [ApiCore/GetLastPrinted](../usage-api/presentation-api/ApiCore/Methods/GetLastPrinted.md) method to Presentation API.
- Added the [ApiCore/GetModified](../usage-api/presentation-api/ApiCore/Methods/GetModified.md) method to Presentation API.
- Added the [ApiCore/GetRevision](../usage-api/presentation-api/ApiCore/Methods/GetRevision.md) method to Presentation API.
- Added the [ApiCore/GetSubject](../usage-api/presentation-api/ApiCore/Methods/GetSubject.md) method to Presentation API.
- Added the [ApiCore/GetTitle](../usage-api/presentation-api/ApiCore/Methods/GetTitle.md) method to Presentation API.
- Added the [ApiCore/GetVersion](../usage-api/presentation-api/ApiCore/Methods/GetVersion.md) method to Presentation API.
- Added the [ApiCore/SetCategory](../usage-api/presentation-api/ApiCore/Methods/SetCategory.md) method to Presentation API.
- Added the [ApiCore/SetContentStatus](../usage-api/presentation-api/ApiCore/Methods/SetContentStatus.md) method to Presentation API.
- Added the [ApiCore/SetCreated](../usage-api/presentation-api/ApiCore/Methods/SetCreated.md) method to Presentation API.
- Added the [ApiCore/SetCreator](../usage-api/presentation-api/ApiCore/Methods/SetCreator.md) method to Presentation API.
- Added the [ApiCore/SetDescription](../usage-api/presentation-api/ApiCore/Methods/SetDescription.md) method to Presentation API.
- Added the [ApiCore/SetIdentifier](../usage-api/presentation-api/ApiCore/Methods/SetIdentifier.md) method to Presentation API.
- Added the [ApiCore/SetKeywords](../usage-api/presentation-api/ApiCore/Methods/SetKeywords.md) method to Presentation API.
- Added the [ApiCore/SetLanguage](../usage-api/presentation-api/ApiCore/Methods/SetLanguage.md) method to Presentation API.
- Added the [ApiCore/SetLastModifiedBy](../usage-api/presentation-api/ApiCore/Methods/SetLastModifiedBy.md) method to Presentation API.
- Added the [ApiCore/SetLastPrinted](../usage-api/presentation-api/ApiCore/Methods/SetLastPrinted.md) method to Presentation API.
- Added the [ApiCore/SetModified](../usage-api/presentation-api/ApiCore/Methods/SetModified.md) method to Presentation API.
- Added the [ApiCore/SetRevision](../usage-api/presentation-api/ApiCore/Methods/SetRevision.md) method to Presentation API.
- Added the [ApiCore/SetSubject](../usage-api/presentation-api/ApiCore/Methods/SetSubject.md) method to Presentation API.
- Added the [ApiCore/SetTitle](../usage-api/presentation-api/ApiCore/Methods/SetTitle.md) method to Presentation API.
- Added the [ApiCore/SetVersion](../usage-api/presentation-api/ApiCore/Methods/SetVersion.md) method to Presentation API.
- Added the [ApiPresentation/GetCore](../usage-api/presentation-api/ApiPresentation/Methods/GetCore.md) method to Presentation API.

### Range methods

- Added the [ApiRange/AddField](../usage-api/document-api/ApiRange/Methods/AddField.md) method to Document API.
- Added the [ApiRange/MoveCursorToPos](../usage-api/document-api/ApiRange/Methods/MoveCursorToPos.md) method to Document API.
- Added the [ApiRange/GetFormulaArray](../usage-api/spreadsheet-api/ApiRange/Methods/GetFormulaArray.md) method to Spreadsheet API.
- Added the [ApiRange/SetFormulaArray](../usage-api/spreadsheet-api/ApiRange/Methods/SetFormulaArray.md) method to Spreadsheet API.

### Document methods

- Added the [ApiDocument/GetInternalId](../usage-api/document-api/ApiDocument/Methods/GetInternalId.md) method to Document API.
- Added the [ApiDocument/InsertBlankPage](../usage-api/document-api/ApiDocument/Methods/InsertBlankPage.md) method to Document API.
- Added the [ApiDocument/MoveCursorToEnd](../usage-api/document-api/ApiDocument/Methods/MoveCursorToEnd.md) method to Document API.
- Added the [ApiDocument/MoveCursorToStart](../usage-api/document-api/ApiDocument/Methods/MoveCursorToStart.md) method to Document API.
- Added the [ApiDocument/SetAssistantTrackRevisions](../usage-api/document-api/ApiDocument/Methods/SetAssistantTrackRevisions.md) method to Document API.
- Added the [ApiDocumentContent/GetCurrentParagraph](../usage-api/document-api/ApiDocumentContent/Methods/GetCurrentParagraph.md) method to Document API.
- Added the [ApiDocumentContent/GetCurrentRun](../usage-api/document-api/ApiDocumentContent/Methods/GetCurrentRun.md) method to Document API.
- Added the [ApiDocumentContent/GetInternalId](../usage-api/document-api/ApiDocumentContent/Methods/GetInternalId.md) method to Document API.
- Added the [ApiDocumentContent/GetInternalId](../usage-api/spreadsheet-api/ApiDocumentContent/Methods/GetInternalId.md) method to Spreadsheet API.
- Added the [ApiDocumentContent/GetInternalId](../usage-api/presentation-api/ApiDocumentContent/Methods/GetInternalId.md) method to Presentation API.

### Drawing methods

- Added the [ApiDrawing/GetRotation](../usage-api/document-api/ApiDrawing/Methods/GetRotation.md) method to Document API.
- Added the [ApiDrawing/SetRotation](../usage-api/document-api/ApiDrawing/Methods/SetRotation.md) method to Document API.
- Added the [ApiDrawing/GetRotation](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetRotation.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetRotation](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetRotation.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetRotation](../usage-api/presentation-api/ApiDrawing/Methods/GetRotation.md) method to Presentation API.
- Added the [ApiDrawing/SetRotation](../usage-api/presentation-api/ApiDrawing/Methods/SetRotation.md) method to Presentation API.

### Comment methods

- Added the [ApiDocument/ShowComment](../usage-api/document-api/ApiDocument/Methods/ShowComment.md) method to Document API.
- Added the [ApiComment/GetPosition](../usage-api/presentation-api/ApiComment/Methods/GetPosition.md) method to Presentation API.
- Added the [ApiComment/SetPosition](../usage-api/presentation-api/ApiComment/Methods/SetPosition.md) method to Presentation API.
- Added the `posX` and `posY` parameters to the [ApiSlide/AddComment](../usage-api/presentation-api/ApiSlide/Methods/AddComment.md) method of Presentation API.

### Presentation methods

- Added the [ApiPresentation/AddMathEquation](../usage-api/presentation-api/ApiPresentation/Methods/AddMathEquation.md) method to Presentation API.
- Added the [ApiPresentation/GetAllCharts](../usage-api/presentation-api/ApiPresentation/Methods/GetAllCharts.md) method to Presentation API.
- Added the [ApiPresentation/GetAllDrawings](../usage-api/presentation-api/ApiPresentation/Methods/GetAllDrawings.md) method to Presentation API.
- Added the [ApiPresentation/GetAllImages](../usage-api/presentation-api/ApiPresentation/Methods/GetAllImages.md) method to Presentation API.
- Added the [ApiPresentation/GetAllOleObjects](../usage-api/presentation-api/ApiPresentation/Methods/GetAllOleObjects.md) method to Presentation API.
- Added the [ApiPresentation/GetAllShapes](../usage-api/presentation-api/ApiPresentation/Methods/GetAllShapes.md) method to Presentation API.
- Added the `nIndex` parameter to the [ApiPresentation/AddSlide](../usage-api/presentation-api/ApiPresentation/Methods/AddSlide.md) method of Presentation API.

### Layout methods

- Added the [ApiLayout/GetLayoutType](../usage-api/presentation-api/ApiLayout/Methods/GetLayoutType.md) method to Presentation API.
- Added the [ApiMaster/GetAllLayouts](../usage-api/presentation-api/ApiMaster/Methods/GetAllLayouts.md) method to Presentation API.
- Added the [ApiMaster/GetLayoutByType](../usage-api/presentation-api/ApiMaster/Methods/GetLayoutByType.md) method to Presentation API.
- Added the [LayoutType](../usage-api/presentation-api/Enumeration/LayoutType.md) type to the simple type definitions.

### Notes page methods

- Added the [ApiNotesPage](../usage-api/presentation-api/ApiNotesPage/ApiNotesPage.md) class to Presentation API.
- Added the [ApiNotesPage/AddBodyShapeText](../usage-api/presentation-api/ApiNotesPage/Methods/AddBodyShapeText.md) method to Presentation API.
- Added the [ApiNotesPage/GetBodyShape](../usage-api/presentation-api/ApiNotesPage/Methods/GetBodyShape.md) method to Presentation API.
- Added the [ApiNotesPage/GetClassType](../usage-api/presentation-api/ApiNotesPage/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiSlide/AddNotesText](../usage-api/presentation-api/ApiSlide/Methods/AddNotesText.md) method to Presentation API.
- Added the [ApiSlide/GetNotesPage](../usage-api/presentation-api/ApiSlide/Methods/GetNotesPage.md) method to Presentation API.

### Other methods

- Added the [Api/GetByInternalId](../usage-api/document-api/Api/Methods/GetByInternalId.md) method to Document API.
- Added the [ApiRun/GetParentParagraph](../usage-api/document-api/ApiRun/Methods/GetParentParagraph.md) method to Document API.
- Added the [ApiTablePr/SetTableBorderAll](../usage-api/document-api/ApiTablePr/Methods/SetTableBorderAll.md) method to Document API.
- Added the `fontSlot` parameter to the [ApiTextPr/GetFontFamily](../usage-api/document-api/ApiTextPr/Methods/GetFontFamily.md) method of Document API.
- Added the [ApiParagraph/Select](../usage-api/presentation-api/ApiParagraph/Methods/Select.md) method to Presentation API.
- Added the [ApiSlide/AddComment](../usage-api/presentation-api/ApiSlide/Methods/AddComment.md) method to Presentation API.
- Added the [Base64Img](../usage-api/document-api/Enumeration/Base64Img.md) type to the simple type definitions.


## Version 8.3

### Bookmark methods

- Added the [ApiBookmark](../usage-api/document-api/ApiBookmark/ApiBookmark.md) class to Document API.
- Added the [ApiBookmark/Delete](../usage-api/document-api/ApiBookmark/Methods/Delete.md) method to Document API.
- Added the [ApiBookmark/GetName](../usage-api/document-api/ApiBookmark/Methods/GetName.md) method to Document API.
- Added the [ApiBookmark/GetRange](../usage-api/document-api/ApiBookmark/Methods/GetRange.md) method to Document API.
- Added the [ApiBookmark/GetText](../usage-api/document-api/ApiBookmark/Methods/GetText.md) method to Document API.
- Added the [ApiBookmark/GoTo](../usage-api/document-api/ApiBookmark/Methods/GoTo.md) method to Document API.
- Added the [ApiBookmark/Select](../usage-api/document-api/ApiBookmark/Methods/Select.md) method to Document API.
- Added the [ApiBookmark/SetName](../usage-api/document-api/ApiBookmark/Methods/SetName.md) method to Document API.
- Added the [ApiBookmark/SetText](../usage-api/document-api/ApiBookmark/Methods/SetText.md) method to Document API.
- Added the [ApiDocument/GetBookmark](../usage-api/document-api/ApiDocument/Methods/GetBookmark.md) method to Document API.

### Group methods

- Added the [Api/CreateGroup](../usage-api/document-api/Api/Methods/CreateGroup.md) method to Document API.
- Added the [ApiDocument/GroupDrawings](../usage-api/document-api/ApiDocument/Methods/GroupDrawings.md) method to Document API.
- Added the [ApiGroup](../usage-api/document-api/ApiGroup/ApiGroup.md) class to Document API.
- Added the [ApiGroup/GetClassType](../usage-api/document-api/ApiGroup/Methods/GetClassType.md) method to Document API.
- Added the [ApiGroup/Ungroup](../usage-api/document-api/ApiGroup/Methods/Ungroup.md) method to Document API.
- Added the [ApiDrawing/GetParentSheet](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetParentSheet.md) method to Spreadsheet API.
- Added the [Api/CreateGroup](../usage-api/presentation-api/Api/Methods/CreateGroup.md) method to Presentation API.
- Added the [ApiGroup](../usage-api/presentation-api/ApiGroup/ApiGroup.md) class to Presentation API.
- Added the [ApiGroup/GetClassType](../usage-api/presentation-api/ApiGroup/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiLayout/GroupDrawings](../usage-api/presentation-api/ApiLayout/Methods/GroupDrawings.md) method to Presentation API.
- Added the [ApiMaster/GroupDrawings](../usage-api/presentation-api/ApiMaster/Methods/GroupDrawings.md) method to Presentation API.
- Added the [ApiSlide/GroupDrawings](../usage-api/presentation-api/ApiSlide/Methods/GroupDrawings.md) method to Presentation API.
- Added the [Drawing](../usage-api/document-api/Enumeration/Drawing.md) type to the simple type definitions.
- Added the [DrawingForGroup](../usage-api/document-api/Enumeration/DrawingForGroup.md) type to the simple type definitions.

### Content control methods

- Added the [ApiBlockLvlSdt/Copy](../usage-api/document-api/ApiBlockLvlSdt/Methods/Copy.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetInternalId](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetInternalId.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetInternalId](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetInternalId.md) method to Document API.

### Document methods

- Added the [ApiDocument/GetCurrentPage](../usage-api/document-api/ApiDocument/Methods/GetCurrentPage.md) method to Document API.
- Added the [ApiDocument/GetCurrentVisiblePages](../usage-api/document-api/ApiDocument/Methods/GetCurrentVisiblePages.md) method to Document API.
- Added the [ApiDocumentContent/GetText](../usage-api/document-api/ApiDocumentContent/Methods/GetText.md) method to Document API.

### Section methods

- Added the [ApiSection/GetStartPageNumber](../usage-api/document-api/ApiSection/Methods/GetStartPageNumber.md) method to Document API.
- Added the [ApiSection/SetStartPageNumber](../usage-api/document-api/ApiSection/Methods/SetStartPageNumber.md) method to Document API.

### Autofilter methods

- Added the [ApiRange/SetAutoFilter](../usage-api/spreadsheet-api/ApiRange/Methods/SetAutoFilter.md) method to Spreadsheet API.
- Added the [XlAutoFilterOperator](../usage-api/spreadsheet-api/Enumeration/XlAutoFilterOperator.md) type to the simple type definitions.
- Added the [XlDynamicFilterCriteria](../usage-api/spreadsheet-api/Enumeration/XlDynamicFilterCriteria.md) type to the simple type definitions.

### Selection methods

- Added the [Api/GetSelection](../usage-api/presentation-api/Api/Methods/GetSelection.md) method to Presentation API.
- Added the [ApiSelection](../usage-api/presentation-api/ApiSelection/ApiSelection.md) class to Presentation API.
- Added the [ApiSelection/GetShapes](../usage-api/presentation-api/ApiSelection/Methods/GetShapes.md) method to Presentation API.
- Added the [ApiSelection/GetSlides](../usage-api/presentation-api/ApiSelection/Methods/GetSlides.md) method to Presentation API.
- Added the [ApiSelection/GetType](../usage-api/presentation-api/ApiSelection/Methods/GetType.md) method to Presentation API.
- Added the [ApiSelection/IsEmpty](../usage-api/presentation-api/ApiSelection/Methods/IsEmpty.md) method to Presentation API.
- Added the [SelectionType](../usage-api/presentation-api/Enumeration/SelectionType.md) type to the simple type definitions.

### Slide methods

- Added the [ApiPresentation/GetAllSlideMasters](../usage-api/presentation-api/ApiPresentation/Methods/GetAllSlideMasters.md) method to Presentation API.
- Added the [ApiPresentation/GetAllSlides](../usage-api/presentation-api/ApiPresentation/Methods/GetAllSlides.md) method to Presentation API.
- Added the [ApiSlide/Select](../usage-api/presentation-api/ApiSlide/Methods/Select.md) method to Presentation API.

### Other methods

- Added the [ApiNumberingLevel/LinkWithStyle](../usage-api/document-api/ApiNumberingLevel/Methods/LinkWithStyle.md) method to Document API.
- Moved the [GetContent](../usage-api/document-api/ApiDrawing/Methods/GetContent.md) method of Document API from the `ApiShape` class to the `ApiDrawing` class.
- Added the [ApiLayout/GetName](../usage-api/presentation-api/ApiLayout/Methods/GetName.md) method to Presentation API.
- Added the `keepPosition` parameter to the [ApiFormBase/ToFixed](../usage-api/form-api/ApiFormBase/Methods/ToFixed.md) method of Form API.
- Added the [PivotTableFieldOptions](../usage-api/spreadsheet-api/Enumeration/PivotTableFieldOptions.md) type to the simple type definitions.
- Added the [PivotTableFilterAreaInfo](../usage-api/spreadsheet-api/Enumeration/PivotTableFilterAreaInfo.md) type to the simple type definitions.

## Version 8.2

### Range methods

- Added the [ApiRange/GetEndPage](../usage-api/document-api/ApiRange/Methods/GetEndPage.md) method to Document API.
- Added the [ApiRange/GetStartPage](../usage-api/document-api/ApiRange/Methods/GetStartPage.md) method to Document API.
- Added the [ApiRange/GetEndPos](../usage-api/document-api/ApiRange/Methods/GetEndPos.md) method to Document API.
- Added the [ApiRange/GetStartPos](../usage-api/document-api/ApiRange/Methods/GetStartPos.md) method to Document API.
- Added the [ApiRange/GetTextPr](../usage-api/document-api/ApiRange/Methods/GetTextPr.md) method to Document API.
- Added the [ApiRange/SetEndPos](../usage-api/document-api/ApiRange/Methods/SetEndPos.md) method to Document API.
- Added the [ApiRange/SetStartPos](../usage-api/document-api/ApiRange/Methods/SetStartPos.md) method to Document API.

### Document methods

- Added the [ApiDocument/AddComment](../usage-api/document-api/ApiDocument/Methods/AddComment.md) method to Document API.
- Added the [ApiDocument/AddMathEquation](../usage-api/document-api/ApiDocument/Methods/AddMathEquation.md) method to Document API.
- Added the [ApiDocument/GetCurrentSentence](../usage-api/document-api/ApiDocument/Methods/GetCurrentSentence.md) method to Document API.
- Added the [ApiDocument/GetCurrentWord](../usage-api/document-api/ApiDocument/Methods/GetCurrentWord.md) method to Document API.
- Added the [ApiDocument/ReplaceCurrentSentence](../usage-api/document-api/ApiDocument/Methods/ReplaceCurrentSentence.md) method to Document API.
- Added the [ApiDocument/ReplaceCurrentWord](../usage-api/document-api/ApiDocument/Methods/ReplaceCurrentWord.md) method to Document API.
- Added the [ApiDocument/SelectCurrentWord](../usage-api/document-api/ApiDocument/Methods/SelectCurrentWord.md) method to Document API.
- Added the [ApiDocument/UpdateAllFields](../usage-api/document-api/ApiDocument/Methods/UpdateAllFields.md) method to Document API.

### Pivot tables methods

- Added the [Api/GetAllPivotTables](../usage-api/spreadsheet-api/Api/Methods/GetAllPivotTables.md) method to Spreadsheet API.
- Added the [Api/GetPivotByName](../usage-api/spreadsheet-api/Api/Methods/GetPivotByName.md) method to Spreadsheet API.
- Added the [Api/InsertPivotExistingWorksheet](../usage-api/spreadsheet-api/Api/Methods/InsertPivotExistingWorksheet.md) method to Spreadsheet API.
- Added the [Api/InsertPivotNewWorksheet](../usage-api/spreadsheet-api/Api/Methods/InsertPivotNewWorksheet.md) method to Spreadsheet API.
- Added the [Api/RefreshAllPivots](../usage-api/spreadsheet-api/Api/Methods/RefreshAllPivots.md) method to Spreadsheet API.
- Added the [ApiPivotDataField](../usage-api/spreadsheet-api/ApiPivotDataField/ApiPivotDataField.md) class to Spreadsheet API.
- Added the [ApiPivotDataField/ClearAllFilters](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/ClearAllFilters.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/ClearLabelFilters](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/ClearLabelFilters.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/ClearManualFilters](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/ClearManualFilters.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/ClearValueFilters](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/ClearValueFilters.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetCaption](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetCaption.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetCurrentPage](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetCurrentPage.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetDragToColumn](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetDragToColumn.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetDragToData](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetDragToData.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetDragToPage](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetDragToPage.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetDragToRow](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetDragToRow.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetFunction](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetFunction.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetIndex](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetIndex.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetLayoutBlankLine](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetLayoutBlankLine.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetLayoutCompactRow](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetLayoutCompactRow.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetLayoutForm](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetLayoutForm.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetLayoutPageBreak](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetLayoutPageBreak.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetLayoutSubtotalLocation](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetLayoutSubtotalLocation.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetLayoutSubtotals](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetLayoutSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetName](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetNumberFormat](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetNumberFormat.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetOrientation](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetOrientation.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetParent](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetPivotField](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetPivotField.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetPivotItems](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetPivotItems.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetPosition](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetRepeatLabels](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetRepeatLabels.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetShowAllItems](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetShowAllItems.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetShowingInAxis](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetShowingInAxis.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetSourceName](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetSourceName.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetSubtotalName](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetSubtotalName.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetSubtotals](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetTable](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetTable.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/GetValue](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/GetValue.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/Move](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/Move.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/Remove](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/Remove.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetCaption](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetCaption.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetDragToColumn](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetDragToColumn.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetDragToData](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetDragToData.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetDragToPage](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetDragToPage.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetDragToRow](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetDragToRow.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetFunction](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetFunction.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetLayoutBlankLine](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetLayoutBlankLine.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetLayoutCompactRow](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetLayoutCompactRow.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetLayoutForm](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetLayoutForm.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetLayoutPageBreak](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetLayoutPageBreak.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetLayoutSubtotalLocation](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetLayoutSubtotalLocation.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetLayoutSubtotals](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetLayoutSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetName](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetName.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetNumberFormat](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetNumberFormat.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetOrientation](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetOrientation.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetPosition](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetPosition.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetRepeatLabels](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetRepeatLabels.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetShowAllItems](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetShowAllItems.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetSubtotalName](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetSubtotalName.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetSubtotals](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotDataField/SetValue](../usage-api/spreadsheet-api/ApiPivotDataField/Methods/SetValue.md) method to Spreadsheet API.
- Added the [ApiPivotField](../usage-api/spreadsheet-api/ApiPivotField/ApiPivotField.md) class to Spreadsheet API.
- Added the [ApiPivotField/ClearAllFilters](../usage-api/spreadsheet-api/ApiPivotField/Methods/ClearAllFilters.md) method to Spreadsheet API.
- Added the [ApiPivotField/ClearLabelFilters](../usage-api/spreadsheet-api/ApiPivotField/Methods/ClearLabelFilters.md) method to Spreadsheet API.
- Added the [ApiPivotField/ClearManualFilters](../usage-api/spreadsheet-api/ApiPivotField/Methods/ClearManualFilters.md) method to Spreadsheet API.
- Added the [ApiPivotField/ClearValueFilters](../usage-api/spreadsheet-api/ApiPivotField/Methods/ClearValueFilters.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetCaption](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetCaption.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetCurrentPage](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetCurrentPage.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetDragToColumn](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetDragToColumn.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetDragToData](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetDragToData.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetDragToPage](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetDragToPage.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetDragToRow](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetDragToRow.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetIndex](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetIndex.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetLayoutBlankLine](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetLayoutBlankLine.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetLayoutCompactRow](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetLayoutCompactRow.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetLayoutForm](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetLayoutForm.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetLayoutPageBreak](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetLayoutPageBreak.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetLayoutSubtotalLocation](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetLayoutSubtotalLocation.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetLayoutSubtotals](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetLayoutSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetName](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetOrientation](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetOrientation.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetParent](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetPivotItems](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetPivotItems.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetPosition](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetPosition.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetRepeatLabels](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetRepeatLabels.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetShowAllItems](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetShowAllItems.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetShowingInAxis](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetShowingInAxis.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetSourceName](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetSourceName.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetSubtotalName](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetSubtotalName.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetSubtotals](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetTable](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetTable.md) method to Spreadsheet API.
- Added the [ApiPivotField/GetValue](../usage-api/spreadsheet-api/ApiPivotField/Methods/GetValue.md) method to Spreadsheet API.
- Added the [ApiPivotField/Move](../usage-api/spreadsheet-api/ApiPivotField/Methods/Move.md) method to Spreadsheet API.
- Added the [ApiPivotField/Remove](../usage-api/spreadsheet-api/ApiPivotField/Methods/Remove.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetCaption](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetCaption.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetDragToColumn](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetDragToColumn.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetDragToData](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetDragToData.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetDragToPage](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetDragToPage.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetDragToRow](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetDragToRow.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetLayoutBlankLine](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetLayoutBlankLine.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetLayoutCompactRow](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetLayoutCompactRow.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetLayoutForm](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetLayoutForm.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetLayoutPageBreak](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetLayoutPageBreak.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetLayoutSubtotalLocation](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetLayoutSubtotalLocation.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetLayoutSubtotals](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetLayoutSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetName](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetName.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetOrientation](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetOrientation.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetPosition](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetPosition.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetRepeatLabels](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetRepeatLabels.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetShowAllItems](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetShowAllItems.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetSubtotalName](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetSubtotalName.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetSubtotals](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotField/SetValue](../usage-api/spreadsheet-api/ApiPivotField/Methods/SetValue.md) method to Spreadsheet API.
- Added the [ApiPivotItem](../usage-api/spreadsheet-api/ApiPivotItem/ApiPivotItem.md) class to Spreadsheet API.
- Added the [ApiPivotItem/GetCaption](../usage-api/spreadsheet-api/ApiPivotItem/Methods/GetCaption.md) method to Spreadsheet API.
- Added the [ApiPivotItem/GetName](../usage-api/spreadsheet-api/ApiPivotItem/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiPivotItem/GetParent](../usage-api/spreadsheet-api/ApiPivotItem/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiPivotItem/GetValue](../usage-api/spreadsheet-api/ApiPivotItem/Methods/GetValue.md) method to Spreadsheet API.
- Added the [ApiPivotTable](../usage-api/spreadsheet-api/ApiPivotTable/ApiPivotTable.md) class to Spreadsheet API.
- Added the [ApiPivotTable/AddDataField](../usage-api/spreadsheet-api/ApiPivotTable/Methods/AddDataField.md) method to Spreadsheet API.
- Added the [ApiPivotTable/AddFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/AddFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/ClearAllFilters](../usage-api/spreadsheet-api/ApiPivotTable/Methods/ClearAllFilters.md) method to Spreadsheet API.
- Added the [ApiPivotTable/ClearTable](../usage-api/spreadsheet-api/ApiPivotTable/Methods/ClearTable.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetColumnFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetColumnFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetColumnGrand](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetColumnGrand.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetColumnRange](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetColumnRange.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetData](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetData.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetDataBodyRange](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetDataBodyRange.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetDataFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetDataFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetDescription](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetDescription.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetDisplayFieldCaptions](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetDisplayFieldCaptions.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetDisplayFieldsInReportFilterArea](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetDisplayFieldsInReportFilterArea.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetGrandTotalName](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetGrandTotalName.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetHiddenFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetHiddenFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetName](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetPageFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetPageFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetParent](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetPivotData](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetPivotData.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetPivotFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetPivotFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetRowFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetRowFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetRowGrand](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetRowGrand.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetRowRange](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetRowRange.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetSource](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetSource.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetStyleName](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetStyleName.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetTableRange1](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetTableRange1.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetTableRange2](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetTableRange2.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetTableStyleColumnHeaders](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetTableStyleColumnHeaders.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetTableStyleColumnStripes](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetTableStyleColumnStripes.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetTableStyleRowHeaders](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetTableStyleRowHeaders.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetTableStyleRowStripes](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetTableStyleRowStripes.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetTitle](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetTitle.md) method to Spreadsheet API.
- Added the [ApiPivotTable/GetVisibleFields](../usage-api/spreadsheet-api/ApiPivotTable/Methods/GetVisibleFields.md) method to Spreadsheet API.
- Added the [ApiPivotTable/MoveField](../usage-api/spreadsheet-api/ApiPivotTable/Methods/MoveField.md) method to Spreadsheet API.
- Added the [ApiPivotTable/PivotValueCell](../usage-api/spreadsheet-api/ApiPivotTable/Methods/PivotValueCell.md) method to Spreadsheet API.
- Added the [ApiPivotTable/RefreshTable](../usage-api/spreadsheet-api/ApiPivotTable/Methods/RefreshTable.md) method to Spreadsheet API.
- Added the [ApiPivotTable/RemoveField](../usage-api/spreadsheet-api/ApiPivotTable/Methods/RemoveField.md) method to Spreadsheet API.
- Added the [ApiPivotTable/Select](../usage-api/spreadsheet-api/ApiPivotTable/Methods/Select.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetColumnGrand](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetColumnGrand.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetDescription](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetDescription.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetDisplayFieldCaptions](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetDisplayFieldCaptions.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetDisplayFieldsInReportFilterArea](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetDisplayFieldsInReportFilterArea.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetGrandTotalName](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetGrandTotalName.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetLayoutBlankLine](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetLayoutBlankLine.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetLayoutSubtotals](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetLayoutSubtotals.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetName](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetName.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetRepeatAllLabels](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetRepeatAllLabels.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetRowAxisLayout](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetRowAxisLayout.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetRowGrand](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetRowGrand.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetSource](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetSource.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetStyleName](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetStyleName.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetSubtotalLocation](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetSubtotalLocation.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetTableStyleColumnHeaders](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetTableStyleColumnHeaders.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetTableStyleColumnStripes](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetTableStyleColumnStripes.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetTableStyleRowHeaders](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetTableStyleRowHeaders.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetTableStyleRowStripes](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetTableStyleRowStripes.md) method to Spreadsheet API.
- Added the [ApiPivotTable/SetTitle](../usage-api/spreadsheet-api/ApiPivotTable/Methods/SetTitle.md) method to Spreadsheet API.
- Added the [ApiPivotTable/ShowDetails](../usage-api/spreadsheet-api/ApiPivotTable/Methods/ShowDetails.md) method to Spreadsheet API.
- Added the [ApiPivotTable/Update](../usage-api/spreadsheet-api/ApiPivotTable/Methods/Update.md) method to Spreadsheet API.
- Added the [ApiRange/GetPivotTable](../usage-api/spreadsheet-api/ApiRange/Methods/GetPivotTable.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetAllPivotTables](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAllPivotTables.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetPivotByName](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetPivotByName.md) method to Spreadsheet API.
- Added the [ApiWorksheet/RefreshAllPivots](../usage-api/spreadsheet-api/ApiWorksheet/Methods/RefreshAllPivots.md) method to Spreadsheet API.
- Added the `PivotTable` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the `PivotTables` property to the [Api](../usage-api/spreadsheet-api/Api/Api.md) object of Spreadsheet API.
- Added the `PivotTables` property to the [ApiWorksheet](../usage-api/spreadsheet-api/ApiWorksheet/ApiWorksheet.md) object of Spreadsheet API.
- Added the [DataConsolidateFunctionType](../usage-api/spreadsheet-api/Enumeration/DataConsolidateFunctionType.md) type to the simple type definitions.
- Added the [FieldsInReportFilterType](../usage-api/spreadsheet-api/Enumeration/FieldsInReportFilterType.md) type to the simple type definitions.
- Added the [LayoutSubtotalLocationType](../usage-api/spreadsheet-api/Enumeration/LayoutSubtotalLocationType.md) type to the simple type definitions.
- Added the [PivotFieldOrientationType](../usage-api/spreadsheet-api/Enumeration/PivotFieldOrientationType.md) type to the simple type definitions.
- Added the [PivotFieldSubtotals](../usage-api/spreadsheet-api/Enumeration/PivotFieldSubtotals.md) type to the simple type definitions.
- Added the [PivotLayoutType](../usage-api/spreadsheet-api/Enumeration/PivotLayoutType.md) type to the simple type definitions.
- Added the [PivotMoveFieldType](../usage-api/spreadsheet-api/Enumeration/PivotMoveFieldType.md) type to the simple type definitions.

### Placeholder methods

- Added the [ApiLayout/GetDrawingsByPlaceholderType](../usage-api/presentation-api/ApiLayout/Methods/GetDrawingsByPlaceholderType.md) method to Presentation API.
- Added the [ApiMaster/GetDrawingsByPlaceholderType](../usage-api/presentation-api/ApiMaster/Methods/GetDrawingsByPlaceholderType.md) method to Presentation API.
- Added the [ApiPlaceholder/GetIndex](../usage-api/presentation-api/ApiPlaceholder/Methods/GetIndex.md) method to Presentation API.
- Added the [ApiPlaceholder/GetType](../usage-api/presentation-api/ApiPlaceholder/Methods/GetType.md) method to Presentation API.
- Added the [ApiPlaceholder/SetIndex](../usage-api/presentation-api/ApiPlaceholder/Methods/SetIndex.md) method to Presentation API.
- Added the [ApiSlide/GetDrawingsByPlaceholderType](../usage-api/presentation-api/ApiSlide/Methods/GetDrawingsByPlaceholderType.md) method to Presentation API.
- Added the [PlaceholderType](../usage-api/presentation-api/Enumeration/PlaceholderType.md) type to the simple type definitions.

### Other methods

- Added the [ApiBlockLvlSdt/Copy](../usage-api/document-api/ApiBlockLvlSdt/Methods/Copy.md) method to Document API.
- Added the [ApiParaPr/GetOutlineLvl](../usage-api/document-api/ApiParaPr/Methods/GetOutlineLvl.md) method to Document API.
- Added the [ApiParaPr/SetOutlineLvl](../usage-api/document-api/ApiParaPr/Methods/SetOutlineLvl.md) method to Document API.
- Added the [ApiRun/MoveCursorToPos](../usage-api/document-api/ApiRun/Methods/MoveCursorToPos.md) method to Document API.
- Added the [ApiSection/GetType](../usage-api/document-api/ApiSection/Methods/GetType.md) method to Document API.
- Added the [Api/AddCustomFunctionLibrary](../usage-api/spreadsheet-api/Api/Methods/AddCustomFunctionLibrary.md) method to Spreadsheet API.
- Added the [ApiParaPr/GetOutlineLvl](../usage-api/spreadsheet-api/ApiParaPr/Methods/GetOutlineLvl.md) method to Spreadsheet API.
- Added the [ApiParaPr/SetOutlineLvl](../usage-api/spreadsheet-api/ApiParaPr/Methods/SetOutlineLvl.md) method to Spreadsheet API.
- Added the [ApiDrawing/Select](../usage-api/presentation-api/ApiDrawing/Methods/Select.md) method to Presentation API.
- Added the [ApiParaPr/GetOutlineLvl](../usage-api/presentation-api/ApiParaPr/Methods/GetOutlineLvl.md) method to Presentation API.
- Added the [ApiParaPr/SetOutlineLvl](../usage-api/presentation-api/ApiParaPr/Methods/SetOutlineLvl.md) method to Presentation API.
- Added the `tag` property to the [FormPrBase](../usage-api/form-api/Enumeration/FormPrBase.md) object.
- Added the `ReviewedElement` property to the [ReviewReportRecord](../usage-api/document-api/Enumeration/ReviewReportRecord.md) object.
- Added the [DeleteShiftDirection](../usage-api/spreadsheet-api/Enumeration/DeleteShiftDirection.md) type to the simple type definitions.
- Added the [Drawing](../usage-api/presentation-api/Enumeration/Drawing.md) type to the simple type definitions.

## Version 8.1

### Date form methods

- Added the [ApiDateForm](../usage-api/document-api/ApiDateForm/ApiDateForm.md) class to Document API.
- Added the [Api/CreateDateForm](../usage-api/form-api/Api/Methods/CreateDateForm.md) method to Form API.
- Added the [ApiDateForm/Clear](../usage-api/document-api/ApiDateForm/Methods/Clear.md) method to Document API.
- Added the [ApiDateForm/Copy](../usage-api/document-api/ApiDateForm/Methods/Copy.md) method to Document API.
- Added the [ApiDateForm/GetClassType](../usage-api/document-api/ApiDateForm/Methods/GetClassType.md) method to Document API.
- Added the [ApiDateForm/GetFormat](../usage-api/document-api/ApiDateForm/Methods/GetFormat.md) method to Document API.
- Added the [ApiDateForm/GetFormKey](../usage-api/document-api/ApiDateForm/Methods/GetFormKey.md) method to Document API.
- Added the [ApiDateForm/GetFormType](../usage-api/document-api/ApiDateForm/Methods/GetFormType.md) method to Document API.
- Added the [ApiDateForm/GetLanguage](../usage-api/document-api/ApiDateForm/Methods/GetLanguage.md) method to Document API.
- Added the [ApiDateForm/GetText](../usage-api/document-api/ApiDateForm/Methods/GetText.md) method to Document API.
- Added the [ApiDateForm/GetTextPr](../usage-api/document-api/ApiDateForm/Methods/GetTextPr.md) method to Document API.
- Added the [ApiDateForm/GetTime](../usage-api/document-api/ApiDateForm/Methods/GetTime.md) method to Document API.
- Added the [ApiDateForm/GetTipText](../usage-api/document-api/ApiDateForm/Methods/GetTipText.md) method to Document API.
- Added the [ApiDateForm/GetWrapperShape](../usage-api/document-api/ApiDateForm/Methods/GetWrapperShape.md) method to Document API.
- Added the [ApiDateForm/IsFixed](../usage-api/document-api/ApiDateForm/Methods/IsFixed.md) method to Document API.
- Added the [ApiDateForm/IsRequired](../usage-api/document-api/ApiDateForm/Methods/IsRequired.md) method to Document API.
- Added the [ApiDateForm/MoveCursorOutside](../usage-api/document-api/ApiDateForm/Methods/MoveCursorOutside.md) method to Document API.
- Added the [ApiDateForm/SetBackgroundColor](../usage-api/document-api/ApiDateForm/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiDateForm/SetBorderColor](../usage-api/document-api/ApiDateForm/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiDateForm/SetFormat](../usage-api/document-api/ApiDateForm/Methods/SetFormat.md) method to Document API.
- Added the [ApiDateForm/SetFormKey](../usage-api/document-api/ApiDateForm/Methods/SetFormKey.md) method to Document API.
- Added the [ApiDateForm/SetLanguage](../usage-api/document-api/ApiDateForm/Methods/SetLanguage.md) method to Document API.
- Added the [ApiDateForm/SetPlaceholderText](../usage-api/document-api/ApiDateForm/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiDateForm/SetRequired](../usage-api/document-api/ApiDateForm/Methods/SetRequired.md) method to Document API.
- Added the [ApiDateForm/SetTextPr](../usage-api/document-api/ApiDateForm/Methods/SetTextPr.md) method to Document API.
- Added the [ApiDateForm/SetTime](../usage-api/document-api/ApiDateForm/Methods/SetTime.md) method to Document API.
- Added the [ApiDateForm/SetTipText](../usage-api/document-api/ApiDateForm/Methods/SetTipText.md) method to Document API.
- Added the [ApiDateForm/ToFixed](../usage-api/document-api/ApiDateForm/Methods/ToFixed.md) method to Document API.
- Added the [ApiDateForm/ToInline](../usage-api/document-api/ApiDateForm/Methods/ToInline.md) method to Document API.
- Added the [DateFormPr](../usage-api/form-api/Enumeration/DateFormPr.md) type to the simple type definitions.
- Added the [DateFormPrBase](../usage-api/form-api/Enumeration/DateFormPrBase.md) type to the simple type definitions.

### Methods for setting text properties

- Added the [ApiTextPr/GetBold](../usage-api/document-api/ApiTextPr/Methods/GetBold.md) method to Document API.
- Added the [ApiTextPr/GetCaps](../usage-api/document-api/ApiTextPr/Methods/GetCaps.md) method to Document API.
- Added the [ApiTextPr/GetColor](../usage-api/document-api/ApiTextPr/Methods/GetColor.md) method to Document API.
- Added the [ApiTextPr/GetDoubleStrikeout](../usage-api/document-api/ApiTextPr/Methods/GetDoubleStrikeout.md) method to Document API.
- Added the [ApiTextPr/GetFontFamily](../usage-api/document-api/ApiTextPr/Methods/GetFontFamily.md) method to Document API.
- Added the [ApiTextPr/GetFontSize](../usage-api/document-api/ApiTextPr/Methods/GetFontSize.md) method to Document API.
- Added the [ApiTextPr/GetHighlight](../usage-api/document-api/ApiTextPr/Methods/GetHighlight.md) method to Document API.
- Added the [ApiTextPr/GetItalic](../usage-api/document-api/ApiTextPr/Methods/GetItalic.md) method to Document API.
- Added the [ApiTextPr/GetLanguage](../usage-api/document-api/ApiTextPr/Methods/GetLanguage.md) method to Document API.
- Added the [ApiTextPr/GetPosition](../usage-api/document-api/ApiTextPr/Methods/GetPosition.md) method to Document API.
- Added the [ApiTextPr/GetShd](../usage-api/document-api/ApiTextPr/Methods/GetShd.md) method to Document API.
- Added the [ApiTextPr/GetSmallCaps](../usage-api/document-api/ApiTextPr/Methods/GetSmallCaps.md) method to Document API.
- Added the [ApiTextPr/GetSpacing](../usage-api/document-api/ApiTextPr/Methods/GetSpacing.md) method to Document API.
- Added the [ApiTextPr/GetStrikeout](../usage-api/document-api/ApiTextPr/Methods/GetStrikeout.md) method to Document API.
- Added the [ApiTextPr/GetStyle](../usage-api/document-api/ApiTextPr/Methods/GetStyle.md) method to Document API.
- Added the [ApiTextPr/GetUnderline](../usage-api/document-api/ApiTextPr/Methods/GetUnderline.md) method to Document API.
- Added the [ApiTextPr/GetVertAlign](../usage-api/document-api/ApiTextPr/Methods/GetVertAlign.md) method to Document API.
- Added the [ApiTextPr/GetBold](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetBold.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetCaps](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetCaps.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetDoubleStrikeout](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetDoubleStrikeout.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetFill](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetFill.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetFontFamily](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetFontFamily.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetFontSize](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetFontSize.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetItalic](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetItalic.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetOutLine](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetOutLine.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetSmallCaps](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetSmallCaps.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetSpacing](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetSpacing.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetStrikeout](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetStrikeout.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetTextFill](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetTextFill.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetUnderline](../usage-api/spreadsheet-api/ApiTextPr/Methods/GetUnderline.md) method to Spreadsheet API.
- Added the [ApiTextPr/GetBold](../usage-api/presentation-api/ApiTextPr/Methods/GetBold.md) method to Presentation API.
- Added the [ApiTextPr/GetCaps](../usage-api/presentation-api/ApiTextPr/Methods/GetCaps.md) method to Presentation API.
- Added the [ApiTextPr/GetDoubleStrikeout](../usage-api/presentation-api/ApiTextPr/Methods/GetDoubleStrikeout.md) method to Presentation API.
- Added the [ApiTextPr/GetFill](../usage-api/presentation-api/ApiTextPr/Methods/GetFill.md) method to Presentation API.
- Added the [ApiTextPr/GetFontFamily](../usage-api/presentation-api/ApiTextPr/Methods/GetFontFamily.md) method to Presentation API.
- Added the [ApiTextPr/GetFontSize](../usage-api/presentation-api/ApiTextPr/Methods/GetFontSize.md) method to Presentation API.
- Added the [ApiTextPr/GetHighlight](../usage-api/presentation-api/ApiTextPr/Methods/GetHighlight.md) method to Presentation API.
- Added the [ApiTextPr/GetItalic](../usage-api/presentation-api/ApiTextPr/Methods/GetItalic.md) method to Presentation API.
- Added the [ApiTextPr/GetOutLine](../usage-api/presentation-api/ApiTextPr/Methods/GetOutLine.md) method to Presentation API.
- Added the [ApiTextPr/GetSmallCaps](../usage-api/presentation-api/ApiTextPr/Methods/GetSmallCaps.md) method to Presentation API.
- Added the [ApiTextPr/GetSpacing](../usage-api/presentation-api/ApiTextPr/Methods/GetSpacing.md) method to Presentation API.
- Added the [ApiTextPr/GetStrikeout](../usage-api/presentation-api/ApiTextPr/Methods/GetStrikeout.md) method to Presentation API.
- Added the [ApiTextPr/GetTextFill](../usage-api/presentation-api/ApiTextPr/Methods/GetTextFill.md) method to Presentation API.
- Added the [ApiTextPr/GetUnderline](../usage-api/presentation-api/ApiTextPr/Methods/GetUnderline.md) method to Presentation API.

### Worksheet function methods

- Added the [ApiWorksheetFunction](../usage-api/spreadsheet-api/ApiWorksheetFunction/ApiWorksheetFunction.md) class to Spreadsheet API.
- Added the [Api/GetWorksheetFunction](../usage-api/spreadsheet-api/Api/Methods/GetWorksheetFunction.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ABS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ABS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ACCRINT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ACCRINT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ACCRINTM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ACCRINTM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ACOS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ACOS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ACOSH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ACOSH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ACOT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ACOT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ACOTH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ACOTH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AGGREGATE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AGGREGATE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AMORDEGRC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AMORDEGRC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AMORLINC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AMORLINC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ARABIC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ARABIC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ASC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ASC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ASIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ASIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ASINH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ASINH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ATAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ATAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ATAN2](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ATAN2.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ATANH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ATANH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AVEDEV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AVEDEV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AVERAGE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AVERAGE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AVERAGEA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AVERAGEA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AVERAGEIF](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AVERAGEIF.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/AVERAGEIFS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/AVERAGEIFS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BASE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BASE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BESSELI](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BESSELI.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BESSELJ](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BESSELJ.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BESSELK](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BESSELK.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BESSELY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BESSELY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BETA_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BETA_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BETA_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BETA_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BETADIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BETADIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BETAINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BETAINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BIN2DEC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BIN2DEC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BIN2HEX](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BIN2HEX.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BIN2OCT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BIN2OCT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BINOM_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BINOM_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BINOM_DIST_RANGE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BINOM_DIST_RANGE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BINOM_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BINOM_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BINOMDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BINOMDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BITAND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BITAND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BITLSHIFT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BITLSHIFT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BITOR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BITOR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BITRSHIFT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BITRSHIFT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/BITXOR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/BITXOR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CEILING](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CEILING.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CEILING_MATH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CEILING_MATH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CEILING_PRECISE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CEILING_PRECISE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHAR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHAR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHISQ_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHISQ_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHISQ_DIST_RT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHISQ_DIST_RT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHISQ_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHISQ_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHISQ_INV_RT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHISQ_INV_RT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHIDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHIDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHIINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHIINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CHOOSE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CHOOSE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CLEAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CLEAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CODE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CODE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COLUMNS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COLUMNS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COMBIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COMBIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COMBINA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COMBINA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COMPLEX](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COMPLEX.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CONCATENATE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CONCATENATE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CONFIDENCE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CONFIDENCE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CONFIDENCE_NORM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CONFIDENCE_NORM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CONFIDENCE_T](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CONFIDENCE_T.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CONVERT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CONVERT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COSH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COSH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COTH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COTH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUNT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUNT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUNTA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUNTA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUNTBLANK](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUNTBLANK.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUNTIF](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUNTIF.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUNTIFS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUNTIFS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUPDAYBS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUPDAYBS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUPDAYS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUPDAYS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUPDAYSNC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUPDAYSNC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUPNCD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUPNCD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUPNUM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUPNUM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/COUPPCD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/COUPPCD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CRITBINOM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CRITBINOM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CSC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CSC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CSCH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CSCH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CUMIPMT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CUMIPMT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/CUMPRINC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/CUMPRINC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DATE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DATE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DATEVALUE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DATEVALUE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DAVERAGE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DAVERAGE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DAY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DAY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DAYS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DAYS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DAYS360](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DAYS360.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DCOUNT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DCOUNT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DCOUNTA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DCOUNTA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DDB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DDB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DEC2BIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DEC2BIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DEC2HEX](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DEC2HEX.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DEC2OCT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DEC2OCT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DECIMAL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DECIMAL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DEGREES](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DEGREES.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DELTA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DELTA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DEVSQ](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DEVSQ.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DGET](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DGET.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DISC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DISC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DMAX](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DMAX.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DMIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DMIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DOLLAR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DOLLAR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DOLLARDE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DOLLARDE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DOLLARFR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DOLLARFR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DPRODUCT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DPRODUCT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DSTDEV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DSTDEV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DSTDEVP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DSTDEVP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DSUM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DSUM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DURATION](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DURATION.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DVAR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DVAR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/DVARP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/DVARP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ECMA_CEILING](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ECMA_CEILING.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EDATE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EDATE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EFFECT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EFFECT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EOMONTH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EOMONTH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ERF](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ERF.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ERF_PRECISE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ERF_PRECISE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ERFC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ERFC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ERFC_PRECISE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ERFC_PRECISE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ERROR_TYPE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ERROR_TYPE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EVEN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EVEN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EXACT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EXACT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EXP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EXP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EXPON_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EXPON_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/EXPONDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/EXPONDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/F_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/F_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/F_DIST_RT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/F_DIST_RT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/F_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/F_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/F_INV_RT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/F_INV_RT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FACT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FACT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FACTDOUBLE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FACTDOUBLE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FALSE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FALSE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FIND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FIND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FINDB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FINDB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FISHER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FISHER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FISHERINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FISHERINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FIXED](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FIXED.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FLOOR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FLOOR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FLOOR_MATH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FLOOR_MATH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FLOOR_PRECISE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FLOOR_PRECISE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FORECAST_ETS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FORECAST_ETS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FORECAST_ETS_CONFINT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FORECAST_ETS_CONFINT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FORECAST_ETS_SEASONALITY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FORECAST_ETS_SEASONALITY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FORECAST_ETS_STAT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FORECAST_ETS_STAT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FREQUENCY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FREQUENCY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/FVSCHEDULE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/FVSCHEDULE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAMMA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAMMA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAMMA_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAMMA_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAMMA_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAMMA_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAMMADIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAMMADIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAMMAINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAMMAINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAMMALN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAMMALN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAMMALN_PRECISE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAMMALN_PRECISE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GAUSS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GAUSS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GCD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GCD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GEOMEAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GEOMEAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GESTEP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GESTEP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/GROWTH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/GROWTH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HARMEAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HARMEAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HEX2BIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HEX2BIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HEX2DEC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HEX2DEC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HEX2OCT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HEX2OCT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HLOOKUP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HLOOKUP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HOUR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HOUR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HYPERLINK](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HYPERLINK.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HYPGEOM_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HYPGEOM_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/HYPGEOMDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/HYPGEOMDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IF](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IF.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IFERROR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IFERROR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IFNA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IFNA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMABS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMABS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMAGINARY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMAGINARY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMARGUMENT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMARGUMENT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMCONJUGATE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMCONJUGATE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMCOS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMCOS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMCOSH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMCOSH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMCOT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMCOT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMCSC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMCSC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMCSCH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMCSCH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMDIV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMDIV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMEXP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMEXP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMLN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMLN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMLOG10](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMLOG10.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMLOG2](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMLOG2.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMPOWER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMPOWER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMPRODUCT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMPRODUCT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMREAL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMREAL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMSEC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMSEC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMSECH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMSECH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMSIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMSIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMSINH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMSINH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMSQRT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMSQRT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMSUB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMSUB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMSUM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMSUM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IMTAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IMTAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/INDEX](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/INDEX.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/INT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/INT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/INTRATE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/INTRATE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IPMT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IPMT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/IRR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/IRR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISERR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISERR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISERROR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISERROR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISEVEN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISEVEN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISFORMULA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISFORMULA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISLOGICAL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISLOGICAL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISNA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISNA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISNONTEXT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISNONTEXT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISNUMBER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISNUMBER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISO_CEILING](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISO_CEILING.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISODD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISODD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISOWEEKNUM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISOWEEKNUM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISPMT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISPMT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISREF](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISREF.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ISTEXT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ISTEXT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/KURT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/KURT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LARGE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LARGE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LCM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LCM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LEFT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LEFT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LEFTB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LEFTB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LEN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LEN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LENB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LENB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LINEST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LINEST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOG](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOG.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOG10](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOG10.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOGEST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOGEST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOGINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOGINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOGNORM_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOGNORM_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOGNORM_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOGNORM_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOGNORMDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOGNORMDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOOKUP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOOKUP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/LOWER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/LOWER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MATCH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MATCH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MAX](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MAX.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MAXA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MAXA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MDURATION](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MDURATION.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MEDIAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MEDIAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MID](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MID.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MIDB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MIDB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MINA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MINA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MINUTE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MINUTE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MIRR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MIRR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MOD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MOD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MONTH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MONTH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MROUND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MROUND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MULTINOMIAL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MULTINOMIAL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/MUNIT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/MUNIT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/N](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/N.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NEGBINOM_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NEGBINOM_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NEGBINOMDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NEGBINOMDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NETWORKDAYS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NETWORKDAYS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NETWORKDAYS_INTL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NETWORKDAYS_INTL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NOMINAL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NOMINAL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORM_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORM_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORM_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORM_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORM_S_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORM_S_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORM_S_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORM_S_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORMDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORMDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORMINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORMINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORMSDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORMSDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NORMSINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NORMSINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NOT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NOT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NOW](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NOW.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NPER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NPER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NPV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NPV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/NUMBERVALUE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/NUMBERVALUE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/OCT2BIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/OCT2BIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/OCT2DEC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/OCT2DEC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/OCT2HEX](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/OCT2HEX.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ODD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ODD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ODDFPRICE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ODDFPRICE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ODDFYIELD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ODDFYIELD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ODDLPRICE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ODDLPRICE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ODDLYIELD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ODDLYIELD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/OR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/OR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PDURATION](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PDURATION.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERCENTILE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERCENTILE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERCENTILE_EXC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERCENTILE_EXC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERCENTILE_INC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERCENTILE_INC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERCENTRANK](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERCENTRANK.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERCENTRANK_EXC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERCENTRANK_EXC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERCENTRANK_INC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERCENTRANK_INC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERMUT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERMUT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PERMUTATIONA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PERMUTATIONA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PHI](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PHI.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PI](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PI.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PMT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PMT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/POISSON](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/POISSON.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/POISSON_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/POISSON_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/POWER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/POWER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PPMT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PPMT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PRICE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PRICE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PRICEDISC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PRICEDISC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PRICEMAT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PRICEMAT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PRODUCT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PRODUCT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PROPER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PROPER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/PV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/PV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/QUARTILE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/QUARTILE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/QUARTILE_EXC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/QUARTILE_EXC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/QUARTILE_INC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/QUARTILE_INC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/QUOTIENT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/QUOTIENT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RADIANS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RADIANS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RAND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RAND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RANDBETWEEN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RANDBETWEEN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RANK](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RANK.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RANK_AVG](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RANK_AVG.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RANK_EQ](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RANK_EQ.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RATE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RATE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RECEIVED](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RECEIVED.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/REPLACE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/REPLACE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/REPLACEB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/REPLACEB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/REPT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/REPT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RIGHT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RIGHT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RIGHTB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RIGHTB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ROMAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ROMAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ROUND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ROUND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ROUNDDOWN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ROUNDDOWN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ROUNDUP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ROUNDUP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ROWS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ROWS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/RRI](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/RRI.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SEARCH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SEARCH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SEARCHB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SEARCHB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SEC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SEC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SECH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SECH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SECOND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SECOND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SERIESSUM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SERIESSUM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SHEET](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SHEET.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SHEETS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SHEETS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SIGN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SIGN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SIN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SIN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SINH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SINH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SKEW](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SKEW.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SKEW_P](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SKEW_P.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SLN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SLN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SMALL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SMALL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SQRT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SQRT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SQRTPI](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SQRTPI.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/STANDARDIZE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/STANDARDIZE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/STDEV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/STDEV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/STDEV_P](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/STDEV_P.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/STDEV_S](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/STDEV_S.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/STDEVA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/STDEVA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/STDEVP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/STDEVP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/STDEVPA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/STDEVPA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SUBSTITUTE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SUBSTITUTE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SUBTOTAL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SUBTOTAL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SUM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SUM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SUMIF](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SUMIF.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SUMIFS](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SUMIFS.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SUMSQ](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SUMSQ.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/SYD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/SYD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/T](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/T.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/T_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/T_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/T_DIST_2T](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/T_DIST_2T.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/T_DIST_RT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/T_DIST_RT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/T_INV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/T_INV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/T_INV_2T](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/T_INV_2T.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TANH](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TANH.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TBILLEQ](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TBILLEQ.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TBILLPRICE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TBILLPRICE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TBILLYIELD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TBILLYIELD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TDIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TDIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TEXT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TEXT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TIME](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TIME.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TIMEVALUE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TIMEVALUE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TINV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TINV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TODAY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TODAY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TRANSPOSE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TRANSPOSE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TREND](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TREND.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TRIM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TRIM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TRIMMEAN](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TRIMMEAN.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TRUE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TRUE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TRUNC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TRUNC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/TYPE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/TYPE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/UNICHAR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/UNICHAR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/UNICODE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/UNICODE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/UPPER](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/UPPER.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VALUE](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VALUE.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VAR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VAR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VAR_P](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VAR_P.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VAR_S](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VAR_S.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VARA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VARA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VARP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VARP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VARPA](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VARPA.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VDB](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VDB.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/VLOOKUP](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/VLOOKUP.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/WEEKDAY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/WEEKDAY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/WEEKNUM](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/WEEKNUM.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/WEIBULL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/WEIBULL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/WEIBULL_DIST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/WEIBULL_DIST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/WORKDAY](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/WORKDAY.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/WORKDAY_INTL](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/WORKDAY_INTL.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/XIRR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/XIRR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/XNPV](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/XNPV.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/XOR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/XOR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/YEAR](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/YEAR.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/YEARFRAC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/YEARFRAC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/YIELD](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/YIELD.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/YIELDDISC](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/YIELDDISC.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/YIELDMAT](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/YIELDMAT.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/Z_TEST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/Z_TEST.md) method to Spreadsheet API.
- Added the [ApiWorksheetFunction/ZTEST](../usage-api/spreadsheet-api/ApiWorksheetFunction/Methods/ZTEST.md) method to Spreadsheet API.
- Added the `WorksheetFunction` property to the [Api](../usage-api/spreadsheet-api/Api/Api.md) object of Spreadsheet API.

### Protected range methods

- Added the [ApiProtectedRange](../usage-api/spreadsheet-api/ApiProtectedRange/ApiProtectedRange.md) class to Spreadsheet API.
- Added the [ApiProtectedRange/AddUser](../usage-api/spreadsheet-api/ApiProtectedRange/Methods/AddUser.md) method to Spreadsheet API.
- Added the [ApiProtectedRange/DeleteUser](../usage-api/spreadsheet-api/ApiProtectedRange/Methods/DeleteUser.md) method to Spreadsheet API.
- Added the [ApiProtectedRange/GetAllUsers](../usage-api/spreadsheet-api/ApiProtectedRange/Methods/GetAllUsers.md) method to Spreadsheet API.
- Added the [ApiProtectedRange/GetUser](../usage-api/spreadsheet-api/ApiProtectedRange/Methods/GetUser.md) method to Spreadsheet API.
- Added the [ApiProtectedRange/SetAnyoneType](../usage-api/spreadsheet-api/ApiProtectedRange/Methods/SetAnyoneType.md) method to Spreadsheet API.
- Added the [ApiProtectedRange/SetRange](../usage-api/spreadsheet-api/ApiProtectedRange/Methods/SetRange.md) method to Spreadsheet API.
- Added the [ApiProtectedRange/SetTitle](../usage-api/spreadsheet-api/ApiProtectedRange/Methods/SetTitle.md) method to Spreadsheet API.
- Added the [ApiProtectedRangeUserInfo](../usage-api/spreadsheet-api/ApiProtectedRangeUserInfo/ApiProtectedRangeUserInfo.md) class to Spreadsheet API.
- Added the [ApiProtectedRangeUserInfo/GetId](../usage-api/spreadsheet-api/ApiProtectedRangeUserInfo/Methods/GetId.md) method to Spreadsheet API.
- Added the [ApiProtectedRangeUserInfo/GetName](../usage-api/spreadsheet-api/ApiProtectedRangeUserInfo/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiProtectedRangeUserInfo/GetType](../usage-api/spreadsheet-api/ApiProtectedRangeUserInfo/Methods/GetType.md) method to Spreadsheet API.
- Added the [ApiWorksheet/AddProtectedRange](../usage-api/spreadsheet-api/ApiWorksheet/Methods/AddProtectedRange.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetAllProtectedRanges](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAllProtectedRanges.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetProtectedRange](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetProtectedRange.md) method to Spreadsheet API.
- Added the `AllProtectedRanges` property to the [ApiWorksheet](../usage-api/spreadsheet-api/ApiWorksheet/ApiWorksheet.md) object of Spreadsheet API.
- Added the [ProtectedRangeUserType](../usage-api/spreadsheet-api/Enumeration/ProtectedRangeUserType.md) type to the simple type definitions.

### Reference style methods

- Added the [Api/GetReferenceStyle](../usage-api/spreadsheet-api/Api/Methods/GetReferenceStyle.md) method to Spreadsheet API.
- Added the [Api/SetReferenceStyle](../usage-api/spreadsheet-api/Api/Methods/SetReferenceStyle.md) method to Spreadsheet API.
- Added the `ReferenceStyle` property to the [Api](../usage-api/spreadsheet-api/Api/Api.md) object of Spreadsheet API.
- Added the [ReferenceStyle](../usage-api/spreadsheet-api/Enumeration/ReferenceStyle.md) type to the simple type definitions.

### Methods for pasting / cutting ranges

- Added the [ApiRange/Cut](../usage-api/spreadsheet-api/ApiRange/Methods/Cut.md) method to Spreadsheet API.
- Added the [ApiRange/PasteSpecial](../usage-api/spreadsheet-api/ApiRange/Methods/PasteSpecial.md) method to Spreadsheet API.
- Added the [ApiWorksheet/Paste](../usage-api/spreadsheet-api/ApiWorksheet/Methods/Paste.md) method to Spreadsheet API.
- Added the [PasteSpecialOperation](../usage-api/spreadsheet-api/Enumeration/PasteSpecialOperation.md) type to the simple type definitions.
- Added the [PasteType](../usage-api/spreadsheet-api/Enumeration/PasteType.md) type to the simple type definitions.

### Methods for moving a cursor

- Added the [ApiBlockLvlSdt/MoveCursorOutside](../usage-api/document-api/ApiBlockLvlSdt/Methods/MoveCursorOutside.md) method to Document API.
- Added the [ApiFormBase/MoveCursorOutside](../usage-api/document-api/ApiFormBase/Methods/MoveCursorOutside.md) method to Document API.
- Added the [ApiInlineLvlSdt/MoveCursorOutside](../usage-api/document-api/ApiInlineLvlSdt/Methods/MoveCursorOutside.md) method to Document API.

### Custom function methods

- Added the [Api/AddCustomFunction](../usage-api/spreadsheet-api/Api/Methods/AddCustomFunction.md) method to Spreadsheet API.
- Added the [Api/ClearCustomFunctions](../usage-api/spreadsheet-api/Api/Methods/ClearCustomFunctions.md) method to Spreadsheet API.
- Added the [Api/RemoveCustomFunction](../usage-api/spreadsheet-api/Api/Methods/RemoveCustomFunction.md) method to Spreadsheet API.

### RGB color methods

- Added the [ApiUniColor/GetRGB](../usage-api/document-api/ApiUniColor/Methods/GetRGB.md) method to Document API.
- Added the [ApiColor/GetRGB](../usage-api/spreadsheet-api/ApiColor/Methods/GetRGB.md) method to Spreadsheet API.

### Chart series methods

- Added the [ApiChart/GetAllSeries](../usage-api/document-api/ApiChart/Methods/GetAllSeries.md) method to Document API.
- Added the [ApiChart/GetChartType](../usage-api/document-api/ApiChart/Methods/GetChartType.md) method to Document API.
- Added the [ApiChart/GetSeries](../usage-api/document-api/ApiChart/Methods/GetSeries.md) method to Document API.
- Added the [ApiChartSeries](../usage-api/document-api/ApiChartSeries/ApiChartSeries.md) class to Document API.
- Added the [ApiChartSeries/ChangeChartType](../usage-api/document-api/ApiChartSeries/Methods/ChangeChartType.md) method to Document API.
- Added the [ApiChartSeries/GetChartType](../usage-api/document-api/ApiChartSeries/Methods/GetChartType.md) method to Document API.
- Added the [ApiChartSeries/GetClassType](../usage-api/document-api/ApiChartSeries/Methods/GetClassType.md) method to Document API.
- Added the [ApiChart/GetAllSeries](../usage-api/spreadsheet-api/ApiChart/Methods/GetAllSeries.md) method to Spreadsheet API.
- Added the [ApiChart/GetChartType](../usage-api/spreadsheet-api/ApiChart/Methods/GetChartType.md) method to Spreadsheet API.
- Added the [ApiChart/GetSeries](../usage-api/spreadsheet-api/ApiChart/Methods/GetSeries.md) method to Spreadsheet API.
- Added the [ApiChartSeries](../usage-api/spreadsheet-api/ApiChartSeries/ApiChartSeries.md) class to Spreadsheet API.
- Added the [ApiChartSeries/ChangeChartType](../usage-api/spreadsheet-api/ApiChartSeries/Methods/ChangeChartType.md) method to Spreadsheet API.
- Added the [ApiChartSeries/GetChartType](../usage-api/spreadsheet-api/ApiChartSeries/Methods/GetChartType.md) method to Spreadsheet API.
- Added the [ApiChartSeries/GetClassType](../usage-api/spreadsheet-api/ApiChartSeries/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiChart/GetAllSeries](../usage-api/presentation-api/ApiChart/Methods/GetAllSeries.md) method to Presentation API.
- Added the [ApiChart/GetChartType](../usage-api/presentation-api/ApiChart/Methods/GetChartType.md) method to Presentation API.
- Added the [ApiChart/GetSeries](../usage-api/presentation-api/ApiChart/Methods/GetSeries.md) method to Presentation API.
- Added the [ApiChartSeries/ChangeChartType](../usage-api/presentation-api/ApiChartSeries/Methods/ChangeChartType.md) method to Presentation API.
- Added the [ApiChartSeries/GetChartType](../usage-api/presentation-api/ApiChartSeries/Methods/GetChartType.md) method to Presentation API.
- Added the [ApiChartSeries/GetClassType](../usage-api/presentation-api/ApiChartSeries/Methods/GetClassType.md) method to Presentation API.
- Added the `"comboBarLine"`, `"comboBarLineSecondary"`, `"comboCustom"`, and `"unknown"` available values for the [ChartType](../usage-api/document-api/Enumeration/ChartType.md) definition.

### Other methods

- Added the [ApiDocument/GetDocumentInfo](../usage-api/document-api/ApiDocument/Methods/GetDocumentInfo.md) method to Document API.
- Added the [Api/GetDocumentInfo](../usage-api/spreadsheet-api/Api/Methods/GetDocumentInfo.md) method to Spreadsheet API.
- Added the [ApiPresentation/GetDocumentInfo](../usage-api/presentation-api/ApiPresentation/Methods/GetDocumentInfo.md) method to Presentation API.
- Added the [DrawingLockType](../usage-api/document-api/Enumeration/DrawingLockType.md) type to the simple type definitions.
- Added the `nWidth` and `nHeight` parameters to the [ApiPictureForm/SetImage](../usage-api/document-api/ApiPictureForm/Methods/SetImage.md) method of Document API.
- Removed the `ApiTable/GetNext` method from Document API.
- Removed the `ApiTable/GetPrevious` method from Document API.
- Removed the `ApiTable/Select` method from Presentation API.

## Version 8.0

### Form methods

- Added the [ApiDocument/GetFormsData](../usage-api/document-api/ApiDocument/Methods/GetFormsData.md) method to Document API.
- Added the [ApiDocument/SetFormsData](../usage-api/document-api/ApiDocument/Methods/SetFormsData.md) method to Document API.

### Freeze panes methods

- Added the [Api/GetFreezePanesType](../usage-api/spreadsheet-api/Api/Methods/GetFreezePanesType.md) method to Spreadsheet API.
- Added the [Api/SetFreezePanesType](../usage-api/spreadsheet-api/Api/Methods/SetFreezePanesType.md) method to Spreadsheet API.
- Added the [ApiFreezePanes](../usage-api/spreadsheet-api/ApiFreezePanes/ApiFreezePanes.md) class to Spreadsheet API.
- Added the [ApiFreezePanes/FreezeAt](../usage-api/spreadsheet-api/ApiFreezePanes/Methods/FreezeAt.md) method to Spreadsheet API.
- Added the [ApiFreezePanes/FreezeColumns](../usage-api/spreadsheet-api/ApiFreezePanes/Methods/FreezeColumns.md) method to Spreadsheet API.
- Added the [ApiFreezePanes/FreezeRows](../usage-api/spreadsheet-api/ApiFreezePanes/Methods/FreezeRows.md) method to Spreadsheet API.
- Added the [ApiFreezePanes/GetLocation](../usage-api/spreadsheet-api/ApiFreezePanes/Methods/GetLocation.md) method to Spreadsheet API.
- Added the [ApiFreezePanes/Unfreeze](../usage-api/spreadsheet-api/ApiFreezePanes/Methods/Unfreeze.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetFreezePanes](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetFreezePanes.md) method to Spreadsheet API.
- Added the `FreezePanes` property to the [Api](../usage-api/spreadsheet-api/Api/Api.md) object of Spreadsheet API.
- Added the `FreezePanes` property to the [ApiWorksheet](../usage-api/spreadsheet-api/ApiWorksheet/ApiWorksheet.md) object of Spreadsheet API.

### Comment methods

- Added the `sUserId` parameter to the [Api/AddComment](../usage-api/document-api/Api/Methods/AddComment.md) method of Document API.
- Added the `sUserId` parameter to the [ApiBlockLvlSdt/AddComment](../usage-api/document-api/ApiBlockLvlSdt/Methods/AddComment.md) method of Document API.
- Added the `sUserId` parameter to the [ApiDocument/AddComment](../usage-api/document-api/ApiDocument/Methods/AddComment.md) method of Document API.
- Added the `sUserId` parameter to the [ApiInlineLvlSdt/AddComment](../usage-api/document-api/ApiInlineLvlSdt/Methods/AddComment.md) method of Document API.
- Added the `sUserId` parameter to the [ApiParagraph/AddComment](../usage-api/document-api/ApiParagraph/Methods/AddComment.md) method of Document API.
- Added the `sUserId` parameter to the [ApiRange/AddComment](../usage-api/document-api/ApiRange/Methods/AddComment.md) method of Document API.
- Added the `sUserId` parameter to the [ApiRun/AddComment](../usage-api/document-api/ApiRun/Methods/AddComment.md) method of Document API.
- Added the `sUserId` parameter to the [ApiTable/AddComment](../usage-api/document-api/ApiTable/Methods/AddComment.md) method of Document API.
- Added the [Api/GetAllComments](../usage-api/spreadsheet-api/Api/Methods/GetAllComments.md) method to Spreadsheet API.
- Added the [ApiComment/AddReply](../usage-api/presentation-api/ApiComment/Methods/AddReply.md) method to Presentation API.
- Added the [ApiComment/Delete](../usage-api/presentation-api/ApiComment/Methods/Delete.md) method to Presentation API.
- Added the [ApiComment/GetAuthorName](../usage-api/presentation-api/ApiComment/Methods/GetAuthorName.md) method to Presentation API.
- Added the [ApiComment/GetClassType](../usage-api/presentation-api/ApiComment/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiComment/GetQuoteText](../usage-api/presentation-api/ApiComment/Methods/GetQuoteText.md) method to Presentation API.
- Added the [ApiComment/GetRepliesCount](../usage-api/presentation-api/ApiComment/Methods/GetRepliesCount.md) method to Presentation API.
- Added the [ApiComment/GetText](../usage-api/presentation-api/ApiComment/Methods/GetText.md) method to Presentation API.
- Added the [ApiComment/GetTime](../usage-api/presentation-api/ApiComment/Methods/GetTime.md) method to Presentation API.
- Added the [ApiComment/GetTimeUTC](../usage-api/presentation-api/ApiComment/Methods/GetTimeUTC.md) method to Presentation API.
- Added the [ApiComment/IsSolved](../usage-api/presentation-api/ApiComment/Methods/IsSolved.md) method to Presentation API.
- Added the [ApiComment/RemoveReplies](../usage-api/presentation-api/ApiComment/Methods/RemoveReplies.md) method to Presentation API.
- Added the [ApiComment/SetAuthorName](../usage-api/presentation-api/ApiComment/Methods/SetAuthorName.md) method to Presentation API.
- Added the [ApiComment/SetSolved](../usage-api/presentation-api/ApiComment/Methods/SetSolved.md) method to Presentation API.
- Added the [ApiComment/SetText](../usage-api/presentation-api/ApiComment/Methods/SetText.md) method to Presentation API.
- Added the [ApiComment/SetTime](../usage-api/presentation-api/ApiComment/Methods/SetTime.md) method to Presentation API.
- Added the [ApiComment/SetTimeUTC](../usage-api/presentation-api/ApiComment/Methods/SetTimeUTC.md) method to Presentation API.
- Added the [ApiComment/SetUserId](../usage-api/presentation-api/ApiComment/Methods/SetUserId.md) method to Presentation API.
- Added the [ApiPresentation/GetAllComments](../usage-api/presentation-api/ApiPresentation/Methods/GetAllComments.md) method to Presentation API.

### Section methods

- Added the [ApiSection/GetPageHeight](../usage-api/document-api/ApiSection/Methods/GetPageHeight.md) method to Document API.
- Added the [ApiSection/GetPageWidth](../usage-api/document-api/ApiSection/Methods/GetPageWidth.md) method to Document API.

### Simple types

- Added the [FormData](../usage-api/form-api/Enumeration/FormData.md) object to the simple type definitions.
- Added the [FormSpecificType](../usage-api/form-api/Enumeration/FormSpecificType.md) type to the simple type definitions.
- Added the [FreezePaneType](../usage-api/spreadsheet-api/Enumeration/FreezePaneType.md) type to the simple type definitions.

### Other methods

- Removed the `ApiBlockLvlSdt/SetBackgroundColor` method from Document API.
- Added the [ApiDocument/AddDrawingToPage](../usage-api/document-api/ApiDocument/Methods/AddDrawingToPage.md) method to Document API.
- Added the `bWithotPaddings` parameter to the [ApiWorksheet/SetColumnWidth](../usage-api/spreadsheet-api/ApiWorksheet/Methods/SetColumnWidth.md) method of Spreadsheet API.

## Version 7.5

### Methods of combo box / dropdown list content control

- Added the [ApiBlockLvlSdt/GetDropdownList](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetDropdownList.md) method to Document API.
- Added the [ApiContentControlList](../usage-api/document-api/ApiContentControlList/ApiContentControlList.md) class to Document API.
- Added the [ApiContentControlList/Add](../usage-api/document-api/ApiContentControlList/Methods/Add.md) method to Document API.
- Added the [ApiContentControlList/Clear](../usage-api/document-api/ApiContentControlList/Methods/Clear.md) method to Document API.
- Added the [ApiContentControlList/GetAllItems](../usage-api/document-api/ApiContentControlList/Methods/GetAllItems.md) method to Document API.
- Added the [ApiContentControlList/GetClassType](../usage-api/document-api/ApiContentControlList/Methods/GetClassType.md) method to Document API.
- Added the [ApiContentControlList/GetElementsCount](../usage-api/document-api/ApiContentControlList/Methods/GetElementsCount.md) method to Document API.
- Added the [ApiContentControlList/GetItem](../usage-api/document-api/ApiContentControlList/Methods/GetItem.md) method to Document API.
- Added the [ApiContentControlList/GetParent](../usage-api/document-api/ApiContentControlList/Methods/GetParent.md) method to Document API.
- Added the [ApiContentControlListEntry](../usage-api/document-api/ApiContentControlListEntry/ApiContentControlListEntry.md) class to Document API.
- Added the [ApiContentControlListEntry/Delete](../usage-api/document-api/ApiContentControlListEntry/Methods/Delete.md) method to Document API.
- Added the [ApiContentControlListEntry/GetClassType](../usage-api/document-api/ApiContentControlListEntry/Methods/GetClassType.md) method to Document API.
- Added the [ApiContentControlListEntry/GetIndex](../usage-api/document-api/ApiContentControlListEntry/Methods/GetIndex.md) method to Document API.
- Added the [ApiContentControlListEntry/GetParent](../usage-api/document-api/ApiContentControlListEntry/Methods/GetParent.md) method to Document API.
- Added the [ApiContentControlListEntry/GetText](../usage-api/document-api/ApiContentControlListEntry/Methods/GetText.md) method to Document API.
- Added the [ApiContentControlListEntry/GetValue](../usage-api/document-api/ApiContentControlListEntry/Methods/GetValue.md) method to Document API.
- Added the [ApiContentControlListEntry/MoveDown](../usage-api/document-api/ApiContentControlListEntry/Methods/MoveDown.md) method to Document API.
- Added the [ApiContentControlListEntry/MoveUp](../usage-api/document-api/ApiContentControlListEntry/Methods/MoveUp.md) method to Document API.
- Added the [ApiContentControlListEntry/Select](../usage-api/document-api/ApiContentControlListEntry/Methods/Select.md) method to Document API.
- Added the [ApiContentControlListEntry/SetIndex](../usage-api/document-api/ApiContentControlListEntry/Methods/SetIndex.md) method to Document API.
- Added the [ApiContentControlListEntry/SetText](../usage-api/document-api/ApiContentControlListEntry/Methods/SetText.md) method to Document API.
- Added the [ApiContentControlListEntry/SetValue](../usage-api/document-api/ApiContentControlListEntry/Methods/SetValue.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetDropdownList](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetDropdownList.md) method to Document API.

### Watermark methods

- Added the [ApiDocument/GetWatermarkSettings](../usage-api/document-api/ApiDocument/Methods/GetWatermarkSettings.md) method to Document API.
- Added the [ApiDocument/RemoveWatermark](../usage-api/document-api/ApiDocument/Methods/RemoveWatermark.md) method to Document API.
- Added the [ApiDocument/SetWatermarkSettings](../usage-api/document-api/ApiDocument/Methods/SetWatermarkSettings.md) method to Document API.
- Added the [ApiWatermarkSettings](../usage-api/document-api/ApiWatermarkSettings/ApiWatermarkSettings.md) class to Document API.
- Added the [ApiWatermarkSettings/GetClassType](../usage-api/document-api/ApiWatermarkSettings/Methods/GetClassType.md) method to Document API.
- Added the [ApiWatermarkSettings/GetDirection](../usage-api/document-api/ApiWatermarkSettings/Methods/GetDirection.md) method to Document API.
- Added the [ApiWatermarkSettings/GetImageHeight](../usage-api/document-api/ApiWatermarkSettings/Methods/GetImageHeight.md) method to Document API.
- Added the [ApiWatermarkSettings/GetImageURL](../usage-api/document-api/ApiWatermarkSettings/Methods/GetImageURL.md) method to Document API.
- Added the [ApiWatermarkSettings/GetImageWidth](../usage-api/document-api/ApiWatermarkSettings/Methods/GetImageWidth.md) method to Document API.
- Added the [ApiWatermarkSettings/GetOpacity](../usage-api/document-api/ApiWatermarkSettings/Methods/GetOpacity.md) method to Document API.
- Added the [ApiWatermarkSettings/GetText](../usage-api/document-api/ApiWatermarkSettings/Methods/GetText.md) method to Document API.
- Added the [ApiWatermarkSettings/GetTextPr](../usage-api/document-api/ApiWatermarkSettings/Methods/GetTextPr.md) method to Document API.
- Added the [ApiWatermarkSettings/GetType](../usage-api/document-api/ApiWatermarkSettings/Methods/GetType.md) method to Document API.
- Added the [ApiWatermarkSettings/SetDirection](../usage-api/document-api/ApiWatermarkSettings/Methods/SetDirection.md) method to Document API.
- Added the [ApiWatermarkSettings/SetImageSize](../usage-api/document-api/ApiWatermarkSettings/Methods/SetImageSize.md) method to Document API.
- Added the [ApiWatermarkSettings/SetImageURL](../usage-api/document-api/ApiWatermarkSettings/Methods/SetImageURL.md) method to Document API.
- Added the [ApiWatermarkSettings/SetOpacity](../usage-api/document-api/ApiWatermarkSettings/Methods/SetOpacity.md) method to Document API.
- Added the [ApiWatermarkSettings/SetText](../usage-api/document-api/ApiWatermarkSettings/Methods/SetText.md) method to Document API.
- Added the [ApiWatermarkSettings/SetTextPr](../usage-api/document-api/ApiWatermarkSettings/Methods/SetTextPr.md) method to Document API.
- Added the [ApiWatermarkSettings/SetType](../usage-api/document-api/ApiWatermarkSettings/Methods/SetType.md) method to Document API.

### Simple types

- Added the [SearchData](../usage-api/spreadsheet-api/Enumeration/SearchData.md) object to the simple type definitions.
- Added the [ReplaceData](../usage-api/spreadsheet-api/Enumeration/ReplaceData.md) object to the simple type definitions.

### Slide methods

- Added the [ApiSlide/GetVisible](../usage-api/presentation-api/ApiSlide/Methods/GetVisible.md) method to Presentation API.
- Added the [ApiSlide/SetVisible](../usage-api/presentation-api/ApiSlide/Methods/SetVisible.md) method to Presentation API.

## Version 7.4

### Characters methods

- Added the [ApiCharacters](../usage-api/spreadsheet-api/ApiCharacters/ApiCharacters.md) class to Spreadsheet API.
- Added the [ApiCharacters/Delete](../usage-api/spreadsheet-api/ApiCharacters/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiCharacters/GetCaption](../usage-api/spreadsheet-api/ApiCharacters/Methods/GetCaption.md) method to Spreadsheet API.
- Added the [ApiCharacters/GetCount](../usage-api/spreadsheet-api/ApiCharacters/Methods/GetCount.md) method to Spreadsheet API.
- Added the [ApiCharacters/GetFont](../usage-api/spreadsheet-api/ApiCharacters/Methods/GetFont.md) method to Spreadsheet API.
- Added the [ApiCharacters/GetParent](../usage-api/spreadsheet-api/ApiCharacters/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiCharacters/GetText](../usage-api/spreadsheet-api/ApiCharacters/Methods/GetText.md) method to Spreadsheet API.
- Added the [ApiCharacters/Insert](../usage-api/spreadsheet-api/ApiCharacters/Methods/Insert.md) method to Spreadsheet API.
- Added the [ApiCharacters/SetCaption](../usage-api/spreadsheet-api/ApiCharacters/Methods/SetCaption.md) method to Spreadsheet API.
- Added the [ApiCharacters/SetText](../usage-api/spreadsheet-api/ApiCharacters/Methods/SetText.md) method to Spreadsheet API.

### Font methods

- Added the [ApiFont](../usage-api/spreadsheet-api/ApiFont/ApiFont.md) class to Spreadsheet API.
- Added the [ApiFont/GetBold](../usage-api/spreadsheet-api/ApiFont/Methods/GetBold.md) method to Spreadsheet API.
- Added the [ApiFont/GetColor](../usage-api/spreadsheet-api/ApiFont/Methods/GetColor.md) method to Spreadsheet API.
- Added the [ApiFont/GetItalic](../usage-api/spreadsheet-api/ApiFont/Methods/GetItalic.md) method to Spreadsheet API.
- Added the [ApiFont/GetName](../usage-api/spreadsheet-api/ApiFont/Methods/GetName.md) method to Spreadsheet API.
- Added the [ApiFont/GetParent](../usage-api/spreadsheet-api/ApiFont/Methods/GetParent.md) method to Spreadsheet API.
- Added the [ApiFont/GetSize](../usage-api/spreadsheet-api/ApiFont/Methods/GetSize.md) method to Spreadsheet API.
- Added the [ApiFont/GetStrikethrough](../usage-api/spreadsheet-api/ApiFont/Methods/GetStrikethrough.md) method to Spreadsheet API.
- Added the [ApiFont/GetSubscript](../usage-api/spreadsheet-api/ApiFont/Methods/GetSubscript.md) method to Spreadsheet API.
- Added the [ApiFont/GetSuperscript](../usage-api/spreadsheet-api/ApiFont/Methods/GetSuperscript.md) method to Spreadsheet API.
- Added the [ApiFont/GetUnderline](../usage-api/spreadsheet-api/ApiFont/Methods/GetUnderline.md) method to Spreadsheet API.
- Added the [ApiFont/SetBold](../usage-api/spreadsheet-api/ApiFont/Methods/SetBold.md) method to Spreadsheet API.
- Added the [ApiFont/SetColor](../usage-api/spreadsheet-api/ApiFont/Methods/SetColor.md) method to Spreadsheet API.
- Added the [ApiFont/SetItalic](../usage-api/spreadsheet-api/ApiFont/Methods/SetItalic.md) method to Spreadsheet API.
- Added the [ApiFont/SetName](../usage-api/spreadsheet-api/ApiFont/Methods/SetName.md) method to Spreadsheet API.
- Added the [ApiFont/SetSize](../usage-api/spreadsheet-api/ApiFont/Methods/SetSize.md) method to Spreadsheet API.
- Added the [ApiFont/SetStrikethrough](../usage-api/spreadsheet-api/ApiFont/Methods/SetStrikethrough.md) method to Spreadsheet API.
- Added the [ApiFont/SetSubscript](../usage-api/spreadsheet-api/ApiFont/Methods/SetSubscript.md) method to Spreadsheet API.
- Added the [ApiFont/SetSuperscript](../usage-api/spreadsheet-api/ApiFont/Methods/SetSuperscript.md) method to Spreadsheet API.
- Added the [ApiFont/SetUnderline](../usage-api/spreadsheet-api/ApiFont/Methods/SetUnderline.md) method to Spreadsheet API.

### Range methods

- Added the [ApiRange/Find](../usage-api/spreadsheet-api/ApiRange/Methods/Find.md) class to Spreadsheet API.
- Added the [ApiRange/FindNext](../usage-api/spreadsheet-api/ApiRange/Methods/FindNext.md) class to Spreadsheet API.
- Added the [ApiRange/FindPrevious](../usage-api/spreadsheet-api/ApiRange/Methods/FindPrevious.md) class to Spreadsheet API.
- Added the [ApiRange/GetCharacters](../usage-api/spreadsheet-api/ApiRange/Methods/GetCharacters.md) class to Spreadsheet API.
- Added the [ApiRange/Replace](../usage-api/spreadsheet-api/ApiRange/Methods/Replace.md) class to Spreadsheet API.

### Other methods

- Added the [ApiComment/GetId](../usage-api/document-api/ApiComment/Methods/GetId.md) method to Document API.
- Added the [ApiDocument/GetAllStyles](../usage-api/document-api/ApiDocument/Methods/GetAllStyles.md) method to Document API.
- Added the [ApiParagraph/GetSection](../usage-api/document-api/ApiParagraph/Methods/GetSection.md) method to Document API.
- Added the resulting string display properties to the [ApiParagraph/GetText](../usage-api/document-api/ApiParagraph/Methods/GetText.md) method to Document API.
- Added the [ApiParagraph/SetSection](../usage-api/document-api/ApiParagraph/Methods/SetSection.md) method to Document API.
- Added the resulting string display properties to the [ApiRange/GetText](../usage-api/document-api/ApiRange/Methods/GetText.md) method to Document API.
- Added the [ApiRun/GetText](../usage-api/document-api/ApiRun/Methods/GetText.md) method to Document API.
- Added the [ApiTable/AddCaption](../usage-api/document-api/ApiTable/Methods/AddCaption.md) method to Document API.
- Added the [ApiBlockLvlSdt/AddCaption](../usage-api/document-api/ApiBlockLvlSdt/Methods/AddCaption.md) method to Document API.
- Added the [Api/GetFullName](../usage-api/document-api/Api/Methods/GetFullName.md) method to Document API.
- Added the [Api/GetFullName](../usage-api/spreadsheet-api/Api/Methods/GetFullName.md) method to Spreadsheet API.
- Added the [ApiRange/GetNumberFormat](../usage-api/spreadsheet-api/ApiRange/Methods/GetNumberFormat.md) method to Spreadsheet API.
- Added the [ApiWorksheet/Move](../usage-api/spreadsheet-api/ApiWorksheet/Methods/Move.md) method to Spreadsheet API.
- Added the [Api/GetFullName](../usage-api/presentation-api/Api/Methods/GetFullName.md) method to Presentation API.

## Version 7.3

### Comment methods

- Added the [ApiBlockLvlSdt/AddComment](../usage-api/document-api/ApiBlockLvlSdt/Methods/AddComment.md) method to Document API.
- Added the [ApiComment](../usage-api/document-api/ApiComment/ApiComment.md) class to Document API.
- Added the [ApiComment/AddReply](../usage-api/document-api/ApiComment/Methods/AddReply.md) method to Document API.
- Added the [ApiComment/Delete](../usage-api/document-api/ApiComment/Methods/Delete.md) method to Document API.
- Added the [ApiComment/GetAuthorName](../usage-api/document-api/ApiComment/Methods/GetAuthorName.md) method to Document API.
- Added the [ApiComment/GetClassType](../usage-api/document-api/ApiComment/Methods/GetClassType.md) method to Document API.
- Added the [ApiComment/GetQuoteText](../usage-api/document-api/ApiComment/Methods/GetQuoteText.md) method to Document API.
- Added the [ApiComment/GetRepliesCount](../usage-api/document-api/ApiComment/Methods/GetRepliesCount.md) method to Document API.
- Added the [ApiComment/GetReply](../usage-api/document-api/ApiComment/Methods/GetReply.md) method to Document API.
- Added the [ApiComment/GetText](../usage-api/document-api/ApiComment/Methods/GetText.md) method to Document API.
- Added the [ApiComment/GetTime](../usage-api/document-api/ApiComment/Methods/GetTime.md) method to Document API.
- Added the [ApiComment/GetTimeUTC](../usage-api/document-api/ApiComment/Methods/GetTimeUTC.md) method to Document API.
- Added the [ApiComment/GetUserId](../usage-api/document-api/ApiComment/Methods/GetUserId.md) method to Document API.
- Added the [ApiComment/IsSolved](../usage-api/document-api/ApiComment/Methods/IsSolved.md) method to Document API.
- Added the [ApiComment/RemoveReplies](../usage-api/document-api/ApiComment/Methods/RemoveReplies.md) method to Document API.
- Added the [ApiComment/SetAuthorName](../usage-api/document-api/ApiComment/Methods/SetAuthorName.md) method to Document API.
- Added the [ApiComment/SetSolved](../usage-api/document-api/ApiComment/Methods/SetSolved.md) method to Document API.
- Added the [ApiComment/SetText](../usage-api/document-api/ApiComment/Methods/SetText.md) method to Document API.
- Added the [ApiComment/SetTime](../usage-api/document-api/ApiComment/Methods/SetTime.md) method to Document API.
- Added the [ApiComment/SetTimeUTC](../usage-api/document-api/ApiComment/Methods/SetTimeUTC.md) method to Document API.
- Added the [ApiComment/SetUserId](../usage-api/document-api/ApiComment/Methods/SetUserId.md) method to Document API.
- Added the [ApiCommentReply](../usage-api/document-api/ApiCommentReply/ApiCommentReply.md) class to Document API.
- Added the [ApiCommentReply/GetAuthorName](../usage-api/document-api/ApiCommentReply/Methods/GetAuthorName.md) method to Document API.
- Added the [ApiCommentReply/GetClassType](../usage-api/document-api/ApiCommentReply/Methods/GetClassType.md) method to Document API.
- Added the [ApiCommentReply/GetText](../usage-api/document-api/ApiCommentReply/Methods/GetText.md) method to Document API.
- Added the [ApiCommentReply/GetUserId](../usage-api/document-api/ApiCommentReply/Methods/GetUserId.md) method to Document API.
- Added the [ApiCommentReply/SetAuthorName](../usage-api/document-api/ApiCommentReply/Methods/SetAuthorName.md) method to Document API.
- Added the [ApiCommentReply/SetText](../usage-api/document-api/ApiCommentReply/Methods/SetText.md) method to Document API.
- Added the [ApiCommentReply/SetUserId](../usage-api/document-api/ApiCommentReply/Methods/SetUserId.md) method to Document API.
- Added the [ApiDocument/GetAllComments](../usage-api/document-api/ApiDocument/Methods/GetAllComments.md) method to Document API.
- Added the [ApiDocument/GetCommentById](../usage-api/document-api/ApiDocument/Methods/GetCommentById.md) method to Document API.
- Added the [ApiInlineLvlSdt/AddComment](../usage-api/document-api/ApiInlineLvlSdt/Methods/AddComment.md) method to Document API.
- Added the [ApiRange/AddComment](../usage-api/document-api/ApiRange/Methods/AddComment.md) method to Document API.
- Added the [ApiRun/AddComment](../usage-api/document-api/ApiRun/Methods/AddComment.md) method to Document API.
- Added the [ApiTable/AddComment](../usage-api/document-api/ApiTable/Methods/AddComment.md) method to Document API.
- Added the [Api/GetComments](../usage-api/spreadsheet-api/Api/Methods/GetComments.md) method to Spreadsheet API.

### Table of contents/figures methods

- Added the [ApiDocument/AddTableOfContents](../usage-api/document-api/ApiDocument/Methods/AddTableOfContents.md) method to Document API.
- Added the [ApiDocument/AddTableOfFigures](../usage-api/document-api/ApiDocument/Methods/AddTableOfFigures.md) method to Document API.
- Added the [ApiParagraph/AddCaption](../usage-api/document-api/ApiParagraph/Methods/AddCaption.md) method to Document API.

### Other methods

- Added the [ApiDocument/GetPageCount](../usage-api/document-api/ApiDocument/Methods/GetPageCount.md) method to Document API.
- Added the [ApiDocument/GetStatistics](../usage-api/document-api/ApiDocument/Methods/GetStatistics.md) method to Document API.
- Added the [ApiDocument/SetControlsHighlight](../usage-api/document-api/ApiDocument/Methods/SetControlsHighlight.md) method to Document API.
- Added the [ApiRange/GetRange](../usage-api/document-api/ApiRange/Methods/GetRange.md) method to Document API.

## Version 7.2

### Events

- Added the [Api/attachEvent](../usage-api/document-api/Api/Methods/attachEvent.md) method to Document API.
- Added the [Api/detachEvent](../usage-api/document-api/Api/Methods/detachEvent.md) method to Document API.
- Added the [Api/attachEvent](../usage-api/spreadsheet-api/Api/Methods/attachEvent.md) method to Spreadsheet API.
- Added the [Api/detachEvent](../usage-api/spreadsheet-api/Api/Methods/detachEvent.md) method to Spreadsheet API.
- Added the [Api/attachEvent](../usage-api/presentation-api/Api/Methods/attachEvent.md) method to Presentation API.
- Added the [Api/detachEvent](../usage-api/presentation-api/Api/Methods/detachEvent.md) method to Presentation API.

### Form methods

- Added the [ApiComplexForm](../usage-api/document-api/ApiComplexForm/ApiComplexForm.md) class to Document API.
- Added the [ApiDocument/GetTagsOfAllContentControls](../usage-api/document-api/ApiDocument/Methods/GetTagsOfAllContentControls.md) method to Document API.
- Added the [ApiDocument/GetTagsOfAllForms](../usage-api/document-api/ApiDocument/Methods/GetTagsOfAllForms.md) method to Document API.
- Added the [ApiDocument/GetContentControlsByTag](../usage-api/document-api/ApiDocument/Methods/GetContentControlsByTag.md) method to Document API.
- Added the [ApiDocument/GetFormsByTag](../usage-api/document-api/ApiDocument/Methods/GetFormsByTag.md) method to Document API.

### Methods for converting to/from JSON

- Added the [Api/FromJSON](../usage-api/document-api/Api/Methods/FromJSON.md) method to Document API.
- Added the [ApiBlockLvlSdt/ToJSON](../usage-api/document-api/ApiBlockLvlSdt/Methods/ToJSON.md) method to Document API.
- Added the [ApiDocument/ToJSON](../usage-api/document-api/ApiDocument/Methods/ToJSON.md) method to Document API.
- Added the [ApiDocumentContent/ToJSON](../usage-api/document-api/ApiDocumentContent/Methods/ToJSON.md) method to Document API.
- Added the [ApiDrawing/ToJSON](../usage-api/document-api/ApiDrawing/Methods/ToJSON.md) method to Document API.
- Added the [ApiFill/ToJSON](../usage-api/document-api/ApiFill/Methods/ToJSON.md) method to Document API.
- Added the [ApiGradientStop/ToJSON](../usage-api/document-api/ApiGradientStop/Methods/ToJSON.md) method to Document API.
- Added the [ApiHyperlink/ToJSON](../usage-api/document-api/ApiHyperlink/Methods/ToJSON.md) method to Document API.
- Added the [ApiInlineLvlSdt/ToJSON](../usage-api/document-api/ApiInlineLvlSdt/Methods/ToJSON.md) method to Document API.
- Added the [ApiNumbering/ToJSON](../usage-api/document-api/ApiNumbering/Methods/ToJSON.md) method to Document API.
- Added the [ApiParagraph/ToJSON](../usage-api/document-api/ApiParagraph/Methods/ToJSON.md) method to Document API.
- Added the [ApiParaPr/ToJSON](../usage-api/document-api/ApiParaPr/Methods/ToJSON.md) method to Document API.
- Added the [ApiPresetColor/ToJSON](../usage-api/document-api/ApiPresetColor/Methods/ToJSON.md) method to Document API.
- Added the [ApiRange/ToJSON](../usage-api/document-api/ApiRange/Methods/ToJSON.md) method to Document API.
- Added the [ApiRGBColor/ToJSON](../usage-api/document-api/ApiRGBColor/Methods/ToJSON.md) method to Document API.
- Added the [ApiRun/ToJSON](../usage-api/document-api/ApiRun/Methods/ToJSON.md) method to Document API.
- Added the [ApiSchemeColor/ToJSON](../usage-api/document-api/ApiSchemeColor/Methods/ToJSON.md) method to Document API.
- Added the [ApiSection/ToJSON](../usage-api/document-api/ApiSection/Methods/ToJSON.md) method to Document API.
- Added the [ApiStroke/ToJSON](../usage-api/document-api/ApiStroke/Methods/ToJSON.md) method to Document API.
- Added the [ApiStyle/ToJSON](../usage-api/document-api/ApiStyle/Methods/ToJSON.md) method to Document API.
- Added the [ApiTable/ToJSON](../usage-api/document-api/ApiTable/Methods/ToJSON.md) method to Document API.
- Added the [ApiTableCell/ToJSON](../usage-api/document-api/ApiTableCell/Methods/ToJSON.md) method to Document API.
- Added the [ApiTableCellPr/ToJSON](../usage-api/document-api/ApiTableCellPr/Methods/ToJSON.md) method to Document API.
- Added the [ApiTablePr/ToJSON](../usage-api/document-api/ApiTablePr/Methods/ToJSON.md) method to Document API.
- Added the [ApiTableRow/ToJSON](../usage-api/document-api/ApiTableRow/Methods/ToJSON.md) method to Document API.
- Added the [ApiTableRowPr/ToJSON](../usage-api/document-api/ApiTableRowPr/Methods/ToJSON.md) method to Document API.
- Added the [ApiTableStylePr/ToJSON](../usage-api/document-api/ApiTableStylePr/Methods/ToJSON.md) method to Document API.
- Added the [ApiTextPr/ToJSON](../usage-api/document-api/ApiTextPr/Methods/ToJSON.md) method to Document API.
- Added the [ApiUniColor/ToJSON](../usage-api/document-api/ApiUniColor/Methods/ToJSON.md) method to Document API.
- Added the [Api/FromJSON](../usage-api/presentation-api/Api/Methods/FromJSON.md) method to Presentation API.
- Added the [ApiDrawing/ToJSON](../usage-api/presentation-api/ApiDrawing/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiLayout/ToJSON](../usage-api/presentation-api/ApiLayout/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiMaster/ToJSON](../usage-api/presentation-api/ApiMaster/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiPresentation/SlidesToJSON](../usage-api/presentation-api/ApiPresentation/Methods/SlidesToJSON.md) method to Presentation API.
- Added the [ApiPresentation/ToJSON](../usage-api/presentation-api/ApiPresentation/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiSlide/ToJSON](../usage-api/presentation-api/ApiSlide/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiTable/ToJSON](../usage-api/presentation-api/ApiTable/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiThemeColorScheme/ToJSON](../usage-api/presentation-api/ApiThemeColorScheme/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiThemeFontScheme/ToJSON](../usage-api/presentation-api/ApiThemeFontScheme/Methods/ToJSON.md) method to Presentation API.
- Added the [ApiThemeFormatScheme/ToJSON](../usage-api/presentation-api/ApiThemeFormatScheme/Methods/ToJSON.md) method to Presentation API.

### Word Art methods

- Added the [Api/CreateWordArt](../usage-api/document-api/Api/Methods/CreateWordArt.md) method to Document API.
- Added the [ApiWorksheet/AddWordArt](../usage-api/spreadsheet-api/ApiWorksheet/Methods/AddWordArt.md) method to Spreadsheet API.
- Added the [Api/CreateWordArt](../usage-api/presentation-api/Api/Methods/CreateWordArt.md) method to Presentation API.

### Table of contents/figures methods

- Added the [ApiDocument/UpdateAllTOC](../usage-api/document-api/ApiDocument/Methods/UpdateAllTOC.md) method to Document API.
- Added the [ApiDocument/UpdateAllTOF](../usage-api/document-api/ApiDocument/Methods/UpdateAllTOF.md) method to Document API.

### Footnote/endnote methods

- Added the [ApiDocument/AddEndnote](../usage-api/document-api/ApiDocument/Methods/AddEndnote.md) method to Document API.
- Added the [ApiDocument/AddFootnote](../usage-api/document-api/ApiDocument/Methods/AddFootnote.md) method to Document API.

### Chart methods

- Added the [ApiChart/ApplyChartStyle](../usage-api/document-api/ApiChart/Methods/ApplyChartStyle.md) method to Document API.
- Added the [ApiChart/RemoveSeria](../usage-api/document-api/ApiChart/Methods/RemoveSeria.md) method to Document API.
- Added the [ApiChart/SetAxisNumFormat](../usage-api/document-api/ApiChart/Methods/SetAxisNumFormat.md) method to Document API.
- Added the [ApiChart/SetCategoryName](../usage-api/document-api/ApiChart/Methods/SetCategoryName.md) method to Document API.
- Added the [ApiChart/SetDataPointFill](../usage-api/document-api/ApiChart/Methods/SetDataPointFill.md) method to Document API.
- Added the [ApiChart/SetDataPointNumFormat](../usage-api/document-api/ApiChart/Methods/SetDataPointNumFormat.md) method to Document API.
- Added the [ApiChart/SetDataPointOutLine](../usage-api/document-api/ApiChart/Methods/SetDataPointOutLine.md) method to Document API.
- Added the [ApiChart/SetLegendFill](../usage-api/document-api/ApiChart/Methods/SetLegendFill.md) method to Document API.
- Added the [ApiChart/SetLegendOutLine](../usage-api/document-api/ApiChart/Methods/SetLegendOutLine.md) method to Document API.
- Added the [ApiChart/SetMarkerFill](../usage-api/document-api/ApiChart/Methods/SetMarkerFill.md) method to Document API.
- Added the [ApiChart/SetMarkerOutLine](../usage-api/document-api/ApiChart/Methods/SetMarkerOutLine.md) method to Document API.
- Added the [ApiChart/SetPlotAreaFill](../usage-api/document-api/ApiChart/Methods/SetPlotAreaFill.md) method to Document API.
- Added the [ApiChart/SetPlotAreaOutLine](../usage-api/document-api/ApiChart/Methods/SetPlotAreaOutLine.md) method to Document API.
- Added the [ApiChart/SetSeriaName](../usage-api/document-api/ApiChart/Methods/SetSeriaName.md) method to Document API.
- Added the [ApiChart/SetSeriaNumFormat](../usage-api/document-api/ApiChart/Methods/SetSeriaNumFormat.md) method to Document API.
- Added the [ApiChart/SetSeriaValues](../usage-api/document-api/ApiChart/Methods/SetSeriaValues.md) method to Document API.
- Added the [ApiChart/SetSeriesFill](../usage-api/document-api/ApiChart/Methods/SetSeriesFill.md) method to Document API.
- Added the [ApiChart/SetSeriesOutLine](../usage-api/document-api/ApiChart/Methods/SetSeriesOutLine.md) method to Document API.
- Added the [ApiChart/SetTitleFill](../usage-api/document-api/ApiChart/Methods/SetTitleFill.md) method to Document API.
- Added the [ApiChart/SetTitleOutLine](../usage-api/document-api/ApiChart/Methods/SetTitleOutLine.md) method to Document API.
- Added the [ApiChart/SetXValues](../usage-api/document-api/ApiChart/Methods/SetXValues.md) method to Document API.
- Added the [ApiChart/AddSeria](../usage-api/spreadsheet-api/ApiChart/Methods/AddSeria.md) method to Spreadsheet API.
- Added the [ApiChart/RemoveSeria](../usage-api/spreadsheet-api/ApiChart/Methods/RemoveSeria.md) method to Spreadsheet API.
- Added the [ApiChart/SetAxisNumFormat](../usage-api/spreadsheet-api/ApiChart/Methods/SetAxisNumFormat.md) method to Spreadsheet API.
- Added the [ApiChart/SetCatFormula](../usage-api/spreadsheet-api/ApiChart/Methods/SetCatFormula.md) method to Spreadsheet API.
- Added the [ApiChart/SetDataPointFill](../usage-api/spreadsheet-api/ApiChart/Methods/SetDataPointFill.md) method to Spreadsheet API.
- Added the [ApiChart/SetDataPointOutLine](../usage-api/spreadsheet-api/ApiChart/Methods/SetDataPointOutLine.md) method to Spreadsheet API.
- Added the [ApiChart/SetLegendFill](../usage-api/spreadsheet-api/ApiChart/Methods/SetLegendFill.md) method to Spreadsheet API.
- Added the [ApiChart/SetLegendOutLine](../usage-api/spreadsheet-api/ApiChart/Methods/SetLegendOutLine.md) method to Spreadsheet API.
- Added the [ApiChart/SetMarkerFill](../usage-api/spreadsheet-api/ApiChart/Methods/SetMarkerFill.md) method to Spreadsheet API.
- Added the [ApiChart/SetMarkerOutLine](../usage-api/spreadsheet-api/ApiChart/Methods/SetMarkerOutLine.md) method to Spreadsheet API.
- Added the [ApiChart/SetPlotAreaFill](../usage-api/spreadsheet-api/ApiChart/Methods/SetPlotAreaFill.md) method to Spreadsheet API.
- Added the [ApiChart/SetPlotAreaOutLine](../usage-api/spreadsheet-api/ApiChart/Methods/SetPlotAreaOutLine.md) method to Spreadsheet API.
- Added the [ApiChart/SetSeriaName](../usage-api/spreadsheet-api/ApiChart/Methods/SetSeriaName.md) method to Spreadsheet API.
- Added the [ApiChart/SetSeriaValues](../usage-api/spreadsheet-api/ApiChart/Methods/SetSeriaValues.md) method to Spreadsheet API.
- Added the [ApiChart/SetSeriaXValues](../usage-api/spreadsheet-api/ApiChart/Methods/SetSeriaXValues.md) method to Spreadsheet API.
- Added the [ApiChart/SetSeriesFill](../usage-api/spreadsheet-api/ApiChart/Methods/SetSeriesFill.md) method to Spreadsheet API.
- Added the [ApiChart/SetSeriesOutLine](../usage-api/spreadsheet-api/ApiChart/Methods/SetSeriesOutLine.md) method to Spreadsheet API.
- Added the [ApiChart/SetTitleFill](../usage-api/spreadsheet-api/ApiChart/Methods/SetTitleFill.md) method to Spreadsheet API.
- Added the [ApiChart/SetTitleOutLine](../usage-api/spreadsheet-api/ApiChart/Methods/SetTitleOutLine.md) method to Spreadsheet API.
- Added the [ApiChart/ApplyChartStyle](../usage-api/presentation-api/ApiChart/Methods/ApplyChartStyle.md) method to Presentation API.
- Added the [ApiChart/RemoveSeria](../usage-api/presentation-api/ApiChart/Methods/RemoveSeria.md) method to Presentation API.
- Added the [ApiChart/SetAxisNumFormat](../usage-api/presentation-api/ApiChart/Methods/SetAxisNumFormat.md) method to Presentation API.
- Added the [ApiChart/SetCategoryName](../usage-api/presentation-api/ApiChart/Methods/SetCategoryName.md) method to Presentation API.
- Added the [ApiChart/SetDataPointFill](../usage-api/presentation-api/ApiChart/Methods/SetDataPointFill.md) method to Presentation API.
- Added the [ApiChart/SetDataPointNumFormat](../usage-api/presentation-api/ApiChart/Methods/SetDataPointNumFormat.md) method to Presentation API.
- Added the [ApiChart/SetDataPointOutLine](../usage-api/presentation-api/ApiChart/Methods/SetDataPointOutLine.md) method to Presentation API.
- Added the [ApiChart/SetLegendFill](../usage-api/presentation-api/ApiChart/Methods/SetLegendFill.md) method to Presentation API.
- Added the [ApiChart/SetLegendOutLine](../usage-api/presentation-api/ApiChart/Methods/SetLegendOutLine.md) method to Presentation API.
- Added the [ApiChart/SetMarkerFill](../usage-api/presentation-api/ApiChart/Methods/SetMarkerFill.md) method to Presentation API.
- Added the [ApiChart/SetMarkerOutLine](../usage-api/presentation-api/ApiChart/Methods/SetMarkerOutLine.md) method to Presentation API.
- Added the [ApiChart/SetPlotAreaFill](../usage-api/presentation-api/ApiChart/Methods/SetPlotAreaFill.md) method to Presentation API.
- Added the [ApiChart/SetPlotAreaOutLine](../usage-api/presentation-api/ApiChart/Methods/SetPlotAreaOutLine.md) method to Presentation API.
- Added the [ApiChart/SetSeriaName](../usage-api/presentation-api/ApiChart/Methods/SetSeriaName.md) method to Presentation API.
- Added the [ApiChart/SetSeriaNumFormat](../usage-api/presentation-api/ApiChart/Methods/SetSeriaNumFormat.md) method to Presentation API.
- Added the [ApiChart/SetSeriaValues](../usage-api/presentation-api/ApiChart/Methods/SetSeriaValues.md) method to Presentation API.
- Added the [ApiChart/SetSeriesFill](../usage-api/presentation-api/ApiChart/Methods/SetSeriesFill.md) method to Presentation API.
- Added the [ApiChart/SetSeriesOutLine](../usage-api/presentation-api/ApiChart/Methods/SetSeriesOutLine.md) method to Presentation API.
- Added the [ApiChart/SetTitleFill](../usage-api/presentation-api/ApiChart/Methods/SetTitleFill.md) method to Presentation API.
- Added the [ApiChart/SetTitleOutLine](../usage-api/presentation-api/ApiChart/Methods/SetTitleOutLine.md) method to Presentation API.
- Added the [ApiChart/SetXValues](../usage-api/presentation-api/ApiChart/Methods/SetXValues.md) method to Presentation API.

### Drawing methods

- Added the [ApiDocument/GetSelectedDrawings](../usage-api/document-api/ApiDocument/Methods/GetSelectedDrawings.md) method to Document API.
- Added the [ApiDocument/ReplaceDrawing](../usage-api/document-api/ApiDocument/Methods/ReplaceDrawing.md) method to Document API.
- Added the [ApiDocumentContent/GetAllCharts](../usage-api/document-api/ApiDocumentContent/Methods/GetAllCharts.md) method to Document API.
- Added the [ApiDocumentContent/GetAllDrawingObjects](../usage-api/document-api/ApiDocumentContent/Methods/GetAllDrawingObjects.md) method to Document API.
- Added the [ApiDocumentContent/GetAllImages](../usage-api/document-api/ApiDocumentContent/Methods/GetAllImages.md) method to Document API.
- Added the [ApiDocumentContent/GetAllShapes](../usage-api/document-api/ApiDocumentContent/Methods/GetAllShapes.md) method to Document API.
- Added the [ApiDrawing/GetHeight](../usage-api/document-api/ApiDrawing/Methods/GetHeight.md) method to Document API.
- Added the [ApiDrawing/GetLockValue](../usage-api/document-api/ApiDrawing/Methods/GetLockValue.md) method to Document API.
- Added the [ApiDrawing/GetWidth](../usage-api/document-api/ApiDrawing/Methods/GetWidth.md) method to Document API.
- Added the [ApiDrawing/SetDrawingPrFromDrawing](../usage-api/document-api/ApiDrawing/Methods/SetDrawingPrFromDrawing.md) method to Document API.
- Added the [ApiDrawing/SetLockValue](../usage-api/document-api/ApiDrawing/Methods/SetLockValue.md) method to Document API.
- Added the [ApiDrawing/GetHeight](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetHeight.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetLockValue](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetLockValue.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetWidth](../usage-api/spreadsheet-api/ApiDrawing/Methods/GetWidth.md) method to Spreadsheet API.
- Added the [ApiDrawing/SetLockValue](../usage-api/spreadsheet-api/ApiDrawing/Methods/SetLockValue.md) method to Spreadsheet API.
- Added the [ApiDrawing/GetHeight](../usage-api/presentation-api/ApiDrawing/Methods/GetHeight.md) method to Presentation API.
- Added the [ApiDrawing/GetLockValue](../usage-api/presentation-api/ApiDrawing/Methods/GetLockValue.md) method to Presentation API.
- Added the [ApiDrawing/GetWidth](../usage-api/presentation-api/ApiDrawing/Methods/GetWidth.md) method to Presentation API.
- Added the [ApiDrawing/SetLockValue](../usage-api/presentation-api/ApiDrawing/Methods/SetLockValue.md) method to Presentation API.

### OLE object methods

- Added the [ApiOleObject](../usage-api/document-api/ApiOleObject/ApiOleObject.md) class to Document API.
- Added the [Api/CreateOleObject](../usage-api/document-api/Api/Methods/CreateOleObject.md) method to Document API.
- Added the [ApiDocument/GetAllOleObjects](../usage-api/document-api/ApiDocument/Methods/GetAllOleObjects.md) method to Document API.
- Added the [ApiDocumentContent/GetAllOleObjects](../usage-api/document-api/ApiDocumentContent/Methods/GetAllOleObjects.md) method to Document API.
- Added the [ApiOleObject/GetApplicationId](../usage-api/document-api/ApiOleObject/Methods/GetApplicationId.md) method to Document API.
- Added the [ApiOleObject/GetClassType](../usage-api/document-api/ApiOleObject/Methods/GetClassType.md) method to Document API.
- Added the [ApiOleObject/GetData](../usage-api/document-api/ApiOleObject/Methods/GetData.md) method to Document API.
- Added the [ApiOleObject/SetApplicationId](../usage-api/document-api/ApiOleObject/Methods/SetApplicationId.md) method to Document API.
- Added the [ApiOleObject/SetData](../usage-api/document-api/ApiOleObject/Methods/SetData.md) method to Document API.
- Added the [ApiParagraph/GetAllOleObjects](../usage-api/document-api/ApiParagraph/Methods/GetAllOleObjects.md) method to Document API.
- Added the [ApiOleObject](../usage-api/spreadsheet-api/ApiOleObject/ApiOleObject.md) class to Spreadsheet API.
- Added the [ApiWorksheet/AddOleObject](../usage-api/spreadsheet-api/ApiWorksheet/Methods/AddOleObject.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetAllOleObjects](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAllOleObjects.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetApplicationId](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetApplicationId.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetClassType](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetClassType.md) method to Spreadsheet API.
- Added the [ApiOleObject/GetData](../usage-api/spreadsheet-api/ApiOleObject/Methods/GetData.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetApplicationId](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetApplicationId.md) method to Spreadsheet API.
- Added the [ApiOleObject/SetData](../usage-api/spreadsheet-api/ApiOleObject/Methods/SetData.md) method to Spreadsheet API.
- Added the [ApiOleObject](../usage-api/presentation-api/ApiOleObject/ApiOleObject.md) class to Presentation API.
- Added the [Api/CreateOleObject](../usage-api/presentation-api/Api/Methods/CreateOleObject.md) method to Presentation API.
- Added the [ApiLayout/GetAllOleObjects](../usage-api/presentation-api/ApiLayout/Methods/GetAllOleObjects.md) method to Presentation API.
- Added the [ApiMaster/GetAllOleObjects](../usage-api/presentation-api/ApiMaster/Methods/GetAllOleObjects.md) method to Presentation API.
- Added the [ApiSlide/GetAllOleObjects](../usage-api/presentation-api/ApiSlide/Methods/GetAllOleObjects.md) method to Presentation API.
- Added the [ApiOleObject/GetApplicationId](../usage-api/presentation-api/ApiOleObject/Methods/GetApplicationId.md) method to Presentation API.
- Added the [ApiOleObject/GetClassType](../usage-api/presentation-api/ApiOleObject/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiOleObject/GetData](../usage-api/presentation-api/ApiOleObject/Methods/GetData.md) method to Presentation API.
- Added the [ApiOleObject/SetApplicationId](../usage-api/presentation-api/ApiOleObject/Methods/SetApplicationId.md) method to Presentation API.
- Added the [ApiOleObject/SetData](../usage-api/presentation-api/ApiOleObject/Methods/SetData.md) method to Presentation API.

### Table methods

- Added the [ApiTable/GetPosInParent](../usage-api/document-api/ApiTable/Methods/GetPosInParent.md) method to Document API.
- Added the [ApiTable/GetTableDescription](../usage-api/document-api/ApiTable/Methods/GetTableDescription.md) method to Document API.
- Added the [ApiTable/GetTableTitle](../usage-api/document-api/ApiTable/Methods/GetTableTitle.md) method to Document API.
- Added the [ApiTable/ReplaceByElement](../usage-api/document-api/ApiTable/Methods/ReplaceByElement.md) method to Document API.
- Added the [ApiTable/SetTableDescription](../usage-api/document-api/ApiTable/Methods/SetTableDescription.md) method to Document API.
- Added the [ApiTable/SetTableTitle](../usage-api/document-api/ApiTable/Methods/SetTableTitle.md) method to Document API.
- Added the [ApiTablePr/GetTableDescription](../usage-api/document-api/ApiTablePr/Methods/GetTableDescription.md) method to Document API.
- Added the [ApiTablePr/GetTableTitle](../usage-api/document-api/ApiTablePr/Methods/GetTableTitle.md) method to Document API.
- Added the [ApiTablePr/SetTableDescription](../usage-api/document-api/ApiTablePr/Methods/SetTableDescription.md) method to Document API.
- Added the [ApiTablePr/SetTableTitle](../usage-api/document-api/ApiTablePr/Methods/SetTableTitle.md) method to Document API.

### Run methods

- Added the [ApiRun/GetFontNames](../usage-api/document-api/ApiRun/Methods/GetFontNames.md) method to Document API.
- Added the [ApiRun/SetOutLine](../usage-api/document-api/ApiRun/Methods/SetOutLine.md) method to Document API.
- Added the [ApiRun/SetTextFill](../usage-api/document-api/ApiRun/Methods/SetTextFill.md) method to Document API.
- Added the [ApiRun/GetFontNames](../usage-api/spreadsheet-api/ApiRun/Methods/GetFontNames.md) method to Spreadsheet API.
- Added the [ApiRun/SetOutLine](../usage-api/spreadsheet-api/ApiRun/Methods/SetOutLine.md) method to Spreadsheet API.
- Added the [ApiRun/SetTextFill](../usage-api/spreadsheet-api/ApiRun/Methods/SetTextFill.md) method to Spreadsheet API.
- Added the [ApiRun/GetFontNames](../usage-api/presentation-api/ApiRun/Methods/GetFontNames.md) method to Presentation API.
- Added the [ApiRun/SetOutLine](../usage-api/presentation-api/ApiRun/Methods/SetOutLine.md) method to Presentation API.
- Added the [ApiRun/SetTextFill](../usage-api/presentation-api/ApiRun/Methods/SetTextFill.md) method to Presentation API.

### Methods for setting text properties

- Added the [ApiTextPr/SetOutLine](../usage-api/document-api/ApiTextPr/Methods/SetOutLine.md) method to Document API.
- Added the [ApiTextPr/SetTextFill](../usage-api/document-api/ApiTextPr/Methods/SetTextFill.md) method to Document API.
- Added the [ApiTextPr/SetOutLine](../usage-api/spreadsheet-api/ApiTextPr/Methods/SetOutLine.md) method to Spreadsheet API.
- Added the [ApiTextPr/SetTextFill](../usage-api/spreadsheet-api/ApiTextPr/Methods/SetTextFill.md) method to Spreadsheet API.
- Added the [ApiTextPr/SetHighlight](../usage-api/presentation-api/ApiTextPr/Methods/SetHighlight.md) method to Presentation API.
- Added the [ApiTextPr/SetOutLine](../usage-api/presentation-api/ApiTextPr/Methods/SetOutLine.md) method to Presentation API.
- Added the [ApiTextPr/SetTextFill](../usage-api/presentation-api/ApiTextPr/Methods/SetTextFill.md) method to Presentation API.

### Other methods

- Added the [Api/CreateTextPr](../usage-api/document-api/Api/Methods/CreateTextPr.md) method to Document API.
- Added the [ApiBlockLvlSdt/GetPosInParent](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetPosInParent.md) method to Document API.
- Added the [ApiBlockLvlSdt/ReplaceByElement](../usage-api/document-api/ApiBlockLvlSdt/Methods/ReplaceByElement.md) method to Document API.
- Added the [ApiDocument/GetContent](../usage-api/document-api/ApiDocument/Methods/GetContent.md) method to Document API.
- Added the [ApiDocument/ReplaceCurrentImage](../usage-api/document-api/ApiDocument/Methods/ReplaceCurrentImage.md) method to Document API.
- Added the [ApiDocumentContent/GetContent](../usage-api/document-api/ApiDocumentContent/Methods/GetContent.md) method to Document API.
- Added the [ApiParagraph/GetFontNames](../usage-api/document-api/ApiParagraph/Methods/GetFontNames.md) method to Document API.
- Added the [ApiParagraph/GetPosInParent](../usage-api/document-api/ApiParagraph/Methods/GetPosInParent.md) method to Document API.
- Added the [ApiParagraph/ReplaceByElement](../usage-api/document-api/ApiParagraph/Methods/ReplaceByElement.md) method to Document API.
- Added the [Api/CreateTextPr](../usage-api/spreadsheet-api/Api/Methods/CreateTextPr.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetAllCharts](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAllCharts.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetAllDrawings](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAllDrawings.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetAllImages](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAllImages.md) method to Spreadsheet API.
- Added the [ApiWorksheet/GetAllShapes](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetAllShapes.md) method to Spreadsheet API.
- Added the [Api/CreateTextPr](../usage-api/presentation-api/Api/Methods/CreateTextPr.md) method to Presentation API.
- Added the [ApiParagraph/SetHighlight](../usage-api/presentation-api/ApiParagraph/Methods/SetHighlight.md) method to Presentation API.
- Added the [ApiPresentation/GetHeight](../usage-api/presentation-api/ApiPresentation/Methods/GetHeight.md) method to Presentation API.
- Added the [ApiPresentation/GetWidth](../usage-api/presentation-api/ApiPresentation/Methods/GetWidth.md) method to Presentation API.

## Version 7.1

### Form methods

- Added the [Form API](../usage-api/form-api/form-api.md).
- Added the [Api/CreateCheckBoxForm](../usage-api/form-api/Api/Methods/CreateCheckBoxForm.md) method to Form API.
- Added the [Api/CreateComboBoxForm](../usage-api/form-api/Api/Methods/CreateComboBoxForm.md) method to Form API.
- Added the [Api/CreatePictureForm](../usage-api/form-api/Api/Methods/CreatePictureForm.md) method to Form API.
- Added the [Api/CreateTextForm](../usage-api/form-api/Api/Methods/CreateTextForm.md) method to Form API.
- Added the [ApiBlockLvlSdt/GetPlaceholderText](../usage-api/document-api/ApiBlockLvlSdt/Methods/GetPlaceholderText.md) method to Document API.
- Added the [ApiBlockLvlSdt/SetPlaceholderText](../usage-api/document-api/ApiBlockLvlSdt/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiCheckBoxForm](../usage-api/document-api/ApiCheckBoxForm/ApiCheckBoxForm.md) class to Document API.
- Added the [ApiCheckBoxForm/Clear](../usage-api/document-api/ApiCheckBoxForm/Methods/Clear.md) method to Document API.
- Added the [ApiCheckBoxForm/Copy](../usage-api/document-api/ApiCheckBoxForm/Methods/Copy.md) method to Document API.
- Added the [ApiCheckBoxForm/GetClassType](../usage-api/document-api/ApiCheckBoxForm/Methods/GetClassType.md) method to Document API.
- Added the [ApiCheckBoxForm/GetFormKey](../usage-api/document-api/ApiCheckBoxForm/Methods/GetFormKey.md) method to Document API.
- Added the [ApiCheckBoxForm/GetFormType](../usage-api/document-api/ApiCheckBoxForm/Methods/GetFormType.md) method to Document API.
- Added the [ApiCheckBoxForm/GetRadioGroup](../usage-api/document-api/ApiCheckBoxForm/Methods/GetRadioGroup.md) method to Document API.
- Added the [ApiCheckBoxForm/GetText](../usage-api/document-api/ApiCheckBoxForm/Methods/GetText.md) method to Document API.
- Added the [ApiCheckBoxForm/GetTextPr](../usage-api/document-api/ApiCheckBoxForm/Methods/GetTextPr.md) method to Document API.
- Added the [ApiCheckBoxForm/GetTipText](../usage-api/document-api/ApiCheckBoxForm/Methods/GetTipText.md) method to Document API.
- Added the [ApiCheckBoxForm/GetWrapperShape](../usage-api/document-api/ApiCheckBoxForm/Methods/GetWrapperShape.md) method to Document API.
- Added the [ApiCheckBoxForm/IsChecked](../usage-api/document-api/ApiCheckBoxForm/Methods/IsChecked.md) method to Document API.
- Added the [ApiCheckBoxForm/IsFixed](../usage-api/document-api/ApiCheckBoxForm/Methods/IsFixed.md) method to Document API.
- Added the [ApiCheckBoxForm/IsRadioButton](../usage-api/document-api/ApiCheckBoxForm/Methods/IsRadioButton.md) method to Document API.
- Added the [ApiCheckBoxForm/IsRequired](../usage-api/document-api/ApiCheckBoxForm/Methods/IsRequired.md) method to Document API.
- Added the [ApiCheckBoxForm/SetBackgroundColor](../usage-api/document-api/ApiCheckBoxForm/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiCheckBoxForm/SetBorderColor](../usage-api/document-api/ApiCheckBoxForm/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiCheckBoxForm/SetChecked](../usage-api/document-api/ApiCheckBoxForm/Methods/SetChecked.md) method to Document API.
- Added the [ApiCheckBoxForm/SetFormKey](../usage-api/document-api/ApiCheckBoxForm/Methods/SetFormKey.md) method to Document API.
- Added the [ApiCheckBoxForm/SetPlaceholderText](../usage-api/document-api/ApiCheckBoxForm/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiCheckBoxForm/SetRadioGroup](../usage-api/document-api/ApiCheckBoxForm/Methods/SetRadioGroup.md) method to Document API.
- Added the [ApiCheckBoxForm/SetRequired](../usage-api/document-api/ApiCheckBoxForm/Methods/SetRequired.md) method to Document API.
- Added the [ApiCheckBoxForm/SetTextPr](../usage-api/document-api/ApiCheckBoxForm/Methods/SetTextPr.md) method to Document API.
- Added the [ApiCheckBoxForm/SetTipText](../usage-api/document-api/ApiCheckBoxForm/Methods/SetTipText.md) method to Document API.
- Added the [ApiCheckBoxForm/ToFixed](../usage-api/document-api/ApiCheckBoxForm/Methods/ToFixed.md) method to Document API.
- Added the [ApiCheckBoxForm/ToInline](../usage-api/document-api/ApiCheckBoxForm/Methods/ToInline.md) method to Document API.
- Added the [ApiComboBoxForm](../usage-api/document-api/ApiComboBoxForm/ApiComboBoxForm.md) class to Document API.
- Added the [ApiComboBoxForm/Clear](../usage-api/document-api/ApiComboBoxForm/Methods/Clear.md) method to Document API.
- Added the [ApiComboBoxForm/Copy](../usage-api/document-api/ApiComboBoxForm/Methods/Copy.md) method to Document API.
- Added the [ApiComboBoxForm/GetClassType](../usage-api/document-api/ApiComboBoxForm/Methods/GetClassType.md) method to Document API.
- Added the [ApiComboBoxForm/GetFormKey](../usage-api/document-api/ApiComboBoxForm/Methods/GetFormKey.md) method to Document API.
- Added the [ApiComboBoxForm/GetFormType](../usage-api/document-api/ApiComboBoxForm/Methods/GetFormType.md) method to Document API.
- Added the [ApiComboBoxForm/GetListValues](../usage-api/document-api/ApiComboBoxForm/Methods/GetListValues.md) method to Document API.
- Added the [ApiComboBoxForm/GetText](../usage-api/document-api/ApiComboBoxForm/Methods/GetText.md) method to Document API.
- Added the [ApiComboBoxForm/GetTextPr](../usage-api/document-api/ApiComboBoxForm/Methods/GetTextPr.md) method to Document API.
- Added the [ApiComboBoxForm/GetTipText](../usage-api/document-api/ApiComboBoxForm/Methods/GetTipText.md) method to Document API.
- Added the [ApiComboBoxForm/GetWrapperShape](../usage-api/document-api/ApiComboBoxForm/Methods/GetWrapperShape.md) method to Document API.
- Added the [ApiComboBoxForm/IsEditable](../usage-api/document-api/ApiComboBoxForm/Methods/IsEditable.md) method to Document API.
- Added the [ApiComboBoxForm/IsFixed](../usage-api/document-api/ApiComboBoxForm/Methods/IsFixed.md) method to Document API.
- Added the [ApiComboBoxForm/IsRequired](../usage-api/document-api/ApiComboBoxForm/Methods/IsRequired.md) method to Document API.
- Added the [ApiComboBoxForm/SelectListValue](../usage-api/document-api/ApiComboBoxForm/Methods/SelectListValue.md) method to Document API.
- Added the [ApiComboBoxForm/SetBackgroundColor](../usage-api/document-api/ApiComboBoxForm/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiComboBoxForm/SetBorderColor](../usage-api/document-api/ApiComboBoxForm/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiComboBoxForm/SetFormKey](../usage-api/document-api/ApiComboBoxForm/Methods/SetFormKey.md) method to Document API.
- Added the [ApiComboBoxForm/SetListValues](../usage-api/document-api/ApiComboBoxForm/Methods/SetListValues.md) method to Document API.
- Added the [ApiComboBoxForm/SetPlaceholderText](../usage-api/document-api/ApiComboBoxForm/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiComboBoxForm/SetRequired](../usage-api/document-api/ApiComboBoxForm/Methods/SetRequired.md) method to Document API.
- Added the [ApiComboBoxForm/SetText](../usage-api/document-api/ApiComboBoxForm/Methods/SetText.md) method to Document API.
- Added the [ApiComboBoxForm/SetTextPr](../usage-api/document-api/ApiComboBoxForm/Methods/SetTextPr.md) method to Document API.
- Added the [ApiComboBoxForm/SetTipText](../usage-api/document-api/ApiComboBoxForm/Methods/SetTipText.md) method to Document API.
- Added the [ApiComboBoxForm/ToFixed](../usage-api/document-api/ApiComboBoxForm/Methods/ToFixed.md) method to Document API.
- Added the [ApiComboBoxForm/ToInline](../usage-api/document-api/ApiComboBoxForm/Methods/ToInline.md) method to Document API.
- Added the [ApiDocument/ClearAllFields](../usage-api/document-api/ApiDocument/Methods/ClearAllFields.md) method to Document API.
- Added the [ApiDocument/GetAllForms](../usage-api/document-api/ApiDocument/Methods/GetAllForms.md) method to Document API.
- Added the [ApiDocument/SetFormsHighlight](../usage-api/document-api/ApiDocument/Methods/SetFormsHighlight.md) method to Document API.
- Added the [ApiFormBase](../usage-api/document-api/ApiFormBase/ApiFormBase.md) class to Document API.
- Added the [ApiFormBase/Clear](../usage-api/document-api/ApiFormBase/Methods/Clear.md) method to Document API.
- Added the [ApiFormBase/Copy](../usage-api/document-api/ApiFormBase/Methods/Copy.md) method to Document API.
- Added the [ApiFormBase/GetClassType](../usage-api/document-api/ApiFormBase/Methods/GetClassType.md) method to Document API.
- Added the [ApiFormBase/GetFormKey](../usage-api/document-api/ApiFormBase/Methods/GetFormKey.md) method to Document API.
- Added the [ApiFormBase/GetFormType](../usage-api/document-api/ApiFormBase/Methods/GetFormType.md) method to Document API.
- Added the [ApiFormBase/GetText](../usage-api/document-api/ApiFormBase/Methods/GetText.md) method to Document API.
- Added the [ApiFormBase/GetTextPr](../usage-api/document-api/ApiFormBase/Methods/GetTextPr.md) method to Document API.
- Added the [ApiFormBase/GetTipText](../usage-api/document-api/ApiFormBase/Methods/GetTipText.md) method to Document API.
- Added the [ApiFormBase/GetWrapperShape](../usage-api/document-api/ApiFormBase/Methods/GetWrapperShape.md) method to Document API.
- Added the [ApiFormBase/IsFixed](../usage-api/document-api/ApiFormBase/Methods/IsFixed.md) method to Document API.
- Added the [ApiFormBase/IsRequired](../usage-api/document-api/ApiFormBase/Methods/IsRequired.md) method to Document API.
- Added the [ApiFormBase/SetBackgroundColor](../usage-api/document-api/ApiFormBase/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiFormBase/SetBorderColor](../usage-api/document-api/ApiFormBase/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiFormBase/SetFormKey](../usage-api/document-api/ApiFormBase/Methods/SetFormKey.md) method to Document API.
- Added the [ApiFormBase/SetPlaceholderText](../usage-api/document-api/ApiFormBase/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiFormBase/SetRequired](../usage-api/document-api/ApiFormBase/Methods/SetRequired.md) method to Document API.
- Added the [ApiFormBase/SetTextPr](../usage-api/document-api/ApiFormBase/Methods/SetTextPr.md) method to Document API.
- Added the [ApiFormBase/SetTipText](../usage-api/document-api/ApiFormBase/Methods/SetTipText.md) method to Document API.
- Added the [ApiFormBase/ToFixed](../usage-api/document-api/ApiFormBase/Methods/ToFixed.md) method to Document API.
- Added the [ApiFormBase/ToInline](../usage-api/document-api/ApiFormBase/Methods/ToInline.md) method to Document API.
- Added the [ApiInlineLvlSdt/GetPlaceholderText](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetPlaceholderText.md) method to Document API.
- Added the [ApiInlineLvlSdt/IsForm](../usage-api/document-api/ApiInlineLvlSdt/Methods/IsForm.md) method to Document API.
- Added the [ApiInlineLvlSdt/SetPlaceholderText](../usage-api/document-api/ApiInlineLvlSdt/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiPictureForm](../usage-api/document-api/ApiPictureForm/ApiPictureForm.md) class to Document API.
- Added the [ApiPictureForm/Clear](../usage-api/document-api/ApiPictureForm/Methods/Clear.md) method to Document API.
- Added the [ApiPictureForm/Copy](../usage-api/document-api/ApiPictureForm/Methods/Copy.md) method to Document API.
- Added the [ApiPictureForm/GetClassType](../usage-api/document-api/ApiPictureForm/Methods/GetClassType.md) method to Document API.
- Added the [ApiPictureForm/GetFormKey](../usage-api/document-api/ApiPictureForm/Methods/GetFormKey.md) method to Document API.
- Added the [ApiPictureForm/GetFormType](../usage-api/document-api/ApiPictureForm/Methods/GetFormType.md) method to Document API.
- Added the [ApiPictureForm/GetImage](../usage-api/document-api/ApiPictureForm/Methods/GetImage.md) method to Document API.
- Added the [ApiPictureForm/GetPicturePosition](../usage-api/document-api/ApiPictureForm/Methods/GetPicturePosition.md) method to Document API.
- Added the [ApiPictureForm/GetScaleFlag](../usage-api/document-api/ApiPictureForm/Methods/GetScaleFlag.md) method to Document API.
- Added the [ApiPictureForm/GetText](../usage-api/document-api/ApiPictureForm/Methods/GetText.md) method to Document API.
- Added the [ApiPictureForm/GetTextPr](../usage-api/document-api/ApiPictureForm/Methods/GetTextPr.md) method to Document API.
- Added the [ApiPictureForm/GetTipText](../usage-api/document-api/ApiPictureForm/Methods/GetTipText.md) method to Document API.
- Added the [ApiPictureForm/GetWrapperShape](../usage-api/document-api/ApiPictureForm/Methods/GetWrapperShape.md) method to Document API.
- Added the [ApiPictureForm/IsFixed](../usage-api/document-api/ApiPictureForm/Methods/IsFixed.md) method to Document API.
- Added the [ApiPictureForm/IsLockAspectRatio](../usage-api/document-api/ApiPictureForm/Methods/IsLockAspectRatio.md) method to Document API.
- Added the [ApiPictureForm/IsRequired](../usage-api/document-api/ApiPictureForm/Methods/IsRequired.md) method to Document API.
- Added the [ApiPictureForm/IsRespectBorders](../usage-api/document-api/ApiPictureForm/Methods/IsRespectBorders.md) method to Document API.
- Added the [ApiPictureForm/SetBackgroundColor](../usage-api/document-api/ApiPictureForm/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiPictureForm/SetBorderColor](../usage-api/document-api/ApiPictureForm/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiPictureForm/SetFormKey](../usage-api/document-api/ApiPictureForm/Methods/SetFormKey.md) method to Document API.
- Added the [ApiPictureForm/SetImage](../usage-api/document-api/ApiPictureForm/Methods/SetImage.md) method to Document API.
- Added the [ApiPictureForm/SetLockAspectRatio](../usage-api/document-api/ApiPictureForm/Methods/SetLockAspectRatio.md) method to Document API.
- Added the [ApiPictureForm/SetPicturePosition](../usage-api/document-api/ApiPictureForm/Methods/SetPicturePosition.md) method to Document API.
- Added the [ApiPictureForm/SetPlaceholderText](../usage-api/document-api/ApiPictureForm/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiPictureForm/SetRequired](../usage-api/document-api/ApiPictureForm/Methods/SetRequired.md) method to Document API.
- Added the [ApiPictureForm/SetRespectBorders](../usage-api/document-api/ApiPictureForm/Methods/SetRespectBorders.md) method to Document API.
- Added the [ApiPictureForm/SetScaleFlag](../usage-api/document-api/ApiPictureForm/Methods/SetScaleFlag.md) method to Document API.
- Added the [ApiPictureForm/SetTextPr](../usage-api/document-api/ApiPictureForm/Methods/SetTextPr.md) method to Document API.
- Added the [ApiPictureForm/SetTipText](../usage-api/document-api/ApiPictureForm/Methods/SetTipText.md) method to Document API.
- Added the [ApiPictureForm/ToFixed](../usage-api/document-api/ApiPictureForm/Methods/ToFixed.md) method to Document API.
- Added the [ApiPictureForm/ToInline](../usage-api/document-api/ApiPictureForm/Methods/ToInline.md) method to Document API.
- Added the [ApiTextForm](../usage-api/document-api/ApiTextForm/ApiTextForm.md) class to Document API.
- Added the [ApiTextForm/Clear](../usage-api/document-api/ApiTextForm/Methods/Clear.md) method to Document API.
- Added the [ApiTextForm/Copy](../usage-api/document-api/ApiTextForm/Methods/Copy.md) method to Document API.
- Added the [ApiTextForm/GetCharactersLimit](../usage-api/document-api/ApiTextForm/Methods/GetCharactersLimit.md) method to Document API.
- Added the [ApiTextForm/GetClassType](../usage-api/document-api/ApiTextForm/Methods/GetClassType.md) method to Document API.
- Added the [ApiTextForm/GetFormKey](../usage-api/document-api/ApiTextForm/Methods/GetFormKey.md) method to Document API.
- Added the [ApiTextForm/GetFormType](../usage-api/document-api/ApiTextForm/Methods/GetFormType.md) method to Document API.
- Added the [ApiTextForm/GetText](../usage-api/document-api/ApiTextForm/Methods/GetText.md) method to Document API.
- Added the [ApiTextForm/GetTextPr](../usage-api/document-api/ApiTextForm/Methods/GetTextPr.md) method to Document API.
- Added the [ApiTextForm/GetTipText](../usage-api/document-api/ApiTextForm/Methods/GetTipText.md) method to Document API.
- Added the [ApiTextForm/GetWrapperShape](../usage-api/document-api/ApiTextForm/Methods/GetWrapperShape.md) method to Document API.
- Added the [ApiTextForm/IsAutoFit](../usage-api/document-api/ApiTextForm/Methods/IsAutoFit.md) method to Document API.
- Added the [ApiTextForm/IsComb](../usage-api/document-api/ApiTextForm/Methods/IsComb.md) method to Document API.
- Added the [ApiTextForm/IsFixed](../usage-api/document-api/ApiTextForm/Methods/IsFixed.md) method to Document API.
- Added the [ApiTextForm/IsMultiline](../usage-api/document-api/ApiTextForm/Methods/IsMultiline.md) method to Document API.
- Added the [ApiTextForm/IsRequired](../usage-api/document-api/ApiTextForm/Methods/IsRequired.md) method to Document API.
- Added the [ApiTextForm/SetAutoFit](../usage-api/document-api/ApiTextForm/Methods/SetAutoFit.md) method to Document API.
- Added the [ApiTextForm/SetBackgroundColor](../usage-api/document-api/ApiTextForm/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiTextForm/SetBorderColor](../usage-api/document-api/ApiTextForm/Methods/SetBorderColor.md) method to Document API.
- Added the [ApiTextForm/SetCellWidth](../usage-api/document-api/ApiTextForm/Methods/SetCellWidth.md) method to Document API.
- Added the [ApiTextForm/SetCharactersLimit](../usage-api/document-api/ApiTextForm/Methods/SetCharactersLimit.md) method to Document API.
- Added the [ApiTextForm/SetComb](../usage-api/document-api/ApiTextForm/Methods/SetComb.md) method to Document API.
- Added the [ApiTextForm/SetFormKey](../usage-api/document-api/ApiTextForm/Methods/SetFormKey.md) method to Document API.
- Added the [ApiTextForm/SetMultiline](../usage-api/document-api/ApiTextForm/Methods/SetMultiline.md) method to Document API.
- Added the [ApiTextForm/SetPlaceholderText](../usage-api/document-api/ApiTextForm/Methods/SetPlaceholderText.md) method to Document API.
- Added the [ApiTextForm/SetRequired](../usage-api/document-api/ApiTextForm/Methods/SetRequired.md) method to Document API.
- Added the [ApiTextForm/SetText](../usage-api/document-api/ApiTextForm/Methods/SetText.md) method to Document API.
- Added the [ApiTextForm/SetTextPr](../usage-api/document-api/ApiTextForm/Methods/SetTextPr.md) method to Document API.
- Added the [ApiTextForm/SetTipText](../usage-api/document-api/ApiTextForm/Methods/SetTipText.md) method to Document API.
- Added the [ApiTextForm/ToFixed](../usage-api/document-api/ApiTextForm/Methods/ToFixed.md) method to Document API.
- Added the [ApiTextForm/ToInline](../usage-api/document-api/ApiTextForm/Methods/ToInline.md) method to Document API.

### Cross-reference methods

- Added the [ApiDocument/GetAllBookmarksNames](../usage-api/document-api/ApiDocument/Methods/GetAllBookmarksNames.md) method to Document API.
- Added the [ApiDocument/GetAllCaptionParagraphs](../usage-api/document-api/ApiDocument/Methods/GetAllCaptionParagraphs.md) method to Document API.
- Added the [ApiDocument/GetAllHeadingParagraphs](../usage-api/document-api/ApiDocument/Methods/GetAllHeadingParagraphs.md) method to Document API.
- Added the [ApiDocument/GetAllNumberedParagraphs](../usage-api/document-api/ApiDocument/Methods/GetAllNumberedParagraphs.md) method to Document API.
- Added the [ApiDocument/GetEndNotesFirstParagraphs](../usage-api/document-api/ApiDocument/Methods/GetEndNotesFirstParagraphs.md) method to Document API.
- Added the [ApiDocument/GetFootnotesFirstParagraphs](../usage-api/document-api/ApiDocument/Methods/GetFootnotesFirstParagraphs.md) method to Document API.
- Added the [ApiParagraph/AddBookmarkCrossRef](../usage-api/document-api/ApiParagraph/Methods/AddBookmarkCrossRef.md) method to Document API.
- Added the [ApiParagraph/AddCaptionCrossRef](../usage-api/document-api/ApiParagraph/Methods/AddCaptionCrossRef.md) method to Document API.
- Added the [ApiParagraph/AddEndnoteCrossRef](../usage-api/document-api/ApiParagraph/Methods/AddEndnoteCrossRef.md) method to Document API.
- Added the [ApiParagraph/AddFootnoteCrossRef](../usage-api/document-api/ApiParagraph/Methods/AddFootnoteCrossRef.md) method to Document API.
- Added the [ApiParagraph/AddHeadingCrossRef](../usage-api/document-api/ApiParagraph/Methods/AddHeadingCrossRef.md) method to Document API.
- Added the [ApiParagraph/AddNumberedCrossRef](../usage-api/document-api/ApiParagraph/Methods/AddNumberedCrossRef.md) method to Document API.

### Review methods

- Added the [ApiDocument/AcceptAllRevisionChanges](../usage-api/document-api/ApiDocument/Methods/AcceptAllRevisionChanges.md) method to Document API.
- Added the [ApiDocument/RejectAllRevisionChanges](../usage-api/document-api/ApiDocument/Methods/RejectAllRevisionChanges.md) method to Document API.

### Table background methods

- Added the [ApiTable/SetBackgroundColor](../usage-api/document-api/ApiTable/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiTableCell/SetBackgroundColor](../usage-api/document-api/ApiTableCell/Methods/SetBackgroundColor.md) method to Document API.
- Added the [ApiTableCell/SetColumnBackgroundColor](../usage-api/document-api/ApiTableCell/Methods/SetColumnBackgroundColor.md) method to Document API.
- Added the [ApiTableRow/SetBackgroundColor](../usage-api/document-api/ApiTableRow/Methods/SetBackgroundColor.md) method to Document API.

### Areas methods

- Added the [ApiAreas](../usage-api/spreadsheet-api/ApiAreas/ApiAreas.md) class to Spreadsheet API.
- Added the `Areas` property to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added the [ApiAreas/GetCount](../usage-api/spreadsheet-api/ApiAreas/Methods/GetCount.md) method to Spreadsheet API.
- Added the [ApiAreas/GetItem](../usage-api/spreadsheet-api/ApiAreas/Methods/GetItem.md) method to Spreadsheet API.
- Added the [ApiAreas/GetParent](../usage-api/spreadsheet-api/ApiAreas/Methods/GetParent.md) method to Spreadsheet API.

### Range methods

- Added the [ApiRange/AutoFit](../usage-api/spreadsheet-api/ApiRange/Methods/AutoFit.md) method to Spreadsheet API.
- Added the [ApiRange/Copy](../usage-api/spreadsheet-api/ApiRange/Methods/Copy.md) method to Spreadsheet API.
- Added the [ApiRange/Delete](../usage-api/spreadsheet-api/ApiRange/Methods/Delete.md) method to Spreadsheet API.
- Added the [ApiRange/GetAreas](../usage-api/spreadsheet-api/ApiRange/Methods/GetAreas.md) method to Spreadsheet API.
- Added the [ApiRange/Insert](../usage-api/spreadsheet-api/ApiRange/Methods/Insert.md) method to Spreadsheet API.
- Added the [ApiRange/Paste](../usage-api/spreadsheet-api/ApiRange/Methods/Paste.md) method to Spreadsheet API.
- Changed the `data` parameter type of the [ApiRange/SetValue](../usage-api/spreadsheet-api/ApiRange/Methods/SetValue.md) method of Spreadsheet API.

### Layout methods

- Added the [Api/CreateLayout](../usage-api/presentation-api/Api/Methods/CreateLayout.md) method to Presentation API.
- Added the [ApiLayout](../usage-api/presentation-api/ApiLayout/ApiLayout.md) class to Presentation API.
- Added the [ApiLayout/AddObject](../usage-api/presentation-api/ApiLayout/Methods/AddObject.md) method to Presentation API.
- Added the [ApiLayout/ClearBackground](../usage-api/presentation-api/ApiLayout/Methods/ClearBackground.md) method to Presentation API.
- Added the [ApiLayout/Copy](../usage-api/presentation-api/ApiLayout/Methods/Copy.md) method to Presentation API.
- Added the [ApiLayout/Delete](../usage-api/presentation-api/ApiLayout/Methods/Delete.md) method to Presentation API.
- Added the [ApiLayout/Duplicate](../usage-api/presentation-api/ApiLayout/Methods/Duplicate.md) method to Presentation API.
- Added the [ApiLayout/FollowMasterBackground](../usage-api/presentation-api/ApiLayout/Methods/FollowMasterBackground.md) method to Presentation API.
- Added the [ApiLayout/GetAllCharts](../usage-api/presentation-api/ApiLayout/Methods/GetAllCharts.md) method to Presentation API.
- Added the [ApiLayout/GetAllDrawings](../usage-api/presentation-api/ApiLayout/Methods/GetAllDrawings.md) method to Presentation API.
- Added the [ApiLayout/GetAllImages](../usage-api/presentation-api/ApiLayout/Methods/GetAllImages.md) method to Presentation API.
- Added the [ApiLayout/GetAllShapes](../usage-api/presentation-api/ApiLayout/Methods/GetAllShapes.md) method to Presentation API.
- Added the [ApiLayout/GetClassType](../usage-api/presentation-api/ApiLayout/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiLayout/GetMaster](../usage-api/presentation-api/ApiLayout/Methods/GetMaster.md) method to Presentation API.
- Added the [ApiLayout/MoveTo](../usage-api/presentation-api/ApiLayout/Methods/MoveTo.md) method to Presentation API.
- Added the [ApiLayout/RemoveObject](../usage-api/presentation-api/ApiLayout/Methods/RemoveObject.md) method to Presentation API.
- Added the [ApiLayout/SetBackground](../usage-api/presentation-api/ApiLayout/Methods/SetBackground.md) method to Presentation API.
- Added the [ApiLayout/SetName](../usage-api/presentation-api/ApiLayout/Methods/SetName.md) method to Presentation API.

### Master methods

- Added the [Api/CreateMaster](../usage-api/presentation-api/Api/Methods/CreateMaster.md) method to Presentation API.
- Added the [ApiMaster](../usage-api/presentation-api/ApiMaster/ApiMaster.md) class to Presentation API.
- Added the [ApiMaster/AddLayout](../usage-api/presentation-api/ApiMaster/Methods/AddLayout.md) method to Presentation API.
- Added the [ApiMaster/AddObject](../usage-api/presentation-api/ApiMaster/Methods/AddObject.md) method to Presentation API.
- Added the [ApiMaster/ClearBackground](../usage-api/presentation-api/ApiMaster/Methods/ClearBackground.md) method to Presentation API.
- Added the [ApiMaster/Copy](../usage-api/presentation-api/ApiMaster/Methods/Copy.md) method to Presentation API.
- Added the [ApiMaster/Delete](../usage-api/presentation-api/ApiMaster/Methods/Delete.md) method to Presentation API.
- Added the [ApiMaster/Duplicate](../usage-api/presentation-api/ApiMaster/Methods/Duplicate.md) method to Presentation API.
- Added the [ApiMaster/GetAllCharts](../usage-api/presentation-api/ApiMaster/Methods/GetAllCharts.md) method to Presentation API.
- Added the [ApiMaster/GetAllDrawings](../usage-api/presentation-api/ApiMaster/Methods/GetAllDrawings.md) method to Presentation API.
- Added the [ApiMaster/GetAllImages](../usage-api/presentation-api/ApiMaster/Methods/GetAllImages.md) method to Presentation API.
- Added the [ApiMaster/GetAllShapes](../usage-api/presentation-api/ApiMaster/Methods/GetAllShapes.md) method to Presentation API.
- Added the [ApiMaster/GetClassType](../usage-api/presentation-api/ApiMaster/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiMaster/GetLayout](../usage-api/presentation-api/ApiMaster/Methods/GetLayout.md) method to Presentation API.
- Added the [ApiMaster/GetLayoutsCount](../usage-api/presentation-api/ApiMaster/Methods/GetLayoutsCount.md) method to Presentation API.
- Added the [ApiMaster/GetTheme](../usage-api/presentation-api/ApiMaster/Methods/GetTheme.md) method to Presentation API.
- Added the [ApiMaster/RemoveLayout](../usage-api/presentation-api/ApiMaster/Methods/RemoveLayout.md) method to Presentation API.
- Added the [ApiMaster/RemoveObject](../usage-api/presentation-api/ApiMaster/Methods/RemoveObject.md) method to Presentation API.
- Added the [ApiMaster/SetBackground](../usage-api/presentation-api/ApiMaster/Methods/SetBackground.md) method to Presentation API.
- Added the [ApiMaster/SetTheme](../usage-api/presentation-api/ApiMaster/Methods/SetTheme.md) method to Presentation API.

### Placeholder methods

- Added the [Api/CreatePlaceholder](../usage-api/presentation-api/Api/Methods/CreatePlaceholder.md) method to Presentation API.
- Added the [ApiPlaceholder](../usage-api/presentation-api/ApiPlaceholder/ApiPlaceholder.md) class to Presentation API.
- Added the [ApiPlaceholder/GetClassType](../usage-api/presentation-api/ApiPlaceholder/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiPlaceholder/SetType](../usage-api/presentation-api/ApiPlaceholder/Methods/SetType.md) method to Presentation API.

### Theme methods

- Added the [Api/CreateTheme](../usage-api/presentation-api/Api/Methods/CreateTheme.md) method to Presentation API.
- Added the [Api/CreateThemeColorScheme](../usage-api/presentation-api/Api/Methods/CreateThemeColorScheme.md) method to Presentation API.
- Added the [Api/CreateThemeFontScheme](../usage-api/presentation-api/Api/Methods/CreateThemeFontScheme.md) method to Presentation API.
- Added the [Api/CreateThemeFormatScheme](../usage-api/presentation-api/Api/Methods/CreateThemeFormatScheme.md) method to Presentation API.
- Added the [ApiTheme](../usage-api/presentation-api/ApiTheme/ApiTheme.md) class to Presentation API.
- Added the [ApiTheme/GetClassType](../usage-api/presentation-api/ApiTheme/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiTheme/GetColorScheme](../usage-api/presentation-api/ApiTheme/Methods/GetColorScheme.md) method to Presentation API.
- Added the [ApiTheme/GetFontScheme](../usage-api/presentation-api/ApiTheme/Methods/GetFontScheme.md) method to Presentation API.
- Added the [ApiTheme/GetFormatScheme](../usage-api/presentation-api/ApiTheme/Methods/GetFormatScheme.md) method to Presentation API.
- Added the [ApiTheme/GetMaster](../usage-api/presentation-api/ApiTheme/Methods/GetMaster.md) method to Presentation API.
- Added the [ApiTheme/SetColorScheme](../usage-api/presentation-api/ApiTheme/Methods/SetColorScheme.md) method to Presentation API.
- Added the [ApiTheme/SetFontScheme](../usage-api/presentation-api/ApiTheme/Methods/SetFontScheme.md) method to Presentation API.
- Added the [ApiTheme/SetFormatScheme](../usage-api/presentation-api/ApiTheme/Methods/SetFormatScheme.md) method to Presentation API.
- Added the [ApiThemeColorScheme](../usage-api/presentation-api/ApiThemeColorScheme/ApiThemeColorScheme.md) class to Presentation API.
- Added the [ApiThemeColorScheme/ChangeColor](../usage-api/presentation-api/ApiThemeColorScheme/Methods/ChangeColor.md) method to Presentation API.
- Added the [ApiThemeColorScheme/Copy](../usage-api/presentation-api/ApiThemeColorScheme/Methods/Copy.md) method to Presentation API.
- Added the [ApiThemeColorScheme/GetClassType](../usage-api/presentation-api/ApiThemeColorScheme/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiThemeColorScheme/SetSchemeName](../usage-api/presentation-api/ApiThemeColorScheme/Methods/SetSchemeName.md) method to Presentation API.
- Added the [ApiThemeFontScheme](../usage-api/presentation-api/ApiThemeFontScheme/ApiThemeFontScheme.md) class to Presentation API.
- Added the [ApiThemeFontScheme/Copy](../usage-api/presentation-api/ApiThemeFontScheme/Methods/Copy.md) method to Presentation API.
- Added the [ApiThemeFontScheme/GetClassType](../usage-api/presentation-api/ApiThemeFontScheme/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiThemeFontScheme/SetFonts](../usage-api/presentation-api/ApiThemeFontScheme/Methods/SetFonts.md) method to Presentation API.
- Added the [ApiThemeFontScheme/SetSchemeName](../usage-api/presentation-api/ApiThemeFontScheme/Methods/SetSchemeName.md) method to Presentation API.
- Added the [ApiThemeFormatScheme](../usage-api/presentation-api/ApiThemeFormatScheme/ApiThemeFormatScheme.md) class to Presentation API.
- Added the [ApiThemeFormatScheme/ChangeBgFillStyles](../usage-api/presentation-api/ApiThemeFormatScheme/Methods/ChangeBgFillStyles.md) method to Presentation API.
- Added the [ApiThemeFormatScheme/ChangeFillStyles](../usage-api/presentation-api/ApiThemeFormatScheme/Methods/ChangeFillStyles.md) method to Presentation API.
- Added the [ApiThemeFormatScheme/ChangeLineStyles](../usage-api/presentation-api/ApiThemeFormatScheme/Methods/ChangeLineStyles.md) method to Presentation API.
- Added the [ApiThemeFormatScheme/Copy](../usage-api/presentation-api/ApiThemeFormatScheme/Methods/Copy.md) method to Presentation API.
- Added the [ApiThemeFormatScheme/GetClassType](../usage-api/presentation-api/ApiThemeFormatScheme/Methods/GetClassType.md) method to Presentation API.
- Added the [ApiThemeFormatScheme/SetSchemeName](../usage-api/presentation-api/ApiThemeFormatScheme/Methods/SetSchemeName.md) method to Presentation API.

### Drawing methods

- Added the [ApiDrawing/Copy](../usage-api/presentation-api/ApiDrawing/Methods/Copy.md) method to Presentation API.
- Added the [ApiDrawing/Delete](../usage-api/presentation-api/ApiDrawing/Methods/Delete.md) method to Presentation API.
- Added the [ApiDrawing/GetParent](../usage-api/presentation-api/ApiDrawing/Methods/GetParent.md) method to Presentation API.
- Added the [ApiDrawing/GetParentLayout](../usage-api/presentation-api/ApiDrawing/Methods/GetParentLayout.md) method to Presentation API.
- Added the [ApiDrawing/GetParentMaster](../usage-api/presentation-api/ApiDrawing/Methods/GetParentMaster.md) method to Presentation API.
- Added the [ApiDrawing/GetParentSlide](../usage-api/presentation-api/ApiDrawing/Methods/GetParentSlide.md) method to Presentation API.
- Added the [ApiDrawing/GetPlaceholder](../usage-api/presentation-api/ApiDrawing/Methods/GetPlaceholder.md) method to Presentation API.
- Added the [ApiDrawing/SetPlaceholder](../usage-api/presentation-api/ApiDrawing/Methods/SetPlaceholder.md) method to Presentation API.

### Slide methods

- Changed the return value for the [ApiSlide/AddObject](../usage-api/presentation-api/ApiSlide/Methods/AddObject.md) method of Presentation API.
- Added the [ApiSlide/ApplyLayout](../usage-api/presentation-api/ApiSlide/Methods/ApplyLayout.md) method to Presentation API.
- Added the [ApiSlide/ApplyTheme](../usage-api/presentation-api/ApiSlide/Methods/ApplyTheme.md) method to Presentation API.
- Added the [ApiSlide/ClearBackground](../usage-api/presentation-api/ApiSlide/Methods/ClearBackground.md) method to Presentation API.
- Added the [ApiSlide/Copy](../usage-api/presentation-api/ApiSlide/Methods/Copy.md) method to Presentation API.
- Added the [ApiSlide/Delete](../usage-api/presentation-api/ApiSlide/Methods/Delete.md) method to Presentation API.
- Added the [ApiSlide/Duplicate](../usage-api/presentation-api/ApiSlide/Methods/Duplicate.md) method to Presentation API.
- Added the [ApiSlide/FollowLayoutBackground](../usage-api/presentation-api/ApiSlide/Methods/FollowLayoutBackground.md) method to Presentation API.
- Added the [ApiSlide/FollowMasterBackground](../usage-api/presentation-api/ApiSlide/Methods/FollowMasterBackground.md) method to Presentation API.
- Added the [ApiSlide/GetAllCharts](../usage-api/presentation-api/ApiSlide/Methods/GetAllCharts.md) method to Presentation API.
- Added the [ApiSlide/GetAllDrawings](../usage-api/presentation-api/ApiSlide/Methods/GetAllDrawings.md) method to Presentation API.
- Added the [ApiSlide/GetAllImages](../usage-api/presentation-api/ApiSlide/Methods/GetAllImages.md) method to Presentation API.
- Added the [ApiSlide/GetAllShapes](../usage-api/presentation-api/ApiSlide/Methods/GetAllShapes.md) method to Presentation API.
- Added the [ApiSlide/GetLayout](../usage-api/presentation-api/ApiSlide/Methods/GetLayout.md) method to Presentation API.
- Added the [ApiSlide/GetSlideIndex](../usage-api/presentation-api/ApiSlide/Methods/GetSlideIndex.md) method to Presentation API.
- Added the [ApiSlide/GetTheme](../usage-api/presentation-api/ApiSlide/Methods/GetTheme.md) method to Presentation API.
- Added the [ApiSlide/MoveTo](../usage-api/presentation-api/ApiSlide/Methods/MoveTo.md) method to Presentation API.
- Added the [ApiSlide/RemoveObject](../usage-api/presentation-api/ApiSlide/Methods/RemoveObject.md) method to Presentation API.

### Presentation methods

- Added the [ApiPresentation/AddMaster](../usage-api/presentation-api/ApiPresentation/Methods/AddMaster.md) method to Presentation API.
- Added the [ApiPresentation/ApplyTheme](../usage-api/presentation-api/ApiPresentation/Methods/ApplyTheme.md) method to Presentation API.
- Added the [ApiPresentation/GetMaster](../usage-api/presentation-api/ApiPresentation/Methods/GetMaster.md) method to Presentation API.
- Added the [ApiPresentation/GetMastersCount](../usage-api/presentation-api/ApiPresentation/Methods/GetMastersCount.md) method to Presentation API.
- Added the [ApiPresentation/GetSlidesCount](../usage-api/presentation-api/ApiPresentation/Methods/GetSlidesCount.md) method to Presentation API.
- Added the [ApiPresentation/RemoveSlides](../usage-api/presentation-api/ApiPresentation/Methods/RemoveSlides.md) method to Presentation API.

### Other methods

- Added the `sParaTab` and `sParaNewLine` parameters to the [Api/ReplaceTextSmart](../usage-api/document-api/Api/Methods/ReplaceTextSmart.md) method of Document API.
- Added the [ApiInlineLvlSdt/GetParentParagraph](../usage-api/document-api/ApiInlineLvlSdt/Methods/GetParentParagraph.md) method to Document API.
- Removed the `ApiShape/GetDocContent` method from Spreadsheet API.

## Version 7.0

- Added the [Api/ConvertDocument](../usage-api/document-api/Api/Methods/ConvertDocument.md) method to Document API.
- Added the [ApiDocument/ToHtml](../usage-api/document-api/ApiDocument/Methods/ToHtml.md) method to Document API.
- Added the [ApiDocument/ToMarkdown](../usage-api/document-api/ApiDocument/Methods/ToMarkdown.md) method to Document API.
- Added the [SortOrientation](../usage-api/spreadsheet-api/Enumeration/SortOrientation.md) simple type.
- Added the [SortHeader](../usage-api/spreadsheet-api/Enumeration/SortHeader.md) simple type.
- Added the [SortOrder](../usage-api/spreadsheet-api/Enumeration/SortOrder.md) simple type.
- Added the [ApiRange/SetSort](../usage-api/spreadsheet-api/ApiRange/Methods/SetSort.md) method to Spreadsheet API.
- Added the [Api/RecalculateAllFormulas](../usage-api/spreadsheet-api/Api/Methods/RecalculateAllFormulas.md) method to Spreadsheet API.
- Added the [ApiPresentation/SetLanguage](../usage-api/presentation-api/ApiPresentation/Methods/SetLanguage.md) method to Presentation API.

## Version 6.4

- Changed the return value of the [Api/CreateRange](../usage-api/document-api/Api/Methods/CreateRange.md) method of Document API.
- Removed the `Api/GetFirstRunInArray` method from Document API.
- Removed the `Api/GetLastRunInArray` method from Document API.
- Added parameters to the [ApiChart/SetLegendFontSize](../usage-api/document-api/ApiChart/Methods/SetLegendFontSize.md) method of Document API.
- Added parameters to the [ApiDocument/GetElement](../usage-api/document-api/ApiDocument/Methods/GetElement.md) method of Document API.
- Added the return value to the [ApiDocument/Push](../usage-api/document-api/ApiDocument/Methods/Push.md) method of Document API.
- Added parameters to the [ApiDocumentContent/GetElement](../usage-api/document-api/ApiDocumentContent/Methods/GetElement.md) method of Document API.
- Added the return value to the [ApiDocumentContent/Push](../usage-api/document-api/ApiDocumentContent/Methods/Push.md) method of Document API.
- Removed parameters from the [ApiRange/Select](../usage-api/document-api/ApiRange/Methods/Select.md) method of Document API.
- Added the `oCell` parameter to the [ApiTable/AddElement](../usage-api/document-api/ApiTable/Methods/AddElement.md) method of Document API.
- Added parameters to the [Api/GetRange](../usage-api/spreadsheet-api/Api/Methods/GetRange.md) method of Spreadsheet API.
- Added the [ApiComment/GetClassType](../usage-api/spreadsheet-api/ApiComment/Methods/GetClassType.md) method to Spreadsheet API.
- Removed the `ApiDocument/Last` method from Spreadsheet and Presentation API.
- Added the [ApiRange/GetCols](../usage-api/spreadsheet-api/ApiRange/Methods/GetCols.md) method to Spreadsheet API.
- Added the [ApiRange/End](../usage-api/spreadsheet-api/ApiRange/Methods/End.md) method to Spreadsheet API.
- Added the [ApiRange/GetCells](../usage-api/spreadsheet-api/ApiRange/Methods/GetCells.md) method to Spreadsheet API.
- Added the [ApiRange/GetOrientation](../usage-api/spreadsheet-api/ApiRange/Methods/GetOrientation.md) method to Spreadsheet API.
- Added the [ApiRange/SetOrientation](../usage-api/spreadsheet-api/ApiRange/Methods/SetOrientation.md) method to Spreadsheet API.
- Added the `Cols` and `Orientation` properties to the [ApiRange](../usage-api/spreadsheet-api/ApiRange/ApiRange.md) object of Spreadsheet API.
- Added parameters to the [ApiWorksheet/GetCells](../usage-api/spreadsheet-api/ApiWorksheet/Methods/GetCells.md) method of Spreadsheet API.
- Added parameters to the [Api/CreateGroup](../usage-api/presentation-api/Api/Methods/CreateGroup.md) method of Presentation API.
- Added parameters to the [ApiChart/SetLegendFontSize](../usage-api/presentation-api/ApiChart/Methods/SetLegendFontSize.md) method of Presentation API.
- Added parameters to the [ApiPresentation/ReplaceCurrentImage](../usage-api/presentation-api/ApiPresentation/Methods/ReplaceCurrentImage.md) method of Presentation API.

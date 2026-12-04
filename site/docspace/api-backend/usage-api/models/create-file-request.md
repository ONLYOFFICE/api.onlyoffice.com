# CreateFileRequest
The parameters of a file that the portal creates from a template or a blank document.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **title** | **String** | The title of the new file. The extension in it decides the format, and one of a known text, spreadsheet or presentation format is rewritten to the DOCX, XLSX or PPTX of the portal unless `enableExternalExt` says otherwise; a title with no extension gets DOCX added. | [required] [example: `New Document.docx`] [minLength: 0] [maxLength: 165] [nullable] |
| **templateId** | [**CreateFileRequest_templateId**](create-file-request-template-id.md) |  | [optional] [example: `1`] |
| **enableExternalExt** | **Boolean** | Whether the extension of the title is kept as it is: `true` stores the title verbatim, `false` rewrites a known foreign format to the format the portal edits itself. | [optional] [example: `false`] |
| **formId** | **Integer** (int32) | A template of the template gallery of the installation to copy, named by the identifier the gallery reports for it; 0 means none. | [optional] [example: `21`] |

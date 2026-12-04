# aiPromptsImportBundle 400 response

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **success** | **Boolean** | True when the whole bundle was imported. | [required] |
| **imported** | [**AiImportResult_imported**](ai-import-result-imported.md) |  | [optional] |
| **errors** | [**List**](ai-import-error.md) | What was rejected, per entry. Present on failure - and then nothing was imported. | [optional] |
| **error** | **String** | The error message, ready to be shown to the caller. | [required] |

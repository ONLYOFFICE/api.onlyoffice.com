# aiPromptsCreateFolder 400 response

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **success** | **Boolean** | True when the folder was persisted. | [required] |
| **folder** | [**AiPromptFolder**](ai-prompt-folder.md) | The persisted folder. Present on success. | [optional] |
| **error** | **String** | The error message, ready to be shown to the caller. | [required] |

# aiPromptsCreate 400 response

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **success** | **Boolean** | True when the prompt was persisted. | [required] |
| **prompt** | [**AiPrompt**](ai-prompt.md) | The persisted prompt. Present on success. | [optional] |
| **error** | **String** | The error message, ready to be shown to the caller. | [required] |

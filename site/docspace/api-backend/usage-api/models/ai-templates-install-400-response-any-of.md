# aiTemplatesInstall 400 response.anyOf

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **error** | **String** | The reason phrase of the step that failed, as a plain refusal carries it. | [required] [example: `Internal Server Error`] |
| **skillSets** | [**List**](ai-templates-install-400-response-any-of-skill-sets-item.md) | The Instructions rooms made before the failure, for skill sets. | [required] |
| **knowledgeBases** | [**List**](ai-templates-install-400-response-any-of-skill-sets-item.md) | The Knowledge rooms made before the failure, for knowledge bases. | [required] |
| **agent** | [**aiTemplatesInstall_400_response_anyOf_agent**](ai-templates-install-400-response-any-of-agent.md) |  | [optional] |
| **unconfirmed** | [**aiTemplatesInstall_400_response_anyOf_unconfirmed**](ai-templates-install-400-response-any-of-unconfirmed.md) |  | [optional] |
| **warning** | **String** | `installIncomplete`: the rooms listed exist and were not undone, and the `unconfirmed` room may exist. | [required] [enum: `installIncomplete`] |

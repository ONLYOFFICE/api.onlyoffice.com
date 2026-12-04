# aiTemplatesInstall 400 response

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **error** | **String** | The error message, ready to be shown to the caller. | [required] |
| **skillSets** | [**List**](ai-templates-install-400-response-any-of-skill-sets-item.md) | The Instructions rooms made before the failure, for skill sets. | [required] |
| **knowledgeBases** | [**List**](ai-templates-install-400-response-any-of-skill-sets-item.md) | The Knowledge rooms made before the failure, for knowledge bases. | [required] |
| **agent** | [**aiTemplatesInstall_400_response_anyOf_agent**](ai-templates-install-400-response-any-of-agent.md) |  | [optional] |
| **unconfirmed** | [**aiTemplatesInstall_400_response_anyOf_unconfirmed**](ai-templates-install-400-response-any-of-unconfirmed.md) |  | [optional] |
| **warning** | **String** | `installIncomplete`: the rooms listed exist and were not undone, and the `unconfirmed` room may exist. | [required] [enum: `installIncomplete`] |

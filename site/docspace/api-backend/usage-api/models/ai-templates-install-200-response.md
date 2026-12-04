# aiTemplatesInstall 200 response

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **kind** | **String** |  | [required] [enum: `agent`, `skillSet`, `knowledgeBase`] |
| **skillSets** | [**List**](ai-templates-install-200-response-skill-sets-item.md) | The Instructions rooms made for an agent's skill sets; empty for the other kinds. | [required] |
| **knowledgeBases** | [**List**](ai-templates-install-200-response-skill-sets-item.md) | The Knowledge rooms made for an agent's knowledge bases; empty for the other kinds. | [required] |
| **warnings** | **List** | What was skipped: `modelNotSaved` when the agent could not be given the portal's chat model, `modelUnconfirmed` when the write of that model got no usable answer (a timeout, a dropped connection, a 5xx) and the model may be stored, `instructionsNotSaved` for every agent, as its instructions are not installed yet. | [required] |
| **templateId** | **String** | The id of the template the room was made from. | [required] |
| **id** | **String** | The ID of the new room. | [required] |
| **title** | **String** | The title the room was created with. | [required] |

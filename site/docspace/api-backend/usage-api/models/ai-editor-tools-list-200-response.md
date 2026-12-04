# aiEditorToolsList 200 response

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **tools** | [**List**](ai-editor-tools-list-200-response-tools-item.md) | The tools the editor may offer, flattened across every server. | [required] |
| **prompt** | **String** | The system-prompt fragment the DocSpace tools ship for this catalog - the one the DocSpace chat appends to its own system prompt, such as the knowledge search's instructions. Empty when the tools have none or it could not be read. | [required] |

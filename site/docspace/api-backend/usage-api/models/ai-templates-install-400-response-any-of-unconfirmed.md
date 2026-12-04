# aiTemplatesInstall 400 response.anyOf.unconfirmed
The room whose creation got an answer that does not say whether it was made (a timeout, a dropped connection, a 5xx, a 2xx that names no room). It may exist in the portal under this title; its id is not known.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **templateId** | **String** | The template the room was asked for. | [required] |
| **title** | **String** | The title the room was asked with. | [required] |

# aiTemplatesList 200 response.agents item
An agent of the catalog.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **id** | **String** | The template's id: its path in the catalog. | [required] |
| **kind** | **String** |  | [required] [enum: `agent`] |
| **name** | **String** |  | [required] |
| **description** | **String** |  | [required] |
| **category** | **String** | The category the template is listed under. | [required] |
| **color** | **String** | The colour the room is drawn in, six hexadecimal digits without `#`, as `POST api/2.0/files/rooms` takes it. | [optional] |
| **cover** | **String** | The id of the built-in room cover drawn on the room, one of `GET api/2.0/files/rooms/covers`. | [optional] |
| **instructions** | **String** | The agent's instructions to the chat. | [required] |
| **skills** | **List** | The ids of the skill set templates the agent is linked to. | [required] |
| **knowledges** | **List** | The ids of the knowledge base templates the agent is linked to. | [required] |

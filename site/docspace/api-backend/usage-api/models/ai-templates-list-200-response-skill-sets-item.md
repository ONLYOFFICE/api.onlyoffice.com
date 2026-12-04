# aiTemplatesList 200 response.skillSets item
A skill set or a knowledge base of the catalog.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **id** | **String** | The template's id: its path in the catalog. | [required] |
| **kind** | **String** |  | [required] [enum: `skillSet`, `knowledgeBase`] |
| **name** | **String** |  | [required] |
| **description** | **String** |  | [required] |
| **category** | **String** | The category the template is listed under. | [required] |
| **color** | **String** | The colour the room is drawn in, six hexadecimal digits without `#`, as `POST api/2.0/files/rooms` takes it. | [optional] |
| **cover** | **String** | The id of the built-in room cover drawn on the room, one of `GET api/2.0/files/rooms/covers`. | [optional] |
| **files** | **List** | The names of the files the template holds, in the order they are uploaded. | [required] |

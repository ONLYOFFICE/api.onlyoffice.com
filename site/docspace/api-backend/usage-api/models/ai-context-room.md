# AiContextRoom
A room the caller can connect to a chat as context.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **id** | **String** | The room ID. | [required] [example: `1234`] |
| **name** | **String** | The room title. | [required] [example: `Contract templates`] |
| **path** | **String** | Where the folder sits, as the host shows it (My documents / Reports): a folder's pill names it in full. | [optional] |
| **kind** | [**AiContextRoomKind**](ai-context-room-kind.md) | Whether a connected data source is a room or a folder, for a host that tells them apart: the composer draws its icon and words its remove control by it. Optional - an entry without one (saved before the field existed, or from a host that does not say) is drawn as a folder. | [optional] [enum: `room`, `folder`] |

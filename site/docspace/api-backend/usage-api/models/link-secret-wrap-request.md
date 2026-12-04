# LinkSecretWrapRequest
The secret of an external link of an item in a private room, wrapped by a manager's browser for one user who manages the room's links.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **userId** | **UUID** (uuid) | The room owner or a room manager the wrap is made for. Obtain the managers with `GET api/2.0/files/rooms/{id}/share`. | [optional] [example: `4f9c6a1e-2b7d-4c3a-9e8f-1a2b3c4d5e6f`] |
| **publicKeyId** | **UUID** (uuid) | The id of that user's public key the secret is wrapped for, as `GET api/2.0/privacyroom/{roomId}/access` lists it. | [optional] [example: `0b8e2f4a-6c1d-4e9b-8a7f-3c2d1e0f9a8b`] |
| **wrap** | **String** | The secret of the link wrapped for that public key by the browser. | [optional] [example: `AgEAAAAgAAAAyQ0bP8m1rKx3Zt2pS0mQx0J6r8u3aT1oV1cE9lK4n2w=`] [minLength: 0] [maxLength: 4096] [nullable] |

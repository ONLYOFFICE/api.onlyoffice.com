# LinkSecretWrapDto
The secret of an external link of an item in a private room, wrapped for the user who reads the link.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **publicKeyId** | **UUID** (uuid) | The id of the reader's public key the secret was wrapped for. When it is not the reader's current key, the wrap opens only with the earlier private key. | [optional] [example: `0b8e2f4a-6c1d-4e9b-8a7f-3c2d1e0f9a8b`] |
| **wrap** | **String** | The wrapped secret, which the reader's private key opens; the secret completes the address of the link after `#`. | [optional] [example: `AgEAAAAgAAAAyQ0bP8m1rKx3Zt2pS0mQx0J6r8u3aT1oV1cE9lK4n2w=`] [nullable] |

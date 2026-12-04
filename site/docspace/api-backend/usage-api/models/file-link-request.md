# FileLinkRequest
The settings of an external link to a file.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **linkId** | **UUID** (uuid) | The link to rewrite, as reported by `GET api/2.0/files/file/{id}/links`. An identifier that is not yet in use, the empty one included, creates a link instead. | [optional] [example: `00000000-0000-0000-0000-000000000000`] |
| **access** | [**FileShare**](file-share.md) | The rights the link grants to whoever follows it. The value that denies everything revokes the link. | [optional] [enum: `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`] |
| **expirationDate** | [**ApiDateTime**](api-date-time.md) | The moment the link stops working, read in the time zone of the portal. A date more than a few years ahead is rejected as an invalid request; left out, the link does not expire on its own. | [optional] |
| **title** | **String** | The name the link carries in the sharing list of the file, for the people who manage it; it is not shown to whoever follows the link. | [optional] [example: `My Document`] [minLength: 0] [maxLength: 255] [nullable] |
| **internal** | **Boolean** | Who may follow the link: `true` admits only accounts that are signed in to the portal, `false` admits anybody who has the address. | [optional] [example: `false`] |
| **primary** | **Boolean** | Whether this link becomes the primary link of the file - the one the Copy link action of a client hands out. A file has one primary link at a time. | [optional] [example: `true`] |
| **denyDownload** | **Boolean** | What a visitor may do with the content: `true` leaves them with viewing in the browser, `false` lets them download and print it as their rights allow. | [optional] [example: `false`] |
| **password** | **String** | The secret a visitor has to type before the file opens; left out, the link opens without one. | [optional] [example: `p@ssw0rd`] [minLength: 0] [maxLength: 255] [nullable] |
| **linkPublicKey** | **String** | For an item of a private room: the public X25519 key of the link, made by the creator's browser, as base64 of 32 bytes. | [optional] [example: `q83vEjRWeJq8vN7wEjRWeJq8vN7wEjRWeJq8vN7wEjQ=`] [nullable] |
| **linkPrivateKeyEnc** | **String** | For an item of a private room: the private key of the link, sealed by the creator's browser under the secret that stays after `#` in the link's address, and with the password when the link has one. | [optional] [example: `AgEAAAAgAAAAyQ0bP8m1rKx3Zt2pS0mQx0J6r8u3aT1oV1cE9lK4n2w=`] [minLength: 0] [maxLength: 4096] [nullable] |
| **linkProofHash** | **String** | For an item of a private room: SHA-256 of the proof value derived from the link's secret, as base64 of 32 bytes. | [optional] [example: `3q2+7wEjRWeJq8vN7wEjRWeJq8vN7wEjRWeJq8vN7wE=`] [nullable] |
| **passwordRequired** | **Boolean** | For an item of a private room: whether a visitor has to type a password, which never reaches the server. | [optional] [example: `true`] [nullable] |
| **linkSecretWraps** | [**List**](link-secret-wrap-request.md) | For an item of a private room: the link's secret wrapped by the browser for the room owner and room managers, one wrap per user, so that each of them can copy the full address later. | [optional] [nullable] |
